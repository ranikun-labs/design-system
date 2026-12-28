// NODE_PATH=$(npm root -g) node --test scripts/measure-screen.test.mjs  (playwright와 chromium 필요)
// 정상 화면이 불합격하지 않는지, 결함 화면이 잡히는지, 재지 못한 화면이 통과로 보이지 않는지 확인한다.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const TOOL = join(ROOT, 'scripts/measure-screen.mjs');
const FIXTURES = join(ROOT, 'fixtures/measure-screen');
const WORK = mkdtempSync(join(tmpdir(), 'measure-screen-'));
after(() => rmSync(WORK, { recursive: true, force: true }));

const COLORS = {
  light: ['#f2f4f6', '#fff', '#191f28', '#4e5968', '#78838f', '#1d64d8'],
  dark: ['#101216', '#1b1f26', '#f2f4f6', '#b0b8c1', '#8b95a1', '#8ab4ff'],
};
const view = (id, width, extra = {}) => {
  const { mode = 'light', state = 'default', ...rest } = extra;
  return { id, width, height: 812, textScale: 1, hash: `state=${state}&mode=${mode}`, expectAttrs: { 'data-state': state, 'data-mode': mode }, allowedColors: COLORS[mode], ...rest };
};
let seq = 0;
function measure(name, views, { file = join(FIXTURES, `${name}.html`), env, edit, out = join(WORK, `out-${++seq}`) } = {}) {
  const cfg = { schema: 1, file, views, name: { expected: ['샘플 앱'], forbidden: ['다른 앱'] }, requireLabels: { mockup: true, sampleData: true } };
  edit?.(cfg);
  const config = join(WORK, `cfg-${++seq}.json`);
  writeFileSync(config, JSON.stringify(cfg));
  const r = spawnSync(process.execPath, [TOOL, '--config', config, '--out', out], { encoding: 'utf8', env: { ...process.env, ...env } });
  const path = join(out, 'result.json');
  return { status: r.status, stdout: r.stdout, stderr: r.stderr, out, config, result: existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null };
}
const check = (r, id, viewId) => (viewId ? r.result.views.find((v) => v.id === viewId) : r.result.views[0]).checks.find((c) => c.id === id);
const failed = (r, level) => r.result.views.flatMap((v) => v.checks.filter((c) => c.level === level && c.status === 'FAIL').map((c) => `${v.id}:${c.id}(${c.total ?? c.findings.length})`));

const NORMAL_VIEWS = [
  view('m320', 320), view('m375', 375), view('d1440', 1440, { height: 900 }),
  view('m375-dark', 375, { mode: 'dark', state: 'empty' }), view('m320-x2', 320, { textScale: 2 }),
];
// 정상 화면에서 실제로 있는 것을 알리는 검사. 나머지 알림은 오탐이다.
const EXPECTED_NOTICE = { 'normal-form': [], 'normal-list': ['text-ellipsis', 'scroll-region'] };

for (const [name, expected] of Object.entries(EXPECTED_NOTICE)) {
  test(`정상 화면 ${name}: 5개 화면 모두 불합격 0`, (t) => {
    const r = measure(name, NORMAL_VIEWS);
    assert.deepEqual(failed(r, 'fail'), [], JSON.stringify(r.result?.views.flatMap((v) => v.checks.filter((c) => c.level === 'fail').flatMap((c) => c.findings))));
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.result.summary.notRun, 0);
    const notices = failed(r, 'notice');
    const wrong = notices.filter((n) => !expected.some((id) => n.includes(`:${id}(`)));
    t.diagnostic(`알림 오탐 ${wrong.length}건 ${wrong.join(' ')} / 실제로 있는 것을 알린 알림 ${notices.length - wrong.length}건`);
    for (const id of expected) assert.equal(check(r, id, 'm375').status, 'FAIL', `${id}를 알려야 한다`);
    for (const v of r.result.views) {
      assert.ok(v.measured.textElements > 0);
      const png = readFileSync(join(r.out, v.screenshot));
      assert.equal(createHash('sha256').update(png).digest('hex'), v.screenshotSha256);
    }
    assert.equal(r.result.inputSha256, createHash('sha256').update(readFileSync(join(FIXTURES, `${name}.html`))).digest('hex'));
    assert.equal(r.result.configSha256, createHash('sha256').update(readFileSync(r.config)).digest('hex'));
  });
}

const DEFECTS = [
  ['defect-clip-x', 'text-clipped', '#target', /가로/],
  ['defect-clip-y', 'text-clipped', '#target', /세로/],
  ['defect-flex-ellipsis', 'text-clipped', '#target', /가로/],
  ['defect-page-overflow', 'page-overflow', null, /벗어남|문서 폭/],
  ['defect-masked-overflow', 'page-overflow', '#target', /가려서/],
  ['defect-js-error', 'js-error', null, /undefinedFunction/],
  ['defect-no-label', 'mockup-label', null, /시안/],
  ['defect-no-label', 'sample-data-label', null, /가상 데이터/],
  ['defect-wrong-name', 'product-name', '#target', /다른 앱/],
  ['defect-tamper', 'text-clipped', '#target', /가로/],
];
for (const [name, id, selector, detail] of DEFECTS) {
  test(`결함 화면 ${name}: ${id} 불합격, 종료 1`, () => {
    const r = measure(name, [view('m375', 375)]);
    const c = check(r, id);
    assert.equal(c.status, 'FAIL'); assert.equal(c.level, 'fail'); assert.equal(r.status, 1);
    assert.ok(c.findings.some((f) => detail.test(f.detail) && (!selector || f.selector === selector)), JSON.stringify(c.findings));
  });
}

test('틀린 이름: 이름 자리와 문서 제목의 표기 차이도 각각 잡는다', () => {
  const details = check(measure('defect-wrong-name', [view('m375', 375)]), 'product-name').findings.map((f) => f.detail).join('\n');
  assert.match(details, /이름 자리의 글자/); assert.match(details, /문서 제목의 이름 표기/);
});

test('200%에서만 잘리는 화면: 100%는 통과, 200%만 불합격', () => {
  const r = measure('defect-zoom-only', [view('x1', 375), view('x2', 375, { textScale: 2 })]);
  assert.equal(check(r, 'text-clipped', 'x1').status, 'PASS');
  assert.equal(check(r, 'text-clipped', 'x2').status, 'FAIL');
  assert.equal(r.status, 1);
});

test('상태 미반영: 요청한 상태 속성이 화면에 없으면 불합격', () => {
  const r = measure('defect-state-ignored', [view('m375', 375, { state: 'error' })]);
  assert.equal(check(r, 'state-rendered').status, 'FAIL'); assert.equal(r.status, 1);
});

