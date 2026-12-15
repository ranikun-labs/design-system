// Interaction (상호작용) test: fact-select chips + context checkbox.
// Targets: preview/screens/fin-result-d-{light,dark}.html, fin-result-d6-light.html, fin-result-d6q-light.html
// Real clicks / keys / Tab via Playwright chromium. Writes interaction-fact-select.json and .md.
// Run from anywhere: node verification/interaction-test.js   (paths resolve from this file; needs playwright resolvable)
// Result classes: PASS / FAIL (assertion) / ERROR (exception) / NOT_RUN / MISSING. Summary: verification/out/interaction.json.
// Exit: 0 = no FAIL/ERROR/MISSING, 1 = any FAIL/MISSING, 2 = any ERROR.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'verification');
const JSON_OUT = path.join(OUT, 'out');
fs.mkdirSync(JSON_OUT, { recursive: true });
const VIEW = { width: 393, height: 852 };
const LABEL = '함께 남기기';
const CASES = [
  { file: 'fin-result-d-light.html', n: 2, init: [1, 0] },
  { file: 'fin-result-d-dark.html', n: 2, init: [1, 0] },
  { file: 'fin-result-d6-light.html', n: 6, init: [1, 0, 1, 0, 0, 0] },
  { file: 'fin-result-d6q-light.html', n: 6, init: [1, 0, 1, 0, 0, 0] },
];

const results = [];
function rec(file, step, name, pass, observed, expected) {
  const result = pass === 'NOT_RUN' || pass === 'ERROR' || pass === 'MISSING' ? pass : (pass ? 'PASS' : 'FAIL');
  results.push({ file, step, name, result, observed, expected });
}

// Snapshot of everything the spec asserts on, read from the DOM.
async function snap(page, n) {
  return page.evaluate((n) => {
    const chips = [];
    for (let i = 1; i <= n; i++) {
      const c = document.querySelector(`[data-testid=chip-${i}]`);
      const lab = document.getElementById(`chip-${i}-label`);
      chips.push({
        pressed: c.getAttribute('aria-pressed'),
        labelText: lab.textContent.trim(),
        btnText: c.textContent.replace(/\s+/g, ' ').trim(),
        ariaDisabled: c.getAttribute('aria-disabled'),
        hasDisabledAttr: c.hasAttribute('disabled'),
        describedby: c.getAttribute('aria-describedby'),
        labelledby: c.getAttribute('aria-labelledby'),
        factText: document.getElementById(`fact-${i}-text`).textContent.trim(),
      });
    }
    const ctx = document.querySelector('[data-testid=ctx]');
    const sum = document.querySelector('[data-testid=ctx-summary]');
    const why = document.getElementById('ctx-off-reason');
    const whyCs = getComputedStyle(why);
    return {
      chips,
      ctxChecked: ctx.getAttribute('aria-checked'),
      summary: sum.textContent.replace(/\s+/g, ' ').trim(),
      factLine: (document.getElementById('fact-line') || {}).textContent || null,
      liveAttr: sum.getAttribute('aria-live'),
      reasonHidden: why.hidden,
      reasonVisible: why.hidden === false && whyCs.display !== 'none' && whyCs.visibility !== 'hidden',
      reasonText: why.textContent.trim(),
    };
  }, n);
}

// Accessible name via Chromium's computed accessibility tree (CDP).
async function axNames(page) {
  const cdp = await page.context().newCDPSession(page);
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  await cdp.detach();
  return nodes
    .filter((nd) => nd.name && nd.name.value && nd.role && ['button', 'toggleButton', 'checkbox'].includes(nd.role.value))
    .map((nd) => nd.name.value);
}

const countOf = (s) => {
  const m = s.summary.match(/사실 (\d+)개를 판단 기록에 함께 남겨요/);
  return m ? Number(m[1]) : 0;
};
const pressedArr = (s) => s.chips.map((c) => c.pressed === 'true');

