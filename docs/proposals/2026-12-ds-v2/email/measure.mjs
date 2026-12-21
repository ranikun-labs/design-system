// node email/measure.mjs : 브라우저 렌더 측정 (Playwright Chromium, deviceScaleFactor 1). 패키지 설치 없이 기존 require('playwright')만 쓴다.
// 측정: 가로 넘침, 제목·본문 끝 줄 고립(1~2자), 인증번호 줄바꿈, 주요 글자/배경 대비비(WCAG). 스크린샷은 shots/에 저장.
// 주의: 이 결과는 브라우저 렌더링 결과다. Gmail·Outlook·Apple Mail 실수신 검증이 아니다.
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { mkdirSync, writeFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, "out");
const SHOTS = join(here, "shots");
mkdirSync(SHOTS, { recursive: true });

const WIDTHS = [320, 375, 390, 430, 1280];
const SCHEMES = ["light", "dark"];
const PRODUCTS = ["devai", "finance", "carelog"];
const TYPES = ["verify-code", "verify-link", "welcome", "beta-invite", "security-alert", "notice"];
const LOCALES = ["ko", "en"];

// 긴 동적 값 케이스용 HTML: 긴 서비스명·긴 기기명·긴 제목을 render.mjs에 넣어 생성한다.
const { renderEmail, BRANDS } = await import(pathToFileURL(join(here, "render.mjs")).href);
mkdirSync(join(OUT, "long"), { recursive: true });
const savedName = BRANDS.carelog.serviceName.ko;
BRANDS.carelog.serviceName.ko = "케어로그 통합 임상 기록 관리 플랫폼 프리미엄";
const longHtml = renderEmail({
  product: "carelog",
  type: "security-alert",
  locale: "ko",
  vars: {
    eventTime: "2026년 12월 21일 오전 9시 30분",
    deviceName: "Example Browser 123.0 on Ubuntu Linux x86_64 Workstation Edition",
    locationText: "대한민국 서울특별시 강남구 테헤란로 아주 긴 주소 예시",
  },
}).html;
const longCodeHtml = renderEmail({
  product: "carelog",
  type: "verify",
  locale: "ko",
  vars: { method: "code", codeLength: 8, code: "AB12CD34", expiresMinutes: 10, supportContact: "support-team-long-address@example.com" },
}).html;
BRANDS.carelog.serviceName.ko = savedName;
writeFileSync(join(OUT, "long", "carelog-long-security-ko.html"), longHtml, "utf8");
writeFileSync(join(OUT, "long", "carelog-long-code-ko.html"), longCodeHtml, "utf8");

const browser = await chromium.launch();
const results = { browser: browser.version(), rows: [], failures: [], longCases: [], premiumRows: [], premiumFailures: [] };

// 페이지 안에서 실행되는 측정 함수 (인라인 문자열로 주입)
const MEASURE = `(() => {
  const parseRgb = (s) => { const m = s.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(',').map(x => parseFloat(x)); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const ratio = (a, b) => { const la = lum(a), lb = lum(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05); };
  const bgOf = (el) => { let e = el; while (e) { const c = parseRgb(getComputedStyle(e).backgroundColor); if (c && c.a > 0.99) return c; e = e.parentElement; } return { r: 255, g: 255, b: 255, a: 1 }; };
  // 끝 줄 고립: 텍스트 노드 글자들을 top 좌표로 묶어 마지막 줄 글자 수를 센다
  const lastLine = (el) => {
    const chars = []; const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n; while ((n = walker.nextNode())) { for (let i = 0; i < n.data.length; i++) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); const rect = r.getClientRects()[0]; if (rect && n.data[i].trim()) chars.push({ ch: n.data[i], top: Math.round(rect.top) }); } }
    if (!chars.length) return { lines: 0, last: '' };
    tops = [...new Set(chars.map(c => c.top))]; const lastTop = Math.max(...tops);
    const last = chars.filter(c => c.top === lastTop).map(c => c.ch).join('');
    return { lines: tops.length, last };
  };
  let tops = [];
  const sel = { title: 'h1.rl-title', body: 'p.rl-body', code: 'div.rl-code', cta: 'a.rl-cta-a', meta: 'p.rl-meta', notice: 'td.rl-inset', info: 'td.rl-strong', slot: 'p.rl-kicker' };
  const out = { overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth, contrast: {}, orphans: [], codeLines: null, codeWidth: null };
  for (const [k, s] of Object.entries(sel)) {
    const els = [...document.querySelectorAll(s)];
    if (!els.length) continue;
    let minR = 99, worst = null;
    for (const el of els) {
      const fg = parseRgb(getComputedStyle(el).color); const bg = bgOf(el);
      if (fg) { const r = ratio(fg, bg); if (r < minR) { minR = r; worst = getComputedStyle(el).color + ' on ' + getComputedStyle(el.closest('td,body') || document.body).backgroundColor; } }
    }
    out.contrast[k] = { min: Math.round(minR * 100) / 100, worst };
    if (k === 'title' || k === 'body' || k === 'notice' || k === 'meta') {
      for (const el of els) { const ll = lastLine(el); if (ll.lines > 1 && ll.last.replace(/\\s/g, '').length <= 2) out.orphans.push({ k, last: ll.last, lines: ll.lines }); }
    }
  }
  // 첫 화면 위계: 인증번호 박스 위쪽(문서 기준 CSS px), 제목 줄 수, 제목 끝 묶음(nowrap span)의 줄 수
  const linesOf = (el) => { if (!el) return null; const rg = document.createRange(); rg.selectNodeContents(el); return new Set([...rg.getClientRects()].filter(x => x.width > 0).map(x => Math.round(x.top))).size; };
  const cb = document.querySelector('td.rl-code-box');
  out.codeTop = cb ? Math.round(cb.getBoundingClientRect().top + window.scrollY) : null;
  const h1 = document.querySelector('h1.rl-title');
  out.titleLines = linesOf(h1);
  out.tailSpanLines = h1 && h1.querySelector('span[style*="nowrap"]') ? linesOf(h1.querySelector('span[style*="nowrap"]')) : null;
  out.faceH = (() => { const f = document.querySelector('td.rl-slot-face'); return f ? Math.round(f.getBoundingClientRect().height) : null; })();
  const code = document.querySelector('div.rl-code');
  if (code) { const r = code.getBoundingClientRect(); out.codeLines = Math.round(r.height / 40); out.codeWidth = Math.round(r.width); out.codeCellWidth = Math.round(code.parentElement.getBoundingClientRect().width); }
  return out;
})()`;

