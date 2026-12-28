#!/usr/bin/env node
// 완성된 HTML 화면 한 장을 폭·글자 크기·상태별로 열어 재고, 합격·불합격 근거를 result.json으로 남긴다.
// 표식(data-m) 없이 보이는 모든 요소를 잰다. 결함이 있거나 못 쟀으면 종료 코드가 0이 아니다.
//
// 실행: node scripts/measure-screen.mjs --config <설정.json> --out <출력 폴더>
//   playwright는 이 저장소, NODE_PATH, `npm root -g` 순으로 찾는다. 저장소 의존성으로 넣지 않는다.
// 설정: { schema: 1, file: "/절대/index.html",
//         views: [{ id, width, height, textScale, hash, expectAttrs, allowedColors, expectTexts }],
//         name: { expected: [], forbidden: [] }, requireLabels: { mockup, sampleData } }
//   expectTexts(선택): [{ id, kind: "text"|"action", text }]. 화면에 있어야 할 문구와 조작. text의 {{이름}}은 바뀌는 값이다.
// 출력: <출력 폴더>/result.json, <view id>.png. result.json은 끝까지 잰 경우에만 생긴다(시작할 때 이전 것을 지운다).
// 요청: 측정 대상 파일 자신과 data:·blob:만 허용한다. 다른 로컬 파일, 외부 주소, 다른 문서로의 이동은 막고 blockedRequests에 남긴다.
// 종료 코드: 0 = 불합격 0·못 잰 검사 0, 1 = 불합격 있음, 2 = 못 잰 검사(NOT_RUN) 있음 또는 실행 실패.
//   불합격과 NOT_RUN이 함께 있으면 2다. 두 수는 summary에 따로 있다.
// status: PASS | FAIL | NOT_RUN | SKIPPED(설정이 요구하지 않음). level: fail(불합격 사유) | notice(알림).
//   notice의 FAIL은 "살펴볼 것이 있음"이라는 뜻이고 종료 코드에 영향이 없다.
//   summary.fail·notice·notRun은 (view × 검사) 수다. 건수는 각 검사의 findings, 20건을 넘으면 total에 있다.
//   summary.skipped·skippedChecks: 설정이 요구하지 않아 안 한 검사의 수와 [{view, id, reason}] 목록. 불합격·종료 코드에 들어가지 않는다.
//   summary.notRunChecks: 못 잰 검사([{view, id, reason}]). 측정 실패로 못 잰 화면은 reason이 "측정 실패:"로 시작한다.
//   화면 측정이 통째로 실패하면 요구하지 않은 검사도 notRunChecks에 들어간다(expected-text 제외).
//
// 검출하는 것(fail): 페이지 가로 넘침(overflow-x:hidden이 가린 것 포함), 말줄임 없이 잘린 글자·조작 요소,
//   JS 오류, 요청한 상태 속성 미반영, 제품 이름 자리·문서 제목의 틀린 이름, 금지한 이름, 시안·가상 데이터 표시 누락.
// 알리기만 하는 것(notice): 말줄임, 스크롤 영역, 이름 자리 없음, 허용 목록 밖의 색, 정렬 축 차이, 겹침, 대비,
//   실제로 눌리는 크기가 24px 미만(WCAG 2.5.8 AA)이나 44px 미만(자체 권장)인 조작 요소(보이는 크기와 눌리는 크기를 함께 적는다),
//   줄 사이에서 갈라진 날짜·시각(date-wrap),
//   expectTexts 중 보이지 않는 것(expected-text). 없다는 사실만 말하고, 일부러 바꿨는지 빠뜨렸는지는 판정하지 않는다.
//   정렬·겹침·색은 의도한 디자인일 수 있어 판정하지 않는다.
// 못 하는 것: 디자인 품질·카피, 이미지·canvas·SVG 안의 글자와 색, 그라데이션·이미지 위 글자의 대비,
//   실제 조작(클릭·키보드), 화면 낭독기, 브라우저 확대(textScale은 글자만 키운다), Chromium 외 브라우저,
//   속성만 바꾸고 화면은 그대로인 상태, 닫힌 shadow DOM 안의 내용(알아채지도 못한다), 글꼴이 대체됐는지,
//   처음 2초가 지난 뒤 늦게 바뀌는 화면(재는 동안 바뀌면 NOT_RUN), 다른 요소에 덮인 시안 표시 문구,
//   끝없는 애니메이션의 첫 장면 외의 순간. iframe·shadow DOM은 재지 못하므로 있으면 NOT_RUN으로 둔다.
// 조건: 실제 화면 높이와 전체 높이(촬영 조건) 양쪽에서 재고 결함을 합친다. 촬영 앞뒤 결과가 다르거나, 계속 바뀌는 화면이거나,
//   200% 확대가 되돌려지면 NOT_RUN이다. 시계처럼 글자가 계속 바뀌는 화면도 여기에 든다.
// 오탐 가능: overflow:hidden으로 만든 캐러셀의 화면 밖 카드는 잘림으로 나온다.
// expected-text: 원래 화면 높이에서 실제로 보이는 글자와 비교한다(공백 무시, 자르지 않고 모두 남김). 스크롤하면 보이는 글자는 있는 것으로 본다.
//   숨김·투명·화면 밖·잘리거나 말줄임으로 가려진 글자는 없는 것으로 본다. {{이름}} 자리는 같은 덩어리 안의 1~200자다.
//   action은 조작 요소의 이름 전체가 같아야 한다(앞뒤 기호는 무시). 보이는 조작 요소라면 숨긴 이름(aria-label, 낭독기 전용 글자, alt, SVG title)도 인정한다. 이름에 개수 등이 붙으면 {{이름}}으로 적는다.
//   요청한 화면에는 visibleText(보이는 글자, 최대 2만 자, 넘으면 visibleTextTruncated: true)와
//   visibleActions(보이는 조작의 이름, 입력한 값 제외, 최대 300개, 넘으면 visibleActionsTruncated: true)를 함께 남긴다.
//   visibleLinks(보이는 링크마다 { name, href }. 이름이 여럿이면 각각 한 줄, 이름이 없으면 name ""; href는 속성 원문, 없으면 null.
//   a[href]·svg a의 xlink:href·role=link를 본다. 최대 300줄, 넘으면 visibleLinksTruncated: true).
//   visibleTitle(보이는 h1의 글자, h1이 없으면 문서 순서에서 앞선 보이는 제목(h2~h6, role=heading), 없으면 null).
//   보이는 h1이 둘 이상이면 visibleTitles에 모두 남긴다(최대 10개, 넘으면 visibleTitlesTruncated: true).
//   제목은 보이는 글자가 있어야 센다. "보이는"은 위 검사들과 같은 기준이며 열린 대화상자에 가려진 요소는 가리는 것으로 판정하지 않는다.
//   놓칠 수 있음: 짧은 문구가 더 긴 다른 문장 안에 있거나 반대 뜻의 문장 안에 있어도 있음으로 본다.
// date-wrap: 한 덩어리로 읽는 날짜·시각(요일, 오전·오후, ~ 범위, 영어 표기 포함)이 글자 상자 기준으로 두 줄 이상에 놓이면 알린다.
//   같은 글줄이나 가로 flex의 한 줄 안에서만 잇는다. 각자 블록, 표의 칸, 세로 flex, grid, <br>로 나눈 것은 의도한 배치로 본다.
//   각 건에 width, textScale, lines(줄별 글자), neededPx(한 줄에 필요한 폭), roomPx(형제를 비켜 놓을 때 쓸 수 있는 폭)가 있다.
//   unavoidable: true는 neededPx가 roomPx보다 커서 배치를 바꿔도 한 줄에 둘 수 없다는 뜻이다.
//   못 하는 것: 입력칸·::before의 날짜, "다음 주 화요일"·"3일 전" 같은 표현, 한국어·영어 외의 표기.
//
// 계산 출처: 잘림·글자 확대 = docs/proposals/2026-12-ds-v2/content/mockups-v2/measure-v2.js,
//   대비·JS 오류 = preview/shoot.js. 두 파일은 불러오면 바로 실행되는 형태라 계산만 옮겼고 원본은 바꾸지 않았다.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const MAX_FINDINGS = 20;
const MAX_VISIBLE_TEXT = 20_000;
const MAX_VISIBLE_ACTIONS = 300;
const MAX_VISIBLE_LINKS = 300;
const MAX_VISIBLE_TITLES = 10;
const STEP_TIMEOUT_MS = 20_000;
const PARALLEL_VIEWS = 4;
const FIRST_SETTLE = { min: 2000, quiet: 300, max: 5000 }; // 늦게 그려지는 화면을 기다린다
const NEXT_SETTLE = { min: 400, quiet: 300, max: 3000 };
const LEVELS = {
  'page-overflow': 'fail', 'text-clipped': 'fail', 'text-ellipsis': 'notice', 'scroll-region': 'notice',
  'js-error': 'fail', 'state-rendered': 'fail', 'product-name': 'fail', 'product-name-missing': 'notice',
  'mockup-label': 'fail', 'sample-data-label': 'fail', 'off-theme-color': 'notice', 'align-axis': 'notice',
  overlap: 'notice', contrast: 'notice', 'touch-target': 'notice', 'expected-text': 'notice',
  'date-wrap': 'notice',
};
const TEXT_CHECKS = ['text-clipped', 'text-ellipsis', 'product-name', 'product-name-missing', 'mockup-label', 'sample-data-label', 'contrast', 'expected-text', 'date-wrap'];
// iframe·shadow DOM 안을 못 재면 "문제 없음"이라고 말할 수 없는 검사
const DOM_FAIL_CHECKS = ['page-overflow', 'text-clipped', 'product-name', 'date-wrap'];

const sha256 = (data) => createHash('sha256').update(data).digest('hex');
const die = (message) => { throw new Error(message); };

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 2) {
    if (!['--config', '--out'].includes(argv[i]) || !argv[i + 1]) die('사용법: node scripts/measure-screen.mjs --config <설정.json> --out <출력 폴더>');
    args[argv[i].slice(2)] = resolve(argv[i + 1]);
  }
  return args;
}