async function runCase(browser, { file, n, init }) {
  const F = file;
  const url = 'file://' + path.join(ROOT, 'preview/screens', file);
  const snaps = []; // every state observed, for label / 저장 / aria-live checks
  const open = async () => {
    const p = await browser.newPage({ viewport: VIEW });
    await p.goto(url, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts && document.fonts.ready);
    return p;
  };
  let page = await open();
  const take = async (phase) => { const s = await snap(page, n); s.phase = phase; snaps.push(s); return s; };
  // force: Playwright treats aria-disabled as not enabled; force still sends a real mouse click at the centre
  const chip = (i, force = false) => page.click(`[data-testid=chip-${i + 1}]`, { force });
  const focusChip = (i) => page.focus(`[data-testid=chip-${i + 1}]`);

  // a/b. initial
  let s = await take('initial');
  const initCount = init.filter(Boolean).length;
  rec(F, 'b1', `initial pressed = [${init.map((v) => (v ? 'T' : 'F'))}]`,
    JSON.stringify(pressedArr(s)) === JSON.stringify(init.map(Boolean)), JSON.stringify(pressedArr(s)), JSON.stringify(init.map(Boolean)));
  rec(F, 'b2', 'initial #ctx aria-checked=true', s.ctxChecked === 'true', 'aria-checked=' + s.ctxChecked, 'true');
  rec(F, 'b3', `initial summary "사실 ${initCount}개를 판단 기록에 함께 남겨요"`,
    s.summary.includes(`사실 ${initCount}개를 판단 기록에 함께 남겨요`), s.summary.slice(0, 80), `contains 사실 ${initCount}개`);
  rec(F, 'b4', 'rendered summary contains context line + "검토 전체는 기록에 남지 않아요" (JS-rendered, initial)',
    s.summary.includes('원래 질문, 체크리스트 문구와 버전, 확인 상태(3개 중 2개), 기록 시점은 항상 함께 남아요.') &&
    s.summary.includes('해석과 모르는 것, 검토 전체는 기록에 남지 않아요. 판단 기록 작성 화면에서 다시 확인하고 고칠 수 있어요.'), s.summary.slice(-60), 'contains');
  const names = await axNames(page);
  const axOk = s.chips.every((c) => names.some((nm) => nm.includes(LABEL) && nm.includes(c.factText)));
  rec(F, 'a2', 'AX name (CDP, from aria-labelledby) of every chip contains "함께 남기기" + fact text', axOk,
    `names with label=${names.filter((nm) => nm.includes(LABEL)).length}/${n}; sample="${(names.find((nm) => nm.includes(LABEL)) || '').slice(0, 60)}"`,
    `${n} chips matched`);

  // c. click an unpressed chip -> +1
  const u = init.findIndex((v) => !v);
  await chip(u);
  s = await take('after click unpressed');
  rec(F, 'c1', `click unpressed chip-${u + 1} -> pressed true, count +1`,
    s.chips[u].pressed === 'true' && countOf(s) === initCount + 1,
    `pressed=${s.chips[u].pressed} count=${countOf(s)}`, `pressed true, count ${initCount + 1}`);
  // Space and Enter on focused chip-1 (initially pressed)
  await focusChip(0);
  await page.keyboard.press('Space');
  s = await take('after Space');
  rec(F, 'c2', 'focused chip-1 + Space -> aria-pressed false', s.chips[0].pressed === 'false', 'aria-pressed=' + s.chips[0].pressed, 'false');
  await page.keyboard.press('Enter');
  s = await take('after Enter');
  rec(F, 'c3', 'same chip-1 + Enter -> aria-pressed true', s.chips[0].pressed === 'true', 'aria-pressed=' + s.chips[0].pressed, 'true');

  // d. unpress all -> empty-selection message
  for (let i = 0; i < n; i++) {
    const cur = await snap(page, n);
    if (cur.chips[i].pressed === 'true') await chip(i);
  }
  s = await take('all unpressed');
  rec(F, 'd1', 'unpress all -> summary "함께 남길 사실을 고르지 않았어요."',
    s.summary.includes('함께 남길 사실을 고르지 않았어요.') && countOf(s) === 0,
    s.summary.slice(0, 80), 'contains 고르지 않았어요');
  await chip(0); // restore a non-empty selection {chip-1} for the off/on round trip
  const S = pressedArr(await take('selection S before ctx off'));

  // e. ctx off
  await page.click('[data-testid=ctx]');
  s = await take('ctx off');
  rec(F, 'e1', 'click #ctx -> aria-checked=false', s.ctxChecked === 'false', 'aria-checked=' + s.ctxChecked, 'false');
  const offOk = s.chips.every((c) => c.ariaDisabled === 'true' && !c.hasDisabledAttr && c.describedby === 'ctx-off-reason');
  rec(F, 'e2', 'every chip aria-disabled=true, no disabled attr, aria-describedby=ctx-off-reason', offOk,
    JSON.stringify(s.chips.map((c) => [c.ariaDisabled, c.hasDisabledAttr, c.describedby])), 'all [true,false,ctx-off-reason]');
  rec(F, 'e3', '#ctx-off-reason visible with exact text', s.reasonVisible && s.reasonText === '검토 맥락을 판단 기록에 함께 남겨야 사실을 고를 수 있어요.',
    `visible=${s.reasonVisible} text="${s.reasonText}"`, 'visible, exact text');
  rec(F, 'e4', 'summary contains "검토 맥락 없이 내가 쓴 판단 이유만 남아요." and third line', s.summary.includes('검토 맥락 없이 내가 쓴 판단 이유만 남아요.') && s.summary.includes('해석과 모르는 것, 검토 전체는 기록에 남지 않아요.'),
    s.summary.slice(0, 60), 'contains');
  const beforeClick = pressedArr(s);
  await chip(1, true);
  s = await take('ctx off, chip clicked');
  rec(F, 'e5', 'click chip while ctx off -> aria-pressed unchanged', JSON.stringify(pressedArr(s)) === JSON.stringify(beforeClick),
    JSON.stringify(pressedArr(s)), JSON.stringify(beforeClick));
  // Tab reachability: from body, Tab until chip-1 gets focus
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  let reached = false;
  for (let i = 0; i < 40 && !reached; i++) {
    await page.keyboard.press('Tab');
    reached = await page.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-testid') === 'chip-1');
  }
  rec(F, 'e6', 'chip-1 reachable via Tab while ctx off (aria-disabled, not disabled)', reached, 'reached=' + reached, 'true');

  // f. ctx on again
  await page.click('[data-testid=ctx]');
  s = await take('ctx on again');
  rec(F, 'f1', 'click #ctx again -> aria-checked=true, aria-disabled and describedby removed',
    s.ctxChecked === 'true' && s.chips.every((c) => c.ariaDisabled === null && c.describedby === null && !c.hasDisabledAttr),
    JSON.stringify(s.chips.map((c) => [c.ariaDisabled, c.describedby])), 'all [null,null]');
  rec(F, 'f2', '#ctx-off-reason hidden again', s.reasonHidden === true && !s.reasonVisible, 'hidden=' + s.reasonHidden, 'true');
  rec(F, 'f3', 'previous selection restored', JSON.stringify(pressedArr(s)) === JSON.stringify(S),
    JSON.stringify(pressedArr(s)), JSON.stringify(S));

  // g. no 저장 in any state; aria-live
  const bad = snaps.filter((x) => x.summary.includes('저장'));
  rec(F, 'g1', `summary never contains "저장" (${snaps.length} states observed)`, bad.length === 0,
    `states with 저장=${bad.length}`, '0');
  rec(F, 'g2', '#ctx-summary aria-live=polite', snaps.every((x) => x.liveAttr === 'polite'),
    'aria-live=' + s.liveAttr, 'polite');
  const labelBad = snaps.filter((x) => x.chips.some((c) => c.labelText !== LABEL || c.btnText !== LABEL));
  rec(F, 'a1', `every chip visible label exactly "함께 남기기" in all ${snaps.length} states`, labelBad.length === 0,
    `states with mismatch=${labelBad.length}`, '0');
  await page.close();

  // h. focus not obscured by .footer-action (fresh page, Tab from top, ctx on)
  page = await open();
  const info = await page.evaluate(() => {
    const f = document.querySelector('.footer-action');
    const r = f.getBoundingClientRect();
    return {
      position: getComputedStyle(f).position, top: r.top, bottom: r.bottom, left: r.left, right: r.right,
      spb: getComputedStyle(document.documentElement).scrollPaddingBottom,
    };
  });
  const seq = [];
  const overlaps = [];
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press('Tab');
    const el = await page.evaluate(() => {
      const a = document.activeElement;
      if (!a || a === document.body) return null;
      const r = a.getBoundingClientRect();
      return {
        tag: a.tagName.toLowerCase(), testid: a.getAttribute('data-testid'), inFooter: !!a.closest('.footer-action'),
        text: (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 30),
        top: r.top, bottom: r.bottom, left: r.left, right: r.right,
      };
    });
    if (!el) break;
    if (seq.length && seq[0].text === el.text && seq[0].tag === el.tag && seq[0].testid === el.testid) break;
    seq.push(el);
    if (!el.inFooter && el.top < info.bottom && el.bottom > info.top && el.left < info.right && el.right > info.left) {
      overlaps.push({ text: el.text, top: el.top, bottom: el.bottom });
    }
  }
  const chipsInSeq = [1, 2, 3, 4, 5, 6].slice(0, n).every((k) => seq.some((t) => t.testid === 'chip-' + k));
  rec(F, 'h1', `Tab reaches all ${n} chips and #ctx`, chipsInSeq && seq.some((t) => t.testid === 'ctx'),
    `focused=${seq.length}`, 'all present');
  rec(F, 'h2', 'focused elements (outside footer) not intersecting .footer-action box', overlaps.length === 0,
    `footer position=${info.position} top=${info.top.toFixed(1)} focusables=${seq.length} intersections=${overlaps.length}` +
      (overlaps.length ? ' ' + JSON.stringify(overlaps) : ''), '0 intersections');
  await page.close();
  return { tabSeq: seq.map((t) => `${t.tag}${t.testid ? '[' + t.testid + ']' : ''} "${t.text}"`), footer: info, overlaps };
}

