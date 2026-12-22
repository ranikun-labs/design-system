// Chromium에서 로딩 중 Button의 클릭·Enter·Space가 다른 요소를 실행하지 않는지 확인한다.
//
//   pnpm --filter @ranikun-labs/react-ui build && node scripts/react-ui-loading-click.mjs [--dist <다른 버전의 dist 폴더>]
//
// 같은 자리의 보통 버튼도 함께 눌러, 검사 자체가 반응을 잡아내는지 확인한다(대조군).
// playwright가 없으면 통과로 치지 않고 exit 2(NOT_RUN). CI에는 연결되어 있지 않다. 종료 코드: 0 통과 | 1 실패 | 2 실행하지 못함.
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = join(root, 'packages/react-ui');
const fixture = join(root, 'fixtures/react-ui-consumer');

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.error('NOT_RUN: playwright를 찾지 못했습니다.');
  process.exit(2);
}

const distArg = process.argv.indexOf('--dist');
const dist = resolve(distArg > 0 ? process.argv[distArg + 1] : join(pkgDir, 'dist'));
const tmp = mkdtempSync(join(pkgDir, 'node_modules/.loading-click-'));
const cssInput = join(fixture, `node_modules/.loading-click-${process.pid}.css`);

const APP = `
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { Button } from './dist/index.js';
const log = (name) => () => { window.LOG.push(name); };
const scenes = {
  card: (b) => <div onClick={log('card')} style={{ padding: 20 }}>{b}</div>,
  link: (b) => <a href="#moved" style={{ display: 'block', padding: 20 }}>{b}</a>,
  overlap: (b) => (
    <div style={{ position: 'relative', height: 60 }}>
      <button onClick={log('behind')} style={{ position: 'absolute', inset: 0 }}>삭제</button>
      {React.cloneElement(b, { style: { position: 'absolute', left: 20, top: 8 } })}
    </div>
  ),
  outside: (b) => (
    <div onClick={(e) => { if (e.target === e.currentTarget) log('closed')(); }} style={{ padding: 20 }}>{b}</div>
  ),
  form: (b) => <form onSubmit={(e) => { e.preventDefault(); log('submit')(); }}><input id="field" />{b}</form>,
};
const q = new URLSearchParams(window.QUERY);
window.LOG = [];
createRoot(document.getElementById('root')).render(
  scenes[q.get('scene')](
    <Button id="t" type="submit" variant={q.get('variant') ?? 'primary'} loading={q.get('loading') === '1'} onClick={log('button')}>저장</Button>,
  ),
);
`;

const results = [];
const check = (name, actual, ok) => results.push({ name, actual, ok: Boolean(ok) });
let browser;
try {
  cpSync(dist, join(tmp, 'dist'), { recursive: true });
  // esbuild는 tsup이 이미 쓰는 것을 그대로 쓴다(새 의존성 없음).
  const esbuild = createRequire(createRequire(join(pkgDir, 'package.json')).resolve('tsup'))('esbuild');
  const js = esbuild.buildSync({
    stdin: { contents: APP, resolveDir: tmp, loader: 'jsx' },
    bundle: true, write: false, jsx: 'automatic', format: 'iife', define: { 'process.env.NODE_ENV': '"production"' },
  }).outputFiles[0].text;
  writeFileSync(
    cssInput,
    `@import 'tailwindcss' source(none);\n@source "${join(tmp, 'dist')}/*.js";\n@import "${join(pkgDir, 'theme-bridge.css')}";\n@import "${join(root, 'themes/theme.finance.light.css')}";\n`,
  );
  const cli = join(dirname(createRequire(join(fixture, 'package.json')).resolve('@tailwindcss/cli/package.json')), 'dist/index.mjs');
  const r = spawnSync(process.execPath, [cli, '-i', cssInput, '-o', join(tmp, 'out.css')], { cwd: fixture, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`tailwind CLI: ${r.stderr}`);
  const css = readFileSync(join(tmp, 'out.css'), 'utf8');

  browser = await chromium.launch();
  const open = async (query, touch = false) => {
    const context = await browser.newContext({ hasTouch: touch, viewport: { width: 393, height: 400 } });
    const page = await context.newPage();
    await page.setContent(`<!doctype html><html lang="ko" data-product="finance" data-mode="light"><style>${css}</style><body><div id="root"></div></body></html>`);
    await page.evaluate((v) => { window.QUERY = v; }, query);
    await page.addScriptTag({ content: js });
    await page.waitForSelector('#t');
    return page;
  };
  const log = (page) => page.evaluate(() => [...window.LOG, ...(location.hash === '#moved' ? ['moved'] : [])].join(',') || '없음');

  for (const scene of ['card', 'link', 'overlap', 'outside', 'form']) {
    for (const input of ['mouse', 'touch', 'Enter', 'Space']) {
      for (const loading of [1, 0]) {
        const page = await open(`scene=${scene}&loading=${loading}`, input === 'touch');
        const box = await page.locator('#t').boundingBox();
        const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
        if (input === 'mouse') await page.mouse.click(x, y);
        else if (input === 'touch') await page.touchscreen.tap(x, y);
        else {
          await page.locator('#t').focus();
          await page.keyboard.press(input);
        }
        await page.waitForTimeout(50);
        const got = await log(page);
        if (loading) {
          check(`${scene} · ${input} · 로딩: 아무것도 실행되지 않음`, got, got === '없음');
          const focused = await page.evaluate(() => document.activeElement?.id);
          check(`${scene} · ${input} · 로딩: 초점이 버튼에 있음`, focused, focused === 't');
        } else check(`${scene} · ${input} · 보통 버튼(대조군): 반응함`, got, got.includes('button'));
        await page.context().close();
      }
    }
  }
  {
    const page = await open('scene=form&loading=1');
    await page.locator('#field').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(50);
    const got = await log(page);
    check('form · 입력칸에서 Enter · 로딩: 제출 0회', got, got === '없음');
    await page.context().close();
  }
  for (const variant of ['primary', 'subtle', 'secondary', 'ghost', 'destructive', 'text-neutral', 'danger-text']) {
    for (const loading of [1, 0]) {
      const page = await open(`scene=card&loading=${loading}&variant=${variant}`);
      const look = () => page.locator('#t').evaluate((el) => { const s = getComputedStyle(el); return `${s.color} ${s.backgroundColor} ${s.filter} ${s.opacity}`; });
      const before = await look();
      const box = await page.locator('#t').boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.waitForTimeout(180);
      const same = before === (await look());
      check(`${variant} hover · ${loading ? '로딩: 모양 그대로' : '보통 버튼(대조군): 모양 바뀜'}`, same ? '그대로' : '바뀜', loading ? same : !same);
      await page.context().close();
    }
  }
} finally {
  await browser?.close();
  rmSync(tmp, { recursive: true, force: true });
  rmSync(cssInput, { force: true });
}

for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.name}: ${r.actual}`);
const failed = results.filter((r) => !r.ok).length;
console.log(`loading click: ${results.length - failed}/${results.length} 통과`);
process.exit(failed ? 1 : 0);
