// Pilot 검증: 빌드된 dist를 정적 서버로 띄우고 Playwright(chromium)로 확인한다.
// 사용: pnpm --filter ds-v2-pilot build && pnpm --filter ds-v2-pilot verify
// 새 의존성 없음. Playwright는 이미 설치된 것을 쓴다(PLAYWRIGHT_MODULE로 경로 지정 가능).
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const repo = resolve(root, '../..');
const dist = join(root, 'dist');
const shots = join(root, 'screenshots');
const results = join(root, 'results');
mkdirSync(shots, { recursive: true });
mkdirSync(results, { recursive: true });

const require = createRequire(import.meta.url);
const pwPath = process.env.PLAYWRIGHT_MODULE ?? '/opt/node22/lib/node_modules/playwright';
const { chromium } = require(existsSync(pwPath) ? pwPath : 'playwright');

const THEMES = [
  { id: 'finance-light', css: 'themes/theme.finance.light.css', sel: 'finance', mode: 'light' },
  { id: 'finance-dark', css: 'themes/theme.finance.dark.css', sel: 'finance', mode: 'dark' },
  { id: 'carelog-light', css: 'themes/theme.carelog.light.css', sel: 'carelog', mode: 'light' },
  { id: 'carelog-dark', css: 'themes/theme.carelog.dark.css', sel: 'carelog', mode: 'dark' },
  { id: 'devai-light', css: 'pilots/devai-candidate/theme.devai.light.candidate.css', sel: 'devai', mode: 'light' },
];
const SCREENS = ['landing', 'connections'];
const SIZES = [
  { w: 1440, h: 900 },
  { w: 390, h: 844 },
];

// ---------- 생성 CSS 파싱: 변수 맵 + var() 해석 ----------
function parseVars(file) {
  const css = readFileSync(join(repo, file), 'utf8');
  const map = new Map();
  for (const m of css.matchAll(/(--[\w-]+):\s*([^;]+);/g)) map.set(m[1], m[2].trim());
  return map;
}
function resolveVar(map, name, depth = 0) {
  let v = map.get(name);
  if (v === undefined || depth > 10) return undefined;
  const m = v.match(/^var\((--[\w-]+)\)$/);
  return m ? resolveVar(map, m[1], depth + 1) : v;
}

