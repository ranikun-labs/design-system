// Responsive Content Layout 측정 스크립트 (1회 실행용). 설계 초안 부속 도구이며 제품·CI에 연결하지 않는다.
//
// 실행: NODE_PATH=<playwright가 설치된 node_modules 경로> node measure.js
//   예) NODE_PATH=$(npm root -g) node measure.js
//   playwright는 설치하지 않는다(이미 설치된 패키지 경로를 NODE_PATH로 지정). 이미 설치된 chromium을 쓴다(PLAYWRIGHT_BROWSERS_PATH 환경변수 사용 가능).
//
// 산출물(이 파일과 같은 폴더):
//   results.json   폭·변형·케이스별 요소 단위 측정값 (줄 수, 마지막 줄 글자 수, 가로 넘침, 말줄임, 글꼴 크기)
//   summary.json   폭·변형별 집계
//   shots/*.png    스크린샷: 320·768·1440은 dsf 2(전체 페이지), 1024는 dsf 1, 200% 확대는 320 dsf 1.
//                   360·390·430은 측정만 하고 스크린샷은 생략(PNG 총량 상한 8MB, 측정값은 results.json에 있음)
//
// 판정 규칙(자동 검사만):
//   orphan(고립)  : 줄이 2줄 이상이고 마지막 줄이 한국어 2자 이하, 또는 영어 1단어
//   hOverflow     : scrollWidth > clientWidth + 1
//   vOverflow     : scrollHeight > clientHeight + 1 (고정 높이 버튼 확인용)
//   ellipsis      : computed text-overflow === 'ellipsis'
//   clipped       : 요소 오른쪽 경계 밖으로 나간 글자 수
// 의미·균형·강조는 판정하지 않는다(사람 시각 검수).
//
// 200% 확대 방법: 브라우저 확대가 아니라 "텍스트 전용 2배"다. 측정 요소의 computed font-size와
// line-height를 2배로 인라인 적용한다(px 고정 토큰 대응). 실제 사용자 설정 확대는 NOT_RUN.

const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const DIR = __dirname;
const SHOTS = path.join(DIR, 'shots');
const PAGE = 'file://' + path.join(DIR, 'index.html');
const WIDTHS = [320, 360, 390, 430, 768, 1024, 1440];
const DSF2 = new Set([320, 768, 1440]);

// 브라우저 안에서 실행되는 측정 함수
function collect() {
  const items = [];
  const fontOk = document.fonts.check('16px "Pretendard Variable"');
  document.querySelectorAll('[data-m]').forEach((el) => {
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
    const firstW = n ? lines[0].right - lines[0].left : 0;
    const lastW = n ? last.right - last.left : 0;
    items.push({
      key: [el.dataset.p, el.dataset.c, el.dataset.part || '', el.dataset.v, el.dataset.l].join('|'),
      p: el.dataset.p, c: el.dataset.c, part: el.dataset.part || '', v: el.dataset.v, l: lang,
      text: el.textContent.replace(/\s+/g, ' ').trim().slice(0, 60),
      fontSize: cs.fontSize, lineHeight: cs.lineHeight, fontFamily: cs.fontFamily.split(',')[0],
      fontLoaded: fontOk,
      boxWidth: el.clientWidth,
      lines: n,
      lastLineText: last.text,
      lastChars: lastChars,
      lastWords: lastWords,
      lastWidthRatio: n >= 2 && firstW > 0 ? +(lastW / firstW).toFixed(2) : null,
      orphan: orphan,
      hOverflow: el.scrollWidth > el.clientWidth + 1,
      vOverflow: el.scrollHeight > el.clientHeight + 1,
      ellipsis: cs.textOverflow === 'ellipsis' || cs.webkitLineClamp !== 'none' && cs.webkitLineClamp !== '',
      clippedChars: clipped,
      wordBreak: cs.wordBreak,
      overflowWrap: cs.overflowWrap,
      textWrap: cs.getPropertyValue('text-wrap') || cs.getPropertyValue('text-wrap-mode') || '',
    });
  });
  const pageOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
  return { items, pageOverflow, fontOk };
}

// 200% 텍스트 전용 확대: 측정 요소의 글자 크기와 행간을 2배로
function zoomText2x() {
  document.querySelectorAll('[data-m]').forEach((el) => {
    const cs = getComputedStyle(el);
    el.style.fontSize = (parseFloat(cs.fontSize) * 2) + 'px';
    el.style.lineHeight = (parseFloat(cs.lineHeight) * 2) + 'px';
  });
}

function summarize(items) {
  const by = {};
  for (const it of items) {
    const k = it.v;
    by[k] = by[k] || { elements: 0, orphans: 0, hOverflow: 0, vOverflow: 0, ellipsis: 0, clipped: 0, multiLine: 0 };
    const s = by[k];
    s.elements++;
    if (it.orphan) s.orphans++;
    if (it.hOverflow) s.hOverflow++;
    if (it.vOverflow) s.vOverflow++;
    if (it.ellipsis) s.ellipsis++;
    if (it.clippedChars > 0) s.clipped++;
    if (it.lines >= 2) s.multiLine++;
  }
  return by;
}

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const browser = await chromium.launch();
  const results = { generatedBy: 'measure.js', browser: browser.version(), widths: WIDTHS, runs: [] };
  const summaryOut = {};

  for (const w of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    const r = await page.evaluate(collect);
    results.runs.push({ width: w, zoom: '100%', pageOverflow: r.pageOverflow, fontLoaded: r.fontOk, items: r.items });
    summaryOut[w + 'px_100'] = summarize(r.items);
    if (w === 1024) await page.screenshot({ path: path.join(SHOTS, `w${w}-dsf1.png`), fullPage: true });
    await ctx.close();

    if (DSF2.has(w)) {
      const ctx2 = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 });
      const p2 = await ctx2.newPage();
      await p2.goto(PAGE);
      await p2.evaluate(() => document.fonts.ready);
      await p2.screenshot({ path: path.join(SHOTS, `w${w}-dsf2.png`), fullPage: true });
      await ctx2.close();
    }
  }

  // 200% 텍스트 확대 at 320
  {
    const ctx = await browser.newContext({ viewport: { width: 320, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(zoomText2x);
    const r = await page.evaluate(collect);
    results.runs.push({ width: 320, zoom: 'text-2x', pageOverflow: r.pageOverflow, fontLoaded: r.fontOk, items: r.items });
    summaryOut['320px_text2x'] = summarize(r.items);
    await page.screenshot({ path: path.join(SHOTS, 'zoom200-w320-dsf1.png'), fullPage: true });
    await ctx.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(DIR, 'results.json'), JSON.stringify(results, null, 2));
  fs.writeFileSync(path.join(DIR, 'summary.json'), JSON.stringify(summaryOut, null, 2));
  console.log(JSON.stringify(summaryOut, null, 2));
})().catch((e) => { console.error(e); process.exit(1); });
