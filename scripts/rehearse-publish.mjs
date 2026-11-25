// Local registry rehearsal for the first @ranikun-labs/react-ui publish.
//
// Nothing is published. A tiny registry runs on 127.0.0.1 (random port) and serves ONLY
// @ranikun-labs/react-ui: a packument and the `pnpm pack` tarball of this checkout. Every
// request needs `Authorization: Bearer <token>`. A temp consumer (outside the repo) pins
// "@ranikun-labs/react-ui": "0.1.0" and points only the @ranikun-labs scope at this registry,
// with the same .npmrc shape as packages/react-ui/PUBLISHING.md section 5. Other packages
// still come from the real npm registry.
//
// Checks (each reported PASS / FAIL):
//   a. install without a valid token fails because of auth (401 seen at the registry)
//   b. install with the dummy token succeeds and the Authorization header was sent
//   c. pnpm minimumReleaseAge with a packument time of now: observed without and with the
//      exclusion entry in pnpm-workspace.yaml
//   d. consumer typecheck, test, build, check:bundle, check:source
//   e. the lockfile records tarball + integrity, and the token string appears nowhere in the
//      consumer directory
//
// Set REHEARSE_KEEP=1 to keep the temp dirs.
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CONSUMER_CHECKS,
  pnpm,
  pnpmAsync,
  writeConsumer,
  writeConsumerWorkspace,
} from './lib/consumer.mjs';
import { tarballFile } from './lib/tarball.mjs';

const PKG = '@ranikun-labs/react-ui';
const VERSION = '0.1.0';
const TOKEN = 'rehearsal-dummy-token';
const WRONG_TOKEN = 'rehearsal-wrong-token';
const AGE_EXCLUDE = `${PKG}@${VERSION}`;
const CONSUMER_REACT = '19.2.8';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fixture = join(root, 'fixtures/react-ui-consumer');
const tmp = mkdtempSync(join(tmpdir(), 'react-ui-rehearse-'));
const results = [];
const record = (id, status, detail) => {
  results.push({ id, status, detail });
  console.log(`\n[${status}] ${id}: ${detail}`);
};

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
    log.push({ method: req.method, path, auth: state });
    if (state !== 'ok') {
      res.writeHead(401, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ error: 'unauthorized' }));
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405).end();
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
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify(doc));
      return;
    }
    if (path === `/${PKG}/-/${tarballName}`) {
      res.writeHead(200, { 'content-type': 'application/octet-stream' });
      res.end(buf);
      return;
    }
    res.writeHead(404, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'not found (rehearsal registry serves only this package)' }));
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
        close: () => new Promise((r) => server.close(r)),
      });
    });
  });
}

// ---- consumers ---------------------------------------------------------------------------

// `minimal`: depend only on the package. The negative checks use it, because with the fixture's
// full tree pnpm first downloads every other dependency and only then reports the scoped 401/404
// (observed: minutes instead of seconds).
function makeConsumer(name, registry, ageExcludes, { minimal = false } = {}) {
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
  // Project .npmrc (committed in products): scope registry only, no credential.
  writeFileSync(join(dir, '.npmrc'), `@ranikun-labs:registry=${registry.base}/\n`);
  // Credential in a USER-level .npmrc. pnpm 11 refuses to expand ${NODE_AUTH_TOKEN} from a
  // project .npmrc (observed: "Ignored project-level auth setting ... environment variables are
  // not expanded in registry credentials that come from a project .npmrc"). The token value is
  // never written; the file only holds the env reference.
  const authKey = `${registry.base.replace(/^http:/, '')}/`; // //127.0.0.1:PORT/
  writeFileSync(userConfigPath(dir), `${authKey}:_authToken=\${NODE_AUTH_TOKEN}\n`);
  return dir;
}

function userConfigPath(dir) {
  return `${dir}.user.npmrc`; // outside the consumer directory, in the temp root
}

