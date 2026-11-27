// Shared helpers for the out-of-repo consumer checks (verify-pack, rehearse-publish).
// A consumer is a throwaway project in the OS temp dir, copied from
// fixtures/react-ui-consumer, that installs @ranikun-labs/react-ui like a real product would.
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Environment for a nested pnpm: the outer `pnpm run` lifecycle variables (npm_*) are dropped,
// CI is forced on, and `env` is merged in (undefined deletes a variable). Proxy and CA variables
// are kept.
function nestedEnv(env) {
  const merged = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^npm_/i.test(k)));
  merged.CI = 'true';
  for (const [k, v] of Object.entries(env)) {
    if (v === undefined) delete merged[k];
    else merged[k] = v;
  }
  return merged;
}

// The pnpm that launched this script (npm_execpath), else pnpm on PATH.
function pnpmCommand(args) {
  return process.env.npm_execpath
    ? [process.execPath, [process.env.npm_execpath, ...args]]
    : ['pnpm', args];
}

// Synchronous. Use only when nothing else in this process must answer network requests.
export function pnpm(args, cwd, { env = {}, quiet = false, allowFail = false } = {}) {
  const [cmd, cmdArgs] = pnpmCommand(args);
  if (!quiet) console.log(`\n$ pnpm ${args.join(' ')}   (in ${cwd})`);
  const r = spawnSync(cmd, cmdArgs, {
    cwd,
    env: nestedEnv(env),
    encoding: 'utf8',
    maxBuffer: 256 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  if (!quiet) {
    if (r.stdout) process.stdout.write(r.stdout);
    if (r.stderr) process.stderr.write(r.stderr);
  }
  const out = `${r.stdout ?? ''}${r.stderr ?? ''}`;
  if (r.error) {
    if (allowFail) return { ok: false, status: null, out: r.error.message };
    throw new Error(`could not run pnpm ${args.join(' ')} in ${cwd}: ${r.error.message}`);
  }
  if (r.status !== 0 && !allowFail) {
    throw new Error(`pnpm ${args.join(' ')} failed in ${cwd} (exit ${r.status})`);
  }
  return { ok: r.status === 0, status: r.status, out };
}

// Asynchronous. Use when this process also serves HTTP (the rehearsal registry): a blocking
// spawnSync would stop the server from answering the nested pnpm, which then waits until timeout.
// Children started by pnpmAsync that are still running (so a signal handler can stop them).
export const activeChildren = new Set();

export function pnpmAsync(args, cwd, { env = {}, quiet = false, allowFail = false, timeout } = {}) {
  const [cmd, cmdArgs] = pnpmCommand(args);
  if (!quiet) console.log(`\n$ pnpm ${args.join(' ')}   (in ${cwd})`);
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, cmdArgs, { cwd, env: nestedEnv(env), stdio: ['ignore', 'pipe', 'pipe'] });
    activeChildren.add(child);
    child.on('exit', () => activeChildren.delete(child));
    let out = '';
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    let timedOut = false;
    const timer = timeout ? setTimeout(() => { timedOut = true; child.kill('SIGKILL'); }, timeout) : null;
    child.on('error', (err) => {
      clearTimeout(timer);
      if (allowFail) resolve({ ok: false, status: null, out: err.message });
      else reject(new Error(`could not run pnpm ${args.join(' ')} in ${cwd}: ${err.message}`));
    });
    child.on('close', (status) => {
      clearTimeout(timer);
      if (!quiet) process.stdout.write(out);
      if (timedOut) {
        const msg = `pnpm ${args.join(' ')} in ${cwd} killed after ${timeout} ms`;
        if (allowFail) resolve({ ok: false, status: null, out: `${msg}\n${out}` });
        else reject(new Error(msg));
        return;
      }
      if (status !== 0 && !allowFail) {
        reject(new Error(`pnpm ${args.join(' ')} failed in ${cwd} (exit ${status})`));
        return;
      }
      resolve({ ok: status === 0, status, out });
    });
  });
}

// Fixture files a consumer needs (same list for every consumer).
export const CONSUMER_ENTRIES = ['src', 'scripts', 'index.html', 'tsconfig.json', 'vite.config.ts'];

// Copy the consumer fixture into `dir` and write a standalone package.json that depends on
// the package at `packageSpec` (a `file:` path or a registry version) with the fixture's
// React pinned to `react`.
export function writeConsumer({ fixture, dir, packageSpec, react, name }) {
  for (const entry of CONSUMER_ENTRIES) {
    cpSync(join(fixture, entry), join(dir, entry), { recursive: true });
  }
  const fixturePkg = JSON.parse(readFileSync(join(fixture, 'package.json'), 'utf8'));
  const pkg = structuredClone(fixturePkg);
  pkg.name = name;
  pkg.dependencies['@ranikun-labs/react-ui'] = packageSpec;
  pkg.dependencies.react = react;
  pkg.dependencies['react-dom'] = react;
  delete pkg.dependenciesMeta; // a registry-style install needs no workspace setting
  writeFileSync(join(dir, 'package.json'), `${JSON.stringify(pkg, null, 2)}\n`);
}

// Standalone project policy, the same as the workspace root (pnpm-workspace.yaml):
// pnpm 11 build-script policy and release-age exclusions. `extraAgeExcludes` adds entries.
export function writeConsumerWorkspace(dir, extraAgeExcludes = []) {
  writeFileSync(
    join(dir, 'pnpm-workspace.yaml'),
    [
      'allowBuilds:',
      "  '@parcel/watcher': false",
      'minimumReleaseAgeExclude:',
      "  - '@vitejs/plugin-react@6.0.4'",
      '  - react-dom@19.2.8',
      '  - react@19.2.8',
      ...extraAgeExcludes.map((e) => `  - '${e}'`),
      '',
    ].join('\n'),
  );
}

// The consumer checks every product runs after install.
export const CONSUMER_CHECKS = [
  ['run', 'typecheck'],
  ['run', 'test'],
  ['run', 'build'],
  ['run', 'check:bundle'],
  ['run', 'check:source'],
];
