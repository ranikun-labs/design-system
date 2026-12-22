// Local registry rehearsal for the first @ranikun-labs/react-ui publish.
//
// Nothing is published. A tiny registry runs on 127.0.0.1 (random port) and serves ONLY
// @ranikun-labs/react-ui: a packument and the supplied tarball (or a local pack when run standalone). Every
// request needs `Authorization: Bearer <token>`. Temp consumers (outside the repo) pin
// "@ranikun-labs/react-ui": "0.4.0". The project .npmrc holds only the scope registry line; the
// credential sits in a user-level .npmrc (pnpm 11 ignores ${NODE_AUTH_TOKEN} in a project .npmrc).
// Other packages still come from the real npm registry.
//
// Checks (each reported PASS / FAIL):
//   a. install without a valid token fails; the registry answered an unauthenticated request with 401
//   b. install with the dummy token succeeds and the Authorization header was sent
//   c. minimumReleaseAge: without the exclusion pnpm detects the fresh version and auto-adds the
//      exclusion to pnpm-workspace.yaml; with the exclusion written in advance, the install succeeds
//      and does NOT modify pnpm-workspace.yaml
//   d. consumer typecheck, test, build, check:bundle, check:source
//   e. the lockfile records the integrity; the token string is absent from the whole temp root
//   f. publish version guard (scripts/publish-version-check.mjs): pre-check refuses an existing
//      version, allows a new one, treats 404 as not published, fails without a token, times out
//      and rejects malformed responses (exit 2); post-check confirms presence, and with
//      --expect-integrity the served dist.integrity (match -> 0, mismatch -> 1, missing -> 2)
//   g. frozen-lockfile install with the lockfile from run c: exits 0 and changes neither
//      pnpm-lock.yaml nor pnpm-workspace.yaml
// Observations only (not checks): minimumReleaseAgeStrict: true without the exclusion; g2 = the
// frozen install after the exclusion is removed from pnpm-workspace.yaml (output printed verbatim).
//
// Set REHEARSE_KEEP=1 to keep the temp dirs.
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CONSUMER_CHECKS,
  activeChildren,
  pnpm,
  pnpmAsync,
  writeConsumer,
  writeConsumerWorkspace,
} from './lib/consumer.mjs';
import { tarballFile } from './lib/tarball.mjs';
import { checkVersion } from './publish-version-check.mjs';

const PKG = '@ranikun-labs/react-ui';
const VERSION = '0.4.0';
const NEXT_VERSION = '0.5.0';
const TOKEN = 'rehearsal-dummy-token';
const WRONG_TOKEN = 'rehearsal-wrong-token';
const AGE_EXCLUDE = `${PKG}@${VERSION}`;
const CONSUMER_REACT = '19.2.8';
const PNPM_VERSION = '11.15.1'; // the version the products and this repo pin (packageManager)

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fixture = join(root, 'fixtures/react-ui-consumer');
const tmp = mkdtempSync(join(tmpdir(), 'react-ui-rehearse-'));
const results = [];
const record = (id, status, detail) => {
  results.push({ id, status, detail });
  console.log(`\n[${status}] ${id}: ${detail}`);
};

let registry = null;
let cleaned = false;
async function cleanup() {
  if (cleaned) return;
  cleaned = true;
  for (const child of activeChildren) child.kill('SIGTERM');
  if (registry) await registry.close().catch(() => {});
  if (process.env.REHEARSE_KEEP) console.log(`kept: ${tmp}`);
  else rmSync(tmp, { recursive: true, force: true });
}
for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, async () => {
    console.error(`\n${sig}: stopping pnpm children, closing registry, removing ${tmp}`);
    await cleanup();
    process.exit(130);
  });
}

// ---- registry ----------------------------------------------------------------------------

