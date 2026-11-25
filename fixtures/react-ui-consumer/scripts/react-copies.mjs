// Counts distinct copies of a package (react, react-dom) among the module ids in a bundle.
//
// A copy is identified by the package root path that its module id names (`.../node_modules/<name>`).
// Two different id roots are two module instances, even if they point at the same disk directory
// (e.g. bundled through a symlink with preserveSymlinks: true). So identity does NOT use realpath.
// The version is read from the root's package.json for display only.
//
// The LAST `/node_modules/<name>/` segment of an id is the copy it belongs to, so
// `node_modules/foo/node_modules/react/x.js` is its own copy.
//
// Ids are normalized first, because bundlers emit variants of the same file:
// - a leading NUL (`\0`, Rollup virtual module prefix, e.g. for CJS interop),
// - a query suffix (`?commonjs-module`, `?commonjs-proxy`, ...),
// - a Vite dev `/@fs` prefix (`/@fs/abs/...` is the same file as `/abs/...`).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const defaultReadVersion = (root) => {
  try {
    return JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version ?? null;
  } catch {
    return null;
  }
};

/** Normalizes one module id to a plain absolute-looking path (see the header). */
export function normalizeId(id) {
  let s = id.replace(/\\/g, '/');
  if (s.startsWith('\0')) s = s.slice(1);
  const query = s.indexOf('?');
  if (query !== -1) s = s.slice(0, query);
  if (s.startsWith('/@fs/')) s = s.slice('/@fs'.length);
  return s;
}

/**
 * @param {string[]} ids module ids as emitted by the bundler (see normalizeId)
 * @param {string} name package name, e.g. 'react' or 'react-dom'
 * @param {{ readVersion?: (root: string) => string | null }} [options]
 * @returns {{ root: string, version: string | null }[]} one entry per distinct package root path
 */
export function findPackageCopies(ids, name, { readVersion = defaultReadVersion } = {}) {
  const marker = `/node_modules/${name}/`;
  const copies = new Map();
  for (const id of ids) {
    const normalized = normalizeId(id);
    const at = normalized.lastIndexOf(marker);
    if (at === -1) continue;
    const root = normalized.slice(0, at + marker.length - 1);
    if (!copies.has(root)) copies.set(root, { root, version: readVersion(root) });
  }
  return [...copies.values()];
}
