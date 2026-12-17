#!/usr/bin/env node
// 생성물 vs 제품 origin/dev globals.css 변수 단위 비교(읽기 전용). 사용: node scripts/theme-equivalence.mjs <finance-repo> <carelog-repo>
// 제품 저장소는 `git show origin/dev:src/styles/globals.css` 로만 읽는다(작업 트리·브랜치 불변).
// 해시 일치 = 정본 JSON에서 만든 파일이 같다는 뜻이며 화면 적용값(computed value) 일치가 아니다. computed value 확인은 NOT_RUN.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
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
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i); if (open < 0) break;
    const sel = css.slice(i, open).split(/[;}]/).pop().trim(); let d = 1, j = open + 1;
    while (j < css.length && d) { if (css[j] === '{') d++; else if (css[j] === '}') d--; j++; }
    const body = css.slice(open + 1, j - 1); i = j;
    const scope = sel === '.dark' ? 'dark' : sel.startsWith('[data-product') ? 'gen' : (sel === ':root' || /^@theme/.test(sel)) ? 'root' : null;
    if (!scope || body.includes('{')) continue;
    for (const m of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) scopes[scope].set(m[1], m[2].trim());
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

const [fin, care] = process.argv.slice(2);
if (!fin || !care) { console.error('usage: theme-equivalence.mjs <finance-repo> <carelog-repo>'); process.exit(2); }
const show = (repo) => ({ sha: execFileSync('git', ['-C', repo, 'rev-parse', 'origin/dev']).toString().trim(), css: execFileSync('git', ['-C', repo, 'show', 'origin/dev:src/styles/globals.css'], { maxBuffer: 1 << 26 }).toString() });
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
