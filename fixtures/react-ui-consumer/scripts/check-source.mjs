// Proves `@import '@ranikun-labs/react-ui/source.css'` is what makes Tailwind generate the
// classes the package uses. Run from the consumer project's directory.
//
// Why not just inspect the Vite build CSS: @tailwindcss/vite also finds classes in the
// bundle's module graph, so the package's classes appear there even WITHOUT the
// source.css import (independent review, PR #4). This check compiles CSS with the
// Tailwind CLI instead, with automatic source detection turned off (`source(none)`),
// so the only scanned files are the ones source.css points at.
//
// - "with" input  (imports source.css): every package class must be generated.
// - "without" input (no import):        none of them may be generated (negative control).
// - Classes that appear only in the package's d.ts comments (e.g. rounded-none) must not
//   be generated: source.css scans `./dist/*.js` only.
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const cwd = process.cwd();
const outDir = join(cwd, 'dist/source-check'); // inside the project so the bare @import resolves
mkdirSync(outDir, { recursive: true });

// Token definitions mirror the product's globals.css; without them Tailwind would not
// know e.g. `rounded-card` and would emit nothing even when it scanned the class.
const tokens = `
@theme {
  --radius-inset: 12px;
  --radius-card: 16px;
}
@theme inline {
  --color-card: #ffffff;
  --color-card-foreground: #191f28;
  --color-inset: #f2f4f6;
  --color-text-secondary: #4e5968;
}
@utility type-content-title { font-size: 16px; line-height: 24px; font-weight: 600; }
@utility type-supporting { font-size: 14px; line-height: 20px; font-weight: 400; }
`;
const inputs = {
  with: `@import 'tailwindcss' source(none);\n@import '@ranikun-labs/react-ui/source.css';\n${tokens}`,
  without: `@import 'tailwindcss' source(none);\n${tokens}`,
};

const require = createRequire(join(cwd, 'package.json'));
const cli = join(dirname(require.resolve('@tailwindcss/cli/package.json')), 'dist/index.mjs');
const compile = (name) => {
  const input = join(outDir, `${name}.css`);
  const output = join(outDir, `${name}.out.css`);
  writeFileSync(input, inputs[name]);
  const r = spawnSync(process.execPath, [cli, '-i', input, '-o', output], { cwd, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`tailwind CLI failed for "${name}": ${r.error ?? r.stderr}`);
  return readFileSync(output, 'utf8');
};

// Keep in sync with the package: when a component adds Foundation classes, add them here
// (and their token definitions above). Not derived automatically from dist/.
const packageClasses = [
  'rounded-card',
  'rounded-inset',
  'bg-card',
  'bg-inset',
  'text-card-foreground',
  'text-text-secondary',
  'type-content-title',
  'type-supporting',
];
const commentOnlyClasses = ['rounded-none', 'tracking-tight']; // only in dist/index.d.ts JSDoc
const has = (css, c) => new RegExp(`\\.${c}\\s*[{:,]`).test(css);

const withCss = compile('with');
const withoutCss = compile('without');
const failures = [];

const found = packageClasses.filter((c) => has(withCss, c));
console.log(`with source.css:    ${found.length}/${packageClasses.length} package classes`);
if (found.length !== packageClasses.length) {
  failures.push(`missing with source.css: ${packageClasses.filter((c) => !has(withCss, c)).join(', ')}`);
}

const leaked = packageClasses.filter((c) => has(withoutCss, c));
console.log(`without source.css: ${leaked.length}/${packageClasses.length} package classes (must be 0)`);
if (leaked.length) failures.push(`generated without source.css (check is not isolated): ${leaked.join(', ')}`);

const fromComments = commentOnlyClasses.filter((c) => has(withCss, c));
console.log(`d.ts-comment-only classes generated: ${fromComments.length} (must be 0)`);
if (fromComments.length) failures.push(`source.css scans more than dist/*.js: ${fromComments.join(', ')}`);

if (failures.length) {
  console.error(`FAIL\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log('PASS: source.css alone makes Tailwind generate the package classes');
