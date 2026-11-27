// Pack verification: installs @ranikun-labs/react-ui the way a registry install would.
//
// 1. Check the supplied publish tarball or pack one for a standalone check.
// 2. For each React version, create a throwaway consumer OUTSIDE the repo (os tmpdir),
//    copied from fixtures/react-ui-consumer, depending on the tarball via `file:`.
// 3. Run install, typecheck, test, build, the bundle check and the Tailwind source check there.
//
// Default React versions: the products' version and a different one, so a duplicate
// React would show up. Override with VERIFY_PACK_REACT=19.2.8,19.3.1. Set
// VERIFY_PACK_KEEP=1 to keep the temp dir for inspection.
import { mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CONSUMER_CHECKS,
  pnpm,
  writeConsumer,
  writeConsumerWorkspace,
} from './lib/consumer.mjs';
import { PACKAGE_TARBALL_FILES, tarballEntries } from './lib/tarball.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fixture = join(root, 'fixtures/react-ui-consumer');
const versions = (process.env.VERIFY_PACK_REACT ?? '19.2.8,19.3.1').split(',').map((v) => v.trim());

const tmp = mkdtempSync(join(tmpdir(), 'react-ui-pack-'));
const results = [];
try {
  let tarballPath = process.argv[2] && resolve(process.argv[2]);
  if (!tarballPath) {
    pnpm(['--filter', '@ranikun-labs/react-ui', 'pack', '--pack-destination', tmp], root);
    const tarballs = readdirSync(tmp).filter((f) => f.endsWith('.tgz'));
    if (tarballs.length !== 1) throw new Error('expected exactly one tarball from pnpm pack');
    tarballPath = join(tmp, tarballs[0]);
  }

  // The published file list must be exactly this (package.json `files` plus always-included files).
  const entries = tarballEntries(tarballPath);
  const missing = PACKAGE_TARBALL_FILES.filter((f) => !entries.includes(f));
  const extra = entries.filter((f, i) => !PACKAGE_TARBALL_FILES.includes(f) || entries.indexOf(f) !== i);
  if (missing.length || extra.length) {
    throw new Error(
      `tarball contents differ. missing: [${missing.join(', ')}] extra: [${extra.join(', ')}]`,
    );
  }
  console.log(`\ntarball contents OK (${entries.length} files)`);

  for (const version of versions) {
    const dir = join(tmp, `consumer-react-${version}`);
    mkdirSync(dir, { recursive: true });
    writeConsumer({
      fixture,
      dir,
      packageSpec: `file:${tarballPath}`,
      react: version,
      name: `react-ui-pack-consumer-${version.replaceAll('.', '-')}`,
    });
    writeConsumerWorkspace(dir);

    pnpm(['install'], dir);
    for (const args of CONSUMER_CHECKS) pnpm(args, dir);
    results.push(version);
  }
  console.log(`\nPASS: pack tarball ${basename(tarballPath)} verified with React ${results.join(', ')}`);
} finally {
  if (process.env.VERIFY_PACK_KEEP) console.log(`kept: ${tmp}`);
  else rmSync(tmp, { recursive: true, force: true });
}