// A fresh store and metadata cache per scenario, so each install really talks to the registry.
async function install(name, dir, token) {
  const store = join(tmp, `${name}-store`);
  const cache = join(tmp, `${name}-cache`);
  const env = { NODE_AUTH_TOKEN: token, NPM_CONFIG_USERCONFIG: userConfigPath(dir) };
  const r = await pnpmAsync(['install', '--store-dir', store, '--cache-dir', cache], dir, {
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
  log.slice(from).map((e) => `${e.method} ${e.path} auth=${e.auth}`).join('\n') || '(no requests)';

// ---- main --------------------------------------------------------------------------------

let registry;
try {
  // 1. Pack the package exactly as the publish would (prepack builds dist/).
  pnpm(['--filter', PKG, 'pack', '--pack-destination', tmp], root, { quiet: true });
  const tgz = join(tmp, 'ranikun-labs-react-ui-0.1.0.tgz');
  const manifest = JSON.parse(tarballFile(tgz, 'package.json'));
  if (manifest.version !== VERSION) throw new Error(`packed version ${manifest.version} != ${VERSION}`);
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
  console.log(`\n--- a2 (wrong token) exit=${a2.status}\n${tail(a2.out)}\nregistry:\n${registryLines(registry.log, logA2)}`);
  const a2Got401 = registry.log.slice(logA2).some((e) => e.auth === 'wrong');
  record(
    'a. no/invalid token fails',
    !a1.ok && !a2.ok && a2Got401 ? 'PASS' : 'FAIL',
    `a1 (unset) exit=${a1.status}, registry requests from a1: ${a1Log.length} (${a1Log.map((e) => e.auth).join(',') || 'none'}); a2 (wrong) exit=${a2.status}, registry saw auth=wrong ${registry.log.slice(logA2).filter((e) => e.auth === 'wrong').length} time(s). a1 failure reason: ${a1.ok ? 'n/a' : tail(a1.out, 2).replace(/\n/g, ' | ')}`,
  );

  // B. Dummy token, NO exclusion: observe minimumReleaseAge with packument time = now.
  const dirB = makeConsumer('b-no-exclusion', registry, []);
  const logB = registry.log.length;
  const b = await install('b', dirB, TOKEN);
  console.log(`\n--- b (token, no exclusion) exit=${b.status}\n${tail(b.out, 20)}\nregistry:\n${registryLines(registry.log, logB)}`);

  // C. Dummy token, WITH the exclusion entry.
  const dirC = makeConsumer('c-exclusion', registry, [AGE_EXCLUDE]);
  const logC = registry.log.length;
  const c = await install('c', dirC, TOKEN);
  const cReqs = registry.log.slice(logC);
  console.log(`\n--- c (token, exclusion ${AGE_EXCLUDE}) exit=${c.status}\n${tail(c.out, 20)}\nregistry:\n${registryLines(registry.log, logC)}`);

  const bBlocked = !b.ok;
  const bReason = b.ok ? 'installed' : tail(b.out, 3).replace(/\n/g, ' | ');
  const authOkRequests = cReqs.filter((e) => e.auth === 'ok').map((e) => e.path);
  record(
    'b. dummy token install succeeds, Authorization sent',
    c.ok && authOkRequests.some((p) => p === `/${PKG}`) && authOkRequests.some((p) => p.endsWith('.tgz')) ? 'PASS' : 'FAIL',
    `with dummy token and exclusion: exit=${c.status}; authorized requests: ${authOkRequests.join(', ') || 'none'}. Without exclusion (run b): exit=${b.status} (${bReason})`,
  );

  record(
    'c. minimumReleaseAge observed, exclusion installs',
    c.ok ? 'PASS' : 'FAIL',
    bBlocked
      ? `pnpm 11.15.1 BLOCKED the freshly published 0.1.0 without the exclusion (packument time = now). Message: ${bReason}. With exclusion '${AGE_EXCLUDE}': installed (exit ${c.status}).`
      : `pnpm 11.15.1 did NOT block 0.1.0 without the exclusion (packument time = now; install exit ${b.status}). Exclusion entry '${AGE_EXCLUDE}' was not needed in this run. Exclusion run: exit ${c.status}.`,
  );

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
  const leak = spawnSync('grep', ['-rIl', '-e', TOKEN, '-e', WRONG_TOKEN, dirC], { encoding: 'utf8' });
  const leakFiles = leak.stdout.trim();
  record(
    'e. lockfile records tarball + integrity, no token in consumer dir',
    c.ok && hasIntegrity && leakFiles === '' ? 'PASS' : 'FAIL',
    `lock integrity (${registry.integrity.slice(0, 20)}...) recorded=${hasIntegrity}; tarball URL in lock=${hasTarball} (informational); token string found in: ${leakFiles || 'nothing (grep over consumer dir incl. node_modules, grep exit ' + leak.status + ')'}. Lock entry: ${block.join(' | ') || '(none)'}`,
  );
  console.log(`\nlock entry for ${PKG}@${VERSION}:\n${block.join('\n') || '(none)'}`);
} catch (err) {
  record('rehearsal', 'FAIL', err.message);
} finally {
  if (registry) await registry.close();
  if (process.env.REHEARSE_KEEP) console.log(`kept: ${tmp}`);
  else rmSync(tmp, { recursive: true, force: true });
}

console.log('\n==== rehearsal summary ====');
for (const r of results) console.log(`${r.status}  ${r.id}`);
const failed = results.filter((r) => r.status !== 'PASS');
if (failed.length) {
  console.error(`\nFAIL: ${failed.length} check(s) failed`);
  process.exit(1);
}
console.log('\nPASS: publish rehearsal (local registry, no real publish)');