function startRegistry(tarball, manifest) {
  const buf = readFileSync(tarball);
  const integrity = `sha512-${createHash('sha512').update(buf).digest('base64')}`;
  const shasum = createHash('sha1').update(buf).digest('hex');
  const now = new Date().toISOString();
  const tarballName = `react-ui-${VERSION}.tgz`;
  const log = [];
  let base = '';

  const server = http.createServer((req, res) => {
    const path = decodeURIComponent((req.url ?? '').split('?')[0]);
    const auth = req.headers.authorization;
    const state = auth === undefined ? 'none' : auth === `Bearer ${TOKEN}` ? 'ok' : 'wrong';
    const entry = { method: req.method, path, rawPath: req.url ?? '', auth: state, status: null };
    log.push(entry);
    const send = (code, type, body) => {
      entry.status = code;
      res.writeHead(code, { 'content-type': type });
      res.end(body);
    };
    if (state !== 'ok') {
      send(401, 'application/json', JSON.stringify({ error: 'unauthorized' }));
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      send(405, 'text/plain', '');
      return;
    }
    if (path === '/@ranikun-labs/nointegrity') {
      // A versions entry without dist.integrity: an integrity comparison cannot be made (exit 2).
      send(200, 'application/json', JSON.stringify({ name: '@ranikun-labs/nointegrity', versions: { [VERSION]: {} } }));
      return;
    }
    if (path === '/@ranikun-labs/malformed') {
      // A 200 that is not a packument (no versions object): must be treated as malformed (exit 2).
      send(200, 'application/json', '{}');
      return;
    }
    if (path === '/@ranikun-labs/slow') {
      // Never answers: the client must time out (exit 2). Closed in cleanup().
      return;
    }
    if (path === `/${PKG}`) {
      // A real publish would not carry `private` (the registry refuses private packages),
      // so the served manifest drops it. Everything else is the packed package.json.
      const { private: _p, ...versionManifest } = manifest;
      const doc = {
        _id: PKG,
        name: PKG,
        description: manifest.description,
        'dist-tags': { latest: VERSION },
        versions: {
          [VERSION]: {
            ...versionManifest,
            dist: { tarball: `${base}/${PKG}/-/${tarballName}`, integrity, shasum },
          },
        },
        time: { created: now, modified: now, [VERSION]: now },
      };
      send(200, 'application/json', JSON.stringify(doc));
      return;
    }
    if (path === `/${PKG}/-/${tarballName}`) {
      send(200, 'application/octet-stream', buf);
      return;
    }
    send(404, 'application/json', JSON.stringify({ error: 'not found (rehearsal registry serves only this package)' }));
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      base = `http://127.0.0.1:${port}`;
      resolve({
        base,
        port,
        log,
        integrity,
        close: () => new Promise((r) => { server.closeAllConnections(); server.close(r); }),
      });
    });
  });
}

// ---- consumers ---------------------------------------------------------------------------

// `minimal`: depend only on the package. The negative checks use it, because with the fixture's
// full tree pnpm first downloads every other dependency and only then reports the scoped 401/404
// (observed: minutes instead of seconds).
function makeConsumer(name, reg, ageExcludes, { minimal = false } = {}) {
  const dir = join(tmp, name);
  mkdirSync(dir, { recursive: true });
  if (minimal) {
    writeFileSync(
      join(dir, 'package.json'),
      `${JSON.stringify({ name: `publish-rehearsal-${name}`, private: true, version: '0.0.0', dependencies: { [PKG]: VERSION } }, null, 2)}\n`,
    );
  } else {
    writeConsumer({
      fixture,
      dir,
      packageSpec: VERSION,
      react: CONSUMER_REACT,
      name: `publish-rehearsal-${name}`,
    });
  }
  writeConsumerWorkspace(dir, ageExcludes);
  // Pin pnpm for this consumer. Without it the `pnpm` shim picks its default version (observed:
  // 10.28.0 in a directory with no packageManager field), which changes the results.
  const pkgPath = join(dir, 'package.json');
  const pkgJson = JSON.parse(readFileSync(pkgPath, 'utf8'));
  pkgJson.packageManager = `pnpm@${PNPM_VERSION}`;
  writeFileSync(pkgPath, `${JSON.stringify(pkgJson, null, 2)}\n`);
  // Project .npmrc (committed in products): scope registry only, no credential.
  writeFileSync(join(dir, '.npmrc'), `@ranikun-labs:registry=${reg.base}/\n`);
  // Credential in a USER-level .npmrc: the token value is never written, only the env reference.
  const authKey = `${reg.base.replace(/^http:/, '')}/`; // //127.0.0.1:PORT/
  writeFileSync(userConfigPath(dir), `${authKey}:_authToken=\${NODE_AUTH_TOKEN}\n`);
  return dir;
}

function userConfigPath(dir) {
  return `${dir}.user.npmrc`; // outside the consumer directory, in the temp root
}

