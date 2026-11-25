// Proves the consumer's production bundle contains exactly one React and one react-dom,
// and that the package itself ships no React code. Run after `vite build`.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const ids = JSON.parse(readFileSync(join(here, '../dist/modules.json'), 'utf8'));

// pnpm store path segment, e.g. ".pnpm/react@19.2.8/node_modules/react/"
const copiesOf = (name) =>
  new Set(
    ids
      .map((id) => id.match(new RegExp(`\\.pnpm/(${name}@[^/]+)/node_modules/${name}/`)))
      .filter(Boolean)
      .map((m) => m[1]),
  );

const failures = [];
for (const name of ['react', 'react-dom']) {
  const copies = [...copiesOf(name)];
  console.log(`${name}: ${copies.length} copy -> ${copies.join(', ') || '(none)'}`);
  if (copies.length !== 1) failures.push(`${name} bundled ${copies.length} times`);
}

const pkgIds = ids.filter((id) => id.includes('@ranikun-labs') || id.includes('/packages/react-ui/'));
console.log(`@ranikun-labs/react-ui modules: ${pkgIds.length}`);
const pkgReact = pkgIds.filter((id) => /node_modules\/react(-dom)?\//.test(id.split('react-ui')[1] ?? ''));
if (pkgReact.length) failures.push(`package path contains React: ${pkgReact.join(', ')}`);

// The package's built entry must only import React, never inline it.
const require = createRequire(join(here, '../package.json'));
const entry = join(dirname(require.resolve('@ranikun-labs/react-ui/package.json')), 'dist/index.js');
const src = readFileSync(entry, 'utf8');
const reactImports = [...src.matchAll(/from ['"](react[^'"]*)['"]/g)].map((m) => m[1]);
console.log(`package dist imports: ${reactImports.join(', ')}`);
if (/__CLIENT_INTERNALS|react\.transitional\.element|useSyncExternalStore/.test(src)) {
  failures.push('package dist contains React implementation code');
}

if (failures.length) {
  console.error(`FAIL\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log('PASS: single React and react-dom in the bundle; package dist ships no React code');