for (const [name, id, selector] of [['defect-color', 'off-theme-color', '#target'], ['defect-axis', 'align-axis', 'body > main > div:nth-of-type(2)'], ['defect-overlap', 'overlap', 'body > main > p']]) {
  test(`${name}: ${id}는 알리기만 하고 종료 코드는 0`, () => {
    const r = measure(name, [view('d1440', 1440)]);
    const c = check(r, id);
    assert.equal(c.level, 'notice'); assert.equal(c.status, 'FAIL'); assert.deepEqual(c.findings.map((f) => f.selector), [selector]);
    assert.deepEqual(failed(r, 'fail'), []); assert.equal(r.status, 0);
  });
}

test('외부 요청은 막고 목록으로 남긴다', () => {
  const r = measure('defect-tamper', [view('m375', 375)]);
  assert.deepEqual(r.result.blockedRequests, [{ view: 'm375', url: 'https://example.invalid/a.png' }]);
});

test('옆에 있는 로컬 파일은 이미지·iframe·스타일·fetch·이동 어느 길로도 열지 못한다', () => {
  const dir = mkdtempSync(join(WORK, 'local-'));
  const file = join(dir, 'index.html');
  const secret = '옆 파일의 비밀 내용';
  writeFileSync(join(dir, 'frame.html'), `<p>${secret}</p>`);
  writeFileSync(join(dir, 'moved.html'), `<p>${secret}</p>`);
  writeFileSync(join(dir, 'pic.svg'), '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"/>');
  writeFileSync(join(dir, 'side.css'), 'main { display: none; }');
  const base = readFileSync(join(FIXTURES, 'defect-color.html'), 'utf8');
  const urls = (r) => r.result.blockedRequests.map((b) => b.url.split('/').pop()).sort();

  // data: 이미지는 허용하고, 막힌 이미지는 자연 크기가 0이다(0이 아니면 화면 스크립트가 오류를 낸다)
  writeFileSync(file, base.replace('</main>', `<img id="pic" src="pic.svg" alt=""><img id="own" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='9'/%3E" alt="">
<link rel="stylesheet" href="side.css"><script>fetch('frame.html').catch(() => {}); addEventListener('load', () => { if (document.getElementById('pic').naturalWidth) throw new Error('로컬 이미지가 열림'); if (!document.getElementById('own').naturalWidth) throw new Error('data 이미지가 막힘'); });</script></main>`));
  const sub = measure('local', [view('m375', 375)], { file });
  assert.equal(sub.status, 0, sub.stderr + JSON.stringify(failed(sub, 'fail')));
  assert.ok(['pic.svg', 'side.css'].every((n) => urls(sub).includes(n)), String(urls(sub)));

  writeFileSync(file, base.replace('</main>', '<iframe src="frame.html"></iframe></main>'));
  const frame = measure('local', [view('m375', 375)], { file });
  assert.deepEqual(urls(frame), ['frame.html']); assert.equal(frame.status, 2);

  writeFileSync(file, base.replace('</main>', '<script>addEventListener("load", () => { location.href = "moved.html"; });</script></main>'));
  const moved = measure('local', [view('m375', 375)], { file });
  assert.deepEqual(urls(moved), ['moved.html']);
  assert.ok(moved.status === 2 || moved.result.views[0].measured.textElements > 1);
  for (const r of [sub, frame, moved]) assert.ok(!JSON.stringify(r.result).includes(secret));
});

// 결함 없는 바탕 화면에 내용만 바꿔 넣는다
function screen(name, body, script = '', css = '') {
  const file = join(WORK, `${name}.html`);
  writeFileSync(file, readFileSync(join(FIXTURES, 'defect-color.html'), 'utf8').replace(/<main>[\s\S]*<\/main>/, () => `<style>${css}</style><main>${body}</main><script>${script}</script>`));
  return file;
}
const CUT = '<div style="width:120px;overflow:hidden;white-space:nowrap">말줄임 없이 잘리는 아주 긴 글자입니다</div>';
const reasonOf = (r) => check(r, 'text-clipped').reason ?? '';

test('늦게 그려지는 화면: 0.5초·1.5초 뒤 내용과 늦은 등장 효과의 결함을 놓치지 않는다', () => {
  const late = (ms, extra = '') => `setTimeout(() => { document.getElementById('r').innerHTML = ${JSON.stringify(CUT)}; ${extra} }, ${ms});`;
  for (const [name, body, script, css] of [
    ['late-500', '<div id="r">불러옴</div>', late(500)],
    ['late-1500', '<div id="r">불러옴</div>', late(1500, 'undefinedFunction();')],
    ['late-fade', `<div id="r">${CUT}</div>`, "setTimeout(() => { document.getElementById('r').style.opacity = 1; }, 400);", '#r { opacity: 0; transition: opacity 0.3s; }'],
  ]) {
    const r = measure(name, [view('m375', 375)], { file: screen(name, body, script, css) });
    assert.equal(check(r, 'text-clipped').status, 'FAIL', name); assert.equal(r.status, 1, name);
    if (name === 'late-1500') assert.equal(check(r, 'js-error').status, 'FAIL');
  }
});

test('멈추지 않는 화면은 NOT_RUN, 종료 2', () => {
  const file = screen('ticking', '<p id="r">0</p>', "let n = 0; setInterval(() => { document.getElementById('r').textContent = ++n; }, 100);");
  const r = measure('ticking', [view('m375', 375)], { file });
  assert.equal(r.status, 2); assert.match(reasonOf(r), /멈추지 않아/);
});

test('이미지에 담긴 글자가 잰 글자와 다르면 NOT_RUN, 종료 2', () => {
  const file = screen('swap', '<p id="r">잴 때 문구</p><div style="height:1500px"></div>', "addEventListener('resize', () => { document.getElementById('r').textContent = innerHeight > 1000 ? '찍을 때 문구' : '잴 때 문구'; });");
  const r = measure('swap', [view('m375', 375)], { file });
  assert.equal(r.status, 2); assert.match(reasonOf(r), /이미지와 측정 결과/); assert.equal(r.result.views[0].screenshot, null);
});

test('크기가 바뀔 때 다시 배치하는 정상 화면, 100vh, 하단 고정 메뉴는 통과한다', () => {
  const file = screen('relayout', '<div class="hero"><p>첫 화면</p></div><div style="height:1200px"></div><p>마지막 문단</p><nav class="tab"><button type="button">홈</button></nav>',
    "addEventListener('resize', () => { document.body.classList.toggle('tall', innerHeight > 1000); });", '.hero { min-height: 100vh; } .tall p { padding-left: 8px; } .tab { position: fixed; left: 0; right: 0; bottom: 0; }');
  const r = measure('relayout', [view('m375', 375), view('x2', 375, { textScale: 2 })], { file });
  assert.equal(r.status, 0, JSON.stringify(failed(r, 'fail')) + reasonOf(r));
});

test('실제 화면 높이에서만 잘리는 글자(50vh)를 전체 높이로 펼친 촬영이 가리지 않는다', () => {
  const file = screen('vh', `<div id="target" style="height:50vh;overflow:hidden">${'<p>여러 줄 안내</p>'.repeat(14)}</div><div style="height:1500px"></div>`);
  const r = measure('vh', [view('m375', 375)], { file });
  assert.equal(check(r, 'text-clipped').status, 'FAIL'); assert.equal(r.status, 1);
});

