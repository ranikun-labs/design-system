// Version check for @ranikun-labs/react-ui before and after a publish.
// Used by .github/workflows/react-ui-publish.yml (job publish) and by the publish rehearsal.
//
// Why: a double safeguard next to `npm publish`. The workflow publishes with npm, and the
// rejection behaviour of npm and GitHub Packages for an existing version is [NOT_VERIFIED]. This
// check asks the registry directly. (pnpm publish of an existing version was observed to print
// "There are no new packages that should be published" and exit 0.)
//
// CLI: node scripts/publish-version-check.mjs --registry <url> --name <pkg> --version <v> [--expect-present [--expect-integrity sha512-...]]
//   token is read from NODE_AUTH_TOKEN.
// Exit codes:
//   0  pre (default): version absent, OK to publish.  post (--expect-present): version present
//      (and, with --expect-integrity, its dist.integrity equals the given value).
//   1  pre: version already exists, refuse.            post: version missing after publish,
//      or served integrity differs from the verified tarball.
//   2  error: no token, timeout, network, unexpected HTTP status, malformed packument, served
//      integrity missing, or --expect-integrity without --expect-present.
// A 404 for the package means "not published yet": pre-check continues, post-check fails.
// Limitation: if the token cannot read the package, GitHub may answer 404 and the pre-check
// continues. Whether that happens on GitHub Packages is [NOT_VERIFIED].
// Request path: '/@scope%2fname' (the form npm and pnpm use). encodeURIComponent would also encode
// the '@', which is a different path form. [NOT_VERIFIED] that GitHub Packages accepts this form.
import { pathToFileURL } from 'node:url';

export async function checkVersion({
  registry,
  name,
  version,
  token,
  expectPresent = false,
  expectIntegrity, // sha512-<base64> of the verified tarball; post-check only
  fetchImpl = fetch,
  timeoutMs = 30_000,
}) {
  if (expectIntegrity !== undefined && !expectPresent) {
    return { code: 2, detail: '--expect-integrity is only valid with --expect-present' };
  }
  const url = `${registry.replace(/\/+$/, '')}/${name.replace('/', '%2f')}`;
  const headers = { accept: 'application/json' };
  if (token) headers.authorization = `Bearer ${token}`;
  let res;
  try {
    res = await fetchImpl(url, { headers, signal: AbortSignal.timeout(timeoutMs) });
  } catch (err) {
    return { code: 2, detail: `request to ${url} failed or timed out (${timeoutMs} ms): ${err.message}` };
  }
  if (res.status === 404) {
    return expectPresent
      ? { code: 1, detail: `${name} not found (404) after publish` }
      : { code: 0, detail: `${name} not found (404): no version published yet` };
  }
  if (res.status !== 200) {
    return { code: 2, detail: `unexpected HTTP ${res.status} from ${url}` };
  }
  let doc;
  try {
    doc = await res.json();
  } catch {
    return { code: 2, detail: `packument from ${url} is not JSON` };
  }
  if (typeof doc?.versions !== 'object' || doc.versions === null) {
    return { code: 2, detail: `packument from ${url} has no versions object (malformed)` };
  }
  const present = Object.hasOwn(doc.versions, version);
  if (expectPresent) {
    if (!present) return { code: 1, detail: `${name}@${version} is NOT present after publish` };
    if (expectIntegrity === undefined) {
      return { code: 0, detail: `${name}@${version} is present after publish` };
    }
    const served = doc.versions[version]?.dist?.integrity;
    if (typeof served !== 'string' || served === '') {
      return { code: 2, detail: `${name}@${version} has no dist.integrity in the packument (cannot compare)` };
    }
    return served === expectIntegrity
      ? { code: 0, detail: `${name}@${version} is present and its integrity equals the verified tarball (${served})` }
      : { code: 1, detail: `${name}@${version} integrity differs: served ${served}, verified ${expectIntegrity}` };
  }
  return present
    ? { code: 1, detail: `${name}@${version} already exists: refusing to publish` }
    : { code: 0, detail: `${name}@${version} is not published: OK to publish` };
}

function parseArgs(argv) {
  const out = { expectPresent: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--expect-present') out.expectPresent = true;
    else if (a === '--expect-integrity') out.expectIntegrity = argv[++i];
    else if (a === '--registry') out.registry = argv[++i];
    else if (a === '--name') out.name = argv[++i];
    else if (a === '--version') out.version = argv[++i];
    else throw new Error(`unknown argument: ${a}`);
  }
  for (const k of ['registry', 'name', 'version']) {
    if (!out[k]) throw new Error(`missing --${k}`);
  }
  return out;
}

async function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`publish-version-check: ${err.message}`);
    process.exit(2);
  }
  const token = process.env.NODE_AUTH_TOKEN;
  if (!token) {
    console.error('publish-version-check: NODE_AUTH_TOKEN is not set');
    process.exit(2);
  }
  const r = await checkVersion({ ...args, token });
  console.log(`publish-version-check: ${r.detail}`);
  process.exit(r.code);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