// A fresh store and metadata cache per scenario, so each install really talks to the registry.
async function install(name, dir, token, extraArgs = []) {
  const store = join(tmp, `${name}-store`);
  const cache = join(tmp, `${name}-cache`);
  const env = { NODE_AUTH_TOKEN: token, NPM_CONFIG_USERCONFIG: userConfigPath(dir) };
  const r = await pnpmAsync(['install', ...extraArgs, '--store-dir', store, '--cache-dir', cache], dir, {
    env,
    quiet: true,
    allowFail: true,
    timeout: 600_000, // a hung install must not hang the rehearsal
  });
  if (r.status === null) console.log(`install ${name} did not finish in 600s (killed): ${r.out.slice(0, 200)}`);
  return r;
}

const tail = (s, n = 12) => s.trim().split('\n').slice(-n).join('\n');
const registryLines = (log, from) =>
  log.slice(from).map((e) => `${e.method} ${e.path} auth=${e.auth} status=${e.status}`).join('\n') || '(no requests)';
const AGE_MSG = /Added \d+ entr(?:y|ies) to minimumReleaseAgeExclude/;

// ---- main --------------------------------------------------------------------------------

try {
  const suppliedTarball = process.argv[2];
  if (!suppliedTarball) {
    pnpm(['--filter', PKG, 'pack', '--pack-destination', tmp], root, { quiet: true });
  }
  const tgz = suppliedTarball ? resolve(suppliedTarball) : join(tmp, 'ranikun-labs-react-ui-0.4.0.tgz');
  const manifest = JSON.parse(tarballFile(tgz, 'package.json'));
  if (manifest.name !== PKG) throw new Error(`packed name ${manifest.name} != ${PKG}`);
  if (manifest.version !== VERSION) throw new Error(`packed version ${manifest.version} != ${VERSION}`);
  // Every nested install must use the pinned pnpm. Check it from the repo root (which pins it).
  const rootVersion = pnpm(['--version'], root, { quiet: true }).out.trim();
  if (rootVersion !== PNPM_VERSION) {
    throw new Error(`rehearsal needs pnpm ${PNPM_VERSION}, the repo resolves ${rootVersion}. Run it with \`pnpm run verify:publish-rehearsal\`.`);
  }
  console.log(`pnpm ${rootVersion} (pinned), temp root: ${tmp}`);
  registry = await startRegistry(tgz, manifest);
  console.log(`registry: ${registry.base} (127.0.0.1 only, token required)`);
  console.log(`tarball integrity: ${registry.integrity}`);

  // A. No token, then a wrong token. Both must fail. The exclusion is present so the
  //    release-age rule cannot be the reason.
  const ageEx = [AGE_EXCLUDE];
  const dirA1 = makeConsumer('a1-no-token', registry, ageEx, { minimal: true });
  const logA1 = registry.log.length;
  const a1 = await install('a1', dirA1, undefined);
  const a1Log = registry.log.slice(logA1);
  console.log(`\n--- a1 (NODE_AUTH_TOKEN unset) exit=${a1.status}\n${tail(a1.out)}\nregistry:\n${registryLines(registry.log, logA1)}`);

  const dirA2 = makeConsumer('a2-wrong-token', registry, ageEx, { minimal: true });
  const logA2 = registry.log.length;
  const a2 = await install('a2', dirA2, WRONG_TOKEN);
  const a2Log = registry.log.slice(logA2);
  console.log(`\n--- a2 (wrong token) exit=${a2.status}\n${tail(a2.out)}\nregistry:\n${registryLines(registry.log, logA2)}`);
  const a1Got401 = a1Log.some((e) => e.auth === 'none' && e.status === 401);
  const a2Got401 = a2Log.some((e) => e.auth === 'wrong' && e.status === 401);
  record(
    'a. no/invalid token fails',
    !a1.ok && !a2.ok && a1Got401 && a2Got401 ? 'PASS' : 'FAIL',
    `a1 (unset) exit=${a1.status}; registry answered the unauthenticated request with 401: ${a1Got401} (requests: ${a1Log.map((e) => `${e.auth}->${e.status}`).join(', ') || 'none'}). a2 (wrong) exit=${a2.status}; registry answered auth=wrong with 401: ${a2Got401}. a1 failure reason: ${a1.out.split('\n').find((l) => l.includes('ERR_PNPM_')) ?? '(no ERR_PNPM_ line)'}`,
  );

  // B. Dummy token, NO exclusion: pnpm 11.15.1 should detect the fresh version.
  const dirB = makeConsumer('b-no-exclusion', registry, []);
  const yamlBBefore = readFileSync(join(dirB, 'pnpm-workspace.yaml'), 'utf8');
  const logB = registry.log.length;
  const b = await install('b', dirB, TOKEN);
  const yamlBAfter = readFileSync(join(dirB, 'pnpm-workspace.yaml'), 'utf8');
  const bYamlChanged = yamlBAfter !== yamlBBefore && yamlBAfter.includes(AGE_EXCLUDE);
  const bMsg = AGE_MSG.test(b.out);
  console.log(`\n--- b (token, no exclusion) exit=${b.status}\n${tail(b.out, 20)}\nregistry:\n${registryLines(registry.log, logB)}\npnpm-workspace.yaml after b:\n${yamlBAfter}`);

  // C. Dummy token, WITH the exclusion written in advance: the install must not touch the file.
  const dirC = makeConsumer('c-exclusion', registry, [AGE_EXCLUDE]);
  const yamlCBefore = readFileSync(join(dirC, 'pnpm-workspace.yaml'), 'utf8');
  const logC = registry.log.length;
  const c = await install('c', dirC, TOKEN);
  const yamlCAfter = readFileSync(join(dirC, 'pnpm-workspace.yaml'), 'utf8');
  const cYamlUnchanged = yamlCAfter === yamlCBefore;
  const cReqs = registry.log.slice(logC);
  console.log(`\n--- c (token, exclusion ${AGE_EXCLUDE}) exit=${c.status}\n${tail(c.out, 20)}\nregistry:\n${registryLines(registry.log, logC)}`);

  const authOkRequests = cReqs.filter((e) => e.auth === 'ok').map((e) => e.path);
  record(
    'b. dummy token install succeeds, Authorization sent',
    c.ok && authOkRequests.some((p) => p === `/${PKG}`) && authOkRequests.some((p) => p.endsWith('.tgz')) ? 'PASS' : 'FAIL',
    `with dummy token and exclusion: exit=${c.status}; authorized requests: ${authOkRequests.join(', ') || 'none'}. Without exclusion (run b): exit=${b.status}`,
  );

  const cDetected = b.ok && bYamlChanged && bMsg;
  record(
    'c. minimumReleaseAge: detected without exclusion, explicit exclusion installs without rewriting pnpm-workspace.yaml',
    cDetected && c.ok && cYamlUnchanged ? 'PASS' : 'FAIL',
    `run b (no exclusion): exit=${b.status}; pnpm-workspace.yaml gained '${AGE_EXCLUDE}': ${bYamlChanged}; pnpm output matched "Added N entry to minimumReleaseAgeExclude": ${bMsg}. Run c (explicit exclusion): exit=${c.status}; pnpm-workspace.yaml unchanged by install: ${cYamlUnchanged}.`,
  );

  // Observation only: strict mode (minimal consumer, so the observation is quick).
  {
    const dirS = makeConsumer('obs-strict', registry, [], { minimal: true });
    writeFileSync(join(dirS, 'pnpm-workspace.yaml'), `${readFileSync(join(dirS, 'pnpm-workspace.yaml'), 'utf8')}minimumReleaseAgeStrict: true\n`);
    const s = await install('obs-strict', dirS, TOKEN);
    console.log(`\nOBSERVATION (not a check) minimumReleaseAgeStrict: true, no exclusion: exit=${s.status}\n${tail(s.out, 8)}`);
  }

  // D and E run on the consumer that installed with the documented exclusion (run c).
  if (c.ok) {
    const dOut = [];
    for (const args of CONSUMER_CHECKS) {
      const r = await pnpmAsync(args, dirC, { quiet: true, allowFail: true, timeout: 900_000 });
      dOut.push(`${args.join(' ')}: exit=${r.status}`);
      if (!r.ok) {
        console.log(`\n--- ${args.join(' ')} failed\n${tail(r.out, 30)}`);
        break;
      }
    }
    const dPass = dOut.length === CONSUMER_CHECKS.length && dOut.every((l) => l.endsWith('exit=0'));
    record('d. consumer typecheck/test/build/check:bundle/check:source', dPass ? 'PASS' : 'FAIL', dOut.join('; '));
  } else {
    record('d. consumer typecheck/test/build/check:bundle/check:source', 'FAIL', 'not run: install did not succeed');
  }

  const lock = readFileSync(join(dirC, 'pnpm-lock.yaml'), 'utf8');
  // The lock entry for the package: pnpm records the integrity; it omits the tarball URL when the
  // URL follows the registry's standard layout (observed), so the URL is reported, not required.
  const lockLines = lock.split('\n');
  const at = lockLines.findIndex((l) => l.startsWith(`  '${PKG}@${VERSION}`));
  const block = at < 0 ? [] : lockLines.slice(at, at + 6);
  const hasIntegrity = lock.includes(registry.integrity);
  const hasTarball = lock.includes(`/${PKG}/-/react-ui-${VERSION}.tgz`);
  const leak = spawnSync('grep', ['-rIl', '-e', TOKEN, '-e', WRONG_TOKEN, tmp], { encoding: 'utf8' });
  const leakFiles = leak.stdout.trim();
  record(
    'e. lockfile records integrity; token string absent from the temp root',
    c.ok && hasIntegrity && leakFiles === '' ? 'PASS' : 'FAIL',
    `lock integrity (${registry.integrity.slice(0, 20)}...) recorded=${hasIntegrity}; tarball URL in lock=${hasTarball} (informational); token string found in: ${leakFiles || 'nothing (grep -rIl over the whole temp root, grep exit ' + leak.status + ')'}. Lock entry: ${block.join(' | ') || '(none)'}`,
  );
  console.log(`\nlock entry for ${PKG}@${VERSION}:\n${block.join('\n') || '(none)'}`);

  // F. Version guard, pre-publish and post-publish, against the live rehearsal registry.
  const fCases = [];
  const logF = registry.log.length;
  const pre = (version, token, expect) => checkVersion({ registry: `${registry.base}`, name: PKG, version, token })
    .then((r) => fCases.push({ label: `pre ${version} token=${token ? 'dummy' : 'none'}`, code: r.code, expect, detail: r.detail }));
  await pre(VERSION, TOKEN, 1);
  await pre(NEXT_VERSION, TOKEN, 0);
  await pre(NEXT_VERSION, undefined, 2);
  await checkVersion({ registry: registry.base, name: '@ranikun-labs/not-published', version: NEXT_VERSION, token: TOKEN })
    .then((r) => fCases.push({ label: 'pre 404 package', code: r.code, expect: 0, detail: r.detail }));
  await checkVersion({ registry: registry.base, name: PKG, version: VERSION, token: TOKEN, expectPresent: true })
    .then((r) => fCases.push({ label: `post ${VERSION}`, code: r.code, expect: 0, detail: r.detail }));
  await checkVersion({ registry: registry.base, name: PKG, version: NEXT_VERSION, token: TOKEN, expectPresent: true })
    .then((r) => fCases.push({ label: `post ${NEXT_VERSION}`, code: r.code, expect: 1, detail: r.detail }));
  await checkVersion({ registry: registry.base, name: '@ranikun-labs/malformed', version: NEXT_VERSION, token: TOKEN })
    .then((r) => fCases.push({ label: 'pre malformed 200 {}', code: r.code, expect: 2, detail: r.detail }));
  await checkVersion({ registry: registry.base, name: '@ranikun-labs/slow', version: NEXT_VERSION, token: TOKEN, timeoutMs: 500 })
    .then((r) => fCases.push({ label: 'pre slow endpoint, 500 ms timeout', code: r.code, expect: 2, detail: r.detail }));
  // Integrity of the verified tarball, as the workflow computes it: sha512-<base64>.
  const verifiedIntegrity = registry.integrity;
  await checkVersion({ registry: registry.base, name: PKG, version: VERSION, token: TOKEN, expectPresent: true, expectIntegrity: verifiedIntegrity })
    .then((r) => fCases.push({ label: 'post 0.4.0 integrity equals verified tarball', code: r.code, expect: 0, detail: r.detail }));
  const otherIntegrity = `sha512-${createHash('sha512').update('not the verified tarball').digest('base64')}`;
  await checkVersion({ registry: registry.base, name: PKG, version: VERSION, token: TOKEN, expectPresent: true, expectIntegrity: otherIntegrity })
    .then((r) => fCases.push({ label: 'post 0.4.0 integrity differs', code: r.code, expect: 1, detail: r.detail }));
  await checkVersion({ registry: registry.base, name: '@ranikun-labs/nointegrity', version: VERSION, token: TOKEN, expectPresent: true, expectIntegrity: verifiedIntegrity })
    .then((r) => fCases.push({ label: 'post version without dist.integrity', code: r.code, expect: 2, detail: r.detail }));
  await checkVersion({ registry: registry.base, name: PKG, version: VERSION, token: TOKEN, expectIntegrity: verifiedIntegrity })
    .then((r) => fCases.push({ label: 'expect-integrity without expect-present', code: r.code, expect: 2, detail: r.detail }));
  const fPaths = registry.log.slice(logF);
  const pathsOk = fPaths.length > 0 && fPaths.every((e) => e.rawPath.startsWith('/@ranikun-labs%2f'));
  const fPass = fCases.every((x) => x.code === x.expect) && pathsOk;
  record(
    'f. publish version guard (pre-check refuses existing version; post-check confirms presence; malformed and timeout exit 2; request path form)',
    fPass ? 'PASS' : 'FAIL',
    `${fCases.map((x) => `${x.label}: exit=${x.code} (expected ${x.expect}) ${x.detail}`).join(' | ')} | request paths the script sent (raw): ${[...new Set(fPaths.map((e) => e.rawPath))].join(', ')}; all start with /@ranikun-labs%2f: ${pathsOk}`,
  );

  // G. frozen-lockfile with the lockfile written by run c (explicit exclusion present).
  //    g1 must pass: the install succeeds and neither the lockfile nor pnpm-workspace.yaml changes.
  //    g2 (exclusion removed from pnpm-workspace.yaml, packument still "now") is an observation only.
  const lockG = readFileSync(join(dirC, 'pnpm-lock.yaml'), 'utf8');
  const wsG = readFileSync(join(dirC, 'pnpm-workspace.yaml'), 'utf8');
  const g1 = await install('g1', dirC, TOKEN, ['--frozen-lockfile']);
  const g1Same = readFileSync(join(dirC, 'pnpm-lock.yaml'), 'utf8') === lockG
    && readFileSync(join(dirC, 'pnpm-workspace.yaml'), 'utf8') === wsG;
  record(
    'g. frozen-lockfile install with the explicit exclusion (lockfile from run c)',
    g1.ok && g1Same ? 'PASS' : 'FAIL',
    `g1: exit=${g1.status}; pnpm-lock.yaml and pnpm-workspace.yaml unchanged: ${g1Same}. Last output lines: ${tail(g1.out, 3).replace(/\n/g, ' | ')}`,
  );
  writeFileSync(join(dirC, 'pnpm-workspace.yaml'), wsG.split('\n').filter((l) => !l.includes(AGE_EXCLUDE)).join('\n'));
  const wsG2 = readFileSync(join(dirC, 'pnpm-workspace.yaml'), 'utf8');
  const g2 = await install('g2', dirC, TOKEN, ['--frozen-lockfile']);
  const g2LockChanged = readFileSync(join(dirC, 'pnpm-lock.yaml'), 'utf8') !== lockG;
  const g2WsChanged = readFileSync(join(dirC, 'pnpm-workspace.yaml'), 'utf8') !== wsG2;
  console.log(`\nOBSERVATION (not a check) g2: frozen-lockfile install after removing '${AGE_EXCLUDE}' from pnpm-workspace.yaml`);
  console.log(`exit=${g2.status}; pnpm-lock.yaml changed: ${g2LockChanged}; pnpm-workspace.yaml changed by the install: ${g2WsChanged}`);
  console.log(`output (last 12 lines):\n${tail(g2.out, 12)}`);
} catch (err) {
  record('rehearsal', 'FAIL', err.message);
} finally {
  await cleanup();
}

console.log('\n==== rehearsal summary ====');
for (const r of results) console.log(`${r.status}  ${r.id}`);
const failed = results.filter((r) => r.status !== 'PASS');
if (failed.length) {
  console.error(`\nFAIL: ${failed.length} check(s) failed`);
  process.exit(1);
}
console.log('\nPASS: publish rehearsal (local registry, no real publish)');
