// Tarball helpers: list the files a `pnpm pack` produced, relative to the package root.
import { spawnSync } from 'node:child_process';

// Exact published file list (package.json `files` plus the files npm always includes).
// Any change here must be matched in packages/react-ui/package.json `files`.
export const PACKAGE_TARBALL_FILES = [
  'CHANGELOG.md',
  'LICENSE',
  'README.md',
  'dist/index.d.ts',
  'dist/index.js',
  'dist/index.js.map',
  'package.json',
  'source.css',
  'theme-bridge.css',
];

// Returns entry paths without the leading `package/` directory, sorted.
export function tarballEntries(tgzPath) {
  const r = spawnSync('tar', ['-tzf', tgzPath], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`tar -tzf failed for ${tgzPath}: ${r.stderr}`);
  return r.stdout
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.endsWith('/'))
    .map((l) => l.replace(/^package\//, ''))
    .sort();
}

// Reads one file from the tarball as text (for the packed package.json).
export function tarballFile(tgzPath, entry) {
  const r = spawnSync('tar', ['-xzOf', tgzPath, `package/${entry}`], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`tar -xzOf failed for ${entry}: ${r.stderr}`);
  return r.stdout;
}