const jobs = [];
for (const p of PRODUCTS) for (const t of TYPES) for (const l of LOCALES) jobs.push({ p, t, l, file: join(OUT, p, `${t}-${l}.html`), key: `${p}/${t}/${l}` });

const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const job of jobs) {
  for (const scheme of SCHEMES) {
    for (const w of WIDTHS) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto(pathToFileURL(job.file).href, { waitUntil: "load" });
      const m = await page.evaluate(MEASURE);
      const row = { variant: 'minimal', key: job.key, width: w, scheme, overflowX: m.overflowX, scrollW: m.scrollW, minContrast: Object.fromEntries(Object.entries(m.contrast).map(([k, v]) => [k, v.min])), contrastWorst: Object.fromEntries(Object.entries(m.contrast).filter(([, v]) => v.min < 4.5).map(([k, v]) => [k, v.worst])), orphans: m.orphans, codeLines: m.codeLines };
      results.rows.push(row);
      if (m.overflowX) results.failures.push({ key: job.key, width: w, scheme, type: "가로 넘침" });
      if (m.orphans.length) results.failures.push({ key: job.key, width: w, scheme, type: "끝 줄 고립", detail: m.orphans });
    }
  }
}

// premium 변형: 같은 조건(제품 3 × 유형 6 × ko/en × 폭 5 × 테마 2)으로 측정한다. minimal과 비교한다.
for (const job of jobs) {
  const pfile = join(OUT, "premium", job.p, `${job.t}-${job.l}.html`);
  for (const scheme of SCHEMES) {
    for (const w of WIDTHS) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto(pathToFileURL(pfile).href, { waitUntil: "load" });
      const m = await page.evaluate(MEASURE);
      const row = { variant: "premium", key: job.key, width: w, scheme, codeTop: m.codeTop, titleLines: m.titleLines, tailSpanLines: m.tailSpanLines, faceH: m.faceH, overflowX: m.overflowX, scrollW: m.scrollW, minContrast: Object.fromEntries(Object.entries(m.contrast).map(([k, v]) => [k, v.min])), contrastWorst: Object.fromEntries(Object.entries(m.contrast).filter(([, v]) => v.min < 4.5).map(([k, v]) => [k, v.worst])), orphans: m.orphans, codeLines: m.codeLines };
      results.premiumRows.push(row);
      if (m.overflowX) results.premiumFailures.push({ key: job.key, width: w, scheme, type: "가로 넘침" });
      if (m.orphans.length) results.premiumFailures.push({ key: job.key, width: w, scheme, type: "끝 줄 고립", detail: m.orphans });
    }
  }
}

