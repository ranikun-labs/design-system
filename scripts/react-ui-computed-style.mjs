// Chromium에서 react-ui의 실제 적용값(computed style)과 눌리는 영역을 잰다. 공식 Theme 4종을 대상으로 한다.
//
//   pnpm --filter @ranikun-labs/react-ui build && node scripts/react-ui-computed-style.mjs
//   node scripts/react-ui-computed-style.mjs --dist <다른 버전의 dist 폴더>   # 변경 전 값 비교용
//
// playwright는 이 저장소의 의존성이 아니다. 전역 설치(NODE_PATH)에서 찾고, 없으면 통과로 치지 않고 exit 2(NOT_RUN)로 끝낸다.
// CI에는 연결되어 있지 않다. 종료 코드: 0 모두 통과 | 1 실패 있음 | 2 실행하지 못함.
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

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
// react·clsx 해석이 되도록 패키지 폴더 안의 임시 폴더로 복사한다. 끝나면 지운다.
const tmp = mkdtempSync(join(pkgDir, 'node_modules/.computed-style-'));

const luminance = (c) => {
  const [r, g, b] = c.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const rgb = (s) => s.match(/[\d.]+/g).map(Number);
const FILLED = ['primary', 'subtle', 'secondary', 'destructive'];
const TEXT = ['ghost', 'text-neutral', 'danger-text'];
const LONG = '이 판단을 기록으로 남기고 다음 검토 일정도 함께 정하기';
const VERY_LONG = `${LONG} ${LONG} ${LONG}`;
const WIDE_DIALOGS = {
  'wide-long-confirm': { cancelLabel: '취소', confirmLabel: VERY_LONG },
  'wide-both-long': { cancelLabel: VERY_LONG, confirmLabel: VERY_LONG },
  'wide-single': { cancelLabel: VERY_LONG },
  'wide-short': { cancelLabel: '취소', confirmLabel: '저장' },
};
const SURFACES = ['bg-page', 'surface-card', 'surface-inset', 'surface-overlay'];

function compileCss() {
  const input = join(fixture, `node_modules/.computed-style-${process.pid}.css`);
  const output = join(tmp, 'out.css');
  writeFileSync(
    input,
    `@import 'tailwindcss' source(none);\n@source "${join(tmp, 'dist')}/*.js";\n` +
      `@import "${join(pkgDir, 'theme-bridge.css')}";\n` +
      ['finance', 'carelog'].flatMap((p) => ['light', 'dark'].map((m) => `@import "${join(root, `themes/theme.${p}.${m}.css`)}";\n`)).join(''),
  );
  const cli = join(dirname(createRequire(join(fixture, 'package.json')).resolve('@tailwindcss/cli/package.json')), 'dist/index.mjs');
  const r = spawnSync(process.execPath, [cli, '-i', input, '-o', output], { cwd: fixture, encoding: 'utf8' });
  rmSync(input, { force: true });
  if (r.status !== 0) throw new Error(`tailwind CLI: ${r.stderr}`);
  return readFileSync(output, 'utf8');
}

async function renderBody() {
  const req = createRequire(join(pkgDir, 'package.json'));
  const React = req('react');
  const { renderToStaticMarkup } = req('react-dom/server');
  const ui = await import(pathToFileURL(join(tmp, 'dist/index.js')).href);
  const h = React.createElement;
  const { Button, Card, CardContent, CardFooter, CardHeader, Dialog, Input, StateView } = ui;
  const row = (...c) => h('div', { style: { display: 'flex', gap: 8, padding: 12 } }, ...c);
  return renderToStaticMarkup(
    h('main', { style: { width: 393 } },
      row(h(Button, { id: 'md' }, '저장하기'), h(Button, { id: 'md-loading', loading: true }, '저장하기')),
      row(h(Button, { id: 'sm', size: 'sm' }, '저장'), h(Button, { id: 'sm-loading', size: 'sm', loading: true }, '저장')),
      ...[...FILLED, ...TEXT].map((v) => row(h(Button, { id: `v-${v}`, variant: v }, '행동 이름'))),
      h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8, padding: 12 } },
        h(Button, { id: 'stack-a', size: 'sm' }, '위쪽'), h(Button, { id: 'stack-b', size: 'sm' }, '아래쪽')),
      h('div', { style: { width: 160, padding: 12 } }, h(Button, { id: 'long-md' }, LONG), h(Button, { id: 'long-sm', size: 'sm' }, LONG), h(Button, { id: 'long-loading', loading: true }, LONG)),
      ...[...FILLED, ...TEXT].map((v) => row(h(Button, { id: `off-${v}`, variant: v, disabled: true }, '행동 이름'), h(Button, { id: `busy-${v}`, variant: v, loading: true }, '행동 이름'))),
      h(Input, { id: 'off-input', label: '잠긴 이름', disabled: true, defaultValue: '잠긴 값', placeholder: '안내' }),
      h(Input, { id: 'input', label: '이름' }),
      h(Card, null, h(CardHeader, { id: 'card-header' }, '머리'), h(CardContent, { id: 'card-content' }, '본문'), h(CardFooter, { id: 'card-footer' }, '바닥')),
      h(StateView, { id: 'state', kind: 'empty', title: '기록이 없어요', description: '설명', action: { label: '추가', onClick() {} } }),
      h(StateView, { id: 'state-link', kind: 'empty', title: '기록이 없어요', action: { label: '추가', href: '/new' } }),
      h(StateView, { id: 'state-subtle', kind: 'empty', title: '기록이 없어요', actionVariant: 'subtle', action: { label: '추가', onClick() {} } }),
      h(Dialog, { open: true, onClose() {}, title: '숨길까요?', cancelLabel: '취소', confirmLabel: '숨기기', destructive: true }, h(Input, { id: 'dialog-input', label: '이유' })),
      ...Object.entries(WIDE_DIALOGS).map(([id, labels]) =>
        h('div', { id }, h(Dialog, { open: true, onClose() {}, title: '확인', ...labels }))),
    ),
  );
}

