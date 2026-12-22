// 대표 화면 Before/After 재현 시안 측정 (1회 실행). 스크래치 전용, 제품·CI에 연결하지 않는다.
// 로직 출처: docs/proposals/2026-12-ds-v2/content/responsive/measure.js (collect·판정 규칙을 복제해 화면·언어·폭을 설정으로 받는다).
//
// 실행(설정 없음 = 기존 1회 실행과 동일: 시안 3개, KO/EN, 7폭, 200% 텍스트, 360·1440 스크린샷):
//   NODE_PATH=$(npm root -g) node measure-v2.js
// 실행(설정 파일 + 출력 경로 지정, 기존 원자료를 덮어쓰지 않으려면 --out에 새 폴더를 준다):
//   NODE_PATH=$(npm root -g) node measure-v2.js --config <설정.json> --out <새 출력 폴더>
//
// 설정 JSON 필드(모두 선택, 없으면 기본값):
//   targets      [{ "id": "이름", "src": "절대 경로 | file:// | http(s)://" }]  기본: 이 폴더의 시안 3개
//                상대 경로 src는 설정 파일 폴더 기준으로 해석한다.
//   langs        ["ko","en"]   URL 해시(#ko, #en)로 전달한다
//   widths       [320, ...]    CSS px 폭 목록
//   zoomFactor   2             텍스트 전용 확대 배율(측정 요소 font-size·line-height에 곱함). 브라우저 확대 아님
//   zoomWidth    320           확대 측정 폭
//   shotsDir     "shots"      스크린샷 폴더(출력 폴더 기준 상대 또는 절대 경로)
//   shotWidths   [360, 1440]   스크린샷을 찍을 폭(KO만)
//   shotDsf      1             스크린샷 deviceScaleFactor(측정 값은 항상 dsf 1로 잰다)
//   (shotsDir 상대 경로: 설정 파일이 있으면 설정 파일 폴더 기준, 없으면 --out 기준)
//   shots        true          false면 스크린샷을 찍지 않는다
// 출력(출력 폴더 기준): results.json(요소 단위), summary.json(집계 {browser, summary}).
//
// 판정 규칙(자동만): orphan(마지막 줄 KO ≤2자 / EN 1단어, 줄이 2개 이상일 때), hOverflow(scrollWidth > clientWidth+1),
//                  ellipsis(computed text-overflow 또는 line-clamp), clipped(오른쪽 경계 밖 글자 수),
//                  textSplit(computed display가 flex/inline-flex/grid/inline-grid인 요소가 공백 아닌 직접 텍스트와 보이는 자식 요소를 함께 가지거나,
//                  텍스트를 가진 자식이 2개 이상인 경우: 의미 묶음 span이 flex item으로 갈라지는 결함). 의미·균형·그 밖의 시각 결함은 판정하지 않는다.
// 측정 키: `${id}|${lang}|${width}|100%` 와 `${id}|${lang}|${zoomWidth}|text-${zoomFactor}x`.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const DIR = __dirname;
const DEFAULT_TARGETS = ['dev-ai-landing', 'finance-home', 'carelog-schedule'].map((n) => ({ id: n, src: path.join(DIR, n + '.html') }));
const DEFAULTS = {
  targets: DEFAULT_TARGETS,
  langs: ['ko', 'en'],
  widths: [320, 360, 390, 430, 768, 1024, 1440],
  zoomFactor: 2,
  zoomWidth: 320,
  shotsDir: 'shots',
  shotWidths: [360, 1440],
  shotDsf: 1,
  shots: true,
};

function parseArgs(argv) {
  const out = { config: null, out: DIR };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--config') out.config = path.resolve(argv[++i]);
    else if (argv[i] === '--out') out.out = path.resolve(argv[++i]);
    else throw new Error('알 수 없는 인자: ' + argv[i]);
  }
  return out;
}

function loadConfig(args) {
  const cfg = { ...DEFAULTS };
  let baseDir = DIR;
  if (args.config) {
    const raw = JSON.parse(fs.readFileSync(args.config, 'utf8'));
    baseDir = path.dirname(args.config);
    Object.assign(cfg, raw);
  }
  cfg.targets = cfg.targets.map((t) => {
    if (!/^[A-Za-z0-9._-]+$/.test(t.id)) throw new Error('targets[].id는 [A-Za-z0-9._-]만 허용: ' + t.id);
    const src = /^(file:|https?:)/.test(t.src) || path.isAbsolute(t.src) ? t.src : path.resolve(baseDir, t.src);
    return { id: t.id, src };
  });
  const outDir = args.out;
  cfg.outDir = outDir;
  // 상대 shotsDir: 설정 파일이 있으면 설정 파일 폴더 기준, 없으면 출력 폴더 기준
  cfg.shotsPath = path.isAbsolute(cfg.shotsDir) ? cfg.shotsDir : path.join(args.config ? baseDir : outDir, cfg.shotsDir);
  return cfg;
}

function urlOf(src, lang) {
  const base = /^(file:|https?:)/.test(src) ? src : 'file://' + src;
  return base + '#' + lang;
}