// ---------------------------------------------------------------- X8 computed typography
// rc2: every matching element on the page is checked (not only the first), and each density x variant
// must PASS on at least one normative page, otherwise a coverage FAIL is recorded (a variant that vanished
// from every page cannot pass silently).
const X8_PAGES = [
  { file: 'fin-result-d-light.html', density: 'comfortable' },
  { file: 'fin-journal-d-light.html', density: 'comfortable' },
  { file: 'fin-start-light.html', density: 'comfortable' },
  { file: 'care-list-light.html', density: 'compact' },
  { file: 'care-customer-d-light.html', density: 'compact' },
  { file: 'care-event-light.html', density: 'compact' },
];
const BASE = '.btn:not(.btn--small):not(.btn--text):not(.btn--text-neutral):not(.btn--danger-text)';
const X8_EXPECT = {
  comfortable: [
    ['.btn default', BASE, '16px', '600', '24px'],
    ['.btn--text', '.btn--text:not(.btn--small), .btn--text-neutral:not(.btn--small)', '16px', '600', '24px'],
    ['.btn--small', '.btn--small', '14px', '600', '20px'],
    ['.select-chip', '.select-chip', '14px', '600', '20px'],
  ],
  compact: [
    ['.btn default', BASE, '15px', '600', '22px'],
    ['.btn--text', '.btn--text:not(.btn--small), .btn--text-neutral:not(.btn--small)', '15px', '600', '22px'],
    ['.btn--small', '.btn--small', '13px', '600', '19px'],
  ],
};
const X8_COVER = {};

async function runX8(browser) {
  for (const pg of X8_PAGES) {
    const F = pg.file;
    if (!fs.existsSync(path.join(ROOT, 'preview/screens', F))) { rec(F, 'X8', 'required file', 'MISSING', 'file not found', 'exists'); continue; }
    const page = await browser.newPage({ viewport: VIEW });
    try {
      await page.goto('file://' + path.join(ROOT, 'preview/screens', F), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts && document.fonts.ready);
      for (const [label, sel, fs_, fw, lh] of X8_EXPECT[pg.density]) {
        const key = pg.density + ' ' + label;
        X8_COVER[key] = X8_COVER[key] || 0;
        const got = await page.evaluate((sel) => Array.from(document.querySelectorAll(sel)).map((el) => {
          const c = getComputedStyle(el);
          return { fs: c.fontSize, fw: c.fontWeight, lh: c.lineHeight, text: el.textContent.trim().slice(0, 16) };
        }), sel);
        if (!got.length) continue;  // absence on one page is not a result; coverage is judged below
        const bad = got.filter((g) => !(g.fs === fs_ && g.fw === fw && g.lh === lh));
        const name = `X8 ${key} computed ${fs_}/${fw}/${lh} (${got.length} elements)`;
        const ok = bad.length === 0;
        if (ok) X8_COVER[key]++;
        rec(F, 'X8', name, ok, ok ? `${got.length}/${got.length} match` : bad.slice(0, 4).map((g) => `${g.fs}/${g.fw}/${g.lh} ("${g.text}")`).join('; '), `${fs_}/${fw}/${lh}`);
      }
    } finally { await page.close(); }
  }
  for (const [key, n] of Object.entries(X8_COVER)) {
    rec('(all X8 pages)', 'X8-coverage', `X8 coverage ${key}: PASS on >=1 normative page`, n > 0, `${n} page(s) PASS`, '>=1');
  }
}

// ---------------------------------------------------------------- X9 control label not clipped (rc2)
// Added after rc2 review found a selected chip squeezed 2px by its flex row once weight 600 applied.
const X9_FILES = ['fin-start', 'fin-result-d', 'fin-journal-d', 'fin-journal-d-empty', 'care-customer-d', 'care-event', 'care-list']
  .flatMap((n) => [n + '-light.html', n + '-dark.html']).concat(['fin-result-d6-light.html', 'fin-result-d6q-light.html']);
