import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const workflow = readFileSync(new URL('../.github/workflows/react-ui-publish.yml', import.meta.url), 'utf8');
const shellBlock = (start, end) => workflow.split(start)[1].split(end)[0].replace(/^          /gm, '');
const guard = shellBlock('          tarballs=(bundle/*.tgz)\n', '          actual=$(sha256sum');
const publish = shellBlock('          # The tarball is the one verify built and whose hash matched. No lifecycle scripts run here.\n', '      - name: Post-publish check');

test('guard resolves one tarball and both publish branches pass that local file to npm', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'publish path regression '));
  try {
    mkdirSync(path.join(dir, 'bundle'));
    mkdirSync(path.join(dir, 'package'));
    writeFileSync(path.join(dir, 'package/package.json'), JSON.stringify({name: 'path-test-fixture', version: '1.0.0'}));
    execFileSync('tar', ['-czf', 'bundle/fixture.tgz', 'package'], {cwd: dir});
    const tarball = path.join(dir, 'bundle/fixture.tgz');
    const run = (script, env = {}) => spawnSync('bash', ['-c', `set -euo pipefail\n${script}`], {cwd: dir, env: {...process.env, ...env}, encoding: 'utf8'});
    const resolved = run(`shopt -s nullglob\ntarballs=(bundle/*.tgz)\n${guard}\nprintf '%s' "$tgz"`);
    assert.equal(resolved.status, 0, resolved.stderr);
    assert.equal(resolved.stdout, tarball);
    mkdirSync(path.join(dir, 'bin'));
    writeFileSync(path.join(dir, 'bin/git'), '#!/bin/sh\necho git-invoked-for-nonlocal-spec >&2\nexit 42\n');
    chmodSync(path.join(dir, 'bin/git'), 0o755);
    const relative = spawnSync('npm', ['pack', '--dry-run', '--ignore-scripts', 'bundle/fixture.tgz'], {cwd: dir, encoding: 'utf8', env: {...process.env, npm_config_cache: path.join(dir, 'cache'), npm_config_registry: 'http://127.0.0.1:1', npm_config_fetch_retries: '0', PATH: `${path.join(dir, 'bin')}:${process.env.PATH}`}});
    assert.notEqual(relative.status, 0, 'bare relative path must reproduce npm spec parsing failure');
    assert.match(relative.stderr, /git-invoked-for-nonlocal-spec/);
    const absolute = spawnSync('npm', ['pack', '--dry-run', '--ignore-scripts', tarball], {cwd: dir, encoding: 'utf8', env: {...process.env, npm_config_cache: path.join(dir, 'cache')}});
    assert.equal(absolute.status, 0, absolute.stderr);
    for (const dry of ['true', 'false']) {
      const result = run(`npm() { printf '%s\\n' "$@"; }\n${publish}`, {TGZ: tarball, DRY_RUN: dry});
      assert.equal(result.status, 0, result.stderr);
      assert.deepEqual(result.stdout.trim().split('\n'), ['publish', tarball, ...(dry === 'true' ? ['--dry-run'] : []), '--ignore-scripts', '--registry', 'https://npm.pkg.github.com']);
    }
    rmSync(tarball);
    assert.notEqual(run(`shopt -s nullglob\ntarballs=(bundle/*.tgz)\n${guard}`).status, 0, 'missing tarball fails closed');
    writeFileSync(tarball, 'one');
    writeFileSync(path.join(dir, 'bundle/another.tgz'), 'two');
    assert.notEqual(run(`shopt -s nullglob\ntarballs=(bundle/*.tgz)\n${guard}`).status, 0, 'multiple tarballs fail closed');
  } finally { rmSync(dir, {recursive: true, force: true}); }
});
