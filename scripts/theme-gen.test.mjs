// node --test scripts/theme-gen.test.mjs  (Node 내장 러너, 의존성 0)
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync, execFileSync } from 'node:child_process';
import { mkdtempSync, cpSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generate, contrast } from './theme-gen.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const GEN = join(ROOT, 'scripts/theme-gen.mjs');
const CAND = join(ROOT, 'pilots/devai-candidate/brand.devai.light.candidate.tokens.json');
const run = (...a) => spawnSync(process.execPath, [GEN, ...a], { encoding: 'utf8' });
const v = (css, name) => new RegExp(`^\\s*${name}: ([^;]+);`, 'm').exec(css)?.[1];
function tmpTokens(edit) {
  const d = mkdtempSync(join(tmpdir(), 'theme-gen-'));
  cpSync(join(ROOT, 'tokens'), d, { recursive: true });
  edit(d); return d;
}

test('FAIL 규칙 1: brand 5토큰 중 하나라도 없으면 비 0 종료(조용한 기본값 없음)', () => {
  const d = tmpTokens((dir) => {
    const p = join(dir, 'brand.finance.light.tokens.json'); const j = JSON.parse(readFileSync(p, 'utf8'));
    delete j.color.brand.deep; writeFileSync(p, JSON.stringify(j));
  });
  try {
    const r = run('--product', 'finance', '--mode', 'light', '--tokens-dir', d);
    assert.equal(r.status, 1); assert.match(r.stderr, /brand 5토큰 누락: color\.brand\.deep/); assert.equal(r.stdout, '');
  } finally { rmSync(d, { recursive: true }); }
});

test('FAIL 규칙 2: on-strong 4.5 / focus 3.0 미달이면 비 0 종료', () => {
  const edit = (key, hex) => tmpTokens((dir) => {
    const p = join(dir, 'brand.finance.light.tokens.json'); const j = JSON.parse(readFileSync(p, 'utf8'));
    const t = key === 'on-strong' ? j.color.brand['on-strong'] : j.color.focus;
    t.$value = { colorSpace: 'srgb', components: [0, 0, 0], hex }; writeFileSync(p, JSON.stringify(j));
  });
  const d1 = edit('on-strong', '#cccccc'); const d2 = edit('focus', '#e0e0e0');
  try {
    const a = run('--product', 'finance', '--mode', 'light', '--tokens-dir', d1);
    assert.equal(a.status, 1); assert.match(a.stderr, /대비 미달: color\.brand\.on-strong/);
    const b = run('--product', 'finance', '--mode', 'light', '--tokens-dir', d2);
    assert.equal(b.status, 1); assert.match(b.stderr, /대비 미달: color\.focus/);
  } finally { rmSync(d1, { recursive: true }); rmSync(d2, { recursive: true }); }
  assert.ok(contrast('#ffffff', '#000000') > 20); // 대비 계산 자체 점검
});

test('FAIL 규칙 3: 지원 조합 밖 요청(Dev AI Dark 포함)은 비 0 종료', () => {
  for (const args of [
    ['--product', 'devai', '--mode', 'dark', '--candidate', CAND],
    ['--product', 'devai', '--mode', 'light'], // 후보 플래그 없이 요청
    ['--product', 'finance', '--mode', 'light', '--density', 'compact'],
    ['--product', 'carelog', '--mode', 'light', '--density', 'comfortable'],
    ['--product', 'unknown', '--mode', 'light'],
  ]) { const r = run(...args); assert.equal(r.status, 1, args.join(' ')); assert.match(r.stderr, /^FAIL: /); assert.equal(r.stdout, ''); }
});

test('Dev AI 후보: 명시 플래그로만 생성, 헤더에 미승인 표기, 출력은 pilots/devai-candidate/ 안만', () => {
  const css = generate({ product: 'devai', mode: 'light', candidate: CAND });
  assert.match(css, /^\/\* foundation: v\d+\.\d+\.\d+ · theme: devai-candidate@[0-9a-f]{8}/);
  assert.match(css, /미승인 후보 — 정본 아님/);
  const r = run('--product', 'devai', '--mode', 'light', '--candidate', CAND, '--out', join(tmpdir(), 'x.css'));
  assert.equal(r.status, 1); assert.match(r.stderr, /pilots\/devai-candidate/);
  assert.ok(!existsSync(join(tmpdir(), 'x.css')));
  assert.match(readFileSync(CAND, 'utf8'), /미승인 후보 — 정본 아님/);
  const f = run('--product', 'finance', '--mode', 'light', '--candidate', CAND); // 후보는 devai 전용
  assert.equal(f.status, 1);
});