function checkConfig(cfg) {
  const strings = (v) => v === undefined || (Array.isArray(v) && v.every((s) => typeof s === 'string' && s.trim()));
  if (cfg?.schema !== 1) die('설정 schema는 1이어야 한다');
  if (typeof cfg.file !== 'string' || !isAbsolute(cfg.file)) die('설정 file은 절대 경로여야 한다');
  if (!Array.isArray(cfg.views) || cfg.views.length === 0) die('설정 views가 비어 있다. 0개는 통과가 아니다');
  const ids = new Set();
  for (const v of cfg.views) {
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(v.id ?? '')) die(`views[].id 형식 오류: ${v.id}`);
    if (ids.has(v.id)) die(`views[].id 중복: ${v.id}`);
    ids.add(v.id);
    for (const k of ['width', 'height']) if (!Number.isInteger(v[k]) || v[k] < 1) die(`${v.id}: ${k}는 양의 정수여야 한다`);
    if (v.textScale !== undefined && !(v.textScale >= 1 && v.textScale <= 4)) die(`${v.id}: textScale은 1~4여야 한다`);
    if (v.hash !== undefined && typeof v.hash !== 'string') die(`${v.id}: hash는 문자열이어야 한다`);
    if (v.expectTexts !== undefined) {
      if (!Array.isArray(v.expectTexts)) die(`${v.id}: expectTexts는 배열이어야 한다`);
      const seen = new Set();
      for (const t of v.expectTexts) {
        if (typeof t?.id !== 'string' || !t.id.trim() || seen.has(t.id)) die(`${v.id}: expectTexts[].id가 없거나 중복이다: ${t?.id}`);
        seen.add(t.id);
        if (!['text', 'action'].includes(t.kind)) die(`${v.id}: expectTexts ${t.id}의 kind는 text 또는 action이어야 한다`);
        if (typeof t.text !== 'string' || !t.text.replace(/\{\{[^{}]*\}\}/g, '').trim()) die(`${v.id}: expectTexts ${t.id}의 text에 고정된 글자가 없다`);
      }
    }
    if (!strings(v.allowedColors)) die(`${v.id}: allowedColors는 문자열 배열이어야 한다`);
  }
  if (!strings(cfg.name?.expected) || !strings(cfg.name?.forbidden)) die('name.expected·forbidden은 문자열 배열이어야 한다');
}