// 긴 동적 값 케이스
for (const [name, html] of [["carelog-long-security-ko", longHtml], ["carelog-long-code-ko", longCodeHtml]]) {
  for (const w of [320, 375]) {
    for (const scheme of SCHEMES) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto(pathToFileURL(join(OUT, "long", `${name}.html`)).href, { waitUntil: "load" });
      const m = await page.evaluate(MEASURE);
      results.longCases.push({ name, width: w, scheme, overflowX: m.overflowX, scrollW: m.scrollW, codeLines: m.codeLines, orphans: m.orphans, minContrast: Object.fromEntries(Object.entries(m.contrast).map(([k, v]) => [k, v.min])) });
      if (name.includes("code") && scheme === "light" && w === 320) await page.screenshot({ path: join(SHOTS, "long-code-w320-light.png"), fullPage: true });
    }
  }
}

// 스크린샷 세트
const shot = async (file, width, scheme, name) => {
  await page.setViewportSize({ width, height: 900 });
  await page.emulateMedia({ colorScheme: scheme });
  await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
  await page.screenshot({ path: join(SHOTS, name), fullPage: true });
};
await shot(join(OUT, "devai", "verify-code-ko.html"), 375, "light", "devai-verify-code-ko-w375-light.png");
await shot(join(OUT, "devai", "verify-code-ko.html"), 375, "dark", "devai-verify-code-ko-w375-dark.png");
await shot(join(OUT, "devai", "verify-code-ko.html"), 1280, "light", "devai-verify-code-ko-w1280-light.png");
await shot(join(OUT, "devai", "verify-code-ko.html"), 320, "light", "devai-verify-code-ko-w320-light.png");
for (const p of PRODUCTS) await shot(join(OUT, p, "verify-code-ko.html"), 375, "light", `compare-${p}-verify-code-ko-w375-light.png`);

// Minimal vs Premium 비교 쌍: 제품 3 × 유형 3(인증 인증번호형·환영·초대), w375 Light ko, deviceScaleFactor 2
mkdirSync(join(SHOTS, "premium"), { recursive: true });
const page2 = await browser.newPage({ deviceScaleFactor: 2 });
const shot2 = async (file, width, scheme, name, { stripBg = false } = {}) => {
  await page2.setViewportSize({ width, height: 900 });
  await page2.emulateMedia({ colorScheme: scheme });
  await page2.goto(pathToFileURL(file).href, { waitUntil: "load" });
  if (stripBg) await page2.addStyleTag({ content: "*{background:none !important;background-color:transparent !important;}" });
  await page2.screenshot({ path: join(SHOTS, "premium", name), fullPage: true });
};
for (const p of PRODUCTS) for (const t of ["verify-code", "welcome", "beta-invite"]) {
  await shot2(join(OUT, p, `${t}-ko.html`), 375, "light", `pair-${p}-${t}-ko-w375-light-minimal.png`);
  await shot2(join(OUT, "premium", p, `${t}-ko.html`), 375, "light", `pair-${p}-${t}-ko-w375-light-premium.png`);
}
// Dev AI 인증 1건의 추가 상태: w320, w600, Dark, 배경 차단(이미지·색 면 제거 상태)
for (const v of [["minimal", join(OUT, "devai", "verify-code-ko.html")], ["premium", join(OUT, "premium", "devai", "verify-code-ko.html")]]) {
  await shot2(v[1], 320, "light", `extra-devai-verify-code-ko-w320-${v[0]}.png`);
  await shot2(v[1], 600, "light", `extra-devai-verify-code-ko-w600-${v[0]}.png`);
  await shot2(v[1], 375, "dark", `extra-devai-verify-code-ko-w375-dark-${v[0]}.png`);
  await shot2(v[1], 375, "light", `extra-devai-verify-code-ko-w375-bgblocked-${v[0]}.png`, { stripBg: true });
}
await page2.close();


// Playground 로드 확인
const pg = await browser.newPage({ deviceScaleFactor: 1 });
const pgErrors = [];
pg.on("pageerror", (e) => pgErrors.push(e.message));
await pg.setViewportSize({ width: 1280, height: 900 });
await pg.goto(pathToFileURL(join(here, "index.html")).href, { waitUntil: "load" });
const pgInfo = await pg.evaluate(() => ({ iframes: document.querySelectorAll("iframe").length, products: document.querySelectorAll("#product option").length, types: document.querySelectorAll("#type option").length }));
await pg.screenshot({ path: join(SHOTS, "playground-devai-verify-code-ko.png"), fullPage: false });
results.playground = { ...pgInfo, pageErrors: pgErrors };

await browser.close();
results.totalRows = results.rows.length;
results.premiumTotalRows = results.premiumRows.length;
results.premiumFailCount = results.premiumFailures.length;
results.failCount = results.failures.length;
writeFileSync(join(SHOTS, "results.json"), JSON.stringify(results, null, 1), "utf8");
console.log(JSON.stringify({ browser: results.browser, totalRows: results.totalRows, failCount: results.failCount, premiumTotalRows: results.premiumTotalRows, premiumFailCount: results.premiumFailCount, playground: results.playground, longCases: results.longCases.length }));
console.log(JSON.stringify(results.failures.slice(0, 20)));