test('글자 200% 확대를 화면이 되돌리면 NOT_RUN, 종료 2', () => {
  const file = screen('unzoom', '<div style="height:24px;width:200px;overflow:hidden">확대하면 잘리는 문구입니다</div>',
    "new MutationObserver(() => { for (const e of document.querySelectorAll('*')) if (e.style.fontSize) { e.style.removeProperty('font-size'); e.style.removeProperty('line-height'); } }).observe(document, { subtree: true, attributes: true, attributeFilter: ['style'] });");
  const r = measure('unzoom', [view('x2', 375, { textScale: 2 })], { file });
  assert.equal(r.status, 2); assert.match(reasonOf(r), /확대가 유지되지 않은/);
});

test('무한 반복하는 화면도 NOT_RUN으로 기록하고 끝난다', () => {
  const file = screen('loop', '<p>본문</p>', "addEventListener('load', () => setTimeout(() => { while (true); }, 0));");
  const start = Date.now();
  const r = measure('loop', [view('m375', 375)], { file });
  assert.equal(r.status, 2); assert.equal(check(r, 'js-error').status, 'NOT_RUN'); assert.ok(Date.now() - start < 60_000);
});

test('view 12개를 나눠 재도 순서와 결과가 그대로다', (t) => {
  const views = Array.from({ length: 12 }, (_, i) => view(`v${i}`, 320 + i * 100, i % 3 === 2 ? { textScale: 2 } : {}));
  const start = Date.now();
  const r = measure('normal-list', views);
  t.diagnostic(`view 12개 ${((Date.now() - start) / 1000).toFixed(1)}초`);
  assert.equal(r.status, 0); assert.deepEqual(r.result.views.map((v) => v.id), views.map((v) => v.id));
});

test('인자가 틀려도 --out의 이전 결과를 지운다', () => {
  const out = mkdtempSync(join(WORK, 'args-'));
  writeFileSync(join(out, 'result.json'), '{}');
  assert.equal(spawnSync(process.execPath, [TOOL, '--out', out, '--unknown', 'x']).status, 2);
  assert.ok(!existsSync(join(out, 'result.json')));
});

test('순수한 검정 글자를 투명한 글자로 잘못 보아 시안 표시가 없다고 하지 않는다', () => {
  const r = measure('black', [view('m375', 375)], { file: screen('black', '<p>본문</p>', '', 'header { color: #000 !important; }') });
  assert.equal(check(r, 'mockup-label').status, 'PASS'); assert.equal(r.status, 0);
});

const wraps = (r, viewId) => check(r, 'date-wrap', viewId).findings.map((f) => f.lines.join(' / '));
const WRAP_CSS = '.box { width: 130px; } .row { display: flex; flex-wrap: wrap; gap: 0 8px; width: 130px; } .col { display: flex; flex-direction: column; } .nb { white-space: nowrap; } .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; }';

test('날짜·시각이 줄 사이에서 갈라지면 알린다: 한 문장, 별도 요소, 가로 flex, 영어, 범위', () => {
  const file = screen('wrap-bad', `<p class="box">12월 22일 (화) 21:10</p><p class="box">2026. 12. 18. 14:30</p><p class="box"><span class="nb">12월 21일 (월)</span> <span class="nb">20:35</span></p>
    <div class="row"><time class="nb">11월 5일 (목)</time><span class="nb">14:55</span></div><p class="box">Dec 22, 2026, 9:10 PM</p><p class="box">12월 1일 (화) ~ 12월 3일 (목)</p><p style="width:60px">약속 오후 3:00</p>`, '', WRAP_CSS);
  const r = measure('wrap-bad', [view('m375', 375)], { file });
  const c = check(r, 'date-wrap');
  assert.equal(c.level, 'notice'); assert.equal(c.status, 'FAIL'); assert.equal(r.status, 0, '알림이므로 종료 코드는 0');
  assert.deepEqual(c.findings.map((f) => f.text), ['12월 22일 (화) 21:10', '2026. 12. 18. 14:30', '12월 21일 (월) 20:35', '11월 5일 (목) 14:55', 'Dec 22, 2026, 9:10 PM', '12월 1일 (화) ~ 12월 3일 (목)', '오후 3:00']);
  assert.deepEqual(c.findings[2].lines, ['12월 21일 (월)', '20:35']); assert.deepEqual(c.findings[3].lines, ['11월 5일 (목)', '14:55']);
  for (const f of c.findings) { assert.equal(f.width, 375); assert.equal(f.textScale, 1); assert.equal(f.unavoidable, false); assert.ok(f.selector); }
});

test('갈라지지 않은 날짜·시각은 알리지 않는다: 한 줄, 월 제목과 다음 행, 쌓은 구조, 표, 온전한 날짜 둘, 숨긴 글', () => {
  const file = screen('wrap-good', `<p>12월 22일 (화) 21:10</p><p>2026. 12. 18. 14:30 · 오후 3:00 · 15:00~16:30</p><p>Dec 22, 9:10 PM</p>
    <h2>12월</h2><ul><li>22일 (화) 21:10</li></ul><h2>2026년</h2><p>12월 3일</p>
    <time><span style="display:block">12월 21일 (월)</span><span style="display:block">20:35</span></time><div class="col"><span>12월 20일 (일)</span><span>09:15</span></div><p>12월 19일<br>10:00</p>
    <table><tr><td>12월 18일</td></tr><tr><td>14:30</td></tr></table><div class="row"><span class="nb">12월 16일 (수)</span><span class="nb">12월 11일 (금)</span></div>
    <p class="box"><span class="nb">12월 9일 (수)</span> <span class="nb">12월 3일 (목)</span></p>
    <div style="display:flex;width:300px;align-items:center"><span style="width:100px">길게 적어 두 줄이 되는 말 12월 7일</span><span>19:50</span></div>
    <p class="box" style="display:none">12월 22일 (화) 21:10</p><details><summary>더 보기</summary><p class="box">12월 22일 (화) 21:10</p></details><p class="sr">12월 22일 (화) 21:10</p><p class="box">3시간 20분 걸림 1:1 상담</p>`, '', WRAP_CSS);
  const r = measure('wrap-good', [view('m375', 375)], { file });
  assert.deepEqual(wraps(r), []); assert.equal(check(r, 'date-wrap').status, 'PASS');
});