// ---------- 색 ----------
function toRgb(str) {
  str = str.trim();
  let m = str.match(/^#([0-9a-f]{6})$/i);
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
  m = str.match(/^rgba?\(([^)]+)\)$/);
  if (m) return m[1].split(/[ ,/]+/).slice(0, 3).map(Number);
  m = str.match(/^color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)/);
  if (m) return [m[1], m[2], m[3]].map((x) => Math.round(Number(x) * 255));
  throw new Error(`색 해석 실패: ${str}`);
}
function lum([r, g, b]) {
  const f = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function ratio(a, b) {
  const [x, y] = [lum(toRgb(a)), lum(toRgb(b))];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
const norm = (s) => toRgb(s).join(',');

// ---------- 정적 서버 ----------
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.map': 'application/json' };
const server = createServer((req, res) => {
  const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  let f = join(dist, p === '/' ? 'index.html' : p);
  if (!f.startsWith(dist) || !existsSync(f) || statSync(f).isDirectory()) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'content-type': MIME[extname(f)] ?? 'application/octet-stream' }).end(readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/index.html`;

const browser = await chromium.launch();
const summary = { computed: [], contrast: [], keyboard: {}, overflow: [], screenshots: [], console: [] };

async function open(page, theme, screen, extra = '') {
  await page.goto(`${base}?theme=${theme.id}${extra}#${screen}`);
  await page.waitForSelector(`[data-testid="screen-${screen}"]`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350); // 색 전환(120ms) 종료 대기
}

const probe = (page, sel) =>
  page.evaluate((s) => {
    const el = document.querySelector(s);
    if (!el) return null;
    const c = getComputedStyle(el);
    return { bg: c.backgroundColor, fg: c.color };
  }, sel);

// ---------- 1·2·4: computed, 스크린샷, 대비, 가로 넘침 ----------
for (const theme of THEMES) {
  const vars = parseVars(theme.css);
  const V = (n) => resolveVar(vars, n);
  for (const size of SIZES) {
    const ctx = await browser.newContext({ viewport: { width: size.w, height: size.h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && summary.console.push(`${theme.id} ${size.w}: ${m.text()}`));
    page.on('pageerror', (e) => summary.console.push(`${theme.id} ${size.w}: pageerror ${e.message}`));
    for (const screen of SCREENS) {
      await open(page, theme, screen);
      const file = `${screen}-${theme.id}-${size.w}.png`;
      await page.screenshot({ path: join(shots, file), fullPage: true });
      summary.screenshots.push(file);
      const sw = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      summary.overflow.push({ theme: theme.id, screen, width: size.w, scrollWidth: sw[0], ok: sw[0] <= sw[1] });

      if (size.w !== 1440) continue; // computed·대비는 Theme당 1440에서 1회
      const checks = [
        ['body', 'body', '--background', '--foreground'],
        ['card', '[data-slot="card"]', '--card', '--card-foreground'],
        ['button-primary', 'header button[aria-pressed="true"]', '--primary', '--primary-foreground'],
      ];
      if (screen === 'landing') {
        for (const [name, sel, bgVar, fgVar] of checks) {
          const got = await probe(page, sel);
          const exp = { bg: V(bgVar), fg: V(fgVar) };
          summary.computed.push({
            theme: theme.id, element: name,
            expected: exp, actual: got,
            pass: !!got && norm(got.bg) === norm(exp.bg) && norm(got.fg) === norm(exp.fg),
          });
        }
        // 대비: 본문, 주 버튼, 보조 버튼
        const sec = await page.evaluate(() => {
          const b = [...document.querySelectorAll('header button[aria-pressed="false"]')].find((x) => getComputedStyle(x).backgroundColor !== 'rgba(0, 0, 0, 0)' && !x.dataset.themeId);
          const c = b && getComputedStyle(b);
          return c && { bg: c.backgroundColor, fg: c.color };
        });
        const body = await probe(page, 'body');
        const btn = await probe(page, 'header button[aria-pressed="true"]');
        for (const [name, c] of [['본문', body], ['주 버튼', btn], ['보조 버튼', sec]]) {
          if (c) summary.contrast.push({ theme: theme.id, item: name, fg: c.fg, bg: c.bg, ratio: +ratio(c.fg, c.bg).toFixed(2) });
        }
      } else {
        // Badge 5종 + StatusNotice 4종. 기본 상태에는 neutral Badge가 없고 success Badge는 해제하면 사라진다.
        // 그래서 해제 전에 한 번, 연결 하나를 해제해 neutral Badge를 만든 뒤(스크린샷 이후라 영향 없음) 한 번 더 측정한다.
        const seen = new Set();
        const measure = async () => {
          const items = await page.evaluate(() => {
            const out = [];
            document.querySelectorAll('[data-slot="badge"]').forEach((el) => {
              const c = getComputedStyle(el);
              out.push({ item: `Badge ${el.dataset.tone}`, fg: c.color, bg: c.backgroundColor });
            });
            document.querySelectorAll('[data-slot="status-notice"]').forEach((el) => {
              const c = getComputedStyle(el);
              out.push({ item: `StatusNotice ${el.dataset.tone}`, fg: c.color, bg: c.backgroundColor });
            });
            return out;
          });
          for (const it of items) {
            if (seen.has(it.item) || it.bg === 'rgba(0, 0, 0, 0)') continue;
            seen.add(it.item);
            summary.contrast.push({ theme: theme.id, ...it, ratio: +ratio(it.fg, it.bg).toFixed(2) });
          }
        };
        await measure();
        await page.getByRole('button', { name: '연결 해제', exact: true }).first().click();
        await page.getByRole('button', { name: '해제', exact: true }).click();
        await page.waitForSelector('[data-slot="badge"][data-tone="neutral"]');
        await page.waitForTimeout(350);
        await measure();
      }
    }
    await ctx.close();
  }
}

// ---------- 추가 스크린샷: 긴 문구, Dialog 열림 ----------
for (const size of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: size.w, height: size.h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const theme = THEMES[2];
  for (const screen of SCREENS) {
    await open(page, theme, screen, '&long=1');
    const file = `${screen}-long-${theme.id}-${size.w}.png`;
    await page.screenshot({ path: join(shots, file), fullPage: true });
    summary.screenshots.push(file);
    const sw = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    summary.overflow.push({ theme: theme.id, screen: `${screen}(long)`, width: size.w, scrollWidth: sw[0], ok: sw[0] <= sw[1] });
  }
  await open(page, THEMES[0], 'connections');
  await page.getByRole('button', { name: '연결 해제' }).first().click();
  await page.waitForSelector('dialog[open]');
  const file = `connections-dialog-finance-light-${size.w}.png`;
  await page.screenshot({ path: join(shots, file) });
  summary.screenshots.push(file);
  await ctx.close();
}

// ---------- 3: 키보드 (Dialog) ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await open(page, THEMES[0], 'connections');
  const triggerText = '연결 해제';
  let reached = false;
  let tabs = 0;
  for (; tabs < 80; tabs++) {
    await page.keyboard.press('Tab');
    const isTrigger = await page.evaluate((t) => {
      const a = document.activeElement;
      return a?.tagName === 'BUTTON' && a.textContent.trim() === t && !a.closest('dialog');
    }, triggerText);
    if (isTrigger) { reached = true; break; }
  }
  summary.keyboard.reachedTriggerByTab = { pass: reached, tabs: tabs + 1 };
  await page.evaluate(() => { window.__trigger = document.activeElement; });
  await page.keyboard.press('Enter');
  await page.waitForSelector('dialog[open]');
  const info = await page.evaluate(() => ({
    modal: document.querySelector('dialog')?.getAttribute('role'),
    focusInside: !!document.activeElement?.closest('dialog'),
    focusText: document.activeElement?.textContent?.trim(),
    bodyOverflow: document.body.style.overflow,
  }));
  summary.keyboard.opened = { pass: info.focusInside && info.modal === 'alertdialog', ...info };
  let trapped = true;
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press('Tab');
    if (!(await page.evaluate(() => !!document.activeElement?.closest('dialog')))) trapped = false;
  }
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press('Shift+Tab');
    if (!(await page.evaluate(() => !!document.activeElement?.closest('dialog')))) trapped = false;
  }
  summary.keyboard.focusTrap = { pass: trapped, note: 'Tab 6회 + Shift+Tab 6회 모두 dialog 안' };
  summary.keyboard.scrollLock = { pass: info.bodyOverflow === 'hidden' };
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('dialog[open]'));
  const back = await page.evaluate(() => document.activeElement === window.__trigger);
  summary.keyboard.escClosesAndRestoresFocus = { pass: back };
  await ctx.close();
}

