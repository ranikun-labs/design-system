#!/usr/bin/env node
// 생성물 vs 제품 origin/dev globals.css 변수 단위 비교(읽기 전용). 사용: node scripts/theme-equivalence.mjs [--check [--allowlist <file>]] <finance-repo> <carelog-repo>
// --check: 허용 목록(scripts/theme-equivalence.allow.json)과 정확히 같지 않은 차이, 최소 비교 수 미달, 해석 실패가 있으면 종료 코드 1. 없으면 기존 표만 출력하고 0.
// 제품 저장소는 `git show origin/dev:src/styles/globals.css` 로만 읽는다(작업 트리·브랜치 불변).
// 해시 일치 = 정본 JSON에서 만든 파일이 같다는 뜻이며 화면 적용값(computed value) 일치가 아니다. computed value 확인은 NOT_RUN.
import { execFileSync } from 'node:child_process';
import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SHADCN, generate } from './theme-gen.mjs';

const PREFIX = /^--(color|space|radius|size|font|typography|layout|motion|shadow)-/;
const ALIAS = new Set(Object.keys(SHADCN).map((k) => `--${k}`));
// 제품 변수 -> 생성 변수 (이름이 다른 쪽의 값 비교용). 매핑 근거: 이름 의미 + docs/02 §3 + 제품 CSS 주석.
const MAP = {
  '--page': '--color-bg-page', '--inset': '--color-surface-inset', '--control': '--color-surface-control', '--scrim': '--color-scrim',
  '--overlay-shadow': '--shadow-overlay', '--surface-overlay': '--color-surface-overlay',
  '--text-body': '--color-text-body', '--text-secondary': '--color-text-secondary', '--text-tertiary': '--color-text-tertiary', '--text-disabled': '--color-text-disabled',
  '--brand-deep': '--color-brand-deep', '--brand-subtle': '--color-brand-subtle',
  '--success': '--color-status-success-fg', '--success-bg': '--color-status-success-bg', '--warning': '--color-status-warning-fg', '--warning-bg': '--color-status-warning-bg',
  '--danger': '--color-status-danger-fg', '--danger-bg': '--color-status-danger-bg', '--conflict': '--color-status-conflict-fg', '--conflict-bg': '--color-status-conflict-bg',
  '--info': '--color-status-info-fg', '--info-bg': '--color-status-info-bg', '--danger-solid': '--color-status-danger-solid', '--on-danger-solid': '--color-status-danger-on-solid',
  '--touch-min': '--size-touch-min', '--control-h': '--layout-control-height', '--status-rail-width': '--size-rail', '--font-sans': '--font-family-sans',
  '--space-1': '--space-4', '--space-2': '--space-8', '--space-3': '--space-12', '--space-4': '--space-16', '--space-5': '--space-20', '--space-6': '--space-24', '--space-8': '--space-32',
};
for (const t of ['page-title', 'section-title', 'content-title', 'key-value', 'reading', 'body', 'supporting', 'meta', 'label']) {
  MAP[`--type-${t}-size`] = `--typography-${t}-font-size`; MAP[`--type-${t}-lh`] = `LH:${t}`;
}

