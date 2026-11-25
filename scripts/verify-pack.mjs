// Pack verification: installs @ranikun-labs/react-ui the way a registry install would.
//
// 1. `pnpm pack` the package (its `prepack` builds dist/).
// 2. For each React version, create a throwaway consumer OUTSIDE the repo (os tmpdir),
//    copied from fixtures/react-ui-consumer, depending on the tarball via `file:`.
// 3. Run install, typecheck, test, build and the bundle check there.
//
// Default React versions: the products' version and a different one, so a duplicate
// React would show up. Override with VERIFY_PACK_REACT=19.2.8,19.3.1. Set
// VERIFY_PACK_KEEP=1 to keep the temp dir for inspection.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fixture = join(root, 'fixtures/react-ui-consumer');
const versions = (process.env.VERIFY_PACK_REACT ?? '19.2.8,19.3.1').split(',').map((v) => v.trim());

// Re-use the pnpm that launched this script (pnpm sets npm_execpath), else pnpm on PATH.
const pnpm = (args, cwd) => {
  const [cmd, pre] = process.env.npm_execpath
    ? [process.execPath, [process.env.npm_execpath]]
    : ['pnpm', []];
  console.log(`\n$ pnpm ${args.join(' ')}   (in ${cwd})`);
  const r = spawnSync(cmd, [...pre, ...args], { cwd, stdio: 'inherit', env: { ...process.env, CI: 'true' } });
  if (r.status !== 0) throw new Error(`pnpm ${args.join(' ')} failed in ${cwd}`);
};

const tmp = mkdtempSync(join(tmpdir(), 'react-ui-pack-'));
const results = [];
try {
  pnpm(['--filter', '@ranikun-labs/react-ui', 'pack', '--pack-destination', tmp], root);
  const tarball = readdirSync(tmp).find((f) => f.endsWith('.tgz'));
  if (!tarball) throw new Error('pnpm pack produced no tarball');

  const fixturePkg = JSON.parse(readFileSync(join(fixture, 'package.json'), 'utf8'));
  for (const version of versions) {
    const dir = join(tmp, `consumer-react-${version}`);
    for (const entry of ['src', 'scripts', 'index.html', 'tsconfig.json', 'vite.config.ts']) {
      cpSync(join(fixture, entry), join(dir, entry), { recursive: true });
    }
    const pkg = structuredClone(fixturePkg);
    pkg.name = `react-ui-pack-consumer-${version.replaceAll('.', '-')}`;
    pkg.dependencies['@ranikun-labs/react-ui'] = `file:${join(tmp, tarball)}`;
    pkg.dependencies.react = version;
    pkg.dependencies['react-dom'] = version;
    delete pkg.dependenciesMeta; // a registry-style install needs no workspace setting
    writeFileSync(join(dir, 'package.json'), `${JSON.stringify(pkg, null, 2)}\n`);
    // Standalone project: same pnpm 11 release-age exclusions as the workspace root.
    writeFileSync(
      join(dir, 'pnpm-workspace.yaml'),
      "minimumReleaseAgeExclude:\n  - '@vitejs/plugin-react@6.0.4'\n  - react-dom@19.2.8\n  - react@19.2.8\n",
    );

    pnpm(['install'], dir);
    const installed = join(dir, 'node_modules/@ranikun-labs/react-ui');
    if (existsSync(join(installed, 'node_modules'))) {
      throw new Error('installed package carries its own node_modules (React could be duplicated)');
    }
    pnpm(['run', 'typecheck'], dir);
    pnpm(['run', 'test'], dir);
    pnpm(['run', 'build'], dir);
    pnpm(['run', 'check:bundle'], dir);
    results.push(version);
  }
  console.log(`\nPASS: pack tarball ${tarball} verified with React ${results.join(', ')}`);
} finally {
  if (process.env.VERIFY_PACK_KEEP) console.log(`kept: ${tmp}`);
  else rmSync(tmp, { recursive: true, force: true });
}