test('헤더 형식과 결정성: foundation: v<VERSION> · theme: <product>@<sha8>', () => {
  const ver = /v(\d+\.\d+\.\d+)/.exec(readFileSync(join(ROOT, 'VERSION'), 'utf8'))[1];
  const a = generate({ product: 'finance', mode: 'light' });
  assert.ok(a.startsWith(`/* foundation: v${ver} · theme: finance@`));
  assert.match(a.split('\n')[0], /@[0-9a-f]{8}$/);
  assert.equal(a, generate({ product: 'finance', mode: 'light' }));
});

test('커밋된 themes/ 가 현재 토큰 JSON의 생성 결과와 같다(--all --check)', () => {
  const r = run('--all', '--check'); assert.equal(r.status, 0, r.stderr);
});

// Finance·Carelog 현행 값 동등성. (1) 항상 도는 고정 값 대조 (2) 제품 저장소가 있을 때 변수 단위 전체 대조.
const PINNED = { // 제품 origin/dev globals.css 의 --primary/--brand-deep/--brand-subtle/--primary-foreground (Finance 8dd9d014, Carelog 7bd2bac8)
  'finance light': ['#1d64d8', '#174fb0', '#e8f0fd', '#ffffff'], 'finance dark': ['#4f95ff', '#9cc2ff', '#172a4d', '#0b1220'],
  'carelog light': ['#007974', '#00605c', '#d9f1ef', '#ffffff'], 'carelog dark': ['#3cb7ab', '#8fe0d6', '#0f2e2c', '#0b1220'],
};
for (const [k, want] of Object.entries(PINNED)) {
  test(`동등성(고정 값): ${k} 브랜드 4토큰이 제품 현행 값과 같다`, () => {
    const [product, mode] = k.split(' '); const css = generate({ product, mode });
    assert.deepEqual(['strong', 'deep', 'subtle', 'on-strong'].map((t) => v(css, `--color-brand-${t}`)), want);
    assert.equal(v(css, '--color-focus'), want[0]);
  });
}
// 이 테스트가 보장하는 범위: 비교 도구가 4개 조합을 실제로 돌고, 브랜드 4토큰·ring·Carelog 타입 변수가 A 충돌/B 불일치 표에 나오지 않는다.
// 보장하지 않는 범위: 알려진 불일치 7개(themes/theme-contract.md 부록)는 Owner 결정 전이라 차단도 PASS 처리도 하지 않는다. 전체 변수 일치를 보장하지 않는다.
test('동등성(비교 도구 실행): 4조합 출력 + 브랜드·ring·타입 변수는 불일치 표에 없음', (t) => {
  const fin = process.env.FINANCE_REPO ?? '/home/user/finance-harness-fe', care = process.env.CARELOG_REPO ?? '/home/user/carelog-fe';
  try { for (const r of [fin, care]) execFileSync('git', ['-C', r, 'rev-parse', 'origin/dev'], { stdio: 'pipe' }); }
  catch { return t.skip('제품 저장소 origin/dev 없음 (NOT_RUN)'); }
  const out = execFileSync(process.execPath, [join(ROOT, 'scripts/theme-equivalence.mjs'), fin, care], { encoding: 'utf8' });
  assert.equal([...out.matchAll(/^### /gm)].length, 4);
  assert.equal([...out.matchAll(/^- A 같은 이름 비교: 일치 \d+ \/ 이름 충돌/gm)].length, 4);
  assert.equal([...out.matchAll(/^- B 의미 매핑 비교: 일치 \d+ \/ 불일치/gm)].length, 4);
  assert.doesNotMatch(out, /\| `--(primary|primary-foreground|brand-deep|brand-subtle|ring|type-[\w-]+)` \|/);
});

test('후보 CLI: --out 없이는 FAIL(stdout 출력 없음)', () => {
  const r = run('--product', 'devai', '--mode', 'light', '--candidate', CAND);
  assert.equal(r.status, 1); assert.match(r.stderr, /--out 이 필수/); assert.equal(r.stdout, '');
});
