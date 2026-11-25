// Regression tests for react-copies.mjs and check-bundle.mjs (node:test, no dependencies).
// Run: pnpm --filter react-ui-consumer test:scripts
//
// The cases that matter are the ones the old `.pnpm/<name@version>` regex got wrong:
// the same pnpm key under two store roots, and nested/hoisted copies without `.pnpm`.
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
const noFs = { readVersion: () => null }; // pure: ids only, no disk

describe('findPackageCopies (pure)', () => {
  it('counts many module ids under one root as one copy', () => {
    const root = '/w/node_modules/.pnpm/react@19.2.8/node_modules/react';
    const ids = [
      `${root}/index.js`,
      `${root}/cjs/react.development.js`,
      `${root}/jsx-runtime.js`,
      `${root}/package.json`,
    ];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 1);
  });

  it('does not count react-dom ids as react, and counts react-dom once', () => {
    const dom = '/w/node_modules/.pnpm/react-dom@19.2.8_react@19.2.8/node_modules/react-dom';
    const ids = [`${dom}/client.js`, `${dom}/cjs/react-dom-client.development.js`];
    assert.equal(findPackageCopies(ids, 'react-dom', noFs).length, 1);
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 0);
  });

  it('counts the same pnpm key (react@19.2.8) under two different store roots as 2 copies', () => {
    const ids = [
      '/a/node_modules/.pnpm/react@19.2.8/node_modules/react/index.js',
      '/b/node_modules/.pnpm/react@19.2.8/node_modules/react/index.js',
    ];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 2);
  });

  it('counts a nested node_modules/react next to a hoisted one (no .pnpm) as 2 copies', () => {
    const ids = [
      '/app/node_modules/some-pkg/node_modules/react/index.js',
      '/app/node_modules/react/index.js',
    ];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 2);
  });

  it('counts different versions as 2 copies', () => {
    const ids = [
      '/w/node_modules/.pnpm/react@19.2.8/node_modules/react/index.js',
      '/w/node_modules/.pnpm/react@19.3.1/node_modules/react/index.js',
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

  it('counts Rollup virtual ids (NUL prefix, query suffix) of the same file as 1 copy', () => {
    const ids = [
      '/app/node_modules/react/index.js',
      '\0/app/node_modules/react/index.js?commonjs-module',
      '\0/app/node_modules/react/cjs/react.development.js?commonjs-proxy',
      '/app/node_modules/react/cjs/react.development.js',
    ];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 1);
  });

  it('counts a Vite /@fs prefixed id and the plain absolute id as 1 copy', () => {
    const ids = ['/@fs/abs/node_modules/react/index.js', '/abs/node_modules/react/index.js'];
    assert.equal(findPackageCopies(ids, 'react', noFs).length, 1);
  });

  it('reports the version from the root package.json for display', () => {
    const root = '/w/node_modules/.pnpm/react@19.2.8/node_modules/react';
    const [copy] = findPackageCopies([`${root}/index.js`], 'react', {
      readVersion: (r) => (r === root ? '19.2.8' : null),
    });
    assert.deepEqual(copy, { root, version: '19.2.8' });
  });
});

describe('findPackageCopies (real filesystem)', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'react-copies-'));
  after(() => rmSync(tmp, { recursive: true, force: true }));

  const makeReact = (dir) => {
    const root = join(dir, 'node_modules', 'react');
    mkdirSync(root, { recursive: true });
    writeFileSync(join(root, 'package.json'), JSON.stringify({ name: 'react', version: '19.2.8' }));
    writeFileSync(join(root, 'index.js'), 'module.exports = {};\n');
    return root;
  };

  it('two real dirs with the same version count as 2 copies, with the version shown', () => {
    const a = makeReact(join(tmp, 'a'));
    const b = makeReact(join(tmp, 'b'));
    const copies = findPackageCopies([join(a, 'index.js'), join(b, 'index.js')], 'react');
    assert.equal(copies.length, 2);
    assert.deepEqual(copies.map((c) => c.version), ['19.2.8', '19.2.8']);
  });

  it('two different id roots that are symlinks to one directory count as 2 (preserveSymlinks)', () => {
    const a = makeReact(join(tmp, 'sym'));
    const linkDir = join(tmp, 'linked', 'node_modules');
    mkdirSync(linkDir, { recursive: true });
    symlinkSync(a, join(linkDir, 'react'), 'dir');
    // Both id roots are bundled as separate module instances, so this is a real duplicate.
    const ids = [join(a, 'index.js'), join(linkDir, 'react', 'index.js')];
    assert.equal(findPackageCopies(ids, 'react').length, 2);
  });

  it('the same id root listed many times is 1 copy', () => {
    const a = makeReact(join(tmp, 'same'));
    const ids = [join(a, 'index.js'), join(a, 'package.json')];
    assert.equal(findPackageCopies(ids, 'react').length, 1);
  });
});

describe('check-bundle.mjs (end to end)', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'check-bundle-'));
  after(() => rmSync(tmp, { recursive: true, force: true }));

  it('fails with exit 1 when react is bundled from the same pnpm key under two store roots', () => {
    const modules = join(tmp, 'modules.json');
    writeFileSync(
      modules,
      JSON.stringify([
        '/a/node_modules/.pnpm/react@19.2.8/node_modules/react/index.js',
        '/b/node_modules/.pnpm/react@19.2.8/node_modules/react/index.js',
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