function loadPlaywright() {
  const require = createRequire(import.meta.url); // NODE_PATH 포함
  const attempts = [() => require('playwright'), () => {
    const root = execFileSync('npm', ['root', '-g'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return require(join(root, 'playwright'));
  }];
  for (const attempt of attempts) try { return attempt(); } catch { /* 다음 위치 */ }
  return die('playwright를 찾지 못했다(저장소, NODE_PATH, npm root -g). 측정하지 않았다');
}

// ---- 아래 세 함수는 브라우저 안에서 실행된다 ----

// 최소 min 동안 지켜본 뒤 quiet 동안 DOM 변화가 없으면 멈춘 것으로 본다. max까지 안 멈추면 false.
// 끝이 있는 애니메이션은 끝 상태로, 끝이 없는 것은 첫 장면에 세워 측정과 촬영이 같은 장면을 보게 한다.
async function settle({ min, quiet, max }) {
  await document.fonts.ready;
  const start = performance.now();
  let last = start;
  const observer = new MutationObserver(() => { last = performance.now(); });
  observer.observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
  const freeze = () => {
    let moved = false;
    for (const a of document.getAnimations()) {
      if (a.playState === 'finished' || a.playState === 'paused') continue;
      moved = true;
      try { a.finish(); } catch { a.pause(); a.currentTime = 0; }
    }
    return moved;
  };
  for (;;) {
    await new Promise((done) => setTimeout(done, 50));
    const now = performance.now();
    if (now - start >= min && freeze()) last = now;
    if (now - start >= min && now - last >= quiet) break;
    if (now - start >= max) { observer.disconnect(); return false; }
  }
  observer.disconnect();
  window.scrollTo(0, 0);
  return true;
}

// 글자 전용 확대(measure-v2.js zoomText). 표식 대신 글자를 가진 모든 요소에 적용한다.
// 부모를 먼저 키우면 자식 값이 두 번 커지므로 값을 모두 읽은 뒤 쓴다.
function zoomText(factor) {
  const own = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const targets = [...document.body.querySelectorAll('*')].filter((el) => own(el) || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  const sizes = targets.map((el) => { const cs = getComputedStyle(el); return [el, parseFloat(cs.fontSize), parseFloat(cs.lineHeight)]; });
  for (const [el, size, line] of sizes) {
    el.style.setProperty('transition', 'none', 'important');
    el.style.setProperty('font-size', `${size * factor}px`, 'important');
    if (line) el.style.setProperty('line-height', `${line * factor}px`, 'important');
  }
  globalThis.zoomed = new Map(sizes.map(([el, size]) => [el, size * factor])); // 분리된 실행 공간이라 화면 스크립트가 바꾸지 못한다
  return targets.length;
}

// 확대가 그대로인지: 되돌려졌거나 확대 뒤 새로 그려진 글자의 수
function zoomLost() {
  const own = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  return [...document.body.querySelectorAll('*')].filter((el) => {
    if (/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT)$/.test(el.tagName) || !(own(el) || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return false;
    const want = globalThis.zoomed.get(el);
    return want === undefined || Math.abs(parseFloat(getComputedStyle(el).fontSize) - want) > 0.5;
  }).length;
}

function collect(opts) {
  const root = document.documentElement;
  const body = document.body;
  const vw = root.clientWidth;
  const vh = window.innerHeight;
  const found = {};
  const reasons = {};
  const notRun = {};
  const add = (id, el, detail, text) => (found[id] ??= []).push({ selector: el ? selectorOf(el) : '', text: norm(text ?? el?.textContent ?? '').slice(0, 40), detail });
  const norm = (s) => s.normalize('NFC').replace(/\s+/g, ' ').trim();
  const styles = new Map();
  const S = (el) => { let s = styles.get(el); if (!s) styles.set(el, (s = getComputedStyle(el))); return s; };
  const px = Math.round;

  function selectorOf(el) {
    const parts = [];
    for (let n = el; n && n !== root; n = n.parentElement) {
      if (n === body) { parts.unshift('body'); break; }
      if (n.id && document.querySelectorAll('#' + CSS.escape(n.id)).length === 1) { parts.unshift('#' + CSS.escape(n.id)); break; }
      const same = n.parentElement ? [...n.parentElement.children].filter((c) => c.tagName === n.tagName) : [];
      parts.unshift(n.tagName.toLowerCase() + (same.length > 1 ? `:nth-of-type(${same.indexOf(n) + 1})` : ''));
    }
    return parts.join(' > ') || el.tagName.toLowerCase();
  }

  const visible = (el) => el.getClientRects().length > 0 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const all = [...body.querySelectorAll('*')].filter((el) => !/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT|OPTION|OPTGROUP|BR|WBR)$/.test(el.tagName) && visible(el));
  const containing = (cs) => cs.transform !== 'none' || cs.filter !== 'none' || cs.translate !== 'none' || /paint|layout|strict|content/.test(cs.contain);
  const hides = (v) => v === 'hidden' || v === 'clip';
  // body의 overflow는 html이 visible일 때 화면 전체에 적용된다
  const rootOverflow = (axis) => { const h = S(root)[axis]; return h === 'visible' ? S(body)[axis] : h; };
  const rootHidesX = hides(rootOverflow('overflowX'));
  const modalOpen = all.some((el) => el.matches('dialog[open], [role="dialog"], [aria-modal="true"]'));
  const rootHidesY = hides(rootOverflow('overflowY')) && !modalOpen; // 대화상자의 배경 스크롤 잠금은 잘림이 아니다

  // 사각형 하나가 조상들의 overflow에 얼마나 잘리는지 따라 올라간다
  function trace(el, rect) {
    const r = { ...rect };
    const cuts = [];
    let pos = 'static';
    let inlineChain = true;
    let floating = false;
    let hidden = false;
    const cutBy = (axis, lo, hi, node, ellipsis) => {
      const [a, b] = axis === 'x' ? ['l', 'r'] : ['t', 'b'];
      const over = Math.max(r[b] - hi, lo - r[a]);
      if (over > 1) cuts.push({ axis, over, node, ellipsis, gone: r[a] >= hi || r[b] <= lo });
    };
    const clamp = (axis, lo, hi) => { for (const k of axis === 'x' ? ['l', 'r'] : ['t', 'b']) r[k] = Math.min(Math.max(r[k], lo), hi); };
    for (let n = el; n && n !== body && n !== root; n = n.parentElement) {
      const cs = S(n);
      const applies = n === el || !((pos === 'absolute' && cs.position === 'static' && !containing(cs)) || (pos === 'fixed' && !containing(cs)));
      if (applies) {
        if (cs.clip === 'rect(0px, 0px, 0px, 0px)' || /^inset\((50|100)%/.test(cs.clipPath)) hidden = true;
        if (cs.display !== 'inline') {
          const b = n.getBoundingClientRect();
          const box = { l: b.left + parseFloat(cs.borderLeftWidth), r: b.right - parseFloat(cs.borderRightWidth), t: b.top + parseFloat(cs.borderTopWidth), b: b.bottom - parseFloat(cs.borderBottomWidth) };
          const flexish = /flex|grid/.test(cs.display);
          const clamped = !['none', ''].includes(cs.webkitLineClamp) && /-webkit|flow-root/.test(cs.display);
          for (const [axis, v, lo, hi] of [['x', cs.overflowX, box.l, box.r], ['y', cs.overflowY, box.t, box.b]]) {
            if (v === 'visible') continue;
            if (hides(v)) {
              if (hi - lo <= 1) hidden = true; // 접힌 영역, 화면 낭독기 전용 글자
              cutBy(axis, lo, hi, n, axis === 'x' ? cs.textOverflow !== 'clip' && !flexish && inlineChain : clamped);
            }
            clamp(axis, lo, hi);
          }
        }
        if (cs.position === 'fixed' || cs.position === 'absolute' || cs.transform !== 'none' || cs.translate !== 'none') floating = true;
        pos = cs.position;
      }
      if (!cs.display.startsWith('inline')) inlineChain = false;
    }
    const fixed = pos === 'fixed';
    const outX = r.l >= vw || r.r <= 0;
    // 닫힌 서랍, 건너뛰기 링크처럼 일부러 화면 밖에 둔 것
    if (floating && (outX || r.b <= 0 || (fixed && r.t >= vh))) hidden = true;
    if (!hidden) {
      cutBy('x', 0, vw, null, false);
      if (rootHidesY || fixed) cutBy('y', 0, vh, null, false);
    }
    return { hidden, cuts, clip: r, shown: !hidden && r.r - r.l > 1 && r.b - r.t > 1 && !cuts.some((c) => c.gone && c.node) };
  }

  // ---- 글자와 조작 요소 모으기 ----
  const CONTROL = 'button, a[href], input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="link"], [role="tab"], [role="checkbox"], [role="switch"], [role="radio"], [role="menuitem"]';
  const texts = [];
  const textParts = [];
  const clear = (c) => /^rgba\(.*, 0\)$|\/ 0\)$/.test(c); // 완전히 투명한 색. rgb(0, 0, 0)은 검정이다
  const blockOf = (el) => { let n = el; while (n !== body && S(n).display.startsWith('inline')) n = n.parentElement; return n; };
  const pseudo = (el, which) => { const cs = getComputedStyle(el, which); const m = /^"(.*)"$/.exec(cs.content); return m && cs.opacity !== '0' && cs.visibility === 'visible' && cs.display !== 'none' ? m[1] : ''; };
  for (const el of [body, ...all]) {
    const before = pseudo(el, '::before'); const after = pseudo(el, '::after');
    if (before.trim()) textParts.push({ block: {}, text: before });
    if (after.trim()) textParts.push({ block: {}, text: after });
  }
  const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
  const shownSet = new Set(all).add(body);
  const byElement = new Map();
  let domText = ''; // 잘림과 무관한 글자. 화면 높이가 달라도 같은 내용인지 비교할 때 쓴다
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const el = node.parentElement;
    if (!shownSet.has(el)) continue;
    domText += node.textContent;
    if (!node.textContent.trim()) { textParts.push({ block: blockOf(el), text: ' ' }); continue; }
    const range = document.createRange();
    range.selectNodeContents(node);
    const size = parseFloat(S(el).fontSize);
    const lines = [...range.getClientRects()].filter((q) => q.width > 0).map((q) => {
      // 글꼴 상자는 줄 높이보다 커서 정상인 줄도 넘친다. 글자가 실제로 차지하는 높이로 줄인다.
      const mid = (q.top + q.bottom) / 2; const half = Math.min(q.height / 2, size * 0.42);
      const rect = { l: q.left, r: q.right, t: mid - half, b: mid + half };
      return { rect, ...trace(el, rect) };
    });
    if (lines.some((l) => l.shown) && size >= 6 && !clear(S(el).color)) textParts.push({ block: blockOf(el), text: node.textContent });
    const open = lines.filter((l) => !l.hidden);
    if (!open.length) continue;
    const item = byElement.get(el) ?? { el, lines: [] };
    item.lines.push(...open);
    if (!byElement.has(el)) { byElement.set(el, item); texts.push(item); }
  }
  const controls = all.filter((el) => el.matches(CONTROL)).map((el) => {
    const b = el.getBoundingClientRect();
    const rect = { l: b.left, r: b.right, t: b.top, b: b.bottom };
    return { el, rect, ...trace(el, rect) };
  }).filter((c) => !c.hidden && c.rect.r - c.rect.l > 1);
  for (const { el } of controls) if (/^(INPUT|TEXTAREA)$/.test(el.tagName) && !/^(checkbox|radio|range|color|file|password)$/.test(el.type)) textParts.push({ block: {}, text: el.value || el.placeholder || '' });
  let shownText = ''; let last = null;
  for (const p of textParts) { shownText += (last && p.block !== last ? '\n' : '') + p.text; last = p.block; }
  const flat = norm(shownText);

  // ---- 넘침, 잘림 ----
  const isShell = (n) => { const b = n.getBoundingClientRect(); return b.left <= 1 && b.right >= vw - 1 && b.height >= vh - 1; };
  const media = all.filter((el) => /^(IMG|VIDEO)$/.test(el.tagName) && !el.closest('[aria-hidden="true"]')).map((el) => {
    const b = el.getBoundingClientRect();
    return { el, ...trace(el, { l: b.left, r: b.right, t: b.top, b: b.bottom }) };
  }).filter((m) => !m.hidden);
  const over = root.scrollWidth - vw;
  const overflowed = new Set();
  for (const { el, cuts } of [...texts.map((t) => ({ el: t.el, cuts: t.lines.flatMap((l) => l.cuts) })), ...controls, ...media]) {
    const hit = cuts.filter((c) => c.axis === 'x' && !c.ellipsis && (!c.node || isShell(c.node))).sort((a, b) => b.over - a.over)[0];
    if (!hit || overflowed.has(el)) continue;
    overflowed.add(el);
    add('page-overflow', el, `화면 폭 ${vw}px를 ${px(hit.over)}px 벗어남${hit.node || rootHidesX ? '(overflow-x가 가려서 스크롤로도 볼 수 없음)' : ''}`);
  }
  if (over > 1 && !found['page-overflow']) {
    const wide = all.filter((el) => el.getBoundingClientRect().right > vw + 1).pop();
    add('page-overflow', wide ?? body, `문서 폭 ${root.scrollWidth}px > 화면 폭 ${vw}px`);
  }
  const side = (c) => (c.axis === 'x' ? '가로' : '세로');
  for (const { el, lines } of texts) {
    const cuts = lines.flatMap((l) => l.cuts).filter((c) => c.node || c.axis === 'y');
    const bad = cuts.filter((c) => !c.ellipsis).sort((a, b) => b.over - a.over)[0];
    const soft = cuts.filter((c) => c.ellipsis).sort((a, b) => b.over - a.over)[0];
    if (bad) add('text-clipped', el, `${side(bad)} ${px(bad.over)}px 잘림(자르는 요소: ${bad.node ? selectorOf(bad.node) : '화면'})`);
    else if (soft) add('text-ellipsis', el, `${side(soft)} ${px(soft.over)}px를 말줄임으로 줄임`);
  }
  const textEls = new Set((found['text-clipped'] ?? []).map((f) => f.selector));
  for (const { el, cuts } of controls) {
    if (S(el).display === 'inline') continue;
    const bad = cuts.filter((c) => (c.node || c.axis === 'y') && !c.ellipsis && c.over > 2)[0];
    if (bad && !textEls.has(selectorOf(el))) add('text-clipped', el, `조작 요소가 ${side(bad)} ${px(bad.over)}px 잘림(자르는 요소: ${bad.node ? selectorOf(bad.node) : '화면'})`, el.textContent || el.value || el.placeholder);
  }
  // 입력칸 안의 글자는 DOM 글자로 보이지 않아 글꼴 폭으로 잰다
  const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  for (const { el } of controls) {
    const field = el.tagName === 'SELECT' || el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && !/^(checkbox|radio|range|color|file|image|password)$/.test(el.type));
    if (!field) continue;
    const text = el.tagName === 'SELECT' ? el.selectedOptions[0]?.textContent.trim() ?? '' : el.value || el.placeholder || '';
    if (!text) continue;
    const cs = S(el); const size = parseFloat(cs.fontSize);
    if (size * 0.84 > el.clientHeight + 1) add('text-clipped', el, `입력칸 높이 ${el.clientHeight}px보다 글자 ${px(size)}px가 커서 세로로 잘림`, text);
    if (el.tagName === 'TEXTAREA') continue;
    pen.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const more = pen.measureText(text).width - (el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
    if (more <= 2) continue;
    if (cs.textOverflow === 'ellipsis') add('text-ellipsis', el, `입력칸 글자 ${px(more)}px를 말줄임으로 줄임`, text);
    else if (el.tagName === 'INPUT' && el.value) add('scroll-region', el, `입력한 값이 칸보다 ${px(more)}px 김`, text);
    else add('text-clipped', el, `입력칸 안내 글자가 가로 ${px(more)}px 잘림`, text);
  }
  for (const el of all) {
    const cs = S(el); if (/^(INPUT|SELECT)$/.test(el.tagName)) continue;
    const x = /auto|scroll/.test(cs.overflowX) && el.scrollWidth - el.clientWidth; const y = /auto|scroll/.test(cs.overflowY) && el.scrollHeight - el.clientHeight;
    if (x > 1) add('scroll-region', el, `가로로 ${x}px 더 스크롤됨`);
    if (y > 1) add('scroll-region', el, `세로로 ${y}px 더 스크롤됨`);
  }

  // ---- 상태, 이름, 표시 ----
  for (const [k, v] of Object.entries(opts.expectAttrs ?? {})) {
    if (root.getAttribute(k) !== v && body.getAttribute(k) !== v) add('state-rendered', root, `${k}="${v}"를 기대했지만 html=${JSON.stringify(root.getAttribute(k))}, body=${JSON.stringify(body.getAttribute(k))}`, '');
  }
  const expected = (opts.name?.expected ?? []).map(norm);
  const squash = (s) => s.toLowerCase().replace(/[\s·._-]+/g, '');
  const spans = (text, name) => {
    const esc = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+');
    const re = new RegExp((/^\w/.test(name) ? '(?<![A-Za-z0-9])' : '') + esc + (/\w$/.test(name) ? '(?![A-Za-z0-9])' : ''), 'gi');
    return [...text.matchAll(re)].map((m) => [m.index, m.index + m[0].length]);
  };
  const title = norm(document.title);
  if (expected.length) {
    const slots = [...document.querySelectorAll('[data-ds-slot="product-name"]')].filter((el) => shownSet.has(el));
    let seen = 0;
    for (const el of slots) {
      const image = el.matches('img, svg') ? el : el.querySelector('img, svg');
      const text = norm(el.innerText ?? '') || norm(image?.getAttribute('alt') ?? image?.getAttribute('aria-label') ?? el.getAttribute('aria-label') ?? '');
      const b = el.getBoundingClientRect();
      if (trace(el, { l: b.left, r: b.right, t: b.top, b: b.bottom }).hidden) continue;
      seen++;
      if (!expected.includes(text)) add('product-name', el, `이름 자리의 글자가 정본 이름(${expected.join(', ')})과 다름`, text);
    }
    if (!seen) add('product-name-missing', null, '화면에 제품 이름 자리(data-ds-slot="product-name")가 보이지 않음', '');
    if (!expected.some((n) => title.includes(n))) {
      if (expected.some((n) => squash(title).includes(squash(n)))) add('product-name', null, `문서 제목의 이름 표기가 정본(${expected.join(', ')})과 다름`, title);
      else add('product-name-missing', null, '문서 제목에 정본 이름이 없음', title);
    }
  }
  for (const name of (opts.name?.forbidden ?? []).map(norm)) {
    for (const [where, text] of [['보이는 글자', flat], ['문서 제목', title]]) {
      const ok = expected.flatMap((n) => spans(text, n));
      const hit = spans(text, name).find(([a, b]) => !ok.some(([c, d]) => c <= a && b <= d));
      if (!hit) continue;
      const at = where === '보이는 글자' ? texts.find((t) => norm(t.el.textContent).toLowerCase().includes(name.toLowerCase()))?.el : null;
      add('product-name', at ?? null, `쓰면 안 되는 이름 "${name}"이 ${where}에 있음`, text.slice(Math.max(0, hit[0] - 10), hit[1] + 10));
    }
  }
  const labelText = norm(texts.length ? flat : '');
  if (opts.requireLabels?.mockup) {
    const missing = ['시안', '제품 반영 승인 아님'].filter((s) => !labelText.includes(s));
    if (missing.length) add('mockup-label', null, `보이는 글자에 없음: ${missing.join(', ')}`, '');
  }
  if (opts.requireLabels?.sampleData && !labelText.includes('가상 데이터')) add('sample-data-label', null, '보이는 글자에 "가상 데이터"가 없음', '');

  // ---- 색, 대비 (대비 계산식·기준: preview/shoot.js) ----
  pen.canvas.width = pen.canvas.height = 1;
  const colorCache = new Map();
  function rgba(color) { // oklch·color-mix도 실제 화면 색으로 바꾼다
    if (colorCache.has(color)) return colorCache.get(color);
    pen.fillStyle = '#000'; pen.fillStyle = color; const first = pen.fillStyle;
    pen.fillStyle = '#fff'; pen.fillStyle = color;
    let out = null;
    if (first === pen.fillStyle) { pen.clearRect(0, 0, 1, 1); pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; out = [d[0], d[1], d[2], d[3] / 255]; }
    colorCache.set(color, out);
    return out;
  }
  const allowed = (opts.allowedColors ?? []).map((c) => [c, rgba(c)]);
  const invalid = allowed.filter(([, c]) => !c).map(([c]) => c);
  const valid = allowed.filter(([, c]) => c).map(([, c]) => c);
  if (!allowed.length) reasons['off-theme-color'] = '허용 색 목록이 없음';
  else if (!valid.length) notRun['off-theme-color'] = `허용 색을 하나도 읽지 못함: ${invalid.slice(0, 5).join(', ')}`;
  else {
    if (invalid.length) reasons['off-theme-color'] = `읽지 못한 허용 색 ${invalid.length}개: ${invalid.slice(0, 5).join(', ')}`;
    const groups = new Map();
    const use = (el, what, color) => {
      const c = rgba(color);
      if (!c || c[3] === 0) return;
      const slack = c[3] < 1 ? Math.ceil(1 / c[3]) + 1 : 1; // 반투명 색은 되돌리는 계산에서 오차가 커진다
      if (valid.some((v) => v[3] > 0 && [0, 1, 2].every((i) => Math.abs(v[i] - c[i]) <= slack))) return;
      const key = what + color; const g = groups.get(key) ?? { el, what, c, n: 0 }; g.n++; groups.set(key, g);
    };
    const withText = new Set(texts.map((t) => t.el));
    for (const el of [root, body, ...all]) {
      if (el instanceof SVGElement) continue;
      const cs = S(el);
      use(el, '배경', cs.backgroundColor);
      if (withText.has(el)) use(el, '글자', cs.color);
      for (const s of ['Top', 'Right', 'Bottom', 'Left']) if (parseFloat(cs[`border${s}Width`]) > 0 && !/none|hidden/.test(cs[`border${s}Style`])) { use(el, '테두리', cs[`border${s}Color`]); }
    }
    for (const g of groups.values()) add('off-theme-color', g.el, `${g.what} rgb(${g.c.slice(0, 3).join(' ')}${g.c[3] < 1 ? ` / ${g.c[3].toFixed(2)}` : ''})가 허용 목록에 없음, ${g.n}곳`);
  }
  const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  const mix = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3]));
  function backdrop(el) {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
      const cs = S(n); if (cs.backgroundImage !== 'none') return null;
      const c = rgba(cs.backgroundColor); if (!c) return null;
      if (c[3] > 0) layers.push(c); if (c[3] === 1) break;
    }
    return layers.reverse().reduce((under, top) => mix(top, under), [255, 255, 255]);
  }
  let unknownContrast = 0;
  for (const { el } of texts) {
    if (el.closest('[disabled], [aria-disabled="true"]')) continue;
    const cs = S(el); const bg = backdrop(el); const fg = rgba(cs.color);
    if (!bg || !fg) { unknownContrast++; continue; }
    const a = lum(mix(fg, bg)); const b = lum(bg); const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const size = parseFloat(cs.fontSize) / (opts.textScale ?? 1);
    const need = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio < need) add('contrast', el, `대비 ${ratio.toFixed(2)}:1 (기준 ${need}:1)`);
  }
  if (unknownContrast) reasons.contrast = `이미지·그라데이션 위 글자 ${unknownContrast}개는 재지 못함`;

  // ---- 정렬 축: 포장 요소가 아니라 실제로 보이는 덩어리의 좌우 경계를 비교한다 ----
  const linesOf = new Map(texts.map((t) => [t.el, t.lines.map((l) => l.rect)]));
  const extents = new Map();
  function extent(el) {
    if (extents.has(el)) return extents.get(el);
    const cs = S(el); const b = el.getBoundingClientRect(); let out = null;
    const solid = el.matches(CONTROL + ', img, video, svg, canvas, table, hr') && cs.display !== 'inline';
    const painted = (rgba(cs.backgroundColor)?.[3] ?? 0) > 0 || cs.backgroundImage !== 'none' || cs.boxShadow !== 'none' || ['Left', 'Right'].some((s) => parseFloat(cs[`border${s}Width`]) > 0);
    if (solid || painted || hides(cs.overflowX) || /auto|scroll/.test(cs.overflowX)) out = { l: b.left, r: b.right, t: b.top, b: b.bottom };
    else {
      const parts = [...(linesOf.get(el) ?? []), ...[...el.children].filter((c) => shownSet.has(c) && !/absolute|fixed/.test(S(c).position)).map(extent).filter(Boolean)];
      if (parts.length) out = { l: Math.min(...parts.map((p) => p.l)), r: Math.max(...parts.map((p) => p.r)), t: Math.min(...parts.map((p) => p.t)), b: Math.max(...parts.map((p) => p.b)) };
    }
    if (out && /^(UL|OL)$/.test(el.tagName) && cs.listStyleType !== 'none') out.l = Math.min(out.l, b.left); // 글머리표 자리
    extents.set(el, out);
    return out;
  }
  for (const parent of [body, ...all]) {
    if (parent.children.length < 2 || S(parent).display.startsWith('inline')) continue;
    const cs = S(parent); const b = parent.getBoundingClientRect();
    const inner = { l: b.left + parseFloat(cs.paddingLeft), r: b.right - parseFloat(cs.paddingRight) };
    // 화면 틀(머리말·메뉴)과 본문은 원래 정렬 기준이 다르다
    const frame = [...parent.children].some((c) => c.tagName === 'MAIN') ? /^(HEADER|NAV|FOOTER|ASIDE)$/ : /^$/;
    const blocks = [...parent.children].filter((c) => shownSet.has(c) && !frame.test(c.tagName) && !/absolute|fixed|sticky/.test(S(c).position) && S(c).display !== 'inline')
      .map((el) => ({ el, e: extent(el) })).filter(({ e }) => e && e.r - e.l >= 48 && e.r - e.l < inner.r - inner.l - 8);
    let worst = null;
    for (let i = 0; i < blocks.length; i++) for (let j = i + 1; j < blocks.length; j++) {
      const p = blocks[i].e; const q = blocks[j].e;
      if (Math.max(p.r - p.l, q.r - q.l) < 160) continue; // 작은 것끼리는 정렬 축으로 보지 않는다
      if (Math.min(p.b, q.b) - Math.max(p.t, q.t) > 2) continue; // 옆으로 나란한 것은 비교하지 않는다
      const left = Math.abs(p.l - q.l); const right = Math.abs(p.r - q.r); const mid = Math.abs((p.l + p.r) / 2 - (q.l + q.r) / 2);
      const gap = Math.min(left, right, mid);
      if (gap > 4 && (!worst || gap > worst.gap)) worst = { gap, left, mid, a: blocks[i].el, b: blocks[j].el };
    }
    if (worst) add('align-axis', worst.b, `${selectorOf(worst.a)}와 왼쪽 선 ${px(worst.left)}px, 중심 ${px(worst.mid)}px 차이`);
  }

  // ---- 겹침, 터치 크기 ----
  const items = [
    ...texts.filter((t) => !t.el.closest(CONTROL)).flatMap((t) => t.lines.filter((l) => l.shown).map((l) => ({ el: t.el, rect: l.clip }))),
    ...controls.filter((c) => c.shown && S(c.el).display !== 'inline').map((c) => ({ el: c.el, rect: c.clip, control: true })),
  ].filter(({ el }) => { for (let n = el; n && n !== body; n = n.parentElement) if (/fixed|sticky/.test(S(n).position)) return false; return true; })
    .sort((a, b) => a.rect.t - b.rect.t);
  const inside = (a, b) => a.l >= b.l - 1 && a.r <= b.r + 1 && a.t >= b.t - 1 && a.b <= b.b + 1;
  const pairs = new Set();
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length && items[j].rect.t < items[i].rect.b; j++) {
    const p = items[i]; const q = items[j];
    if (p.el === q.el || p.el.contains(q.el) || q.el.contains(p.el)) continue;
    const w = Math.min(p.rect.r, q.rect.r) - Math.max(p.rect.l, q.rect.l); const h = Math.min(p.rect.b, q.rect.b) - Math.max(p.rect.t, q.rect.t);
    if (w <= 4 || h <= 4) continue;
    // 입력칸 안의 아이콘 버튼·떠 있는 라벨, 카드 전체를 덮는 빈 링크는 정상 구성이다
    const holds = (big, small) => big.control && inside(small.rect, big.rect) && (/^(INPUT|SELECT|TEXTAREA)$/.test(big.el.tagName) || !norm(big.el.textContent));
    if (holds(p, q) || holds(q, p)) continue;
    const key = selectorOf(p.el) + '|' + selectorOf(q.el);
    if (pairs.has(key)) continue; pairs.add(key);
    add('overlap', q.el, `${selectorOf(p.el)}와 ${px(w)}×${px(h)}px 겹침`, q.el.textContent || q.el.value || q.el.placeholder);
  }

  // ---- 있어야 할 문구와 조작 ----
  let visibleText;
  let visibleActions;
  let visibleLinks;
  let visibleTitle;
  let visibleTitles;
  if (opts.expectTexts?.length) {
    const inked = (el) => { const cs = S(el); return parseFloat(cs.fontSize) >= 1 && (!clear(cs.webkitTextFillColor) || cs.webkitBackgroundClip === 'text'); };
    const onScreen = (el, rect) => {
      const t = trace(el, rect);
      return !t.hidden && !t.cuts.some((c) => c.gone && (c.node || c.axis === 'y' || rootHidesX || rect.r <= 0));
    };
    const ranged = document.createRange();
    const rectOf = (q, size) => { const mid = (q.top + q.bottom) / 2; const half = Math.min(q.height / 2, size * 0.42); return { l: q.left, r: q.right, t: mid - half, b: mid + half }; };
    // 잘린 글자가 있는 덩어리만 글자 하나씩 보고, 안 보이는 글자를 뺀다
    function seenText(node, el) {
      if (!inked(el)) return '';
      const text = node.textContent; const size = parseFloat(S(el).fontSize);
      ranged.selectNodeContents(node);
      const lines = [...ranged.getClientRects()].filter((q) => q.width > 0).map((q) => trace(el, rectOf(q, size)));
      if (!lines.length) return '';
      if (lines.every((t) => !t.hidden && !t.cuts.length)) return text;
      let out = '';
      for (let i = 0; i < text.length; i++) {
        if (/\s/.test(text[i])) { out += text[i]; continue; }
        ranged.setStart(node, i); ranged.setEnd(node, i + 1);
        const q = ranged.getClientRects()[0];
        if (q && onScreen(el, rectOf(q, size))) out += text[i];
      }
      return out;
    }
    // 가로로 나란히 놓인 조각("3" + "건")은 한 줄로 읽히므로 한 덩어리로 본다
    const lineBlock = (el) => { const b = blockOf(el); const up = b !== body && b.parentElement; return up && /flex/.test(S(up).display) && S(up).flexDirection.startsWith('row') ? up : b; };
    function gather(scope, pick) {
      let out = ''; let block = null;
      const w = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        if (!shownSet.has(n.parentElement)) continue;
        const b = lineBlock(n.parentElement);
        out += (block && b !== block ? '\n' : '') + pick(n, n.parentElement).replace(/\s+/g, ' '); block = b; // 줄바꿈은 덩어리 경계에만 쓴다
      }
      return out;
    }
    const pseudos = [body, ...all].flatMap((el) => ['::before', '::after'].map((w) => {
      const text = pseudo(el, w); const b = el.getBoundingClientRect();
      return text.trim() && !clear(getComputedStyle(el, w).color) && onScreen(el, { l: b.left, r: b.right, t: b.top, b: b.bottom }) ? text : '';
    })).filter(Boolean);
    const fieldText = (el) => {
      if (el.tagName === 'SELECT') return el.selectedOptions[0]?.textContent ?? '';
      if (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') return '';
      return /^(checkbox|radio|range|color|file|image|password)$/.test(el.type) ? '' : el.value || el.placeholder || '';
    };
    const usable = controls.filter((c) => onScreen(c.el, c.rect));
    const fields = usable.filter((c) => inked(c.el)).map((c) => fieldText(c.el)).filter((t) => t.trim());
    const tidy = (t) => t.normalize('NFC').replace(/[\u00ad\u200b-\u200d\u2060\ufeff]/g, '');
    const page = tidy([gather(body, seenText), ...pseudos, ...fields].join('\n'));
    const whole = tidy([gather(body, (n) => n.textContent), ...fields].join('\n')); // 가려진 글자까지. 이유를 적을 때만 쓴다
    visibleText = page.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');

    const esc = (ch) => ch.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'); // u 정규식은 -처럼 특수하지 않은 글자의 이스케이프를 오류로 본다
    // 낱말 안에서는 줄이 바뀌지 않아야 한다. 떨어진 두 덩어리의 끝과 처음이 우연히 이어지는 것을 막는다
    const fixed = (piece) => new RegExp(piece.trim().split(/\s+/).map((word) => [...word].map(esc).join('[^\\S\\n]*')).join('\\s*'), 'gu');
    const value = (t) => t.length <= 200 && !t.includes('\n') && t.trim() !== ''; // {{이름}} 자리에 올 수 있는 글자
    const symbols = (t) => !/[\p{L}\p{N}]/u.test(t);
    // 고정된 조각을 차례로 찾는다. 가능한 끝 자리만 이어 가므로 변수가 많아도 되짚느라 느려지지 않는다
    function find(hay, text, whole) {
      const pieces = tidy(text).trim().split(/(?:\{\{[^{}]*\}\}\s*)+/); // 이어진 변수는 하나로 본다
      const open = pieces[0] === ''; const close = pieces.at(-1) === '';
      const spots = pieces.filter((x) => x !== '').map((x) => {
        const re = fixed(x); const out = [];
        for (let m = re.exec(hay); m; m = re.exec(hay)) { out.push([m.index, m.index + m[0].length]); re.lastIndex = m.index + 1; }
        return out;
      });
      const lineStart = (i) => hay.lastIndexOf('\n', i - 1) + 1;
      const lineEnd = (i) => { const n = hay.indexOf('\n', i); return n < 0 ? hay.length : n; };
      let live = spots[0].filter(([a]) => (whole ? (open ? value : symbols)(hay.slice(0, a)) : !open || hay.slice(lineStart(a), a).trim() !== ''));
      for (const next of spots.slice(1)) {
        let from = 0;
        live = next.filter(([a]) => {
          while (from < live.length && live[from][1] < a - 200) from++;
          for (let k = from; k < live.length && live[k][1] < a; k++) if (value(hay.slice(live[k][1], a))) return true;
          return false;
        });
      }
      return live.some(([, b]) => (whole ? (close ? value : symbols)(hay.slice(b)) : !close || hay.slice(b, lineEnd(b)).trim() !== ''));
    }
    const has = (hay, text) => find(hay, text, false);
    const isName = (name, text) => Boolean(name?.trim()) && find(tidy(name).trim(), text, true);
    const ACTION = 'button, a[href], input:not([type="hidden"]), [role="button"], [role="link"], [role="tab"], [role="radio"]';
    const labelText = (l) => (shownSet.has(l) ? gather(l, seenText) : '');
    // 화면 낭독기가 읽는 이름: 보이는 글자 + 일부러 숨긴 글자, 그림의 alt, SVG의 제목. 잘린 글자와 투명한 글자는 넣지 않는다
    function readName(el) {
      let out = '';
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        const host = n.nodeType === 3 ? n.parentElement : n;
        if (!shownSet.has(host) || host.closest('[aria-hidden="true"]')) continue;
        if (n.nodeType === 3) {
          const seen = seenText(n, host);
          ranged.selectNodeContents(n);
          const tucked = !seen.trim() && !clear(S(host).webkitTextFillColor) && [...ranged.getClientRects()].every((q) => trace(host, rectOf(q, parseFloat(S(host).fontSize))).hidden);
          out += tucked ? n.textContent : seen;
        } else if (n.tagName === 'IMG') out += ` ${n.alt} `;
        else if (n.tagName.toLowerCase() === 'svg') out += ` ${n.getAttribute('aria-label') ?? n.querySelector(':scope > title')?.textContent ?? ''} `;
      }
      return out.replace(/\s+/g, ' ');
    }
    // 사용자가 넣은 값은 이름이 아니다. 버튼의 value와 빈칸 안내 글자만 이름으로 본다
    const buttonText = (el) => (/^(submit|button|reset)$/.test(el.type) && el.tagName === 'INPUT' ? el.value : el.value ? '' : el.placeholder ?? '');
    const names = (el) => [
      gather(el, seenText), readName(el), inked(el) ? buttonText(el) : '', el.getAttribute('aria-label') ?? '',
      (el.getAttribute('aria-labelledby') ?? '').split(/\s+/).filter(Boolean).map((id) => document.getElementById(id)?.textContent ?? '').join(' '),
      el.type === 'image' ? el.alt : '', ...[...(el.tagName === 'INPUT' ? el.labels ?? [] : [])].map(labelText),
    ];
    // 모양만 숨긴 checkbox·radio는 보이는 label이 조작 대상이다
    const actions = [...new Set([...usable.map((c) => c.el), ...body.querySelectorAll('input[type="checkbox"], input[type="radio"]')])].filter((el) => el.matches(ACTION))
      .filter((el) => usable.some((c) => c.el === el) || [...(el.labels ?? [])].some((l) => labelText(l).trim()));
    const actionNames = actions.map(names);
    visibleActions = [...new Set(actionNames.flat().map((n) => tidy(n).replace(/\s+/g, ' ').trim()).filter(Boolean))];
    // 보이는 링크와 제목. 판정은 위 조작 요소와 같다(hidden 아님, 가로세로 1px 초과, 화면 안에서 잘리지 않음)
    const seenHere = (el) => { const b = el.getBoundingClientRect(); const rect = { l: b.left, r: b.right, t: b.top, b: b.bottom }; return rect.r - rect.l > 1 && onScreen(el, rect); };
    const plain = (s) => tidy(s).replace(/\s+/g, ' ').trim();
    const XLINK = 'http://www.w3.org/1999/xlink';
    visibleLinks = all.filter((el) => el.matches('a[href], a[*|href], [role="link"]') && seenHere(el)).flatMap((el) => {
      const href = el.getAttribute('href') ?? el.getAttributeNS(XLINK, 'href');
      const labels = [...new Set(names(el).map(plain).filter(Boolean))];
      return (labels.length ? labels : ['']).map((name) => ({ name, href }));
    });
    const titled = (el) => ({ el, text: plain(gather(el, seenText)) });
    const h1s = all.filter((el) => el.matches('h1') && seenHere(el)).map(titled).filter((h) => h.text);
    const headings = all.filter((el) => el.matches('h2, h3, h4, h5, h6, [role="heading"]') && seenHere(el)).map(titled).filter((h) => h.text);
    visibleTitle = h1s.length ? h1s[0].text : (headings[0]?.text ?? null);
    if (h1s.length >= 2) visibleTitles = h1s.map((h) => h.text);
    for (const { id, kind, text } of opts.expectTexts) {
      if (kind === 'text' ? has(page, text) : actionNames.some((list) => list.some((n) => isName(n, text)))) continue;
      const detail = has(page, text) ? '글자는 보이지만 같은 이름의 조작 요소가 없음'
        : has(whole, text) ? '글자는 있으나 잘림·말줄임·투명·화면 밖이라 보이지 않음' : '보이는 화면에 없음';
      (found['expected-text'] ??= []).push({ id, kind, text, selector: '', detail });
    }
  }

  // ---- 줄 사이에서 갈라진 날짜·시각 ----
  const W = '[^\\S\\n]*'; // 줄바꿈 문자(덩어리 경계)는 넘지 않는다
  const DAY = `(?:${W}\\([월화수목금토일](?:요일)?\\)|${W}[월화수목금토일]요일)?`;
  const MONTH = '(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\\.?';
  const WEEK = `(?:(?:Mon|Tue(?:s)?|Wed(?:nes)?|Thu(?:rs)?|Fri|Sat(?:ur)?|Sun)(?:day)?\\.?,?${W})?`;
  const DATE = `(?:(?:\\d{4}년${W})?\\d{1,2}월${W}\\d{1,2}일${DAY}|\\d{4}년${W}\\d{1,2}월|\\d{4}\\.${W}\\d{1,2}\\.${W}\\d{1,2}\\.?${DAY}|\\d{4}[-/]\\d{1,2}[-/]\\d{1,2}${DAY}|${WEEK}\\b${MONTH}${W}\\d{1,2}(?:st|nd|rd|th)?(?![\\d:])(?:,?${W}\\d{4}(?![\\d:]))?|${WEEK}\\d{1,2}${W}${MONTH}(?![A-Za-z])(?:,?${W}\\d{4}(?![\\d:]))?)`;
  const TIME = `(?:(?:오전|오후)${W}\\d{1,2}(?::\\d{2}|시(?!간)(?:${W}\\d{1,2}분)?)|\\d{1,2}시(?!간)(?:${W}\\d{1,2}분)?|\\d{1,2}:\\d{2}(?::\\d{2})?(?:${W}[AaPp]\\.?[Mm]\\b\\.?)?|\\d{1,2}${W}[AP]M\\b)`;
  const MOMENT = `(?:${DATE}(?:${W}(?:[,·]|at\\b)?${W}${TIME})?|${TIME})`;
  const WHEN = new RegExp(`(?<![\\d:.A-Za-z])${MOMENT}(?:${W}[~〜–—-]${W}(?:${MOMENT}|\\d{1,2}일${DAY}))?(?![\\d:])`, 'g');
  // 같은 글줄(블록 하나) 또는 가로 flex 한 줄에 놓인 글자를 순서대로 잇는다
  const flows = new Map();
  let flowNow = null; let blockNow = null;
  const flowWalker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = flowWalker.nextNode(); n; n = flowWalker.nextNode()) {
    if (n.nodeType === 1) { if (n.tagName === 'BR' && flowNow) flowNow.text.push(['\n']); continue; }
    const el = n.parentElement;
    if (!shownSet.has(el)) continue;
    if (!n.data.trim()) { flowNow?.text.push([' ']); continue; }
    const block = blockOf(el); const up = block !== body && block.parentElement;
    const holder = up && /flex/.test(S(up).display) && S(up).flexDirection.startsWith('row') ? up : block;
    if (!flows.has(holder)) flows.set(holder, { box: holder, text: [] });
    const flow = flows.get(holder);
    if (flow !== flowNow) flow.text.push(['\n']); // 사이에 다른 블록이 끼었다
    else if (block !== blockNow) flow.text.push([' ']);
    flowNow = flow; blockNow = block;
    const keep = S(el).whiteSpace.startsWith('pre');
    for (let i = 0; i < n.data.length; i++) flow.text.push([/\s/.test(n.data[i]) ? (keep && n.data[i] === '\n' ? '\n' : ' ') : n.data[i], n, i]);
  }
  // 옆 요소를 비켜 놓을 때 이 글줄이 쓸 수 있는 최대 폭
  const roomOf = (el) => {
    const chain = []; for (let n = el; n && n !== root; n = n.parentElement) chain.unshift(n);
    return chain.reduce((room, n) => {
      const cs = S(n); if (cs.display === 'inline') return room;
      const edge = ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth'].reduce((sum, k) => sum + parseFloat(cs[k]), 0);
      const max = cs.maxWidth.endsWith('px') ? parseFloat(cs.maxWidth) + (cs.boxSizing === 'border-box' ? 0 : edge) : Infinity;
      return Math.min(room, max) - edge;
    }, vw);
  };
  const charRange = document.createRange();
  for (const { box, text } of flows.values()) {
    const joined = text.map(([ch]) => ch).join('');
    for (const m of joined.matchAll(WHEN)) {
      const rows = [];
      for (const [ch, node, at] of text.slice(m.index, m.index + m[0].length)) {
        if (!node || ch === ' ') { if (rows.length) rows.at(-1).text += ' '; continue; }
        charRange.setStart(node, at); charRange.setEnd(node, at + 1);
        const q = [...charRange.getClientRects()].at(-1);
        if (!q || !q.width) continue;
        const c = { l: q.left, r: q.right, t: q.top, b: q.bottom };
        const seen = trace(node.parentElement, c);
        if (seen.hidden || seen.cuts.some((x) => x.gone && x.node)) continue;
        const mid = (c.t + c.b) / 2; const row = rows.at(-1);
        // 다음 줄로 넘어간 글자는 아래에 있으면서 앞 글자보다 왼쪽에서 다시 시작한다
        if (!row || (mid - row.mid > (c.b - c.t) / 2 && c.l < row.r)) rows.push({ mid, l: c.l, r: c.r, text: ch, el: node.parentElement });
        else { row.l = Math.min(row.l, c.l); row.r = Math.max(row.r, c.r); row.text += ch; }
      }
      if (rows.length < 2) continue;
      const lines = rows.map((x) => norm(x.text));
      const space = parseFloat(S(rows[0].el).fontSize) * 0.25;
      const neededPx = Math.ceil(rows.reduce((sum, x) => sum + x.r - x.l, 0) + space * (rows.length - 1));
      const roomPx = Math.floor(roomOf(box));
      const unavoidable = neededPx > roomPx;
      (found['date-wrap'] ??= []).push({
        selector: selectorOf(rows[0].el), text: norm(m[0]), width: vw, textScale: opts.textScale ?? 1, lines, neededPx, roomPx, unavoidable,
        detail: `날짜·시각이 ${rows.length}줄로 갈라짐: ${lines.join(' / ')}${unavoidable ? `(한 줄에 ${neededPx}px가 필요한데 쓸 수 있는 폭이 ${roomPx}px라 피할 수 없음)` : ''}`,
      });
    }
  }

  // ---- 실제로 눌리는 크기 (touch-target) ----
  // 화면 캡처와 다른 검사가 모두 끝난 뒤, 화면마다 마지막에 한 번만 잰다(opts.pressOnly). 스크롤이 다른 결과나 캡처를 바꾸지 않게 하려는 것이다.
  // 조작 요소 상자 주변의 격자 점을 elementFromPoint로 찍어 이 요소(체크칸이면 라벨)가 눌리는 점만 센다.
  // 확장 영역(::after 등)으로 눌리는 곳은 세고, 이웃·덮개가 가린 곳은 뺀다. 눌리는 점으로 만든 가장 큰 정사각형의 한 변을 눌리는 크기로 쓴다.
  // 정사각형 기준: WCAG 2.5.8(24×24 이상)과 자체 44px 기준 모두 가로·세로가 같이 판정선을 넘어야 한다. 길쭉한 띠는 짧은 쪽으로 판정한다.
  // 정확도: 2px 격자로 찾고, 판정선 근처(18~48px)는 정수 픽셀 격자로 다시 잰다. 정수 격자 한 칸(1px)보다 작은 차이는 구분하지 못한다.
  // 상자가 확장 없이 전부 눌리면 상자의 실수 값을 그대로 쓴다. 화면 밖으로 잘린 상자는 재지 않고 못 잰 것으로 둔다.
  // 화면 가장자리에 붙은 요소도 화면 안에서 잰다. 사용자는 화면 밖 점으로 누를 수 없기 때문이다.
  if (opts.pressOnly) {
    const TOUCH_STEP_COARSE = 2; // 처음 찾는 격자 간격(px)
    const TOUCH_PAD = 22; // 44px보다 작은 축만 바깥을 본다
    const TOUCH_AA = 23.5; // WCAG 2.5.8 AA 24px. 정수 격자 오차 반 칸을 둔 판정선
    const TOUCH_REC = 43.5; // 자체 권장 44px. 정수 격자 오차 반 칸을 둔 판정선
    const scrollers = [...body.querySelectorAll('*')].filter((el) => el.scrollTop || el.scrollLeft || el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)
      .map((el) => [el, el.scrollTop, el.scrollLeft]);
    const windowScroll = [window.scrollX, window.scrollY];
    const probe = (target, el, x, y) => {
      if (x < 0 || y < 0 || x >= vw || y >= vh) return false;
      const top = document.elementFromPoint(x, y);
      return !!top && (el.contains(top) || target.contains(top));
    };
    // 모서리 둥금(border-radius) 바깥인지: 상자 안이고 모서리 원 바깥이면 true
    // 실제로 그려지는 모서리 반지름(px). %는 상자 가로·세로 기준, 한 변의 두 반지름 합이 변보다 길면 CSS처럼 모두 같은 비율로 줄인다(9999px 포함)
    const radiusOf = (target, b) => {
      const cs = getComputedStyle(target);
      const W = b.width; const H = b.height;
      const one = (v, base) => (v.endsWith('%') ? (parseFloat(v) / 100) * base : v.endsWith('px') ? parseFloat(v) : 0);
      const corner = (name) => { const t = cs[name].trim().split(/\s+/); return { rx: one(t[0], W), ry: one(t[1] ?? t[0], H) }; };
      const c = { tl: corner('borderTopLeftRadius'), tr: corner('borderTopRightRadius'), br: corner('borderBottomRightRadius'), bl: corner('borderBottomLeftRadius') };
      const fit = (sum, len) => (sum > 0 ? len / sum : Infinity);
      const f = Math.min(1, fit(c.tl.rx + c.tr.rx, W), fit(c.bl.rx + c.br.rx, W), fit(c.tl.ry + c.bl.ry, H), fit(c.tr.ry + c.br.ry, H));
      for (const k of Object.keys(c)) { c[k].rx *= f; c[k].ry *= f; }
      return c;
    };
    // 상자 안이어도 모서리 바깥(반지름 밖의 원 바깥)은 브라우저가 눌리지 않는 곳이다
    const outsideRadius = (b, rr, x, y) => {
      if (x < b.left || x > b.right || y < b.top || y > b.bottom) return false;
      const corners = [
        [rr.tl, b.left + rr.tl.rx, b.top + rr.tl.ry, x < b.left + rr.tl.rx && y < b.top + rr.tl.ry],
        [rr.tr, b.right - rr.tr.rx, b.top + rr.tr.ry, x > b.right - rr.tr.rx && y < b.top + rr.tr.ry],
        [rr.br, b.right - rr.br.rx, b.bottom - rr.br.ry, x > b.right - rr.br.rx && y > b.bottom - rr.br.ry],
        [rr.bl, b.left + rr.bl.rx, b.bottom - rr.bl.ry, x < b.left + rr.bl.rx && y > b.bottom - rr.bl.ry],
      ];
      return corners.some(([r, cx, cy, inCorner]) => r.rx > 0 && r.ry > 0 && inCorner && ((x - cx) / r.rx) ** 2 + ((y - cy) / r.ry) ** 2 > 1);
    };
    // step 간격 격자에서 눌리는 점으로 만든 가장 큰 정사각형의 한 변(px)을 찾는다
    const squareOf = (el, target, step, b, rr) => {
      const padX = b.width < TOUCH_REC ? TOUCH_PAD : 0;
      const padY = b.height < TOUCH_REC ? TOUCH_PAD : 0;
      const x0 = b.left - padX; const y0 = b.top - padY;
      const nx = Math.ceil((b.width + 2 * padX) / step); const ny = Math.ceil((b.height + 2 * padY) / step);
      const H = new Uint8Array(nx * ny); let anyHit = false;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = x0 + (i + 0.5) * step; const y = y0 + (j + 0.5) * step;
        if (probe(target, el, x, y)) { H[j * nx + i] = 1; anyHit = true; }
      }
      // 눌리는 점이 하나도 없으면 가려진 것이다. 아래 모서리 보정으로 살리지 않는다
      if (!anyHit) return { side: 0, hit: false };
      // 둥근 모서리 바깥은 상자 안이어도 브라우저가 눌리지 않는 곳이다. 눌리는 점이 있는 경우에만 모서리 바깥을 눌린 것으로 센다
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        if (!H[j * nx + i] && outsideRadius(b, rr, x0 + (i + 0.5) * step, y0 + (j + 0.5) * step)) H[j * nx + i] = 1;
      }
      const D = new Uint16Array(nx * ny); let best = 0;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const k = j * nx + i; if (!H[k]) continue;
        D[k] = 1 + Math.min(j > 0 ? D[k - nx] : 0, i > 0 ? D[k - 1] : 0, i > 0 && j > 0 ? D[k - nx - 1] : 0);
        if (D[k] > best) best = D[k];
      }
      return { side: best * step, hit: best > 0 };
    };
    const pressOf = (el, target) => {
      const b = target.getBoundingClientRect();
      const inView = b.left >= 0 && b.right <= vw && b.top >= 0 && b.bottom <= vh;
      const rr = radiusOf(target, b);
      let g = squareOf(el, target, TOUCH_STEP_COARSE, b, rr);
      if (g.side >= 18 && g.side < 48) g = squareOf(el, target, 1, b, rr);
      const m = Math.min(b.width, b.height);
      let side = g.side;
      if (g.hit && Math.abs(side - m) <= 1.5) side = m; // 확장 없이 상자 전부가 눌림: 실수 값
      // 화면 밖으로 걸친 상자는 보이는 부분에서 정사각형이 판정선 이상이면 통과로 판정한다. 못 정하면 못 잰 것이다
      return { box: { w: b.width, h: b.height }, side, hit: g.hit, unknown: !inView && side < TOUCH_REC };
    };
    const touchTarget = (el) => {
      const target = /^(checkbox|radio)$/.test(el.type) ? el.closest('label') ?? el.labels?.[0] ?? el : el;
      const first = pressOf(el, target);
      if (!first.unknown && first.hit && first.side >= TOUCH_REC) return first;
      // 작거나 가려졌으면 가운데로 스크롤해 다시 재고 더 큰 쪽을 쓴다. 끝까지 못 움직이면 그 결과를 그대로 쓴다
      target.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      const second = pressOf(el, target);
      return !second.unknown && (first.unknown || second.side > first.side) ? second : first;
    };
    const unmeasured = [];
    const touchFound = [];
    for (const { el } of controls) {
      if (S(el).display === 'inline') continue; // 문장 속 링크
      const t = touchTarget(el);
      const label = el.textContent || el.value || el.getAttribute('aria-label') || '';
      if (t.unknown) { unmeasured.push(selectorOf(el)); continue; }
      const shown = `보이는 ${px(t.box.w)}×${px(t.box.h)}px`;
      const pressedSide = `${Math.round(t.side * 10) / 10}px`;
      if (!t.hit) {
        const why = S(el).pointerEvents === 'none' ? '눌리지 않는 설정(pointer-events: none)' : '눌리는 곳 없음(다른 요소가 덮음)';
        touchFound.push({ selector: selectorOf(el), text: norm(label).slice(0, 40), detail: `${why}, ${shown} — WCAG 2.5.8 AA 24px 미만` });
      } else if (t.side < TOUCH_AA) {
        touchFound.push({ selector: selectorOf(el), text: norm(label).slice(0, 40), detail: `눌리는 정사각형 ${pressedSide}, ${shown} — WCAG 2.5.8 AA 24px 미만` });
      } else if (t.side < TOUCH_REC) {
        touchFound.push({ selector: selectorOf(el), text: norm(label).slice(0, 40), detail: `눌리는 정사각형 ${pressedSide}, ${shown} — 권장 44px 미만(AA 24px은 통과)` });
      }
    }
    // 스크롤 위치를 모두 원래대로 되돌린다(창과 안쪽 스크롤 영역). 부드러운 스크롤도 즉시 되돌린다
    for (const [el, top, left] of scrollers) el.scrollTo({ top, left, behavior: 'instant' });
    window.scrollTo({ top: windowScroll[1], left: windowScroll[0], behavior: 'instant' });
    const reasons = {}; const notRun = {};
    if (unmeasured.length) {
      const msg = `화면 밖으로 잘려 눌리는 크기를 다 재지 못한 조작 요소 ${unmeasured.length}개: ${unmeasured.slice(0, 3).join(', ')}`;
      // 지적이 이미 있으면 FAIL로 남기고 못 잰 수를 적는다. 지적이 없으면 통과가 아니라 NOT_RUN이다
      if (touchFound.length) reasons['touch-target'] = msg; else notRun['touch-target'] = msg;
    }
    return { found: { 'touch-target': touchFound }, reasons, notRun, measured: { elements: all.length, textElements: texts.length } };
  }

  const opaque = all.filter((el) => /^(IFRAME|OBJECT|EMBED)$/.test(el.tagName) || el.shadowRoot);
  return { found, reasons, notRun, measured: { elements: all.length, textElements: texts.length }, opaque: opaque.map(selectorOf), domText, visibleText, visibleActions, visibleLinks, visibleTitle, visibleTitles, fullHeight: root.scrollHeight };
}

