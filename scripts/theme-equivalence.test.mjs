// node --test scripts/theme-equivalence.test.mjs  (Node 내장 러너, 의존성 0, 제품 저장소 불필요)
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, loadPolicy } from './theme-equivalence.mjs';

const SCRIPT = fileURLToPath(new URL('./theme-equivalence.mjs', import.meta.url));
// 고정 예시: Carelog 모양의 작은 CSS. 정본과 다른 곳은 --muted 와 page-title 자간 둘뿐이다.
const CSS = `
:root { --control: #e9ecef; --muted: var(--control); --care-space-4: 16px; --brand-border: #9fcfcb; --type-page-title-size: 22px; }
@theme inline { --color-control: var(--control); }
@utility type-page-title { font-size: var(--type-page-title-size); line-height: 30px; font-weight: 700; letter-spacing: -0.48px; }
`;
const base = { product: 'carelog', mode: 'light', status: '미결정', reason: '예시' };
const POLICY = {
  minCompared: { 'carelog light': 7 },
  exceptions: [
    { ...base, name: '--muted', token: '--color-surface-inset', canon: '#f2f4f6', value: '#e9ecef' },
    { ...base, name: 'type-page-title/letter-spacing', token: '--typography-page-title-letter-spacing', canon: '-0.44px', value: '-0.48px' },
  ],
};
const run = (css = CSS, policy = POLICY) => check({ product: 'carelog', mode: 'light', css, policy });
const edit = (from, to) => { assert.ok(CSS.includes(from)); return CSS.replace(from, to); };
const withException = (i, patch) => ({ ...POLICY, exceptions: POLICY.exceptions.map((e, k) => (k === i ? { ...e, ...patch } : e)) });

test('기준 예시: 목록에 있는 차이만 있으면 통과하고, 대응 없는 변수는 숨기지 않는다', () => {
  const r = run();
  assert.deepEqual(r.failures, []);
  assert.equal(r.compared, 7); assert.equal(r.same, 5); assert.equal(r.passThrough, 2);
  assert.deepEqual(r.allowed.map((x) => x.name), ['--muted', 'type-page-title/letter-spacing']);
  assert.deepEqual(r.unmatched, ['--brand-border: #9fcfcb']);
  assert.ok(r.canonOnly.includes('--space-8') && !r.canonOnly.includes('--space-16'));
});

test('값 하나를 바꾸면 실패한다: 색·간격·크기·줄 높이·굵기·자간', () => {
  for (const [from, to, name] of [
    ['--control: #e9ecef', '--control: #e9ecee', '--control'], ['--care-space-4: 16px', '--care-space-4: 15px', '--care-space-4'],
    ['-size: 22px', '-size: 21px', '--type-page-title-size'], ['line-height: 30px', 'line-height: 31px', 'type-page-title/line-height'],
    ['font-weight: 700', 'font-weight: 600', 'type-page-title/font-weight'], ['-0.48px', '-0.47px', 'type-page-title/letter-spacing'],
    [' letter-spacing: -0.48px;', '', 'type-page-title/letter-spacing'],
  ]) assert.ok(run(edit(from, to)).failures.some((f) => /차이|값이 다름/.test(f) && f.includes(`: ${name} ↔`)), name);
});

test('비교 대상이 0개이거나 이름이 바뀌어 비교 수가 줄면 실패한다', () => {
  assert.ok(run('', { ...POLICY, exceptions: [] }).failures.some((f) => f === '최소 비교 수 미달: 0 < 7'));
  const r = run(edit('--care-space-4', '--renamed-space-4'));
  assert.ok(r.failures.includes('최소 비교 수 미달: 6 < 7')); assert.ok(r.unmatched.includes('--renamed-space-4: 16px'));
});

