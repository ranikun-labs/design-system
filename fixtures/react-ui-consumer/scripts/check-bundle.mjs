// Proves a consumer's production bundle contains exactly one React and one react-dom,
// and that @ranikun-labs/react-ui itself ships no React code. Run after `vite build`
// from the consumer project's directory (it reads ./dist/modules.json, emitted by the
// module-manifest plugin in vite.config.ts).
//
// Copies are identified by the package root path named in each module id, not by version or
// by the pnpm store layout (see react-copies.mjs). Real-build verification covers Vite 8 +
// pnpm; other install layouts and Rollup-style ids are covered by synthetic-id tests only.
// 0 copies FAILS: it never passes by mistake.
// CHECK_BUNDLE_MODULES=<file> reads a module list other than ./dist/modules.json (tests only).
import { readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, sep } from 'node:path';
import { findPackageCopies } from './react-copies.mjs';

const cwd = process.cwd();
const modulesPath = process.env.CHECK_BUNDLE_MODULES || join(cwd, 'dist/modules.json');
const ids = JSON.parse(readFileSync(modulesPath, 'utf8'));
const failures = [];

// 1. React copies in the bundle.
for (const name of ['react', 'react-dom']) {
  const copies = findPackageCopies(ids, name);
  const label = copies.map((c) => `${c.version ?? '?'} at ${c.root}`);
  console.log(`${name}: ${copies.length} copy -> ${label.join('; ') || '(none)'}`);
  if (copies.length !== 1) failures.push(`${name} bundled ${copies.length} times`);
}

// 2. Modules that come from the package, identified by its resolved real path.
//    (Tailwind class generation is checked separately by check-source.mjs: the Vite build CSS
//    cannot prove it, because @tailwindcss/vite also scans the bundle's module graph.)
const fromApp = createRequire(join(cwd, 'package.json'));
const packageDir = realpathSync(dirname(fromApp.resolve('@ranikun-labs/react-ui/package.json')));
const pkgIds = ids.filter((id) => id.startsWith(packageDir + sep));
console.log(`@ranikun-labs/react-ui: ${packageDir}`);
console.log(`  bundled modules: ${pkgIds.map((id) => id.slice(packageDir.length + 1)).join(', ')}`);
if (pkgIds.length === 0) failures.push('no module from @ranikun-labs/react-ui in the bundle');

// 3. The package's built entry must import React, never inline it.
const src = readFileSync(join(packageDir, 'dist/index.js'), 'utf8');
const reactImports = [...src.matchAll(/from ['"](react[^'"]*)['"]/g)].map((m) => m[1]);
console.log(`  dist React imports: ${reactImports.join(', ') || '(none)'}`);
// Markers that only exist inside React's own implementation (not in code that uses React).
if (/__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE|Symbol\.for\(["']react\.transitional\.element["']\)/.test(src)) {
  failures.push('package dist contains React implementation code');
}

if (failures.length) {
  console.error(`FAIL\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log('PASS: single React and react-dom in the bundle; package dist ships no React code');