// ---- 실행 ----

const withTimeout = (promise, what, ms = STEP_TIMEOUT_MS) => {
  let timer;
  return Promise.race([promise, new Promise((_, no) => { timer = setTimeout(() => no(new Error(`${what} 시간 초과`)), ms); })]).finally(() => clearTimeout(timer));
};

const NO_EXPECT = '확인할 문구가 설정에 없음';

function buildChecks(cfg, view, raw, errors) {
  const skipped = {
    'state-rendered': !Object.keys(view.expectAttrs ?? {}).length && '기대 속성이 설정에 없음',
    'product-name': !cfg.name?.expected?.length && !cfg.name?.forbidden?.length && '제품 이름이 설정에 없음',
    'product-name-missing': !cfg.name?.expected?.length && '정본 이름이 설정에 없음',
    'mockup-label': !cfg.requireLabels?.mockup && '설정이 요구하지 않음',
    'sample-data-label': !cfg.requireLabels?.sampleData && '설정이 요구하지 않음',
    'off-theme-color': !view.allowedColors?.length && '허용 색 목록이 없음',
    'expected-text': !view.expectTexts?.length && NO_EXPECT,
  };
  const found = { ...raw.found, ...(errors.length ? { 'js-error': errors.map((e) => ({ selector: '', text: e.slice(0, 40), detail: e.slice(0, 300) })) } : {}) };
  return Object.entries(LEVELS).map(([id, level]) => {
    const all = found[id] ?? [];
    const check = { id, level, status: all.length ? 'FAIL' : 'PASS', findings: id === 'expected-text' ? all : all.slice(0, MAX_FINDINGS) };
    if (all.length > check.findings.length) Object.assign(check, { truncated: true, total: all.length });
    if (raw.reasons[id]) check.reason = raw.reasons[id];
    const cannot = raw.notRun[id]
      ?? (raw.measured.textElements === 0 && TEXT_CHECKS.includes(id) ? '보이는 글자가 0개. 0개는 통과가 아니다' : null)
      ?? (raw.opaque.length && DOM_FAIL_CHECKS.includes(id) && !all.length ? `안을 잴 수 없는 요소가 있음(iframe·shadow DOM): ${raw.opaque.slice(0, 3).join(', ')}` : null)
      ?? (raw.opaque.length && id === 'expected-text' && all.length ? `찾지 못한 문구가 안을 잴 수 없는 요소에 있을 수 있음: ${raw.opaque.slice(0, 3).join(', ')}` : null);
    if (skipped[id]) return { id, level, status: 'SKIPPED', findings: [], reason: skipped[id] };
    if (cannot) return { ...check, status: 'NOT_RUN', reason: cannot };
    return check;
  });
}