const results = [];
let browser;
try {
  cpSync(dist, join(tmp, 'dist'), { recursive: true });
  writeFileSync(join(tmp, 'package.json'), '{"type":"module"}');
  const css = compileCss();
  const body = await renderBody();
  browser = await chromium.launch();
  for (const product of ['finance', 'carelog']) {
    for (const mode of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width: 393, height: 1600 } });
      await page.setContent(`<!doctype html><html lang="ko" data-product="${product}" data-mode="${mode}"><style>${css}</style><body>${body}</body></html>`);
      const theme = `${product}/${mode}`;
      const check = (item, name, actual, ok) => results.push({ theme, item, name, actual: String(actual), ok: Boolean(ok) });
      const style = (sel, ...props) =>
        page.locator(sel).evaluate((el, p) => Object.fromEntries(p.map((k) => [k, getComputedStyle(el)[k]])), props);
      const token = (name) =>
        page.evaluate((n) => {
          const probe = document.body.appendChild(document.createElement('i'));
          probe.style.color = `var(--color-${n})`;
          const value = getComputedStyle(probe).color;
          probe.remove();
          return value;
        }, name);
      const comfortable = product === 'finance';

      const md = await style('#md', 'fontSize', 'lineHeight', 'fontWeight', 'height');
      check(1, 'md 글자', `${md.fontSize}/${parseFloat(md.lineHeight).toFixed(1)}·${md.fontWeight}`,
        md.fontSize === (comfortable ? '16px' : '15px') && Math.abs(parseFloat(md.lineHeight) - (comfortable ? 24 : 22)) < 0.1 && md.fontWeight === '600');

      check(1, '한 줄 md 높이 유지', md.height, md.height === (comfortable ? '48px' : '44px'));
      // 라벨 글자가 버튼 상자 밖으로 나간 길이(px). 0이어야 한다.
      const overflow = (id) =>
        page.locator(`#${id}`).evaluate((el) => {
          const r = el.getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(el.lastElementChild);
          const l = range.getBoundingClientRect();
          return Math.max(0, r.top - l.top, l.bottom - r.bottom, r.left - l.left, l.right - r.right);
        });
      for (const id of ['long-md', 'long-sm', 'long-loading']) {
        const px = await overflow(id);
        check(1, `${id} 라벨 넘침`, px.toFixed(1), px < 0.5);
      }
      // 200% 글자: Theme의 글자 크기 변수를 두 배로 한다(줄 높이는 비율이라 함께 커진다).
      await page.evaluate(() => {
        for (const role of ['content-title', 'supporting', 'body']) {
          const name = `--typography-${role}-font-size`;
          document.documentElement.style.setProperty(name, `${parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) * 2}px`);
        }
      });
      for (const id of ['md', 'sm', 'long-md', 'long-sm']) {
        const px = await overflow(id);
        check(1, `${id} 200% 글자 넘침`, px.toFixed(1), px < 0.5);
      }
      await page.evaluate(() => document.documentElement.removeAttribute('style'));

      // 보이는 높이 / 실제로 눌리는 높이(버튼 가운데 세로선을 0.5px씩 훑는다)
      const hit = (id) =>
        page.locator(`#${id}`).evaluate((el) => {
          const r = el.getBoundingClientRect();
          let n = 0;
          for (let y = r.top - 12.25; y < r.bottom + 12; y += 0.5) if (el.contains(document.elementFromPoint(r.left + r.width / 2, y))) n += 1;
          return { visual: r.height, hit: n / 2, width: r.width };
        });
      const sm = await hit('sm');
      check(2, 'sm 보이는 높이/눌리는 높이', `${sm.visual}/${sm.hit}`, sm.visual === 36 && sm.hit >= 44);
      const [a, b] = [await hit('stack-a'), await hit('stack-b')];
      const ext = await page.locator('#sm').evaluate((el) => getComputedStyle(el, '::after').height);
      check(2, 'sm 투명 확장 영역 높이(정확한 값, 위 훑기는 ±1 오차)', ext, ext === '44px');
      check(2, '세로 간격 8인 sm 두 개가 각각 44', `${a.hit}/${b.hit}`, a.hit >= 44 && b.hit >= 44);

      const control = await token('surface-control');
      const secondary = await style('#v-secondary', 'backgroundColor');
      check(3, 'secondary 면 = surface.control', secondary.backgroundColor, secondary.backgroundColor === control);

      const input = await style('#input', 'fontSize', 'lineHeight', 'height', 'paddingLeft');
      check(4, '입력 글자', `${input.fontSize}/${input.lineHeight}`, input.fontSize === '16px' && input.lineHeight === '24px');
      check(4, '입력 높이·여백 유지', `${input.height}·${input.paddingLeft}`, input.height === (comfortable ? '48px' : '44px') && input.paddingLeft === '12px');

      const overlay = await token('surface-overlay');
      await page.evaluate(() => document.querySelector('dialog').showModal());
      const dialog = await style('dialog >> nth=0', 'backgroundColor');
      const cancel = await style('dialog button >> nth=0', 'backgroundColor');
      check(5, 'Dialog 면 = surface.overlay', dialog.backgroundColor, dialog.backgroundColor === overlay);
      check(5, 'Dialog 면과 취소 버튼 면이 다름', `${dialog.backgroundColor} vs ${cancel.backgroundColor}`, dialog.backgroundColor !== cancel.backgroundColor);
      const room = await page.locator('#dialog-input').evaluate((el) => {
        const clip = el.closest('.overflow-y-auto').getBoundingClientRect();
        return clip.bottom - el.getBoundingClientRect().bottom;
      });
      check(14, 'Dialog 안 마지막 입력의 초점 테두리 자리(4 필요)', room, room >= 4);
      await page.evaluate(() => document.querySelector('dialog').close());

      const spinner = '#md-loading > span[aria-hidden]';
      const running = await style(spinner, 'animationName');
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const reduced = await style(spinner, 'animationName');
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      check(6, '스피너 애니메이션 기본/감소 모드', `${running.animationName}/${reduced.animationName}`, running.animationName === 'spin' && reduced.animationName === 'none');

      for (const id of ['md', 'sm']) {
        const [idle, loading] = [await hit(id), await hit(`${id}-loading`)];
        const inside = await page.locator(`#${id}-loading`).evaluate((el) => {
          const r = el.getBoundingClientRect();
          const s = el.children[0].getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(el.children[1]);
          const l = range.getBoundingClientRect();
          return s.left >= r.left && s.right <= l.left + 0.01 && l.right <= r.right;
        });
        check(7, `${id} 폭 기본/로딩`, `${idle.width.toFixed(2)}/${loading.width.toFixed(2)}`, Math.abs(idle.width - loading.width) < 0.01);
        check(7, `${id} 로딩 중 스피너와 라벨이 버튼 안에서 겹치지 않음`, inside, inside);
        const names = await page.getByRole('button', { name: id === 'md' ? '저장하기' : '저장', exact: true }).count();
        check(7, `${id} 라벨이 접근성 이름으로 남음`, names, names === 2);
      }

      const surfaces = await Promise.all(SURFACES.map(token));
      for (const v of [...FILLED, ...TEXT]) {
        await page.mouse.move(0, 0);
        await page.waitForTimeout(150); // 색 전환 120ms가 끝난 값
        await page.hover(`#v-${v}`);
        await page.waitForTimeout(150);
        const s = await style(`#v-${v}`, 'color', 'backgroundColor', 'opacity', 'filter');
        const alpha = Number(s.opacity);
        const bright = Number(s.filter.match(/brightness\(([\d.]+)\)/)?.[1] ?? 1);
        const bg = rgb(s.backgroundColor);
        const worst = Math.min(
          ...surfaces.map(rgb).map((under) => {
            const face = bg[3] === 0 ? under : bg;
            const on = (c) => c.slice(0, 3).map((x, i) => x * bright * alpha + under[i] * (1 - alpha));
            return contrast(on(rgb(s.color)), on(face));
          }),
        );
        check(TEXT.slice(1).includes(v) ? 12 : 8, `${v} hover 최저 대비`, worst.toFixed(2), worst >= 4.5);
      }
      const [neutral, danger] = [await style('#v-text-neutral', 'color'), await style('#v-danger-text', 'color')];
      check(12, 'text-neutral 글자 = text.secondary', neutral.color, neutral.color === (await token('text-secondary')));
      check(12, 'danger-text 글자 = status.danger.fg', danger.color, danger.color === (await token('status-danger-fg')));

      // 비활성: 배경 있는 버튼과 입력은 surface.control 면 + text.tertiary 글자.
      // 배경 없는 버튼(TEXT)은 면 없음 + text.disabled 글자이고, 대비는 4.5가 아니라 승인된 예외다. 로딩은 활성 색을 그대로 쓴다.
      const [tertiary, dim, card] = [await token('text-tertiary'), await token('text-disabled'), await token('surface-card')];
      for (const v of [...FILLED, ...TEXT]) {
        const textOnly = TEXT.includes(v);
        await page.locator(`#off-${v}`).hover({ force: true });
        await page.waitForTimeout(150);
        const off = await style(`#off-${v}`, 'color', 'backgroundColor', 'opacity', 'filter');
        check('비활성', `${v} 글자/면 대비(hover 포함)`, contrast(rgb(off.color), rgb(textOnly ? card : off.backgroundColor)).toFixed(2),
          (textOnly ? off.color === dim && rgb(off.backgroundColor)[3] === 0 : off.color === tertiary && off.backgroundColor === control) && off.opacity === '1' && off.filter === 'none');
        await page.mouse.move(0, 0);
        await page.waitForTimeout(150);
        const [on, busy] = [await style(`#v-${v}`, 'color', 'backgroundColor'), await style(`#busy-${v}`, 'color', 'backgroundColor')];
        check('비활성', `${v} 로딩은 활성 색 유지`, `${busy.color} / ${busy.backgroundColor}`, busy.color === on.color && busy.backgroundColor === on.backgroundColor);
      }
      const offInput = await page.locator('#off-input').evaluate((el) => {
        const s = getComputedStyle(el);
        return { color: s.color, bg: s.backgroundColor, opacity: s.opacity, hint: getComputedStyle(el, '::placeholder').color };
      });
      check('비활성', '입력 글자/면 대비', contrast(rgb(offInput.color), rgb(offInput.bg)).toFixed(2),
        offInput.color === tertiary && offInput.bg === control && offInput.opacity === '1' && offInput.hint === tertiary);

      await page.keyboard.press('Tab');
      await page.locator('#input').focus();
      const focus = await style('#input', 'outlineWidth', 'outlineOffset');
      check(14, '입력 초점 굵기/offset', `${focus.outlineWidth}/${focus.outlineOffset}`, focus.outlineWidth === '2px' && focus.outlineOffset === '2px');

      const gap = await page.evaluate(() => document.querySelector('#input').getBoundingClientRect().top - document.querySelector('label[for="input"]').getBoundingClientRect().bottom);
      check(16, '라벨-입력 간격', gap, Math.abs(gap - 8) < 0.01);

      const gaps = [(await style('#card-header', 'rowGap')).rowGap, (await style('#state > div >> nth=0', 'rowGap')).rowGap];
      check(17, 'CardHeader·StateView 문구 간격', gaps.join(' '), gaps.every((g) => g === '8px'));

      const pad = async () => Promise.all(['header', 'content', 'footer'].map(async (p) => (await style(`#card-${p}`, 'paddingLeft')).paddingLeft));
      const themed = await pad();
      check(17, '카드 여백 = layout.card-padding', themed.join(' '), themed.every((x) => x === (comfortable ? '20px' : '16px')));
      await page.evaluate(() => {
        for (const n of ['--layout-card-padding', '--layout-item-gap']) document.documentElement.style.setProperty(n, 'initial');
      });
      const oldGap = (await style('#card-header', 'rowGap')).rowGap;
      check(17, '변수가 없으면 CardHeader 간격 6 유지', oldGap, oldGap === '6px');
      const missing = await pad();
      check(17, '변수가 없으면 20 유지', missing.join(' '), missing.every((x) => x === '20px'));

      const [strong, subtle] = [await style('#state button', 'backgroundColor'), await style('#state-subtle button', 'backgroundColor')];
      check(20, 'StateView 기본 = brand.strong', strong.backgroundColor, strong.backgroundColor === (await token('brand-strong')));
      check(20, 'StateView subtle = brand.subtle', subtle.backgroundColor, subtle.backgroundColor === (await token('brand-subtle')));
      // 넓은 화면 Dialog: 버튼이 창 안에 있고, 가운데가 눌리고, 라벨이 넘치거나 짧은 라벨이 꺾이지 않아야 한다.
      await page.setViewportSize({ width: 1440, height: 900 });
      for (const id of Object.keys(WIDE_DIALOGS)) {
        const bad = await page.locator(`#${id} dialog`).evaluate((dialog) => {
          dialog.showModal();
          const d = dialog.getBoundingClientRect();
          const problems = [];
          for (const el of dialog.querySelectorAll('button')) {
            const name = el.textContent.slice(0, 4);
            const r = el.getBoundingClientRect();
            const range = document.createRange();
            range.selectNodeContents(el.lastElementChild);
            const l = range.getBoundingClientRect();
            if (r.left < d.left || r.right > d.right || r.top < d.top || r.bottom > d.bottom) problems.push(`${name}: 창 밖`);
            if (!el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2))) problems.push(`${name}: 가운데가 눌리지 않음`);
            if (l.left < r.left - 0.5 || l.right > r.right + 0.5 || l.top < r.top - 0.5 || l.bottom > r.bottom + 0.5) problems.push(`${name}: 라벨 넘침`);
            if (el.textContent.length <= 2 && range.getClientRects().length > 1) problems.push(`${name}: 짧은 라벨이 꺾임`);
          }
          dialog.close();
          return problems;
        });
        check('Dialog', `1440 ${id}`, bad.join(', ') || '문제 없음', bad.length === 0);
      }
      await page.close();

      // 누른 순간: 주 버튼(링크 모양 포함)은 brand.deep 면. 비활성·로딩은 눌러도 그대로다.
      // 터치 화면은 hover가 없으므로 커서를 올린 모양 없이도 바뀌어야 한다.
      const html = `<!doctype html><html lang="ko" data-product="${product}" data-mode="${mode}"><style>${css}</style><body>${body}</body></html>`;
      const PRESS = { md: '#md', sm: '#sm', '링크': '#state-link a' };
      for (const input of ['마우스', '터치']) {
        const touch = input === '터치';
        const context = await browser.newContext({ viewport: { width: 393, height: 1600 }, hasTouch: touch, isMobile: touch });
        const tab = await context.newPage();
        await tab.setContent(html);
        const cdp = await context.newCDPSession(tab);
        await tab.evaluate(() => {
          window.LOOK = (el) => {
            const s = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            return { bg: s.backgroundColor, color: s.color, filter: s.filter, box: `${r.width}x${r.height}`, font: `${s.fontSize}/${s.lineHeight}`, all: [s.backgroundColor, s.color, s.filter, s.opacity].join(' ') };
          };
        });
        const look = (sel) => tab.locator(sel).evaluate((el) => window.LOOK(el));
        const value = (name) =>
          tab.evaluate((n) => {
            const probe = document.body.appendChild(document.createElement('i'));
            probe.style.color = `var(--color-${n})`;
            const c = getComputedStyle(probe).color;
            probe.remove();
            return c;
          }, name);
        const [strong, deep] = [await value('brand-strong'), await value('brand-deep')];
        // 누르기 시작한 뒤 그려진 화면을 차례로 모은다. 마우스는 누른 채 250ms, 터치는 짧게 한 번 누른다.
        const press = async (sel) => {
          await tab.locator(sel).scrollIntoViewIfNeeded();
          const b = await tab.locator(sel).boundingBox();
          const p = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
          if (!touch) {
            await tab.mouse.move(p.x, p.y);
            await tab.waitForTimeout(180);
          }
          await tab.locator(sel).evaluate((el, ms) => {
            const frames = [window.LOOK(el)]; // 누르기 전 모양
            const from = performance.now();
            window.FRAMES = new Promise((done) => {
              const step = () => {
                frames.push(window.LOOK(el));
                if (performance.now() - from < ms) requestAnimationFrame(step);
                else done(frames);
              };
              requestAnimationFrame(step);
            });
          }, touch ? 700 : 300);
          if (touch) {
            await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [p] });
            await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
          } else await tab.mouse.down();
          return tab.evaluate(() => window.FRAMES);
        };
        const release = async () => {
          if (touch) return;
          await tab.mouse.move(0, 0); // 버튼 밖에서 떼면 링크가 이동하지 않는다
          await tab.mouse.up();
          await tab.waitForTimeout(250);
        };
        for (const [name, sel] of Object.entries(PRESS)) {
          if (name === '링크') await tab.locator(sel).evaluate((el) => el.addEventListener('click', (e) => e.preventDefault()));
          const idle = await look(sel);
          const frames = await press(sel);
          const down = touch ? (frames.find((f) => f.bg === deep) ?? idle) : frames.at(-1);
          const ratio = contrast(rgb(down.color), rgb(down.bg));
          check('누름', `${name} ${input}: 면 = brand.deep, 밝기 효과 없음, 글자 대비 4.5 이상`, `${idle.bg} → ${down.bg} ${down.filter} ${ratio.toFixed(2)}`,
            idle.bg === strong && down.bg === deep && down.filter === 'none' && ratio >= 4.5);
          check('누름', `${name} ${input}: 크기·글자 그대로`, `${down.box} ${down.font}`, down.box === idle.box && down.font === idle.font);
          // 모양이 처음 바뀐 화면이 곧 누른 색이어야 한다. 밝기만 먼저 풀리면 누르는 순간 잠깐 밝아진다.
          const first = frames.find((f) => f.all !== frames[0].all);
          check('누름', `${name} ${input}: 처음 바뀐 화면부터 누른 색`, first ? `${first.bg} ${first.filter}` : '바뀌지 않음', first?.bg === deep && first.filter === 'none');
          await release();
          const after = await look(sel);
          check('누름', `${name} ${input}: 떼면 돌아옴`, after.all, after.all === idle.all);
        }
        for (const sel of ['#off-primary', '#busy-primary']) {
          const idle = await look(sel);
          const frames = await press(sel);
          check('누름', `${sel} ${input}: 눌러도 그대로`, idle.all, frames.every((f) => f.all === idle.all));
          await release();
        }
        if (!touch) {
          await tab.locator('#md').focus();
          await tab.keyboard.down('Space');
          await tab.waitForTimeout(250);
          const key = await look('#md');
          const ring = await tab.locator('#md').evaluate((el) => { const s = getComputedStyle(el); return `${s.outlineStyle} ${s.outlineWidth} ${s.outlineOffset}`; });
          await tab.keyboard.up('Space');
          check('누름', 'md Space: 면 = brand.deep, 초점선 유지', `${key.bg} ${ring}`, key.bg === deep && ring === 'solid 2px 2px');
          await tab.emulateMedia({ forcedColors: 'active' });
          await press('#md');
          const forced = await look('#md');
          const ratio = contrast(rgb(forced.color), rgb(forced.bg));
          check('누름', 'md 강제 색상: 누른 동안 글자 대비 4.5 이상', `${forced.color} / ${forced.bg} ${ratio.toFixed(2)}`, ratio >= 4.5);
          await release();
        } else check('누름', '터치 화면에는 hover가 없음(검사 전제)', 'hover: none', await tab.evaluate(() => matchMedia('(hover: none)').matches));
        await context.close();
      }
    }
  }
} finally {
  await browser?.close();
  rmSync(tmp, { recursive: true, force: true });
}

for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'} #${r.item} [${r.theme}] ${r.name}: ${r.actual}`);
const failed = results.filter((r) => !r.ok).length;
console.log(`computed style: ${results.length - failed}/${results.length} 통과`);
process.exit(failed ? 1 : 0);