test('200%에서 피할 수 있는 갈라짐과 폭보다 길어 피할 수 없는 갈라짐을 구분한다', () => {
  const file = screen('wrap-zoom', '<div style="display:flex"><p id="squeezed">12월 22일 (화)</p><button type="button" style="flex:none;width:140px">관망</button></div><p id="long">2026년 12월 22일 (화요일) 21:10 ~ 2026년 12월 23일 (수요일) 09:00</p>');
  const r = measure('wrap-zoom', [view('x1', 1440), view('x2', 375, { textScale: 2 })], { file });
  assert.equal(check(r, 'date-wrap', 'x1').status, 'PASS');
  const c = check(r, 'date-wrap', 'x2');
  assert.deepEqual(c.findings.map((f) => [f.selector, f.unavoidable, f.textScale]), [['#squeezed', false, 2], ['#long', true, 2]]);
  assert.ok(c.findings[1].neededPx > c.findings[1].roomPx); assert.match(c.findings[1].detail, /피할 수 없음/);
});

test('날짜 갈라짐을 잴 수 없으면 통과가 아니라 NOT_RUN', () => {
  for (const name of ['unmeasurable-empty', 'unmeasurable-frame']) assert.equal(check(measure(name, [view('m375', 375)]), 'date-wrap').status, 'NOT_RUN', name);
});

const expecting = (texts, extra = {}) => view('m375', 375, { expectTexts: texts.map(([id, text, kind = 'text']) => ({ id, kind, text })), ...extra });
const missingIds = (r, viewId) => check(r, 'expected-text', viewId).findings.map((f) => f.id);

test('있어야 할 문구: 보이는 것만 있음으로 보고, 숨김·투명·화면 밖·잘린 글자는 없음으로 본다', () => {
  const file = screen('expect-text', `<h2>아직 기록이 없어요</h2><p>첫 기록을   남기면
      여기에 모여요</p><p>샘플님, <b>기록 3</b>건이 있어요</p><div class="row"><b>12</b><span>건 선택</span></div>
    <p>끊어진 낱말 저</p><p>장 다음 문단</p><p class="none">숨긴 안내</p><p class="clear">투명한 안내</p><p class="off">화면 밖 안내</p><p class="sr">낭독기 전용 안내</p>
    <p class="cut">앞부분은 보이지만 한참 길게 이어지는 문장의 마지막 약속</p><div class="scroll"><p>옆으로 밀면 보이는 긴 목록의 앞부분과 이어지는 여러 항목 그리고 스크롤 끝 항목</p></div>`, '',
  `.none { display: none; } .clear { color: transparent; } .off { position: absolute; left: -9999px; } .row { display: flex; }
   .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; } .cut { width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
   .scroll { width: 200px; overflow-x: auto; white-space: nowrap; }`);
  const r = measure('expect-text', [expecting([
    ['있음', '아직 기록이 없어요'], ['공백', '첫 기록을 남기면 여기에모여요'], ['변수', '{{name}}님, 기록 {{count}}건이 있어요'], ['나뉨', '기록 3건이'], ['나란히', '12건 선택'],
    ['스크롤', '스크롤 끝 항목'], ['앞부분', '앞부분은 보이지만'],
    ['없음', '없는 문구'], ['변수 순서', '있어요{{x}}샘플님'], ['우연히 이어짐', '저장'], ['display none', '숨긴 안내'], ['투명', '투명한 안내'], ['화면 밖', '화면 밖 안내'], ['낭독기', '낭독기 전용 안내'], ['말줄임 뒤', '마지막 약속'],
  ])], { file });
  const c = check(r, 'expected-text');
  assert.equal(c.level, 'notice'); assert.equal(c.status, 'FAIL'); assert.equal(r.status, 0, '알림이므로 종료 코드는 0');
  assert.deepEqual(missingIds(r), ['없음', '변수 순서', '우연히 이어짐', 'display none', '투명', '화면 밖', '낭독기', '말줄임 뒤']);
  assert.deepEqual(c.findings[0], { id: '없음', kind: 'text', text: '없는 문구', selector: '', detail: '보이는 화면에 없음' });
  assert.match(c.findings.at(-1).detail, /가려|말줄임/);
  const seen = r.result.views[0].visibleText;
  assert.ok(seen.includes('아직 기록이 없어요') && seen.includes('첫 기록을 남기면 여기에 모여요'));
  for (const s of ['숨긴 안내', '투명한 안내', '화면 밖 안내', '마지막 약속']) assert.ok(!seen.includes(s), s);
});

test('있어야 할 조작: 보이는 이름과 aria 이름으로 찾고, 글자만 있거나 숨긴 버튼은 없음으로 본다', () => {
  const file = screen('expect-action', `<button type="button">+ 기록 <b>추가</b></button><button type="button" aria-label="닫기">×</button><span id="n">정렬 바꾸기</span><button type="button" aria-labelledby="n">↕</button>
    <a href="#x">자세히 보기 →</a><a>주소 없는 링크</a><div role="tab" tabindex="0">전체 12</div><input type="submit" value="저장"><label><input type="radio" class="sr">매월</label>
    <button type="button">삭제 취소</button><button type="button" class="none">숨긴 버튼</button><button type="button" class="off">밖에 둔 버튼</button><p>글자뿐인 이름</p>`, '',
  '.none { display: none; } .off { position: absolute; left: -9999px; } .sr { position: absolute; width: 1px; height: 1px; opacity: 0; }');
  const names = ['기록 추가', '닫기', '정렬 바꾸기', '자세히 보기', '전체 {{n}}', '저장', '매월', '주소 없는 링크', '삭제', '숨긴 버튼', '밖에 둔 버튼', '글자뿐인 이름'];
  const r = measure('expect-action', [expecting(names.map((n) => [n, n, 'action']))], { file });
  assert.deepEqual(missingIds(r), ['주소 없는 링크', '삭제', '숨긴 버튼', '밖에 둔 버튼', '글자뿐인 이름']);
  assert.match(check(r, 'expected-text').findings.at(-1).detail, /조작 요소가 없음/);
});

test('문장 부호가 든 문구도 오류 없이 찾는다', () => {
  const marks = '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~·…–—「」％';
  const html = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const each = [...marks].map((m, i) => [`m${i}`, `앞${m}뒤`]);
  const file = screen('expect-marks', `<p>${html(marks)}</p>${each.map(([, t]) => `<p>${html(t)}</p>`).join('')}<button type="button">옵트-인 (선택)</button>`);
  const r = measure('expect-marks', [expecting([['all', marks], ...each, ['action', '옵트-인 (선택)', 'action'], ['none', '없는-문구 [1]']])], { file });
  assert.deepEqual(missingIds(r), ['none'], check(r, 'expected-text').reason); assert.equal(r.status, 0);
});