const TW = { brand: '--color-brand-strong', 'on-brand': '--color-brand-on-strong' };
function parse(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const scopes = { root: new Map(), dark: new Map(), gen: new Map() };
  // --check 전용: util = @utility type-* 선언, unread = 변수 선언이 있는데 읽지 않은 블록(조용히 빠뜨리지 않기 위해 남긴다)
  scopes.util = new Map(); scopes.unread = [];
  const declared = (t) => [...t.matchAll(/(?<![\w-])(--[\w-]+)\s*:/g)].map((m) => m[1]);
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i); if (open < 0) break;
    const sel = css.slice(i, open).split(/[;}]/).pop().trim(); let d = 1, j = open + 1;
    while (j < css.length && d) { if (css[j] === '{') d++; else if (css[j] === '}') d--; j++; }
    const body = css.slice(open + 1, j - 1); i = j;
    if (d) scopes.unread.push({ sel, names: declared(body), broken: true });
    const role = /^@utility type-([\w-]+)$/.exec(sel)?.[1];
    if (role && !body.includes('{')) {
      const u = scopes.util.get(role) ?? new Map(); scopes.util.set(role, u);
      for (const m of body.matchAll(/([\w-]+)\s*:\s*([^;]+)(?:;|$)/g)) u.set(m[1], m[2].trim());
      continue;
    }
    if (role) scopes.unread.push({ sel, names: declared(body), broken: true });
    const scope = sel === '.dark' ? 'dark' : sel.startsWith('[data-product') ? 'gen' : (sel === ':root' || /^@theme/.test(sel)) ? 'root' : null;
    if (!scope || body.includes('{')) { if (declared(body).length) scopes.unread.push({ sel, names: declared(body) }); continue; }
    for (const m of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) scopes[scope].set(m[1], m[2].trim());
    const left = declared(body.replace(/(--[\w-]+)\s*:\s*([^;]+);/g, '')); if (left.length) scopes.unread.push({ sel, names: left });
  }
  return scopes;
}
const px = (s) => s.replace(/(-?[\d.]+)rem/g, (_, n) => `${+n * 16}px`);
function norm(v) {
  v = px(v.toLowerCase().replace(/\s+/g, ' ').trim());
  v = v.replace(/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)\s*(?:[/,]\s*([\d.]+))?\)/g, (_, r, g, b, a) => (a === undefined ? `rgba(${r},${g},${b},1)` : `rgba(${r},${g},${b},${+a})`));
  v = v.replace(/(\d)px 0(px)? (rgba)/, '$1px $3').replace(/['"]/g, '');
  return v;
}
function val(name, scopeNames, scopes, seen = 0) {
  if (seen > 12) return undefined;
  let v; for (const s of scopeNames) if (scopes[s].has(name)) { v = scopes[s].get(name); break; }
  if (v === undefined) return undefined;
  const m = /^var\((--[\w-]+)\)$/.exec(v);
  return m ? val(m[1], scopeNames, scopes, seen + 1) : v;
}

function compare(label, productCss, mode, product) {
  const P = parse(productCss); const G = parse(generate({ product, mode })).gen;
  const gs = { gen: G, root: G, dark: G };
  const pScopes = mode === 'dark' ? ['dark', 'root'] : ['root'];
  const pNames = new Set([...P.root.keys(), ...(mode === 'dark' ? P.dark.keys() : [])]);
  const gv = (n) => val(n, ['gen'], gs);
  // A(같은 이름)와 B(의미 매핑)는 서로 독립으로 비교하고 따로 센다. 같은 이름인데 값이 다르면 A의 "이름 충돌"이며 B 일치로 가리지 않는다.
  const rows = { aMatch: [], aConflict: [], bMatch: [], bDiff: [], noName: [], outOfScope: [] };
  const cmp = (n, target, kind) => {
    let g; let p = val(n, pScopes, P);
    if (target.startsWith('LH:')) { // 제품은 px 줄 높이, 정본은 글자 크기 비율
      const t = target.slice(3); g = `${Math.round(parseFloat(gv(`--typography-${t}-font-size`)) * parseFloat(gv(`--typography-${t}-line-height`)))}px`;
    } else g = gv(target);
    p = p ?? '(해결 불가)';
    return { n, target, kind, p, g, same: norm(p) === norm(g ?? '') };
  };
  for (const n of [...pNames].sort()) {
    const inA = PREFIX.test(n) || ALIAS.has(n);
    const tw = /^--color-(.+)$/.exec(n)?.[1]; // Tailwind @theme 별칭(--color-primary 등)은 같은 뜻의 짧은 이름 대응(B)
    const bt = MAP[n] ?? (tw && (TW[tw] ?? MAP[`--${tw}`] ?? (ALIAS.has(`--${tw}`) ? `--${tw}` : null))) ?? null;
    const aHit = inA && G.has(n);
    if (aHit) { const r = cmp(n, n, 'A'); (r.same ? rows.aMatch : rows.aConflict).push(r); }
    if (bt && bt !== n) { const r = cmp(n, bt, 'B'); (r.same ? rows.bMatch : rows.bDiff).push(r); }
    if (!aHit && !(bt && bt !== n)) (inA ? rows.noName : rows.outOfScope).push(n);
  }
  const genOnly = [...G.keys()].filter((k) => !pNames.has(k) && !Object.values(MAP).includes(k) && !Object.keys(MAP).some((m) => MAP[m] === k));
  return { label, rows, genOnlyCount: genOnly.length, genTotal: G.size, productTotal: pNames.size };
}

// ---- --check ----
const cv = (token) => `--${token.replaceAll('.', '-')}`;
// 위 MAP에서 번호 간격 이름만 바꾼다: Carelog는 --space-N 을 --care-space-N 으로 옮겼다. 다시 --space-N 을 쓰면 정본의 같은 이름과 비교한다.
const CHECK_MAP = Object.fromEntries(Object.entries(MAP).filter(([k]) => !/^--space-\d$/.test(k)));
for (const [n, size] of [[1, 4], [2, 8], [3, 12], [4, 16], [5, 20], [6, 24], [8, 32]]) CHECK_MAP[`--care-space-${n}`] = `--space-${size}`;
for (const k of ['back', 'mid', 'front']) CHECK_MAP[`--decor-sheet-${k}`] = `--color-decor-sheet-${k}`;
CHECK_MAP['--default-transition-duration'] = '--motion-duration-short';
const TYPE_PROPS = ['font-size', 'line-height', 'font-weight', 'letter-spacing'];
const FIELDS = ['product', 'mode', 'name', 'token', 'canon', 'value', 'status', 'reason'];
const STATUS = ['승인', '미결정'];

// 비교용 표기 통일. 읽을 줄 모르는 값(calc·oklch·남은 var 등)은 null = 해석 실패.
function canonical(v) {
  if (v === undefined) return null;
  v = v.replace(/#([0-9a-f]{3,8})\b/gi, (all, h) => {
    if (h.length === 5 || h.length === 7) return all;
    if (h.length < 5) h = [...h].map((c) => c + c).join('');
    const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    return `rgba(${c},${h.length === 8 ? +(parseInt(h.slice(6), 16) / 255).toFixed(3) : 1})`;
  });
  v = norm(v).replace(/(^|\s)(-?[\d.]+)s$/, (_, a, n) => `${a}${+n * 1000}ms`).replace(/\s*,\s*/g, ',');
  return !v || /\(/.test(v.replace(/rgba\([\d.,]+\)/g, '')) ? null : v;
}

export function check({ product, mode, css, policy }) {
  const P = parse(css); const G = parse(generate({ product, mode })).gen; const gs = { gen: G };
  const order = mode === 'dark' ? ['dark', 'root'] : ['root'];
  const raw = (n) => { for (const s of order) if (P[s].has(n)) return P[s].get(n); return undefined; };
  const names = [...new Set([...P.root.keys(), ...(mode === 'dark' ? P.dark.keys() : [])])].sort();
  const roles = new Set([...G.keys()].map((k) => /^--typography-(.+)-font-size$/.exec(k)?.[1]).filter(Boolean));
  const canon = (t) => (t.startsWith('LH:')
    ? `${Math.round(parseFloat(G.get(`--typography-${t.slice(3)}-font-size`)) * parseFloat(G.get(`--typography-${t.slice(3)}-line-height`)))}px`
    : val(t, ['gen'], gs));
  const short = (k) => (SHADCN[k] ? cv(SHADCN[k]) : CHECK_MAP[`--${k}`]);
  const targetOf = (n) => {
    if (SHADCN[n.slice(2)]) return cv(SHADCN[n.slice(2)]);
    if (G.has(n)) return n;
    const tw = /^--color-(.+)$/.exec(n)?.[1];
    return CHECK_MAP[n] ?? (tw && (TW[tw] ?? short(tw))) ?? null;
  };
  const res = { product, mode, compared: 0, same: 0, passThrough: 0, allowed: [], unmatched: [], canonOnly: [], notes: [], failures: [] };
  const used = new Set(); const diffs = [];
  const add = (name, target, declared) => {
    used.add(target);
    // 같은 정본 값을 맡은 다른 변수를 그대로 가리키면 같은 비교의 반복이다. 따로 세지 않는다.
    const ref = /^var\((--[\w-]+)\)$/.exec(declared)?.[1];
    if (ref && raw(ref) !== undefined && targetOf(ref) === target) { res.passThrough++; return; }
    const g = canon(target); const p = ref ? val(ref, order, P) : declared;
    const row = { name, token: target.replace('LH:', 'line-height:'), canon: g, value: p };
    if (canonical(g) === null || canonical(p) === null) { res.failures.push(`해석 실패: ${name} = ${declared} (정본 ${row.token} ${g})`); return; }
    res.compared++;
    if (canonical(g) === canonical(p)) res.same++; else diffs.push(row);
  };
  for (const n of names) { const t = targetOf(n); if (t) add(n, t, raw(n)); else res.unmatched.push(`${n}: ${raw(n)}`); }
  for (const [role, u] of P.util) {
    if (!roles.has(role)) { res.unmatched.push(`type-${role} (타입 유틸)`); continue; }
    for (const prop of TYPE_PROPS) {
      // 자간은 선언이 없으면 0으로 본다. 나머지 세 속성은 선언이 있어야 한다.
      const v = u.get(prop) ?? (prop === 'letter-spacing' ? '0px' : '(선언 없음)');
      if (v === '(선언 없음)') { res.failures.push(`해석 실패: type-${role}/${prop} 선언 없음`); continue; }
      add(`type-${role}/${prop}`, prop === 'line-height' ? `LH:${role}` : `--typography-${role}-${prop}`, v);
    }
  }
  for (const b of P.unread) {
    const hit = b.names.filter(targetOf);
    if (b.broken || hit.length) res.failures.push(`해석 실패: 읽지 않은 블록 "${b.sel}" ${hit.join(' ')}`.trim());
    else res.notes.push(`읽지 않은 블록 "${b.sel}": ${b.names.join(' ')}`);
  }
  res.canonOnly = [...G.keys()].filter((k) => !SHADCN[k.slice(2)] && !used.has(k) && !(/^--typography-(.+)-line-height$/.exec(k) && used.has(`LH:${/^--typography-(.+)-line-height$/.exec(k)[1]}`)));

  const mine = policy.exceptions.filter((e) => e.product === product && e.mode === mode); const hits = new Set();
  for (const d of diffs) {
    const e = mine.find((x) => x.name === d.name);
    if (e) hits.add(e);
    if (e && e.token === d.token && canonical(e.canon) === canonical(d.canon) && canonical(e.value) === canonical(d.value)) res.allowed.push({ ...d, status: e.status });
    else res.failures.push(`${e ? '허용 목록과 값이 다름' : '허용 목록에 없는 차이'}: ${d.name} ↔ ${d.token} | 정본 ${d.canon} | 제품 ${d.value}${e ? ` | 목록 ${e.token} ${e.canon} / ${e.value}` : ''}`);
  }
  for (const e of mine) if (!hits.has(e)) res.failures.push(`허용 목록 항목에 해당하는 차이가 없음(해소됐으면 항목을 지운다): ${e.name}`);
  const min = policy.minCompared[`${product} ${mode}`];
  if (res.compared < min) res.failures.push(`최소 비교 수 미달: ${res.compared} < ${min}`);
  return res;
}

export function loadPolicy(file) {
  const j = JSON.parse(readFileSync(file, 'utf8')); const seen = new Set();
  for (const k of COMBOS) if (!(Number.isInteger(j.minCompared?.[k]) && j.minCompared[k] > 0)) throw new Error(`허용 목록: minCompared "${k}" 는 1 이상 정수여야 한다`);
  if (!Array.isArray(j.exceptions)) throw new Error('허용 목록: exceptions 배열이 없다');
  for (const e of j.exceptions) {
    const id = `${e.product} ${e.mode} ${e.name}`;
    if (FIELDS.some((f) => typeof e[f] !== 'string' || !e[f].trim())) throw new Error(`허용 목록: 빈 항목이 있다 (${id})`);
    if (!STATUS.includes(e.status) || !COMBOS.includes(`${e.product} ${e.mode}`)) throw new Error(`허용 목록: 제품·모드·상태 값이 잘못됐다 (${id})`);
    if (seen.has(id)) throw new Error(`허용 목록: 중복 항목 (${id})`);
    seen.add(id);
  }
  return j;
}

function report(r, sha) {
  const list = (t, a) => [`${t} ${a.length}`, ...a.map((x) => `  - ${x}`)];
  const open = r.allowed.filter((x) => x.status === '미결정').length;
  return [`### ${r.product} ${r.mode} (제품 origin/dev ${sha.slice(0, 8)})`,
    `비교 ${r.compared} / 같음 ${r.same} / 목록에 있는 차이 ${r.allowed.length}(미결정 ${open}) / 같은 값을 가리키는 별칭 ${r.passThrough}`,
    ...list('목록에 있는 차이', r.allowed.map((x) => `[${x.status}] ${x.name} ↔ ${x.token} | 정본 ${x.canon} | 제품 ${x.value}`)),
    ...list('대응하는 정본을 못 찾은 제품 변수', r.unmatched),
    `대응하는 제품 변수를 못 찾은 정본 변수 ${r.canonOnly.length}: ${r.canonOnly.join(' ')}`,
    ...list('참고', r.notes), ...list('실패', r.failures), ''].join('\n');
}

const COMBOS = ['finance light', 'finance dark', 'carelog light', 'carelog dark'];
const show = (repo) => ({ sha: execFileSync('git', ['-C', repo, 'rev-parse', 'origin/dev']).toString().trim(), css: execFileSync('git', ['-C', repo, 'show', 'origin/dev:src/styles/globals.css'], { maxBuffer: 1 << 26 }).toString() });

function main(argv) {
const usage = () => { console.error('usage: theme-equivalence.mjs [--check [--allowlist <file>]] <finance-repo> <carelog-repo>'); process.exit(2); };
let checking = false, allowlist = fileURLToPath(new URL('./theme-equivalence.allow.json', import.meta.url)); const repos = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === '--check') checking = true;
  else if (argv[i] === '--allowlist') allowlist = argv[++i] ?? usage();
  else if (argv[i].startsWith('--')) usage();
  else repos.push(argv[i]);
}
const [fin, care] = repos;
if (!fin || !care) usage();
if (checking) {
  let policy; try { policy = loadPolicy(allowlist); } catch (e) { console.error(`FAIL: ${e.message}`); process.exit(1); }
  let bad = 0, open = 0;
  for (const [repo, product] of [[fin, 'finance'], [care, 'carelog']]) {
    const { sha, css } = show(repo);
    for (const mode of ['light', 'dark']) {
      const r = check({ product, mode, css, policy });
      console.log(report(r, sha)); bad += r.failures.length; open += r.allowed.filter((x) => x.status === '미결정').length;
    }
  }
  console.log(bad ? `FAIL: 실패 ${bad}건` : `OK: 새로 생긴 차이 없음. 미결정 차이 ${open}건은 승인이 아니라 결정 대기다.`);
  process.exitCode = bad ? 1 : 0; return;
}
const out = [];
for (const [repo, product] of [[fin, 'finance'], [care, 'carelog']]) {
  const { sha, css } = show(repo);
  for (const mode of ['light', 'dark']) {
    const r = compare(`${product} ${mode}`, css, mode, product);
    const R = r.rows;
    out.push(`### ${product} ${mode} (제품 origin/dev ${sha.slice(0, 8)})`, '',
      `- A 같은 이름 비교: 일치 ${R.aMatch.length} / 이름 충돌(같은 이름, 다른 값) ${R.aConflict.length}`,
      `- B 의미 매핑 비교: 일치 ${R.bMatch.length} / 불일치 ${R.bDiff.length}`,
      `- A와 B는 합산하지 않는다(같은 변수가 양쪽에 셀 수 있음). 제품에만 있는 변수: 접두사 안·대응 없음 ${R.noName.length}, 접두사 밖·매핑 없음 ${R.outOfScope.length}. 생성물 변수 ${r.genTotal}개 중 제품에서 대응 못 찾은 것 ${r.genOnlyCount}`, '');
    for (const [title, list] of [['A 이름 충돌', R.aConflict], ['B 매핑 불일치', R.bDiff]]) {
      if (!list.length) continue;
      out.push(`${title}:`, '', '| 제품 변수 | 정본 대응 | 제품 값 | 생성물 값 |', '|---|---|---|---|');
      for (const d of list) out.push(`| \`${d.n}\` | \`${d.target.replace('LH:', 'line-height:')}\` | \`${d.p}\` | \`${d.g}\` |`);
      out.push('');
    }
    out.push(`제품에만 있음(접두사 안, 이름·매핑 없음): ${r.rows.noName.map((x) => `\`${x}\``).join(' ') || '-'}`, '', `제품에만 있음(접두사 밖, 매핑 없음): ${r.rows.outOfScope.map((x) => `\`${x}\``).join(' ') || '-'}`, '');
  }
}
console.log(out.join('\n'));
}

// 심볼릭 링크로 불러도 검사를 건너뛰지 않도록 실제 경로로 비교한다.
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
