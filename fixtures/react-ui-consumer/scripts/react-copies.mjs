// Counts distinct copies of a package (react, react-dom) among the module ids in a bundle.
//
// A copy is identified by its package root directory (`.../node_modules/<name>`), resolved with
// realpath, so a symlink and its target count once, and two different paths count twice even
// when the version is the same (a second pnpm store entry, a nested node_modules, a non-pnpm
// layout). The version is only read for display. The LAST `/node_modules/<name>/` segment of an
// id is the copy it belongs to, so `node_modules/foo/node_modules/react/x.js` is its own copy.
import { readFileSync, realpathSync } from 'node:fs';
import { join } from 'node:path';

const defaultRealpath = (path) => {
  try {
    return realpathSync(path);
  } catch {
    return path; // not on disk (e.g. synthetic ids in tests): compare the path as given
  }
};

const defaultReadVersion = (root) => {
  try {
    return JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version ?? null;
  } catch {
    return null;
  }
};

/**
 * @param {string[]} ids module ids (absolute paths, as emitted by Vite's moduleIds)
 * @param {string} name package name, e.g. 'react' or 'react-dom'
 * @param {{ realpath?: (p: string) => string, readVersion?: (root: string) => string | null }} [options]
 * @returns {{ root: string, version: string | null }[]} one entry per distinct package root
 */
export function findPackageCopies(ids, name, { realpath = defaultRealpath, readVersion = defaultReadVersion } = {}) {
  const marker = `/node_modules/${name}/`;
  const copies = new Map();
  for (const id of ids) {
    const normalized = id.replace(/\\/g, '/');
    const at = normalized.lastIndexOf(marker);
    if (at === -1) continue;
    const root = realpath(normalized.slice(0, at + marker.length - 1));
    if (!copies.has(root)) copies.set(root, { root, version: readVersion(root) });
  }
  return [...copies.values()];
}