test('변수 자리는 문단을 넘지 않고 비어 있을 수 없으며, 변수가 많아도 느려지지 않는다', () => {
  const file = screen('expect-vars', `<p>총 금액 안내</p><p>설명</p><p>이용 조건 보기</p><p>합계 건</p><p>님, 안녕하세요</p><p>모두 <b>3</b>건</p><p>샘플 12월 기록</p><p>${'가 '.repeat(9000)}</p>`);
  const start = Date.now();
  const r = measure('expect-vars', [expecting([['문단 넘음', '총 {{n}}건'], ['빈 변수', '합계 {{n}}건'], ['빈 첫 변수', '{{name}}님, 안녕하세요'], ['빈 끝 변수', '안녕하세요{{x}}'],
    ['있음', '모두 {{n}}건'], ['이어진 변수', '{{a}}{{b}} {{c}}월 기록'], ['많은 변수', `${'{{a}}가'.repeat(12)}끝`], ['이어진 많은 변수', `가${'{{a}}'.repeat(12)}끝`]])], { file });
  assert.deepEqual(missingIds(r), ['문단 넘음', '빈 변수', '빈 첫 변수', '빈 끝 변수', '많은 변수', '이어진 많은 변수'], check(r, 'expected-text').reason);
  assert.ok(Date.now() - start < 15_000);
});

test('보이는 아이콘 버튼은 낭독기 전용 글자, alt, SVG title도 이름으로 인정한다', () => {
  const pic = '<img width="24" height="24" src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\'/%3E"';
  const file = screen('expect-icons', `<button type="button"><i aria-hidden="true">close</i><span class="sr">닫기</span></button><button type="button">${pic} alt="검색"></button>
    <button type="button"><svg width="24" height="24"><title>설정</title></svg></button><button type="button" class="sr">숨긴 버튼</button>
    <button type="button" class="off">${pic} alt="화면 밖"></button><button type="button" style="color:transparent">투명 이름</button><button type="button">열기<span style="display:none">감춘 이름</span></button>`, '',
  '.sr { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); } .off { position: absolute; left: -9999px; } button { position: relative; }');
  const r = measure('expect-icons', [expecting(['닫기', '검색', '설정', '숨긴 버튼', '화면 밖', '투명 이름', '감춘 이름'].map((n) => [n, n, 'action']))], { file });
  assert.deepEqual(missingIds(r), ['숨긴 버튼', '화면 밖', '투명 이름', '감춘 이름'], check(r, 'expected-text').reason);
});

test('visibleActions: 보이는 조작의 이름만 중복 없이 남기고 입력한 값은 넣지 않으며 300개에서 자르고 표시한다', () => {
  const file = screen('actions', `<button type="button">기록 추가</button><button type="button">기록 추가</button><button type="button" aria-label="닫기">×</button><input type="submit" value="저장">
    <input aria-label="이메일" value="입력한 값"><input placeholder="이름 검색"><button type="button" style="display:none">숨긴 버튼</button><p>본문</p>`);
  const r = measure('actions', [expecting([['값', '입력한 값', 'action']])], { file });
  const v = r.result.views[0];
  assert.deepEqual(v.visibleActions, ['기록 추가', '×', '닫기', '저장', '이메일', '이름 검색']); assert.ok(!('visibleActionsTruncated' in v));
  assert.deepEqual(missingIds(r), ['값']);
  const many = screen('actions-many', Array.from({ length: 310 }, (_, i) => `<button type="button">버튼 ${i}</button>`).join(''));
  const m = measure('actions-many', [expecting([['끝', '버튼 309', 'action']])], { file: many }).result.views[0];
  assert.equal(m.visibleActions.length, 300); assert.equal(m.visibleActionsTruncated, true);
  assert.equal(m.checks.find((c) => c.id === 'expected-text').status, 'PASS');
});

// 보이는 링크와 제목. 판정은 조작 요소와 같은 기준이다(숨김·1px·화면 밖 제외).
const seenOf = (body, script = '', css = '') => measure(`seen-${++seq}`, [expecting([['있음', '있음']])], { file: screen(`seen-${seq}`, body, script, css) }).result.views[0];
const SR = '.sr { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); }';
const SEEN_KEYS = ['visibleActions', 'visibleLinks', 'visibleText', 'visibleTitle'];

test('visibleLinks: 보이는 링크의 이름과 href 원문을 남긴다(같은 이름 둘, 다른 목적지도 각각)', () => {
  const v = seenOf('<a href="/records/1">기록 상세</a><a href="./rel.html?x=1&amp;y=2">원문 보존</a><a href="/archive">홈</a><a href="/home">홈</a>');
  assert.deepEqual(v.visibleLinks, [
    { name: '기록 상세', href: '/records/1' }, { name: '원문 보존', href: './rel.html?x=1&y=2' },
    { name: '홈', href: '/archive' }, { name: '홈', href: '/home' },
  ]);
  assert.ok(!('visibleLinksTruncated' in v));
});

test('visibleLinks: href가 없는 role=link는 href null로 남기고, href 없는 a 태그는 링크로 세지 않는다', () => {
  const v = seenOf('<a role="link">카드 제목</a><span role="link" tabindex="0">칩</span><a name="anchor">그냥 앵커</a>');
  assert.deepEqual(v.visibleLinks, [{ name: '카드 제목', href: null }, { name: '칩', href: null }]);
});

test('visibleLinks: 숨긴 링크, 화면 낭독기 전용 링크, 닫힌 대화상자 안의 링크는 뺀다', () => {
  const v = seenOf(`<a href="/hidden1" style="display:none">숨긴 링크</a><a href="/sr" class="sr">낭독기 전용</a><div hidden><a href="/in-hidden">hidden 안</a></div>
    <dialog><a href="/dlg">닫힌 대화상자</a></dialog><a href="/shown">보이는 링크</a>`, '', SR);
  assert.deepEqual(v.visibleLinks, [{ name: '보이는 링크', href: '/shown' }]);
});

test('visibleLinks: 이미지 이름 링크는 alt를 이름으로, 이름 없는 링크는 빈 이름으로 남긴다', () => {
  const gif = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const v = seenOf(`<a href="/home"><img src="${gif}" width="24" height="24" alt="홈 화면"></a><a href="/nameless"><svg width="20" height="20"><circle cx="10" cy="10" r="5"/></svg></a>`);
  assert.deepEqual(v.visibleLinks, [{ name: '홈 화면', href: '/home' }, { name: '', href: '/nameless' }]);
});

test('visibleLinks: 이름이 여럿이면 각각 한 줄이고, svg a는 xlink:href를 href로 남긴다', () => {
  const v = seenOf('<a href="/close" aria-label="닫기">×</a><svg width="40" height="40"><a xlink:href="/svg-target" aria-label="SVG 링크"><circle cx="20" cy="20" r="10"/></a></svg>');
  assert.deepEqual(v.visibleLinks, [{ name: '×', href: '/close' }, { name: '닫기', href: '/close' }, { name: 'SVG 링크', href: '/svg-target' }]);
});

test('visibleLinks: 스크립트로 그린 링크도 측정 시점에 보이면 남긴다', () => {
  const v = seenOf('<div id="app"></div>', 'setTimeout(() => { document.getElementById("app").innerHTML = \'<a href="/loaded">더 보기</a>\'; }, 800);');
  assert.deepEqual(v.visibleLinks, [{ name: '더 보기', href: '/loaded' }]);
});

