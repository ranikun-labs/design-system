// Proves a consumer's production bundle contains exactly one React and one react-dom,
// and that @ranikun-labs/react-ui itself ships no React code. Run after `vite build`
// from the consumer project's directory (it reads ./dist/modules.json, emitted by the
// module-manifest plugin in vite.config.ts).
//
// pnpm only: copies are identified by the pnpm store segment
// `.pnpm/<name>@<version>.../node_modules/<name>/`. Under npm/yarn or a hoisted layout
// this finds 0 copies and FAILS (it never passes by mistake).
import { readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, sep } from 'node:path';

const cwd = process.cwd();
const ids = JSON.parse(readFileSync(join(cwd, 'dist/modules.json'), 'utf8'));
const failures = [];

// 1. React copies in the bundle.
const copiesOf = (name) =>
  new Set(
    ids
      .map((id) => id.match(new RegExp(`\\.pnpm/(${name}@[^/]+)/node_modules/${name}/`)))
      .filter(Boolean)
      .map((m) => m[1]),
  );
for (const name of ['react', 'react-dom']) {
  const copies = [...copiesOf(name)];
  console.log(`${name}: ${copies.length} copy -> ${copies.join(', ') || '(none)'}`);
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