// 브라우저 안에서 실행되는 측정 함수 (measure.js와 동일 판정)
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
    let textSplit = false;
    if (/^(inline-)?(flex|grid)$/.test(cs.display)) {
      const kids = Array.from(el.children).filter((k) => k.getClientRects().length > 0);
      const hasText = Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim() !== '');
      const textKids = kids.filter((k) => k.textContent.trim() !== '');
      textSplit = (hasText && kids.length > 0) || textKids.length >= 2;
    }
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
      textSplit,
      display: cs.display,
    });
  });
  const pageOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
  return { items, pageOverflow, fontOk };
}

// 텍스트 전용 확대(측정 요소 font-size·line-height × factor, 브라우저 확대 아님)
function zoomText(factor) {
  document.querySelectorAll('[data-m]').forEach((el) => {
    if (el.getClientRects().length === 0) return;
    const cs = getComputedStyle(el);
    el.style.fontSize = parseFloat(cs.fontSize) * factor + 'px';
    el.style.lineHeight = parseFloat(cs.lineHeight) * factor + 'px';
  });
}

function summarize(items) {
  const s = { elements: items.length, orphans: 0, hOverflow: 0, ellipsis: 0, clipped: 0, multiLine: 0, textSplit: 0 };
  for (const it of items) {
    if (it.textSplit) s.textSplit++;
    if (it.orphan) s.orphans++;
    if (it.hOverflow) s.hOverflow++;
    if (it.ellipsis) s.ellipsis++;
    if (it.clippedChars > 0) s.clipped++;
    if (it.lines >= 2) s.multiLine++;
  }
  return s;
}

(async () => {
  const cfg = loadConfig(parseArgs(process.argv.slice(2)));
  fs.mkdirSync(cfg.outDir, { recursive: true });
  if (cfg.shots) fs.mkdirSync(cfg.shotsPath, { recursive: true });
  const browser = await chromium.launch();
  const version = browser.version();
  const results = { generatedBy: 'measure-v2.js', browser: version, widths: cfg.widths, pages: cfg.targets.map((t) => t.id), langs: cfg.langs, config: { targets: cfg.targets.map((t) => t.id), langs: cfg.langs, widths: cfg.widths, zoomFactor: cfg.zoomFactor, zoomWidth: cfg.zoomWidth, shotWidths: cfg.shotWidths, shotDsf: cfg.shotDsf }, runs: [] };
  const summary = {};
  // data-m 표식이 없어 측정 요소가 0개인 실행. 0개는 통과가 아니므로 마지막에 실패로 끝낸다.
  const zeroRuns = [];

  for (const t of cfg.targets) {
    for (const lang of cfg.langs) {
      const url = urlOf(t.src, lang);
      for (const w of cfg.widths) {
        const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
        const page = await ctx.newPage();
        await page.goto(url);
        await page.evaluate(() => document.fonts.ready);
        const r = await page.evaluate(collect);
        const key = `${t.id}|${lang}|${w}|100%`;
        results.runs.push({ page: t.id, lang, width: w, zoom: '100%', pageOverflow: r.pageOverflow, fontLoaded: r.fontOk, items: r.items });
        summary[key] = { ...summarize(r.items), pageOverflow: r.pageOverflow };
        if (r.items.length === 0) zeroRuns.push(`${t.id} ${lang} ${w}px (${url})`);
        await ctx.close();
        if (cfg.shots && lang === 'ko' && cfg.shotWidths.includes(w)) {
          const sctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: cfg.shotDsf });
          const sp = await sctx.newPage();
          await sp.goto(url);
          await sp.evaluate(() => document.fonts.ready);
          await sp.screenshot({ path: path.join(cfg.shotsPath, `${t.id}-w${w}-ko.png`), fullPage: true });
          await sctx.close();
        }
      }
      // 텍스트 확대 (zoomWidth 폭)
      const ctx = await browser.newContext({ viewport: { width: cfg.zoomWidth, height: 900 }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      await page.goto(url);
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(zoomText, cfg.zoomFactor);
      const r = await page.evaluate(collect);
      const key = `${t.id}|${lang}|${cfg.zoomWidth}|text-${cfg.zoomFactor}x`;
      results.runs.push({ page: t.id, lang, width: cfg.zoomWidth, zoom: `text-${cfg.zoomFactor}x`, pageOverflow: r.pageOverflow, fontLoaded: r.fontOk, items: r.items });
      summary[key] = { ...summarize(r.items), pageOverflow: r.pageOverflow };
      if (r.items.length === 0) zeroRuns.push(`${t.id} ${lang} ${cfg.zoomWidth}px text-${cfg.zoomFactor}x (${url})`);
      await ctx.close();
    }
  }

  await browser.close();
  fs.writeFileSync(path.join(cfg.outDir, 'results.json'), JSON.stringify(results, null, 1));
  fs.writeFileSync(path.join(cfg.outDir, 'summary.json'), JSON.stringify({ browser: version, summary }, null, 1));
  console.log('runs', results.runs.length, 'elements', results.runs.reduce((a, r) => a + r.items.length, 0), 'keys', Object.keys(summary).length);
  if (zeroRuns.length) {
    for (const z of zeroRuns) console.error('측정 요소 0개(data-m 없음): ' + z);
    console.error('측정 대상에는 data-m 표식이 필요하다. 0개는 통과가 아니다. 결과 파일은 위 실행 포함해 그대로 기록했다.');
    process.exitCode = 2;
  }
})().catch((e) => { console.error(e); process.exit(1); });