test('visibleLinks: 300개를 넘으면 앞의 300줄만 남기고 잘렸다고 표시한다', () => {
  const v = seenOf(Array.from({ length: 310 }, (_, i) => `<a href="/n/${i}">링크 ${i}</a>`).join(''));
  assert.equal(v.visibleLinks.length, 300); assert.equal(v.visibleLinksTruncated, true);
  assert.deepEqual(v.visibleLinks[299], { name: '링크 299', href: '/n/299' });
});

test('visibleTitle: h1이 있으면 그 글자, 보이는 h1이 하나면 visibleTitles는 없다', () => {
  const v = seenOf('<h1>기록 목록</h1><h2>부제</h2>');
  assert.equal(v.visibleTitle, '기록 목록'); assert.ok(!('visibleTitles' in v));
});

test('visibleTitle: h1이 없으면 문서 순서에서 앞선 보이는 제목(role=heading 포함), 없으면 null', () => {
  assert.equal(seenOf('<div role="heading" aria-level="2">역할 제목</div><h2>뒤의 제목</h2>').visibleTitle, '역할 제목');
  assert.equal(seenOf('<p>본문</p><h4>네 번째 제목</h4>').visibleTitle, '네 번째 제목');
  const none = seenOf('<p>제목이 없는 화면</p>');
  assert.equal(none.visibleTitle, null); assert.ok(!('visibleTitles' in none));
});

test('visibleTitles: 보이는 h1이 둘이면 모두 남기고, 열 개를 넘으면 자르고 표시한다', () => {
  const v = seenOf('<h1>첫째 제목</h1><p>본문</p><h1>둘째 제목</h1>');
  assert.equal(v.visibleTitle, '첫째 제목'); assert.deepEqual(v.visibleTitles, ['첫째 제목', '둘째 제목']); assert.ok(!('visibleTitlesTruncated' in v));
  const many = seenOf(Array.from({ length: 12 }, (_, i) => `<h1>제목 ${i}</h1>`).join(''));
  assert.equal(many.visibleTitles.length, 10); assert.equal(many.visibleTitlesTruncated, true);
});

test('visibleTitle: 숨긴 h1, 화면 낭독기 전용 h1, 글자 없는 h1은 제목으로 세지 않는다', () => {
  const v = seenOf('<h1 style="display:none">숨긴 제목</h1><h1 class="sr">낭독기 전용 제목</h1><h1></h1><h3>보이는 부제</h3>', '', SR);
  assert.equal(v.visibleTitle, '보이는 부제'); assert.ok(!('visibleTitles' in v));
});

test('visibleTitle: 스크립트로 그린 h1도 측정 시점에 보이면 남긴다', () => {
  const v = seenOf('<div id="app"></div>', 'setTimeout(() => { document.getElementById("app").innerHTML = "<h1>불러온 기록</h1>"; }, 800);');
  assert.equal(v.visibleTitle, '불러온 기록');
});

test('visibleLinks·visibleTitle은 있어야 할 문구를 요청한 화면에만 있고, 이전 필드는 그대로다', () => {
  const body = '<h1>기록</h1><a href="/r">상세</a><button type="button">저장</button><p>본문 글</p>';
  const withText = seenOf(body);
  assert.deepEqual(Object.keys(withText).filter((k) => SEEN_KEYS.includes(k) || k.startsWith('visible')).sort(), ['visibleActions', 'visibleLinks', 'visibleText', 'visibleTitle']);
  assert.deepEqual(withText.visibleActions, ['상세', '저장']);
  assert.equal(withText.visibleText.includes('본문 글'), true);
  const plain = measure('seen-plain', [view('m375', 375)], { file: screen(`seen-plain-${++seq}`, body) }).result.views[0];
  assert.deepEqual(Object.keys(plain).filter((k) => k.startsWith('visible')), []);
  assert.deepEqual(plain.checks.map((c) => c.id), withText.checks.map((c) => c.id));
});

test('모두 있으면 PASS, 요청하지 않으면 SKIPPED이고 visibleText도 없다', () => {
  const r = measure('defect-color', [expecting([['버튼', '계속하기', 'action'], ['제목', '기록']]), view('plain', 375), view('empty', 375, { expectTexts: [] })]);
  assert.equal(check(r, 'expected-text', 'm375').status, 'PASS');
  for (const id of ['plain', 'empty']) {
    assert.equal(check(r, 'expected-text', id).status, 'SKIPPED');
    for (const k of ['visibleText', 'visibleActions']) assert.ok(!(k in r.result.views.find((v) => v.id === id)));
  }
});

test('긴 목록은 자르지 않고 순서대로 모두 남기고, visibleText는 2만 자에서 자르고 표시한다', () => {
  const file = screen('expect-long', `<p>${'가나다라마바사아자차 '.repeat(2500)}</p><p>맨 끝 문장</p>`);
  const many = Array.from({ length: 45 }, (_, i) => [`item.${i}`, `없는 문구 ${i}번`]);
  const r = measure('expect-long', [expecting([...many, ['끝', '맨 끝 문장']])], { file });
  const c = check(r, 'expected-text');
  assert.deepEqual(missingIds(r), many.map(([id]) => id)); assert.ok(!('truncated' in c));
  const v = r.result.views[0];
  assert.equal([...v.visibleText].length, 20000); assert.equal(v.visibleTextTruncated, true);
});

test('문구를 잴 수 없으면 NOT_RUN: 글자 0개, iframe 안에 있을 수 있음', () => {
  assert.equal(check(measure('unmeasurable-empty', [expecting([['a', '내용']])]), 'expected-text').status, 'NOT_RUN');
  const r = measure('unmeasurable-frame', [expecting([['a', '안쪽 내용']])]);
  assert.equal(check(r, 'expected-text').status, 'NOT_RUN'); assert.deepEqual(missingIds(r), ['a']);
});

test('expectTexts 형식이 틀리면 종료 2', () => {
  for (const bad of [{}, [{ id: 'a', kind: 'link', text: 'x' }], [{ id: 'a', kind: 'text', text: '{{n}}' }], [{ id: 'a', kind: 'text', text: 'x' }, { id: 'a', kind: 'text', text: 'y' }]]) {
    const r = measure('defect-color', [view('m375', 375, { expectTexts: bad })]);
    assert.equal(r.status, 2); assert.equal(r.result, null);
  }
});

test('허용 색이 없으면 색 검사는 통과가 아니라 생략(SKIPPED)이고, 읽을 수 없는 색만 있으면 NOT_RUN', () => {
  const r = measure('defect-color', [view('none', 375, { allowedColors: [] }), view('bad', 375, { allowedColors: ['var(--x)'] })]);
  assert.equal(check(r, 'off-theme-color', 'none').status, 'SKIPPED');
  assert.equal(check(r, 'off-theme-color', 'bad').status, 'NOT_RUN');
  assert.equal(r.status, 2);
});