test('허용 목록의 값이 하나라도 다르거나, 차이가 사라졌거나, 다른 모드의 항목이면 실패한다', () => {
  for (const patch of [{ value: '#e9ecee' }, { canon: '#f2f4f5' }, { token: '--color-bg-page' }]) {
    assert.match(run(CSS, withException(0, patch)).failures.join('\n'), /허용 목록과 값이 다름: --muted/);
  }
  assert.match(run(CSS, withException(0, { mode: 'dark' })).failures.join('\n'), /허용 목록에 없는 차이: --muted/);
  assert.match(run(edit('-0.48px', '-0.44px')).failures.join('\n'), /해당하는 차이가 없음.*letter-spacing/);
});

test('해석하지 못한 값·블록은 실패한다', () => {
  for (const css of [
    edit('--control: #e9ecef', '--control: oklch(0.9 0 0)'), edit('--control: #e9ecef', '--control: var(--none)'),
    edit(' font-weight: 700;', ''), `${CSS}@media print { :root { --control: #000; } }`, `${CSS}:root, .x { --control: #000; }`,
    CSS.trimEnd().slice(0, -1), edit('-size: 22px; }', '-size: 22px; --page: #000 }'),
  ]) assert.match(run(css).failures.join('\n'), /해석 실패/, css);
  assert.deepEqual(run(`${CSS}.pane { --pane-w: 10px; }`).failures, []); // 비교와 무관한 지역 변수는 참고로만 남긴다
});

test('저장소의 허용 목록 파일은 형식이 맞고, 빈 이유나 중복은 거부한다', () => {
  const file = fileURLToPath(new URL('./theme-equivalence.allow.json', import.meta.url)); const ok = loadPolicy(file);
  const d = mkdtempSync(join(tmpdir(), 'theme-eq-'));
  try {
    const p = join(d, 'a.json'); const [e] = ok.exceptions;
    for (const bad of [{ ...ok, exceptions: [{ ...e, reason: ' ' }] }, { ...ok, exceptions: [e, e] }, { ...ok, minCompared: { ...ok.minCompared, 'finance dark': 0 } }]) {
      writeFileSync(p, JSON.stringify(bad)); assert.throws(() => loadPolicy(p), /허용 목록/);
    }
  } finally { rmSync(d, { recursive: true }); }
});

test('명령 종료 코드: --check 는 차이가 있으면 1, 없으면 0. 옵션이 없으면 차이가 있어도 0', () => {
  const d = mkdtempSync(join(tmpdir(), 'theme-eq-'));
  try {
    const repo = (name, css) => {
      const r = join(d, name); const git = (...a) => execFileSync('git', ['-C', r, '-c', 'user.name=t', '-c', 'user.email=test', '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=/dev/null', ...a], { stdio: 'pipe' });
      mkdirSync(join(r, 'src/styles'), { recursive: true }); writeFileSync(join(r, 'src/styles/globals.css'), css);
      git('init', '-q'); git('add', '.'); git('commit', '-qm', 'x'); git('update-ref', 'refs/remotes/origin/dev', 'HEAD'); return r;
    };
    const good = repo('good', ':root { --touch-min: 44px; }'), bad = repo('bad', ':root { --touch-min: 43px; }');
    const allow = join(d, 'allow.json');
    writeFileSync(allow, JSON.stringify({ minCompared: { 'finance light': 1, 'finance dark': 1, 'carelog light': 1, 'carelog dark': 1 }, exceptions: [] }));
    const cli = (...a) => spawnSync(process.execPath, [SCRIPT, ...a], { encoding: 'utf8' });
    const a = cli('--check', '--allowlist', allow, good, good); assert.equal(a.status, 0, a.stdout + a.stderr); assert.match(a.stdout, /OK:/);
    const b = cli('--check', '--allowlist', allow, good, bad); assert.equal(b.status, 1); assert.match(b.stdout, /허용 목록에 없는 차이: --touch-min/);
    const c = cli(good, bad); assert.equal(c.status, 0); assert.match(c.stdout, /B 매핑 불일치/);
    assert.equal(cli('--check', '--allowlist', join(d, 'none.json'), good, good).status, 1);
    assert.equal(cli('--chekc', good, good).status, 2);
  } finally { rmSync(d, { recursive: true }); }
});
