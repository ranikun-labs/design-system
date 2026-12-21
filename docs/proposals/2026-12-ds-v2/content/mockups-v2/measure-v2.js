// 대표 화면 3곳 Before/After 재현 시안 측정 (1회 실행). 스크래치 전용, 제품·CI에 연결하지 않는다.
// 로직 출처: docs/proposals/2026-12-ds-v2/content/responsive/measure.js (collect·판정 규칙을 복제해 화면 3개·KO/EN으로 확장).
// 실행: NODE_PATH=$(npm root -g) node measure-v2.js
// 산출: results.json(요소 단위), summary.json(집계), shots/*.png(360·1440, dsf1, KO)
// 판정 규칙(자동만): orphan(마지막 줄 KO ≤2자 / EN 1단어, 줄이 2개 이상일 때), hOverflow(scrollWidth > clientWidth+1),
//                  ellipsis(computed text-overflow 또는 line-clamp), clipped(오른쪽 경계 밖 글자 수). 의미·균형은 판정하지 않는다.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const DIR = __dirname;
const PAGES = ['dev-ai-landing', 'finance-home', 'carelog-schedule'];
const LANGS = ['ko', 'en'];
const WIDTHS = [320, 360, 390, 430, 768, 1024, 1440];
const SHOT_WIDTHS = new Set([360, 1440]);

function collect() {
  const items = [];
  const fontOk = document.fonts.check('16px "Pretendard Variable"');
  document.querySelectorAll('[data-m]').forEach((el) => {
    if (el.getClientRects().length === 0) return; // 숨은 언어 블록 제외
    const cs = getComputedStyle(el);
    const fs = parseFloat(cs.fontSize);
    const box = el.getBoundingClientRect();
    const boxRight = box.right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth);
    const chars = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const t = node.textContent;
      for (let i = 0; i < t.length; i++) {
        const r = document.createRange();
        r.setStart(node, i);
        r.setEnd(node, i + 1);
        const rects = r.getClientRects();
        if (!rects.length) continue;
        const rc = rects[0];
        chars.push({ ch: t[i], top: rc.top, left: rc.left, right: rc.right, w: rc.width });
      }
    }
    const lines = [];
    let cur = null;
    let clipped = 0;
    for (const c of chars) {
      if (c.left >= boxRight - 1 && c.w > 0 && !/\s/.test(c.ch)) { clipped++; continue; }
      if (/\s/.test(c.ch)) { if (cur) cur.text += ' '; continue; }
      if (!cur || Math.abs(c.top - cur.top) > fs * 0.5) {
        cur = { top: c.top, text: '', left: Infinity, right: -Infinity };
        lines.push(cur);
      }
      cur.text += c.ch;
      cur.left = Math.min(cur.left, c.left);
      cur.right = Math.max(cur.right, c.right);
    }
    lines.forEach((l) => { l.text = l.text.trim(); });
    const n = lines.length;
    const last = lines[n - 1] || { text: '', left: 0, right: 0 };
    const lastChars = last.text.replace(/\s/g, '').length;
    const lastWords = last.text.split(/\s+/).filter(Boolean).length;
    const lang = el.dataset.l;
    const orphan = n >= 2 && (lang === 'ko' ? lastChars <= 2 : lastWords <= 1);
    const clampOn = cs.webkitLineClamp !== 'none' && cs.webkitLineClamp !== '';
    items.push({
      p: el.dataset.p, c: el.dataset.c, v: el.dataset.v, l: lang,
      text: el.textContent.replace(/\s+/g, ' ').trim().slice(0, 70),
      fontSize: cs.fontSize, lineHeight: cs.lineHeight, fontWeight: cs.fontWeight,
      wordBreak: cs.wordBreak, overflowWrap: cs.overflowWrap,
      fontLoaded: fontOk,
      boxWidth: el.clientWidth,
      lines: n,
      lastLineText: last.text,
      lastChars,
      lastWords,
      orphan,
      hOverflow: el.scrollWidth > el.clientWidth + 1,
      ellipsis: cs.textOverflow === 'ellipsis' || clampOn,
      clippedChars: clipped,
    });
  });
  const pageOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
  return { items, pageOverflow, fontOk };
}

// 200% 텍스트 전용 확대(측정 요소 font-size·line-height ×2, 브라우저 확대 아님)
function zoomText2x() {
  document.querySelectorAll('[data-m]').forEach((el) => {
    if (el.getClientRects().length === 0) return;
    const cs = getComputedStyle(el);
    el.style.fontSize = parseFloat(cs.fontSize) * 2 + 'px';
    el.style.lineHeight = parseFloat(cs.lineHeight) * 2 + 'px';
  });
}

function summarize(items) {
  const s = { elements: items.length, orphans: 0, hOverflow: 0, ellipsis: 0, clipped: 0, multiLine: 0 };
  for (const it of items) {
    if (it.orphan) s.orphans++;
    if (it.hOverflow) s.hOverflow++;
    if (it.ellipsis) s.ellipsis++;
    if (it.clippedChars > 0) s.clipped++;
    if (it.lines >= 2) s.multiLine++;
  }
  return s;
}

(async () => {
  fs.mkdirSync(path.join(DIR, 'shots'), { recursive: true });
  const browser = await chromium.launch();
  const version = browser.version();
  const results = { generatedBy: 'measure-v2.js', browser: version, widths: WIDTHS, pages: PAGES, langs: LANGS, runs: [] };
  const summary = {};

  for (const pg of PAGES) {
    for (const lang of LANGS) {
      const url = 'file://' + path.join(DIR, pg + '.html') + '#' + lang;
      for (const w of WIDTHS) {
        const dsf = 1;
        const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: dsf });
        const page = await ctx.newPage();
        await page.goto(url);
        await page.evaluate(() => document.fonts.ready);
        const r = await page.evaluate(collect);
        const key = `${pg}|${lang}|${w}|100%`;
        results.runs.push({ page: pg, lang, width: w, zoom: '100%', pageOverflow: r.pageOverflow, fontLoaded: r.fontOk, items: r.items });
        summary[key] = { ...summarize(r.items), pageOverflow: r.pageOverflow };
        if (lang === 'ko' && SHOT_WIDTHS.has(w)) {
          await page.screenshot({ path: path.join(DIR, 'shots', `${pg}-w${w}-ko.png`), fullPage: true });
        }
        await ctx.close();
      }
      // 200% 텍스트 확대 (320 폭)
      const ctx = await browser.newContext({ viewport: { width: 320, height: 900 }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      await page.goto(url);
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(zoomText2x);
      const r = await page.evaluate(collect);
      const key = `${pg}|${lang}|320|text-2x`;
      results.runs.push({ page: pg, lang, width: 320, zoom: 'text-2x', pageOverflow: r.pageOverflow, fontLoaded: r.fontOk, items: r.items });
      summary[key] = { ...summarize(r.items), pageOverflow: r.pageOverflow };
      await ctx.close();
    }
  }

  await browser.close();
  fs.writeFileSync(path.join(DIR, 'results.json'), JSON.stringify(results, null, 1));
  fs.writeFileSync(path.join(DIR, 'summary.json'), JSON.stringify({ browser: version, summary }, null, 1));
  console.log('runs', results.runs.length, 'elements', results.runs.reduce((a, r) => a + r.items.length, 0));
})().catch((e) => { console.error(e); process.exit(1); });