// 화면 높이와 전체 높이 두 조건에서 잰 결과를 합친다. 한쪽에서만 나온 결함도 남긴다
function mergeRuns(runs) {
  const key = (f) => `${f.selector}|${f.detail.replace(/\d+/g, '')}`;
  const [first, ...rest] = runs;
  const found = structuredClone(first.found);
  for (const { found: more } of rest) for (const [id, list] of Object.entries(more)) {
    const known = new Set((found[id] ?? []).map(key));
    const extra = list.filter((f) => !known.has(key(f)));
    if (extra.length) found[id] = [...(found[id] ?? []), ...extra];
  }
  // 있어야 할 문구는 이미지와 같은 글자임을 확인한 마지막 측정으로만 판단한다(스크롤 때 나타나는 글자를 없다고 하지 않게)
  delete found['expected-text'];
  if (runs.at(-1).found['expected-text']) found['expected-text'] = runs.at(-1).found['expected-text'];
  return { ...runs.at(-1), found, reasons: Object.assign({}, ...runs.map((x) => x.reasons)), notRun: Object.assign({}, ...runs.map((x) => x.notRun)), opaque: [...new Set(runs.flatMap((x) => x.opaque))] };
}

function seenFields({ visibleText, visibleActions, visibleLinks, visibleTitle, visibleTitles }) {
  if (visibleText === undefined) return {};
  const chars = [...visibleText];
  return {
    visibleText: chars.slice(0, MAX_VISIBLE_TEXT).join(''), ...(chars.length > MAX_VISIBLE_TEXT ? { visibleTextTruncated: true } : {}),
    visibleActions: visibleActions.slice(0, MAX_VISIBLE_ACTIONS), ...(visibleActions.length > MAX_VISIBLE_ACTIONS ? { visibleActionsTruncated: true } : {}),
    visibleLinks: visibleLinks.slice(0, MAX_VISIBLE_LINKS), ...(visibleLinks.length > MAX_VISIBLE_LINKS ? { visibleLinksTruncated: true } : {}),
    visibleTitle,
    ...(visibleTitles ? { visibleTitles: visibleTitles.slice(0, MAX_VISIBLE_TITLES), ...(visibleTitles.length > MAX_VISIBLE_TITLES ? { visibleTitlesTruncated: true } : {}) } : {}),
  };
}

