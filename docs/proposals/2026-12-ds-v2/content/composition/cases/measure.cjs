// 사례 전/후 자동 측정(보조 지표). 수치가 좋아졌다고 시각 품질 통과가 아니다.
// 실행: 저장소 루트에서 `node <이 파일>`. playwright는 require('playwright') 그대로 쓴다(설치하지 않음).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const DIR = __dirname;
const SHOTS = path.join(DIR, 'shots');
fs.mkdirSync(SHOTS, { recursive: true });

const CASES = [
  { id: 'finance-record-before', file: 'finance-record-before.html', states: [{ tag: '1280', w: 1280, h: 800 }, { tag: '375', w: 375, h: 812 }], primary: '.btn.outline' },
  { id: 'finance-record-after', file: 'finance-record-after.html', states: [
    { tag: '1280', w: 1280, h: 800 },
    { tag: '375-list', w: 375, h: 812 },
    { tag: '375-detail', w: 375, h: 812, click: true }], primary: '.btn.primary' },
  { id: 'devai-landing-before', file: 'devai-landing-before.html', states: [{ tag: '1280', w: 1280, h: 800 }, { tag: '375', w: 375, h: 812 }], primary: '.btn-brand-g' },
  { id: 'devai-landing-after', file: 'devai-landing-after.html', states: [{ tag: '1280', w: 1280, h: 800 }, { tag: '375', w: 375, h: 812 }], primary: '.btn-primary' },
  // 2차 안(2026-12-22): 2배율 스크린샷. 측정값은 같은 규칙으로 계산
  { id: 'devai-landing-after-v2', file: 'devai-landing-after-v2.html', states: [{ tag: '1280', w: 1280, h: 800, dpr: 2 }, { tag: '375', w: 375, h: 812, dpr: 2 }], primary: '.btn-primary' },
  // 3차 후보(2026-12-22): 같은 규칙. 시각 승인 전
  { id: 'devai-landing-after-v3', file: 'devai-landing-after-v3.html', states: [{ tag: '1280', w: 1280, h: 800, dpr: 2 }, { tag: '375', w: 375, h: 812, dpr: 2 }], primary: '.btn-primary' },
];

// 브라우저 안에서 실행되는 측정 함수
const probe = (primarySel) => {
  const isTransparent = (c) => !c || c === 'rgba(0, 0, 0, 0)' || c === 'transparent';
  const hasBorder = (cs) => ['Top', 'Right', 'Bottom', 'Left'].some((s) => parseFloat(cs['border' + s + 'Width']) > 0 && cs['border' + s + 'Style'] !== 'none');
  const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; };
  const boxy = (el) => { const cs = getComputedStyle(el); return visible(el) && (hasBorder(cs) || !isTransparent(cs.backgroundColor)); };
  const body = document.body;
  // 중첩 깊이: 테두리 또는 배경이 있는 요소 중, 본문 안에서 조상으로 같은 종류가 몇 겹 있는지
  let maxDepth = 0;
  for (const el of body.querySelectorAll('*')) {
    if (!boxy(el)) continue;
    let d = 1; let p = el.parentElement;
    while (p && p !== body) { if (boxy(p)) d++; p = p.parentElement; }
    if (d > maxDepth) maxDepth = d;
  }
  // 강조 색 면: 배경색이 있는 Badge·버튼·알약
  let emphasis = 0;
  for (const el of body.querySelectorAll('.badge, .btn, .pill, [class*="badge"], [class*="btn"]')) {
    if (visible(el) && !isTransparent(getComputedStyle(el).backgroundColor)) emphasis++;
  }
  // 제목 2줄 이상인 목록 행 수(.ttl 또는 목록 행 제목)
  let twoLineTitles = 0; let titles = 0;
  for (const el of body.querySelectorAll('.ttl')) {
    if (!visible(el)) continue; titles++;
    const lh = parseFloat(getComputedStyle(el).lineHeight) || 24;
    if (el.getBoundingClientRect().height >= lh * 1.5) twoLineTitles++;
  }
  // 주 행동 하단 y(문서 기준)
  const pr = [...body.querySelectorAll(primarySel)].find(visible);
  const primaryBottom = pr ? Math.round(pr.getBoundingClientRect().bottom + window.scrollY) : null;
  return {
    horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    maxNestingDepth: maxDepth,
    emphasisFills: emphasis,
    titleRows: titles,
    twoLineTitleRows: twoLineTitles,
    primaryActionBottomY: primaryBottom,
    documentHeight: document.documentElement.scrollHeight,
  };
};

(async () => {
  const browser = await chromium.launch();
  const out = { measuredAt: new Date().toISOString(), engine: 'chromium', note: '보조 지표. 수치 개선 = 시각 품질 통과 아님. 사람 시각 검수 NOT_RUN.', cases: {} };
  for (const c of CASES) {
    out.cases[c.id] = {};
    for (const st of c.states) {
      const page = await browser.newPage({ viewport: { width: st.w, height: st.h }, deviceScaleFactor: st.dpr || 1 });
      const consoleErrors = []; const external = []; const failed = [];
      page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
      page.on('pageerror', (e) => consoleErrors.push(String(e.message || e)));
      page.on('request', (r) => { const u = r.url(); if (!u.startsWith('file:') && !u.startsWith('data:')) external.push(u); });
      page.on('requestfailed', (r) => failed.push(r.url()));
      const file = 'file://' + path.join(DIR, c.file) + (st.hash || '');
      await page.goto(file, { waitUntil: 'load' });
      if (st.click) { await page.click('nav.list .row >> nth=0'); await page.waitForTimeout(300); }
      await page.evaluate(() => document.fonts && document.fonts.ready);
      const m = await page.evaluate(probe, c.primary);
      const shot = path.join(SHOTS, `${c.id}-${st.tag}.png`);
      await page.screenshot({ path: shot, fullPage: !st.click });
      out.cases[c.id][st.tag] = { ...m, consoleErrors: consoleErrors.length, consoleErrorMessages: consoleErrors.slice(0, 5), externalRequests: external.length, failedRequests: failed.length, screenshot: 'shots/' + path.basename(shot) };
      await page.close();
    }
  }
  await browser.close();
  fs.writeFileSync(path.join(DIR, 'measure.json'), JSON.stringify(out, null, 2) + '\n');
  console.log('written');
})().catch((e) => { console.error(e); process.exit(1); });