async function runX9(browser) {
  for (const width of [320, 393]) {
    for (const F of X9_FILES) {
      if (!fs.existsSync(path.join(ROOT, 'preview/screens', F))) { rec(F, 'X9', 'required file', 'MISSING', 'file not found', 'exists'); continue; }
      const page = await browser.newPage({ viewport: { width, height: 852 } });
      try {
        await page.goto('file://' + path.join(ROOT, 'preview/screens', F), { waitUntil: 'load' });
        await page.evaluate(() => document.fonts && document.fonts.ready);
        const r = await page.evaluate(() => {
          const els = Array.from(document.querySelectorAll('button, .btn, .select-chip, .badge, .status, a.tab'));
          const bad = els.filter((e) => e.getBoundingClientRect().width > 0 && e.scrollWidth > e.clientWidth + 1)  // width only: the ::after hit extension legitimately grows scrollHeight
            .map((e) => `"${(e.textContent || '').trim().slice(0, 14)}" ${e.scrollWidth}/${e.clientWidth}`);
          return { n: els.length, bad };
        });
        rec(F, 'X9', `X9 control labels not clipped @${width} (${r.n} controls)`, r.bad.length === 0, r.bad.length ? r.bad.slice(0, 5).join('; ') : 'none clipped', 'scrollWidth <= clientWidth + 1');
      } finally { await page.close(); }
    }
  }
}

// ---------------------------------------------------------------- X3b hit area
const X3B_FILES = ['fin-start-light', 'fin-result-d-light', 'fin-result-d6-light', 'fin-result-d6q-light', 'fin-journal-d-light',
  'fin-journal-d-empty-light', 'care-customer-d-light', 'care-event-light', 'care-list-light'].map((n) => n + '.html');
const X3B_SEL = 'button, a.list-row, a.tab, [role=checkbox], .select-chip';
const X3B_STATS = {};

async function runX3b(browser) {
  for (const F of X3B_FILES) {
    if (!fs.existsSync(path.join(ROOT, 'preview/screens', F))) { rec(F, 'X3b', 'required file', 'MISSING', 'file not found', 'exists'); continue; }
    const page = await browser.newPage({ viewport: VIEW });
    try {
      await page.goto('file://' + path.join(ROOT, 'preview/screens', F), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts && document.fonts.ready);
      const n = await page.evaluate((sel) => document.querySelectorAll(sel).length, X3B_SEL);
      const small = [], blocked = [], rects = [];
      let checkedPoints = 0, skippedPoints = 0;
      // 1) hit rects at max scroll (sticky bars sit in their natural place there)
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      const info = await page.evaluate((sel) => {
        const out = [];
        const seen = new Set();
        document.querySelectorAll(sel).forEach((el, i) => {
          if (seen.has(el)) return; seen.add(el);
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) return;
          let top = r.top, bottom = r.bottom, left = r.left, right = r.right;
          const ps = getComputedStyle(el, '::after');
          if (ps.content !== 'none' && ps.position === 'absolute') {
            const cs = getComputedStyle(el);
            const pt = r.top + parseFloat(cs.borderTopWidth) + parseFloat(ps.top);
            const pl = r.left + parseFloat(cs.borderLeftWidth) + parseFloat(ps.left);
            const ph = parseFloat(ps.height), pw = parseFloat(ps.width);
            if (isFinite(pt) && isFinite(ph) && isFinite(pl) && isFinite(pw)) {
              top = Math.min(top, pt); bottom = Math.max(bottom, pt + ph);
              left = Math.min(left, pl); right = Math.max(right, pl + pw);
            }
          }
          out.push({ i, text: (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 18),
            tag: el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : ''),
            docTop: top + window.scrollY, docBottom: bottom + window.scrollY, left, right });
        });
        return out;
      }, X3B_SEL);
      info.forEach((t) => { t.w = t.right - t.left; t.h = t.docBottom - t.docTop; });
      for (const t of info) {
        if (t.w < 44 - 0.01 || t.h < 44 - 0.01) small.push(`${t.tag} "${t.text}" ${t.w.toFixed(1)}x${t.h.toFixed(1)}`);
      }
      // 2) overlap (touching allowed)
      const overlaps = [];
      for (let a = 0; a < info.length; a++) for (let b = a + 1; b < info.length; b++) {
        const A = info[a], B = info[b];
        const ox = Math.min(A.right, B.right) - Math.max(A.left, B.left);
        const oy = Math.min(A.docBottom, B.docBottom) - Math.max(A.docTop, B.docTop);
        if (ox > 0.5 && oy > 0.5) overlaps.push(`"${A.text}" x "${B.text}" (${ox.toFixed(1)}x${oy.toFixed(1)})`);
      }
      // 3) elementFromPoint at hit top+1 and bottom-1 after scrolling the target to the centre
      const all = await page.$$(X3B_SEL);
      const seenEl = new Set();
      let idx = 0;
      for (const h of all) {
        const t = await h.evaluate((el) => {
          el.scrollIntoView({ block: 'center' });
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) return null;
          let top = r.top, bottom = r.bottom;
          const ps = getComputedStyle(el, '::after');
          if (ps.content !== 'none' && ps.position === 'absolute') {
            const pt = r.top + parseFloat(getComputedStyle(el).borderTopWidth) + parseFloat(ps.top);
            const ph = parseFloat(ps.height);
            if (isFinite(pt) && isFinite(ph)) { top = Math.min(top, pt); bottom = Math.max(bottom, pt + ph); }
          }
          const cx = (r.left + r.right) / 2;
          const res = [];
          for (const y of [top + 1, bottom - 1]) {
            if (y < 0 || y > window.innerHeight - 1) { res.push({ skip: true }); continue; }
            const hit = document.elementFromPoint(cx, y);
            res.push({ ok: !!hit && (hit === el || el.contains(hit)), y, hit: hit ? hit.tagName.toLowerCase() + (hit.className ? '.' + String(hit.className).split(' ')[0] : '') : null });
          }
          return { text: (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 18), res };
        });
        if (!t) continue;
        for (const r of t.res) {
          if (r.skip) { skippedPoints++; continue; }
          checkedPoints++;
          if (!r.ok) blocked.push(`"${t.text}" y=${r.y.toFixed(0)} hit=${r.hit}`);
        }
        idx++;
      }
      X3B_STATS[F] = { targets: info.length, selectorMatches: n, checkedPoints, skippedPoints, small: small.length, overlaps: overlaps.length, blocked: blocked.length };
      rec(F, 'X3b-size', `X3b hit area >=44x44 for ${info.length} targets`, small.length === 0, small.length ? small.slice(0, 6).join('; ') : `${info.length} targets ok`, 'all >=44x44');
      rec(F, 'X3b-point', `X3b elementFromPoint at hit top+1 / bottom-1 (${checkedPoints} points, ${skippedPoints} skipped offscreen)`, blocked.length === 0, blocked.length ? blocked.slice(0, 6).join('; ') : 'all points hit the target', 'target or descendant');
      rec(F, 'X3b-overlap', 'X3b no two hit rects overlap (touching allowed)', overlaps.length === 0, overlaps.length ? overlaps.slice(0, 6).join('; ') : 'no overlaps', '0 overlaps');
    } finally { await page.close(); }
  }
}