async function measureView(browser, cfg, view, out) {
  const textScale = view.textScale ?? 1;
  const base = { id: view.id, width: view.width, height: view.height, textScale };
  const shot = `${view.id}.png`;
  const blocked = [];
  rmSync(join(out, shot), { force: true });
  let context;
  try {
    context = await withTimeout(browser.newContext({ viewport: { width: view.width, height: view.height }, deviceScaleFactor: 1, reducedMotion: 'reduce', serviceWorkers: 'block', offline: true }), '브라우저 준비');
    const target = pathToFileURL(cfg.file).href;
    const block = (url) => blocked.push({ view: view.id, url: url.slice(0, 300) });
    await context.route('**/*', (route) => {
      const url = route.request().url();
      // 측정 대상 파일 자신만 연다. 다른 로컬 파일이 화면과 스크린샷에 담기지 않게 한다
      if (url.split('#')[0] === target || /^(data|blob):/.test(url)) return route.continue();
      block(url);
      return route.abort('aborted'); // 다른 문서로 이동하려 해도 지금 화면이 유지된다
    });
    const page = await withTimeout(context.newPage(), '브라우저 준비');
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e?.message ?? e)));
    page.on('websocket', (ws) => block(ws.url()));
    await page.goto(view.hash ? `${target}#${view.hash.replace(/^#/, '')}` : target, { timeout: STEP_TIMEOUT_MS });
    // 화면의 스크립트가 측정 함수를 바꿔치기하지 못하도록 분리된 실행 공간에서 잰다
    const cdp = await withTimeout(context.newCDPSession(page), '측정 준비');
    const { frameTree } = await withTimeout(cdp.send('Page.getFrameTree'), '측정 준비');
    const { executionContextId } = await withTimeout(cdp.send('Page.createIsolatedWorld', { frameId: frameTree.frame.id, worldName: 'measure-screen' }), '측정 준비');
    const run = async (fn, arg) => {
      const r = await withTimeout(cdp.send('Runtime.evaluate', { expression: `(${fn})(${JSON.stringify(arg) ?? ''})`, contextId: executionContextId, returnByValue: true, awaitPromise: true }), fn.name);
      if (r.exceptionDetails) throw new Error(`${fn.name}: ${r.exceptionDetails.exception?.description ?? r.exceptionDetails.text}`);
      return r.result.value;
    };
    const rest = async (limits) => { if (!await run(settle, limits)) throw new Error(`화면이 ${limits.max / 1000}초 안에 멈추지 않아 잴 수 없다`); };
    const read = async () => {
      const lost = textScale === 1 ? 0 : await run(zoomLost);
      if (lost) throw new Error(`글자 ${textScale}배 확대가 유지되지 않은 요소가 ${lost}개 있다`);
      return run(collect, { expectAttrs: view.expectAttrs, allowedColors: view.allowedColors, expectTexts: view.expectTexts, textScale, name: cfg.name, requireLabels: cfg.requireLabels });
    };
    await rest(FIRST_SETTLE);
    if (textScale !== 1) { await run(zoomText, textScale); await rest(NEXT_SETTLE); }
    // 1) 실제 화면 높이에서 잰다. 100vh·고정 요소의 결함은 이 조건에서만 보인다.
    const runs = [await read()];
    // 2) 전체 높이로 펼쳐 잰 뒤 그대로 찍는다. 촬영이 화면 크기를 몰래 바꾸지 않게 하기 위해서다.
    const tall = runs[0].fullHeight > view.height;
    if (tall) {
      await withTimeout(page.setViewportSize({ width: view.width, height: Math.min(runs[0].fullHeight, 16_000) }), '화면 펼치기');
      await rest(NEXT_SETTLE);
      runs.push(await read());
    }
    const png = await page.screenshot({ path: join(out, shot), fullPage: true, timeout: STEP_TIMEOUT_MS });
    const same = await read();
    if (JSON.stringify(same) !== JSON.stringify(runs.at(-1))) throw new Error('촬영 앞뒤의 화면이 달라 이미지와 측정 결과를 짝지을 수 없다');
    // 3) 원래 높이로 돌려 한 번 더 잰다. 이미지에 담긴 글자와 다르면 잰 화면이 아니다.
    if (tall) {
      await withTimeout(page.setViewportSize({ width: view.width, height: view.height }), '화면 되돌리기');
      await rest(NEXT_SETTLE);
      runs.push(await read());
      if (runs.at(-1).domText !== same.domText) throw new Error('화면 높이에 따라 글자가 달라져 이미지와 측정 결과를 짝지을 수 없다');
    }
    if (page.url().split('#')[0] !== target) throw new Error('화면이 다른 주소로 이동했다');
    const raw = mergeRuns(runs);
    // 누르는 크기는 캡처와 다른 검사가 모두 끝난 뒤 마지막에 한 번만 잰다. 스크롤이 실패해도 touch-target만 NOT_RUN이다
    try {
      const press = await run(collect, { pressOnly: true });
      raw.found['touch-target'] = press.found['touch-target'];
      Object.assign(raw.reasons, press.reasons);
      Object.assign(raw.notRun, press.notRun);
    } catch (e) {
      raw.found['touch-target'] = [];
      raw.notRun['touch-target'] = `누르는 크기를 재지 못함(스크롤 실패): ${String(e?.message ?? e).split('\n')[0]}`;
    }
    return { blocked, result: { ...base, screenshot: shot, screenshotSha256: sha256(png), measured: raw.measured, ...seenFields(raw), checks: buildChecks(cfg, view, raw, errors) } };
  } catch (e) {
    const reason = `측정 실패: ${String(e?.message ?? e).split('\n')[0]}`;
    rmSync(join(out, shot), { force: true });
    return { blocked, result: { ...base, screenshot: null, screenshotSha256: null, measured: { elements: 0, textElements: 0 }, checks: Object.entries(LEVELS).map(([id, level]) => (id === 'expected-text' && !view.expectTexts?.length ? { id, level, status: 'SKIPPED', findings: [], reason: NO_EXPECT } : { id, level, status: 'NOT_RUN', findings: [], reason })) } };
  } finally {
    if (context) await withTimeout(context.close(), '닫기', 2000).catch(() => {});
  }
}