await browser.close();
server.close();

// Badge success·neutral이 Theme 5종 모두에서 측정되지 않으면 실패한다(총계가 같아 누락이 가려지는 것 방지).
const neutralMissing = [];
for (const item of ['Badge success', 'Badge neutral']) {
  for (const t of THEMES) {
    if (!summary.contrast.some((c) => c.theme === t.id && c.item === item)) neutralMissing.push(`${t.id}:${item}`);
  }
}
summary.pass = {
  badgeSuccessNeutralMeasured: neutralMissing.length === 0,
  computed: summary.computed.every((c) => c.pass),
  contrastFails: summary.contrast.filter((c) => c.ratio < 4.5),
  overflow: summary.overflow.every((o) => o.ok),
  keyboard: Object.values(summary.keyboard).every((k) => k.pass),
};
writeFileSync(join(results, 'computed-style.json'), JSON.stringify(summary.computed, null, 2));
writeFileSync(join(results, 'contrast.json'), JSON.stringify(summary.contrast, null, 2));
writeFileSync(join(results, 'keyboard.json'), JSON.stringify(summary.keyboard, null, 2));
writeFileSync(join(results, 'overflow.json'), JSON.stringify(summary.overflow, null, 2));
writeFileSync(join(results, 'console.json'), JSON.stringify(summary.console, null, 2));
console.log(JSON.stringify({ pass: summary.pass, computed: `${summary.computed.filter((c) => c.pass).length}/${summary.computed.length}`, contrastFailCount: summary.pass.contrastFails.length, screenshots: summary.screenshots.length, console: summary.console.length }, null, 2));
if (summary.pass.contrastFails.length) console.log('CONTRAST FAIL', JSON.stringify(summary.pass.contrastFails));
if (neutralMissing.length) console.log('BADGE success/neutral NOT MEASURED', JSON.stringify(neutralMissing));
// 어떤 검사든 FAIL이면 non-zero로 종료한다(CI가 실패를 감지하도록).
const failed = Object.entries(summary.pass).filter(([k, v]) => (k === 'contrastFails' ? v.length > 0 : v !== true)).map(([k]) => k);
if (summary.console.length) failed.push('console');
if (failed.length) console.log('VERIFY FAIL', JSON.stringify(failed));
process.exitCode = failed.length ? 1 : 0;