// N1~N3 floating notice (docs/06 N1~N3, docs/rules/motion.md §1.1 §1.2 §1.6 §1.7). Target: docs/rules/assets/float-notice-preview.html.
const NOTICE_REL = 'docs/rules/assets/float-notice-preview.html';
const NOTICE_F = 'float-notice-preview.html';
function rgbOf(s) { return s.match(/rgba?\(([^)]+)\)/)[1].split(',').slice(0, 3).map((x) => parseFloat(x)); }
function relLum([r, g, b]) { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }
function contrast(a, b) { const [x, y] = [relLum(a), relLum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }
const ANIMS = () => {
  const el = document.querySelector('.float-notice');
  // CSS animation-timing-function is stored per keyframe, not on the timing (which stays 'linear').
  return el.getAnimations().map((a) => ({ name: a.animationName, duration: a.effect.getTiming().duration, easing: a.effect.getKeyframes()[0].easing }));
};

async function runN(browser) {
  const url = 'file://' + path.join(ROOT, NOTICE_REL);
  const view = { width: 393, height: 852 };
  // N3 normal motion: enter 200 ease-out, exit 120 ease-in.
  const ctx = await browser.newContext({ viewport: view, reducedMotion: 'no-preference' });
  try {
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' });
    const enter = await page.evaluate(ANIMS);
    const e = enter.find((x) => x.name === 'float-notice-in');
    rec(NOTICE_F, 'N3', 'N3 enter: 200ms ease-out', !!e && e.duration === 200 && e.easing === 'ease-out', JSON.stringify(enter), 'float-notice-in 200ms ease-out');
    await page.evaluate(() => document.querySelector('.float-notice').classList.add('is-leaving'));
    const exit = await page.evaluate(ANIMS);
    const x = exit.find((y) => y.name === 'float-notice-out');
    rec(NOTICE_F, 'N3', 'N3 exit: 120ms ease-in', !!x && x.duration === 120 && x.easing === 'ease-in', JSON.stringify(exit), 'float-notice-out 120ms ease-in');
    await page.close();

    // N3 reduced motion: opacity only, <= 120ms, no transform at any sampled time.
    const rctx = await browser.newContext({ viewport: view, reducedMotion: 'reduce' });
    try {
      const rp = await rctx.newPage();
      await rp.goto(url, { waitUntil: 'load' });
      const sample = (name) => rp.evaluate((name) => {
        const el = document.querySelector('.float-notice');
        const a = el.getAnimations().find((y) => y.animationName === name);
        if (!a) return null;
        a.pause();
        const d = a.effect.getTiming().duration;
        const out = [];
        for (const t of [0, d / 2, d]) { a.currentTime = t; out.push(getComputedStyle(el).transform); }
        return { duration: d, transforms: out };
      }, name);
      const r = await sample('float-notice-fade-in');
      rec(NOTICE_F, 'N3', 'N3 reduced enter: opacity only, <=120ms', !!r && r.duration <= 120 && r.transforms.every((t) => t === 'none'), JSON.stringify(r), 'duration<=120, transform none');
      await rp.evaluate(() => document.querySelector('.float-notice').classList.add('is-leaving'));
      const rx = await sample('float-notice-fade-out');
      rec(NOTICE_F, 'N3', 'N3 reduced exit: opacity only, <=120ms', !!rx && rx.duration <= 120 && rx.transforms.every((t) => t === 'none'), JSON.stringify(rx), 'duration<=120, transform none');
      await rp.close();
    } finally { await rctx.close(); }

    // N1 layout and click-through (normal page).
    const p1 = await ctx.newPage();
    await p1.goto(url, { waitUntil: 'load' });
    const measure = () => p1.evaluate(() => [...document.querySelectorAll('.page-header, .section-head, .list-row, .tabbar, .t-page-title')]
      .map((el) => Math.round(el.getBoundingClientRect().top * 100) / 100));
    await p1.evaluate(() => { document.querySelector('.float-notice-host').style.display = 'none'; });
    const before = await measure();
    await p1.evaluate(() => { document.querySelector('.float-notice-host').style.display = ''; });
    const after = await measure();
    rec(NOTICE_F, 'N1', 'N1 body element top unchanged when notice shown', JSON.stringify(before) === JSON.stringify(after), `before ${before.length} / after ${after.length} tops compared`, 'identical tops');
    // Measure only after the entrance animation settles (fill-mode both keeps translateY(8px) until it ends).
    // Measuring mid-animation reads a transient 0px gap (the notice is still shifted 8px down by translateY) and makes N1 fail for the wrong reason.
    await p1.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
    const geo = await p1.evaluate(() => {
      const n = document.querySelector('.float-notice').getBoundingClientRect();
      const tab = document.querySelector('.tabbar').getBoundingClientRect();
      const el = document.elementFromPoint(n.left + n.width / 2, n.top + n.height / 2);
      return { insideNotice: !!(el && el.closest('.float-notice-host')), hit: el ? el.tagName.toLowerCase() : null, noticeBottom: n.bottom, tabTop: tab.top };
    });
    rec(NOTICE_F, 'N1', 'N1 click passes through notice area', geo.hit !== null && !geo.insideNotice, JSON.stringify(geo), 'hit element outside notice');
    // Spec: gap between notice bottom and bottom-tab top is space-8 (8px, motion.md §1.6). Tolerance ±1px for subpixel rounding.
    const gap = geo.tabTop - geo.noticeBottom;
    rec(NOTICE_F, 'N1', 'N1 gap between notice bottom and bottom tab top = 8±1px', Math.abs(gap - 8) <= 1, `gap ${gap.toFixed(2)}px (notice bottom ${geo.noticeBottom} / tab top ${geo.tabTop})`, '8±1px');
    await p1.close();

    // N2 tokens only (no literal colors/shadows in the notice rules) and contrast >= 4.5 in light and dark.
    const html = fs.readFileSync(path.join(ROOT, NOTICE_REL), 'utf-8');
    // Marker must be present; without it the literal scan below would pass on an empty block (no vacuous pass).
    const MARKER = '/* [비규범 시안] v1.1 떠 있는 알림';
    const markerOk = html.includes(MARKER);
    rec(NOTICE_F, 'N2', 'N2 marker comment "[비규범 시안] v1.1 떠 있는 알림" present', markerOk, markerOk ? 'marker found' : 'marker missing', 'marker present');
    const block = (html.match(/\/\* \[비규범 시안\] v1\.1 떠 있는 알림[\s\S]*?<\/style>/) || [''])[0].replace(/\/\*[\s\S]*?\*\//g, '');
    rec(NOTICE_F, 'N2', 'N2 notice rule block is non-empty', block.trim().length > 0, `block length ${block.length}`, '> 0');
    const literals = block.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(|box-shadow\s*:\s*(?!var\()/g) || [];
    rec(NOTICE_F, 'N2', 'N2 notice rules use tokens only', literals.length === 0, `literal hits ${literals.length}`, '0 literal colors or shadows');
    for (const mode of ['light', 'dark']) {
      const p2 = await ctx.newPage();
      await p2.goto(url, { waitUntil: 'load' });
      await p2.evaluate((m) => document.body.setAttribute('data-mode', m), mode);
      const cs = await p2.evaluate(() => { const c = getComputedStyle(document.querySelector('.float-notice')); return { color: c.color, bg: c.backgroundColor }; });
      const ratio = contrast(rgbOf(cs.color), rgbOf(cs.bg));
      rec(NOTICE_F, 'N2', `N2 ${mode} text contrast >= 4.5:1`, ratio >= 4.5, `${ratio.toFixed(2)}:1 (${cs.color} on ${cs.bg})`, '>= 4.5:1');
      await p2.close();
    }
  } finally { await ctx.close(); }
}

// D1 장식 (docs/06 D1, docs/04 §1 2·5, docs/02 카드 행): 렌더된 화면을 전부 검사한다. 화면 목록은 디렉터리에서 읽어 새 화면도 자동으로 포함한다.
// D1-a 카드(.card, inset 제외) computed box-shadow = none. 근거: docs/04 §1 2번 "테두리와 그림자 없이", docs/02 카드 행 "테두리·그림자 없음".
// D1-b 같은 카드의 computed border 폭 4변 모두 0px. 문서화된 예외 없음: docs/02 카드 행과 docs/04 §1 2번에 테두리 예외가 없다.
//       inset은 카드가 아니라 카드 안 안내 영역(docs/02 "카드 안 안내 영역")이므로 이 검사 대상이 아니다.
// D1-c 렌더된 svg 아이콘은 허용 목록의 기하 모양으로만 판정한다. 기능 아이콘 4종(뒤로·셰브런·체크·더하기)은 어디서나,
//       탭 내비게이션 아이콘 4종 형태는 nav.tabbar 안에서만 허용한다. 목록에 없는 모양(경고 아이콘 포함)은 FAIL.
//       경고 아이콘은 현재 마크업 규칙이 없어 목록에 넣지 않았다(추측 금지). 경고 아이콘이 필요해지면 사람 판정 후 목록에 추가한다.
const D1_FUNCTIONAL = {
  '뒤로': 'path:d=m15 18-6-6 6-6',
  '셰브런': 'path:d=m9 18 6-6-6-6',
  '체크': 'path:d=M20 6 9 17l-5-5',
  '더하기': 'path:d=M5 12h14M12 5v14',
};
const D1_TAB = {
  '탭 형태 달력': 'rect:x=3,y=4,width=18,height=18,rx=2|path:d=M8 2v4M16 2v4M3 10h18',
  '탭 형태 사람': 'circle:cx=12,cy=7,r=4|path:d=M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2',
  '탭 형태 책': 'path:d=M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20',
  '탭 형태 연필': 'path:d=M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4',
};

// D1-c 장식 허용(승인 목록 verification/decoration-assets.json, 정본 docs/rules/decoration.md §1·§4·§5).
// 기능 아이콘·탭 아이콘 밖의 svg는 기본 FAIL이다. 예외는 아래 조건을 모두 만족할 때만 허용한다(aria-hidden만으로는 허용하지 않음).
// (a) 승인 목록 id, (b) 허용 화면 파일명, (c) data-ds-state=allowed_state 블록 안, (d) aria-hidden="true"·focusable="false",
// (e) 렌더 지문(svg와 모든 하위 요소의 속성·style·구조 정규화 문자열)이 목록 지문과 같음, (f) 블록당 장식 svg 1개 이하이고 화면 전체 장식 svg도 1개 이하(decoration.md §1.1 "한 화면에 장식 1개 이하"). 원본 파일 sha256과 원본 지문도 목록과 맞아야 한다.
const DECOR_FP_SRC = `(root) => {
  const norm = (v) => String(v).trim().replace(/\\s+/g, ' ');
  const walk = (n) => {
    const attrs = {};
    for (const a of n.getAttributeNames()) {
      if (a === 'xmlns' || a.startsWith('xmlns:') || a === 'style') continue;
      attrs[a] = norm(n.getAttribute(a));
    }
    const decl = {};
    for (const part of (n.getAttribute('style') || '').split(';')) {
      if (!part.trim()) continue;
      const i = part.indexOf(':');
      if (i < 0) { decl['?' + norm(part)] = ''; continue; }
      decl[part.slice(0, i).trim().toLowerCase()] = norm(part.slice(i + 1));
    }
    // fill as a presentation attribute and fill in style are one carrier each; both at once is kept as a distinct key.
    if ('fill' in attrs) {
      if ('fill' in decl) attrs['fill#attr-dup'] = attrs.fill;
      else decl.fill = attrs.fill;
      delete attrs.fill;
    }
    const a = Object.keys(attrs).sort().map((k) => k + '="' + attrs[k] + '"').join(' ');
    const d = Object.keys(decl).sort().map((k) => k + ':' + decl[k]).join(';');
    const kids = [...n.childNodes].map((c) => {
      if (c.nodeType === 1) return walk(c);
      if (c.nodeType === 3 && norm(c.textContent)) return 'T[' + norm(c.textContent) + ']';
      return '';
    }).join('');
    const tag = n.tagName.toLowerCase();
    return '<' + tag + ' ' + a + ' {' + d + '}>' + kids + '</' + tag + '>';
  };
  return walk(root);
}`;
function loadDecorAssets() {
  const crypto = require('crypto');
  const cfg = JSON.parse(fs.readFileSync(path.join(OUT, 'decoration-assets.json'), 'utf-8'));
  const byId = {};
  for (const a of cfg.assets) byId[a.id] = a;
  return { list: cfg.assets, byId, sha256: (rel) => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex') };
}
// Returns the first reason the svg is not an approved decoration, or null when it is approved.
function decorReason(f, d, byId) {
  if (!d.id) return 'no decor wrapper (data-ds-decor)';
  const a = byId[d.id];
  if (!a) return `decor "${d.id}" not in decoration-assets.json`;
  if (a.allowed_screens.indexOf(f) < 0) return `asset ${a.id} not allowed on ${f}`;
  if (d.product !== a.product) return `asset ${a.id} product ${d.product} != ${a.product}`;
  if (d.state !== a.allowed_state) return `asset ${a.id} outside data-ds-state="${a.allowed_state}" block`;
  if (d.aria !== 'true' || d.focusable !== 'false') return `asset ${a.id} svg needs aria-hidden="true" focusable="false"`;
  if (d.fp !== a.fingerprint) return `asset ${a.id} fingerprint mismatch`;
  if (d.blockDecorCount > 1) return `empty block has ${d.blockDecorCount} decor svgs (max 1)`;
  if (d.screenDecorCount > 1) return `screen has ${d.screenDecorCount} decor svgs (max 1 per screen, decoration.md §1.1)`;
  return null;
}

async function checkDecorAssets(browser, assets) {
  const pg = await browser.newPage({ viewport: VIEW });
  try {
    for (const a of assets.list) {
      const sha = assets.sha256(a.source);
      const shaOk = sha === a.sha256;
      await pg.goto('file://' + path.join(ROOT, a.source), { waitUntil: 'load' });
      const srcFp = await pg.evaluate(`(${DECOR_FP_SRC})(document.documentElement)`);
      const fpOk = srcFp === a.fingerprint;
      rec('decoration-assets.json', 'D1-c', `D1-c approved asset ${a.id}: source sha256 and fingerprint match list`, shaOk && fpOk,
        `sha256 ${shaOk ? 'ok' : 'MISMATCH ' + sha}; fingerprint ${fpOk ? 'ok' : 'MISMATCH ' + srcFp}`, 'sha256 and fingerprint equal the list');
    }
  } finally { await pg.close(); }
}

async function runD1(browser) {
  const dir = path.join(ROOT, 'preview/screens');
  const assets = loadDecorAssets();
  await checkDecorAssets(browser, assets);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.html')).sort();
  if (files.length === 0) { rec('preview/screens', 'D1', 'screens present', false, '0 html files', '>= 1'); return; }
  let cardTotal = 0; let svgTotal = 0;
  for (const f of files) {
    const page = await browser.newPage({ viewport: VIEW });
    try {
      await page.goto('file://' + path.join(dir, f), { waitUntil: 'load' });
      const d = await page.evaluate((fpSrc) => {
        const short = (el) => {
          const cls = [...el.classList].map((c) => '.' + c).join('');
          const txt = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 16);
          return el.tagName.toLowerCase() + cls + (txt ? ' "' + txt + '"' : '');
        };
        const cards = [...document.querySelectorAll('.card')].filter((e) => !e.classList.contains('inset'));
        const cardRows = cards.map((e) => {
          const c = getComputedStyle(e);
          return { sel: short(e), shadow: c.boxShadow, widths: [c.borderTopWidth, c.borderRightWidth, c.borderBottomWidth, c.borderLeftWidth] };
        });
        const sig = (s) => [...s.children].map((n) => n.tagName.toLowerCase() + ':' +
          ['d', 'x', 'y', 'width', 'height', 'rx', 'cx', 'cy', 'r'].filter((a) => n.hasAttribute(a)).map((a) => a + '=' + n.getAttribute(a)).join(',')).join('|');
        const fp = new Function('return ' + fpSrc)();
        const svgs = [...document.querySelectorAll('svg')].map((s) => {
          const wrap = s.closest('[data-ds-decor]');
          const block = s.closest('[data-ds-state]');
          return {
            sel: short(s.parentElement || s), sig: sig(s), inTab: !!s.closest('nav.tabbar'),
            decor: {
              id: wrap ? wrap.getAttribute('data-ds-decor') : null,
              state: block ? block.getAttribute('data-ds-state') : null,
              product: document.body.getAttribute('data-product'),
              aria: s.getAttribute('aria-hidden'), focusable: s.getAttribute('focusable'),
              fp: fp(s),
              blockDecorCount: block ? block.querySelectorAll('[data-ds-decor] svg').length : 0,
              screenDecorCount: document.querySelectorAll('[data-ds-decor] svg').length,
            },
          };
        });
        return { cardRows, svgs };
      }, DECOR_FP_SRC);
      cardTotal += d.cardRows.length; svgTotal += d.svgs.length;
      const shadowBad = d.cardRows.filter((r) => r.shadow !== 'none');
      rec(f, 'D1-a', `D1-a card box-shadow none (카드 ${d.cardRows.length}개)`, shadowBad.length === 0,
        shadowBad.map((r) => `${r.sel}: box-shadow=${r.shadow}`).join('; ') || `all none`, 'box-shadow none');
      const borderBad = d.cardRows.filter((r) => r.widths.some((w) => w !== '0px'));
      rec(f, 'D1-b', `D1-b card border width 0 on all sides (카드 ${d.cardRows.length}개, 예외 0)`, borderBad.length === 0,
        borderBad.map((r) => `${r.sel}: border-width=${r.widths.join(' ')}`).join('; ') || 'all 0px', '0px x4');
      const iconBad = [];
      for (const s of d.svgs) {
        const functional = Object.values(D1_FUNCTIONAL).includes(s.sig);
        const tab = Object.values(D1_TAB).includes(s.sig);
        if (functional) continue;
        if (tab && s.inTab) continue;
        if (s.decor.id) {
          const why = decorReason(f, s.decor, assets.byId);
          if (why === null) continue;
          iconBad.push(`${s.sel} decor: ${why}`);
          continue;
        }
        iconBad.push(`${s.sel} sig=${s.sig}${tab && !s.inTab ? ' (tab shape outside nav.tabbar)' : ''}: no decor wrapper (data-ds-decor) and not a functional/tab icon`);
      }
      rec(f, 'D1-c', `D1-c icons in allow-list (svg ${d.svgs.length}개)`, iconBad.length === 0,
        iconBad.join('; ') || 'all allowed', 'functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json)');
    } finally { await page.close(); }
  }
  // coverage guard: a page set with no cards or no icons would pass vacuously
  rec('preview/screens', 'D1-a', 'D1 coverage: 카드가 1개 이상 검사됨', cardTotal > 0, `cards=${cardTotal}`, '>= 1');
  rec('preview/screens', 'D1-c', 'D1 coverage: svg 아이콘이 1개 이상 검사됨', svgTotal > 0, `svg=${svgTotal}`, '>= 1');
}

async function guarded(name, fn) {
  try { await fn(); } catch (e) { rec(name, 'ERROR', 'exception: ' + name, 'ERROR', String(e && e.message || e).split('\n')[0].slice(0, 300), 'no exception'); }
}

function writeSummary(extra) {
  const counts = { PASS: 0, FAIL: 0, ERROR: 0, NOT_RUN: 0, MISSING: 0 };
  for (const r of results) counts[r.result]++;
  const failures = results.filter((r) => ['FAIL', 'ERROR', 'MISSING'].includes(r.result));
  const code = counts.ERROR ? 2 : (counts.FAIL || counts.MISSING ? 1 : 0);
  fs.writeFileSync(path.join(JSON_OUT, 'interaction.json'),
    JSON.stringify({ script: 'interaction-test.js', counts, failures, not_run: results.filter((r) => r.result === 'NOT_RUN'), x3b: X3B_STATS, exit: code }, null, 1) + '\n');
  console.log('INTERACTION SUMMARY', JSON.stringify(counts), 'exit', code);
  for (const r of failures) console.log(r.result, r.file, r.step, r.name, '=>', r.observed);
  return code;
}

(async () => {
  let browser;
  const extra = {};
  try {
    try {
      browser = await chromium.launch();
    } catch (e) {
      browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
    }
    for (const c of CASES) {
      if (!fs.existsSync(path.join(ROOT, 'preview/screens', c.file))) { rec(c.file, 'file', 'required file', 'MISSING', 'file not found', 'exists'); continue; }
      await guarded(c.file, async () => { extra[c.file] = await runCase(browser, c); });
    }
    await guarded('X8', () => runX8(browser));
    await guarded('X9', () => runX9(browser));
    await guarded('X3b', () => runX3b(browser));
    await guarded('N1-N3', () => runN(browser));
    await guarded('D1', () => runD1(browser));
  } catch (e) {
    rec('top-level', 'ERROR', 'exception: top-level', 'ERROR', String(e && e.message || e).split('\n')[0], 'no exception');
  }
  if (browser) await browser.close().catch(() => {});

  const pass = results.filter((r) => r.result === 'PASS').length;
  try {
    fs.writeFileSync(path.join(OUT, 'interaction-fact-select.json'),
      JSON.stringify({ kind: '상호작용', viewport: VIEW, results, extra }, null, 2) + '\n');
    const lines = [
      '# 상호작용 테스트: fact-select chips + ctx + X8 typography + X3b hit area', '',
      '- 구분: 상호작용 (real clicks / keys / Tab, Playwright chromium, 393x852)',
      `- 결과: ${pass}/${results.length} PASS`, '',
      '| file | step | check | result | observed | expected |', '|---|---|---|---|---|---|',
    ];
    for (const r of results) {
      lines.push(`| ${r.file} | ${r.step} | ${r.name} | ${r.result} | ${String(r.observed).replace(/\|/g, '\\|')} | ${r.expected} |`);
    }
    for (const c of CASES) {
      if (!extra[c.file]) continue;
      lines.push('', `## Tab sequence (${c.file}, ctx on)`);
      extra[c.file].tabSeq.forEach((t) => lines.push('- ' + t));
      lines.push(`- computed html scroll-padding-bottom: ${extra[c.file].footer.spb}`);
    }
    fs.writeFileSync(path.join(OUT, 'interaction-fact-select.md'), lines.join('\n') + '\n');
  } catch (e) {
    rec('report-write', 'ERROR', 'exception: report-write', 'ERROR', String(e && e.message || e), 'no exception');
  }
  process.exit(writeSummary(extra));
})().catch((e) => { console.error('ERR', e); try { rec('top-level', 'ERROR', 'uncaught', 'ERROR', String(e)); writeSummary({}); } catch (_) {} process.exit(2); });