async function main(argv) {
  const at = argv.indexOf('--out');
  if (at >= 0 && argv[at + 1]) rmSync(join(resolve(argv[at + 1]), 'result.json'), { force: true }); // 인자가 틀려도 이전 결과를 남기지 않는다
  const args = parseArgs(argv);
  if (!args.config || !args.out) die('사용법: node scripts/measure-screen.mjs --config <설정.json> --out <출력 폴더>');
  mkdirSync(args.out, { recursive: true });
  const target = join(args.out, 'result.json');
  rmSync(target, { force: true });
  const configBytes = readFileSync(args.config);
  const cfg = JSON.parse(configBytes);
  checkConfig(cfg);
  if (!existsSync(cfg.file)) die(`측정할 파일이 없다: ${cfg.file}`);
  const inputSha256 = sha256(readFileSync(cfg.file));
  const browser = await loadPlaywright().chromium.launch();
  const measured = [];
  let version;
  try {
    version = browser.version();
    let next = 0;
    const worker = async () => { while (next < cfg.views.length) { const i = next++; measured[i] = await measureView(browser, cfg, cfg.views[i], args.out); } };
    await Promise.all(Array.from({ length: PARALLEL_VIEWS }, worker));
  } finally {
    await withTimeout(browser.close(), '닫기', 5000).catch(() => {});
  }
  const views = measured.map((m) => m.result);
  const blockedRequests = measured.flatMap((m) => m.blocked);
  if (sha256(readFileSync(cfg.file)) !== inputSha256) die('재는 동안 파일이 바뀌었다. 결과를 남기지 않는다');
  const count = (test) => views.flatMap((v) => v.checks).filter(test).length;
  const listChecks = (status) => views.flatMap((v) => v.checks.filter((c) => c.status === status).map((c) => ({ view: v.id, id: c.id, reason: c.reason ?? '' })));
  const summary = {
    fail: count((c) => c.level === 'fail' && c.status === 'FAIL'),
    notice: count((c) => c.level === 'notice' && c.status === 'FAIL'),
    notRun: count((c) => c.status === 'NOT_RUN'),
    skipped: count((c) => c.status === 'SKIPPED'),
    skippedChecks: listChecks('SKIPPED'),
    notRunChecks: listChecks('NOT_RUN'),
  };
  const result = { schema: 1, tool: 'measure-screen', toolVersion: '1', toolSha256: sha256(readFileSync(join(HERE, 'measure-screen.mjs'))), browser: `chromium ${version}`, inputSha256, configSha256: sha256(configBytes), blockedRequests, views, summary };
  writeFileSync(`${target}.tmp`, `${JSON.stringify(result, null, 1)}\n`);
  renameSync(`${target}.tmp`, target);
  console.log(`measure-screen: 화면 ${views.length}개, 불합격 ${summary.fail}, 알림 ${summary.notice}, 못 잰 검사 ${summary.notRun}`);
  console.log(`건너뜀(설정이 요구하지 않음) ${summary.skipped}건`);
  for (const s of summary.skippedChecks) console.log(`  건너뜀 ${s.view}:${s.id} — ${s.reason}`);
  for (const s of summary.notRunChecks) console.log(`  못 잰 검사 ${s.view}:${s.id} — ${s.reason}`);
  return summary.notRun ? 2 : summary.fail ? 1 : 0;
}

let code = 2;
try {
  code = await main(process.argv.slice(2));
} catch (e) {
  console.error(`measure-screen 실행 실패(통과 아님): ${String(e?.message ?? e).split('\n')[0]}`);
}
process.exit(code); // 무한 반복하는 화면이 있어도 남은 연결을 기다리지 않는다
