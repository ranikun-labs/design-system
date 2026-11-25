// Regression tests for react-copies.mjs and check-bundle.mjs (node:test, no dependencies).
// Run: pnpm --filter react-ui-consumer test:scripts
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, after } from 'node:test';
import assert from 'node:assert/strict';
import { findPackageCopies } from './react-copies.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const consumerDir = join(here, '..');
const noFs = { realpath: (p) => p, readVersion: () => null }; // pure: ids only, no disk

const pnpmReact = (suffix = '') => `/w/node_modules/.pnpm/react@19.2.8${suffix}/node_modules/react`;

describe('findPackageCopies (pure)', () => {
  it('counts many module ids under one pnpm root as one copy', () => {
    const ids = [
      `${pnpmReact()}/index.js`,
      `${pnpmReact()}/cjs/react.development.js`,
      `${pnpmReact()}/jsx-runtime.js`,
      `${pnpmReact()}/package.json`,
    ];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 1);
  });

  it('does not count react-dom ids as react, and counts react-dom once', () => {
    const ids = [
      `/w/node_modules/.pnpm/react-dom@19.2.8_react@19.2.8/node_modules/react-dom/client.js`,
      `/w/node_modules/.pnpm/react-dom@19.2.8_react@19.2.8/node_modules/react-dom/cjs/react-dom-client.development.js`,
      `${pnpmReact()}/index.js`,
    ];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 1);
    assert.equal(findPackageCopies(ids, 'react-dom', noFs).length, 1);
    assert.equal(findPackageCopies([ids[0]], 'react', noFs).length, 0);
  });

  it('detects the same version at two different pnpm paths as 2 copies', () => {
    const ids = [`${pnpmReact()}/index.js`, `${pnpmReact('_foo')}/index.js`];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 2);
  });

  it('detects the same pnpm key (react@19.2.8) under two different store roots as 2 copies', () => {
    const ids = [
      '/a/node_modules/.pnpm/react@19.2.8/node_modules/react/index.js',
      '/b/node_modules/.pnpm/react@19.2.8/node_modules/react/index.js',
    ];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 2);
  });

  it('detects a nested node_modules/react next to a hoisted one (no .pnpm) as 2 copies', () => {
    const ids = [
      '/app/node_modules/some-pkg/node_modules/react/index.js',
      '/app/node_modules/react/index.js',
    ];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 2);
  });

  it('counts different versions as 2 copies', () => {
    const ids = [
      `/w/node_modules/.pnpm/react@19.2.8/node_modules/react/index.js`,
      `/w/node_modules/.pnpm/react@19.3.1/node_modules/react/index.js`,
    ];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 2);
  });

  it('counts a nested copy under another react copy as its own copy (last segment wins)', () => {
    const ids = [
      '/app/node_modules/react/index.js',
      '/app/node_modules/react/node_modules/react/index.js',
    ];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 2);
  });

  it('returns 0 when there is no copy', () => {
    assert.equal(findPackageCopies(['/app/src/main.tsx'], 'react', noFs).length, 0);
    assert.equal(findPackageCopies([], 'react', noFs).length, 0);
  });

  it('reports the version from the root package.json for display', () => {
    const ids = [`${pnpmReact()}/index.js`];
    const [copy] = findPackageCopies(ids, 'react', {
      realpath: (p) => p,
      readVersion: (root) => (root === pnpmReact() ? '19.2.8' : null),
    });
    assert.deepEqual(copy, { root: pnpmReact(), version: '19.2.8' });
  });
});

describe('findPackageCopies (real filesystem, realpath)', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'react-copies-'));
  after(() => rmSync(tmp, { recursive: true, force: true }));

  const makeReact = (dir) => {
    const root = join(dir, 'node_modules', 'react');
    mkdirSync(root, { recursive: true });
    writeFileSync(join(root, 'package.json'), JSON.stringify({ name: 'react', version: '19.2.8' }));
    writeFileSync(join(root, 'index.js'), 'module.exports = {};\n');
    return root;
  };

  it('counts a symlink and its target as one copy, and two real dirs as two', () => {
    const a = makeReact(join(tmp, 'a'));
    const b = makeReact(join(tmp, 'b'));
    // A third path that is a symlink to a's package root.
    const linkDir = join(tmp, 'c', 'node_modules');
    mkdirSync(linkDir, { recursive: true });
    symlinkSync(a, join(linkDir, 'react'), 'dir');

    const linkedIds = [join(linkDir, 'react', 'index.js'), join(a, 'index.js')];
    assert.equal(findPackageCopies(linkedIds, 'react').length, 1, 'symlink + target = 1');

    const ids = [join(a, 'index.js'), join(linkDir, 'react', 'index.js'), join(b, 'index.js')];
    const copies = findPackageCopies(ids, 'react');
    assert.equal(copies.length, 2, 'two real react dirs = 2');
    assert.deepEqual(copies.map((c) => c.version), ['19.2.8', '19.2.8']);
  });
});

describe('check-bundle.mjs (end to end)', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'check-bundle-'));
  after(() => rmSync(tmp, { recursive: true, force: true }));

  it('fails with exit 1 when react is bundled from two same-version roots', () => {
    const modules = join(tmp, 'modules.json');
    writeFileSync(
      modules,
      JSON.stringify([
        '/w/node_modules/.pnpm/react@19.2.8/node_modules/react/index.js',
        '/w/node_modules/.pnpm/react@19.2.8_x/node_modules/react/index.js',
      ]),
    );
    const r = spawnSync(process.execPath, [join(here, 'check-bundle.mjs')], {
      cwd: consumerDir,
      env: { ...process.env, CHECK_BUNDLE_MODULES: modules },
      encoding: 'utf8',
    });
    assert.equal(r.status, 1, r.stdout + r.stderr);
    assert.match(r.stderr, /react bundled 2 times/);
  });
});