test('글자가 0개면 글자 검사는 NOT_RUN, 종료 2', () => {
  const r = measure('unmeasurable-empty', [view('m375', 375)]);
  assert.equal(r.status, 2);
  for (const id of ['text-clipped', 'product-name', 'mockup-label', 'contrast']) assert.equal(check(r, id).status, 'NOT_RUN');
});

test('iframe 안은 잴 수 없으므로 잘림 검사는 NOT_RUN, 종료 2', () => {
  const r = measure('unmeasurable-frame', [view('m375', 375)]);
  assert.equal(check(r, 'text-clipped').status, 'NOT_RUN'); assert.equal(r.status, 2);
});

test('실행 실패(없는 파일, 브라우저 없음, playwright 없음, 잘못된 설정)는 종료 2이고 이전 결과를 남기지 않는다', () => {
  const cases = {
    '없는 파일': { file: join(WORK, 'missing.html') },
    '브라우저 없음': { env: { PLAYWRIGHT_BROWSERS_PATH: join(WORK, 'no-browsers') } },
    'playwright 없음': { env: { NODE_PATH: '', PATH: '', HOME: WORK } },
    'view 0개': { edit: (c) => { c.views = []; } },
    '상대 경로': { edit: (c) => { c.file = 'index.html'; } },
  };
  for (const [name, opts] of Object.entries(cases)) {
    const out = mkdtempSync(join(WORK, 'stale-'));
    writeFileSync(join(out, 'result.json'), '{"summary":{"fail":0,"notice":0,"notRun":0}}');
    const r = measure('normal-form', [view('m375', 375)], { ...opts, out });
    assert.equal(r.status, 2, name); assert.equal(r.result, null, `${name}: 이전 결과가 남아 있다`); assert.match(r.stderr, /통과 아님/, name);
  }
  assert.equal(spawnSync(process.execPath, [TOOL]).status, 2);
});

test('20건을 넘는 지적은 잘렸다고 표시하고 전체 수를 남긴다', () => {
  const file = join(WORK, 'many.html');
  copyFileSync(join(FIXTURES, 'defect-clip-x.html'), file);
  writeFileSync(file, readFileSync(file, 'utf8').replace(/<div class="box">.*<\/div>/, (m) => m.replace(' id="target"', '').repeat(25)));
  const c = check(measure('many', [view('m375', 375)], { file }), 'text-clipped');
  assert.equal(c.findings.length, 20); assert.equal(c.truncated, true); assert.equal(c.total, 25);
});

// ---- 실제로 눌리는 크기 (touch-target): 보이는 상자가 아니라 elementFromPoint로 눌리는 범위를 잰다 ----
const tv = (id, width, extra = {}) => ({ ...view(id, width, extra), expectAttrs: {} }); // 상태 속성이 없는 시안
const noLabels = (cfg) => { cfg.requireLabels = { mockup: false, sampleData: false }; };
const touch = (r, viewId = 'm375') => check(r, 'touch-target', viewId);
const touchSel = (r) => touch(r).findings.map((f) => f.selector);

test('눌리는 크기: 확장 영역으로 44px이 되는 36px 버튼은 알리지 않는다(위·아래 확장 모두)', () => {
  const r = measure('touch-target', [tv('m375', 375)], { edit: noLabels });
  assert.ok(!touchSel(r).includes('#ext36'), JSON.stringify(touch(r).findings));
  assert.ok(!touchSel(r).includes('#low-ext36'), JSON.stringify(touch(r).findings));
});

test('눌리는 크기: 확장 없는 32px은 권장 44px 미만, 20px과 이웃에 가린 확장은 AA 24px 미만, 덮개에 가린 36px은 눌리는 곳 없음', () => {
  const r = measure('touch-target', [tv('m375', 375)], { edit: noLabels });
  const c = touch(r);
  assert.equal(c.level, 'notice'); assert.equal(c.status, 'FAIL'); // 글자가 없는 시안이라 글자 검사는 NOT_RUN이 되므로 종료 코드는 보지 않는다
  const by = (sel) => c.findings.find((f) => f.selector === sel);
  assert.match(by('#plain32').detail, /권장 44px 미만/);
  assert.match(by('#low32').detail, /권장 44px 미만/);
  assert.match(by('#tiny20').detail, /AA 24px 미만/);
  assert.match(by('#blocked20').detail, /AA 24px 미만/);
  assert.match(by('#covered36').detail, /눌리는 곳 없음/);
  assert.deepEqual(touchSel(r).sort(), ['#blocked20', '#covered36', '#h43', '#low32', '#plain32', '#tiny20'].sort()); // 44px 버튼(#h44)은 알리지 않는다
  assert.match(by('#h43').detail, /눌리는 정사각형 43px/);
});

test('눌리는 크기: 알림 글에 보이는 크기와 눌리는 크기를 함께 적는다', () => {
  const r = measure('touch-target', [tv('m375', 375)], { edit: noLabels });
  assert.match(touch(r).findings.find((f) => f.selector === '#plain32').detail, /눌리는 정사각형 32px.*보이는 32×32px/);
});

test('눌리는 크기: 글자 200%에서도 최소 44px을 지키는 버튼은 통과한다', () => {
  const r = measure('touch-text', [tv('x1', 375), tv('x2', 375, { textScale: 2 })], { edit: noLabels });
  assert.equal(touch(r, 'x1').status, 'PASS'); assert.equal(touch(r, 'x2').status, 'PASS');
  assert.equal(r.status, 0, r.stderr);
});

test('눌리는 크기: 화면 맨 위에 붙은 버튼은 화면 안에서 재어 알린다', () => {
  const r = measure('touch-edge', [tv('m375', 375)], { edit: noLabels });
  assert.equal(touch(r).status, 'FAIL'); assert.equal(touch(r).reason, undefined);
  assert.deepEqual(touchSel(r).sort(), ['#low-tiny', '#top20']); // 화면 맨 위의 버튼도 화면 안에서 잰다
});

test('눌리는 크기: 투명한 덮개가 화면을 덮으면 버튼이 눌리지 않으므로 알린다(회귀)', () => {
  const r = measure('touch-veil', [tv('m375', 375)], { edit: noLabels });
  assert.equal(touch(r).status, 'FAIL'); assert.deepEqual(touchSel(r), ['#veiled']);
  assert.match(touch(r).findings[0].detail, /눌리는 곳 없음/);
});

test('눌리는 크기: 고정 막대 밑의 버튼은 스크롤하면 눌리므로 알리지 않고, 끝까지 스크롤해도 가려진 머리말 밑 버튼만 알린다', () => {
  const r = measure('touch-sticky', [tv('m375', 375)], { edit: noLabels });
  assert.deepEqual(touchSel(r), ['#top-under']);
  assert.match(touch(r).findings[0].detail, /눌리는 곳 없음/);
});

// ---- 2차 검수 지적: 스크롤이 다른 검사를 바꾸지 않고, 정사각형 기준으로 재며, 화면 끝의 버튼도 화면 안에서 잰다 ----
const SCROLL_FIXTURES = ['touch-inner-smooth', 'touch-body-scroll', 'touch-scroll-text', 'touch-inner-event'];
for (const name of SCROLL_FIXTURES) {
  test(`스크롤 시험 ${name}: 다른 검사는 NOT_RUN이 없고, 누르는 크기는 스크롤 뒤에 잰다`, () => {
    const r = measure(name, [tv('m375', 375)], { edit: noLabels });
    const others = r.result.views[0].checks.filter((c) => c.id !== 'touch-target' && c.status === 'NOT_RUN').map((c) => c.id);
    assert.deepEqual(others, [], JSON.stringify(others));
    assert.deepEqual(touchSel(r), ['#low'], JSON.stringify(touch(r).findings));
    assert.match(touch(r).findings[0].detail, /눌리는 정사각형 32px/);
  });
}

test('정사각형 기준: 십자 장식과 튀어나온 배지는 눌리는 정사각형을 키우지 않는다', () => {
  const r = measure('touch-cross', [tv('m375', 375)], { edit: noLabels });
  assert.match(touch(r).findings.find((f) => f.selector === '#cross20').detail, /눌리는 정사각형 20px.*AA 24px 미만/);
  const b = measure('touch-badges', [tv('m375', 375)], { edit: noLabels });
  assert.match(touch(b).findings.find((f) => f.selector === '#b20b').detail, /눌리는 정사각형 20px/);
  assert.match(touch(b).findings.find((f) => f.selector === '#b32').detail, /눌리는 정사각형 32px/);
});

test('화면 끝의 하단 고정 메뉴 32px 버튼은 화면 안에서 재어 알린다', () => {
  const r = measure('touch-bottom-menu', [tv('m375', 375)], { edit: noLabels });
  assert.deepEqual(touchSel(r), ['#menu-btn']);
});

// ---- 3차 검수 지적: 캡처가 원래 위치 장면인지, 실제 모서리 모양, 화면보다 큰 버튼 ----
const POS = { id: 'pos', kind: 'text', text: '위' };
const posView = (id, width, text) => ({ ...tv(id, width), expectTexts: [{ id: 'pos', kind: 'text', text }] });
for (const [name, text] of [['touch-inner-smooth', '위 글'], ['touch-body-scroll', '위 글'], ['touch-inner-event', '위 글'], ['touch-scroll-text', '머리']]) {
  test(`스크롤 시험 ${name}: 캡처와 글자 확인은 스크롤하기 전 원래 위치 장면이다`, () => {
    const r = measure(name, [posView('m375', 375, text)], { edit: noLabels });
    assert.match(r.result.views[0].visibleText, new RegExp(text), 'visibleText는 캡처와 같은 시점(원래 위치)이어야 한다');
  });
}
void POS;

test('둥근 모서리: 9999px 알약은 전체가 눌리면 통과, 위가 가려지면 알림', () => {
  const r = measure('touch-radius', [tv('m375', 375)], { edit: noLabels });
  assert.ok(!touchSel(r).includes('#pill'), JSON.stringify(touch(r).findings));
  assert.ok(touchSel(r).includes('#pill-cut'), JSON.stringify(touch(r).findings));
});

test('둥근 모서리: 50% 원형 44px은 통과, 50% 원형 32px은 알림(비율 %는 상자 크기 기준)', () => {
  const r = measure('touch-radius', [tv('m375', 375)], { edit: noLabels });
  assert.ok(!touchSel(r).includes('#circle44'), JSON.stringify(touch(r).findings));
  assert.ok(touchSel(r).includes('#circle32'), JSON.stringify(touch(r).findings));
});

test('화면보다 큰 버튼: 높이 1000px 카드와 0.3px 넘친 버튼은 보이는 부분이 판정선 이상이면 통과, 못 잰 것이 되지 않는다', () => {
  const r = measure('touch-oversize', [tv('m375', 375)], { edit: noLabels });
  assert.equal(touch(r).status, 'PASS', JSON.stringify(touch(r)));
});

// ---- 건너뛴 검사 요약: 요구 안 함(SKIPPED)과 못 잰 것(NOT_RUN)을 이름·이유와 함께 보인다. 건너뜀은 불합격이 아니다 ----
const skippedNames = (r) => r.result.summary.skippedChecks.map((s) => `${s.view}:${s.id}`);
const notRunNames = (r) => r.result.summary.notRunChecks.map((s) => `${s.view}:${s.id}`);

test('건너뜀 0건: 설정이 모두 요구하면 skipped 0과 빈 목록, 종료 0', () => {
  const r = measure('normal-form', [expecting([['제목', '로그인']])]);
  assert.equal(r.result.summary.skipped, 0);
  assert.deepEqual(r.result.summary.skippedChecks, []);
  assert.deepEqual(r.result.summary.notRunChecks, []);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /건너뜀\(설정이 요구하지 않음\) 0건/);
});

test('건너뜀 여러 건: 이름·이유가 목록과 출력에 나오고, 건너뛴 것은 불합격·종료 코드를 바꾸지 않는다', () => {
  const r = measure('normal-form', [view('a', 375, { expectTexts: [] })], { edit: (cfg) => { cfg.requireLabels = { mockup: false, sampleData: false }; cfg.name = { expected: [], forbidden: [] }; } });
  const names = skippedNames(r);
  for (const id of ['product-name', 'product-name-missing', 'mockup-label', 'sample-data-label', 'expected-text']) assert.ok(names.includes(`a:${id}`), `${id} 누락: ${names}`);
  assert.equal(r.result.summary.skipped, names.length);
  assert.equal(r.result.summary.skipped, r.result.views.flatMap((v) => v.checks).filter((c) => c.status === 'SKIPPED').length);
  const item = r.result.summary.skippedChecks.find((s) => s.id === 'expected-text');
  assert.equal(item.reason, '확인할 문구가 설정에 없음');
  assert.equal(r.result.summary.fail, 0);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /건너뜀\(설정이 요구하지 않음\) \d+건/);
  assert.match(r.stdout, /a:product-name .*제품 이름이 설정에 없음/);
});

test('요구 안 함과 못 잰 것을 구분: 못 잰 검사는 notRunChecks에 이유와 함께, 건너뜀과 섞이지 않는다', () => {
  const r = measure('unmeasurable-empty', [expecting([['a', '내용']])]);
  const skipped = skippedNames(r); const notRun = notRunNames(r);
  assert.ok(notRun.includes('m375:text-clipped'), notRun.join(' '));
  assert.equal(r.result.summary.notRun, notRun.length);
  const nr = r.result.summary.notRunChecks.find((s) => s.id === 'text-clipped');
  assert.match(nr.reason, /글자가 0개/);
  for (const n of notRun) assert.ok(!skipped.includes(n), `${n}가 건너뜀과 겹침`);
  assert.equal(r.status, 2);
  assert.match(r.stdout, /못 잰 검사 .*m375:text-clipped/);
});
