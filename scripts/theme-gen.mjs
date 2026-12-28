#!/usr/bin/env node
// Theme CSS 생성기 (Design System v2 Phase 2, 방향 승인 D4). 의존성 0.
// 해석 순서: foundation -> semantic.<mode> -> brand.<product>.<mode> -> density.<density> (docs/02-foundation.md §2).
// 조용한 기본값 없음: 누락·대비 미달·지원 밖 조합은 모두 비 0 종료. 계약 설명은 themes/theme-contract.md.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// 지원 조합(docs/02 §2 표). Dev AI Light는 --candidate 로만(미승인 후보). Dev AI Dark·Finance Compact·Carelog Comfortable은 없음.
export const SUPPORTED = {
  finance: { brand: 'finance', density: 'comfortable', modes: ['light', 'dark'] },
  carelog: { brand: 'carelog-b', density: 'compact', modes: ['light', 'dark'] }, // Teal 확정(Owner 2026-12-09)
  devai: { brand: 'devai', density: 'comfortable', modes: ['light'], candidateOnly: true },
};
const BRAND_KEYS = ['color.brand.strong', 'color.brand.deep', 'color.brand.subtle', 'color.brand.on-strong', 'color.focus'];
const CAND_DIR = 'pilots/devai-candidate';
// §7.2 shadcn 별칭. 표에 없는 *-foreground 5개는 shadcn 필수 변수라 값만 최소 매핑(계약 문서에 명시).
export const SHADCN = {
  background: 'color.bg.page', foreground: 'color.text.strong',
  card: 'color.surface.card', 'card-foreground': 'color.text.strong',
  popover: 'color.surface.overlay', 'popover-foreground': 'color.text.strong',
  primary: 'color.brand.strong', 'primary-foreground': 'color.brand.on-strong', ring: 'color.focus',
  secondary: 'color.surface.inset', 'secondary-foreground': 'color.text.strong',
  muted: 'color.surface.inset', 'muted-foreground': 'color.text.secondary',
  accent: 'color.surface.inset', 'accent-foreground': 'color.text.strong',
  border: 'color.line.divider', input: 'color.line.control',
  destructive: 'color.status.danger.solid', 'destructive-foreground': 'color.status.danger.on-solid',
  radius: 'radius.card',
};

export class ThemeError extends Error {}
const fail = (m) => { throw new ThemeError(m); };

function flatten(obj, path, type, out, file) {
  for (const [k, v] of Object.entries(obj)) {
    if (k === '$type') continue;
    if (k.startsWith('$')) continue;
    if (v && typeof v === 'object' && '$value' in v) {
      const name = [...path, k].join('.');
      if (out.has(name)) fail(`토큰 이름 겹침: ${name} (${file}) — 계층 사이에 이름이 겹치면 안 된다`);
      out.set(name, { value: v.$value, type: v.$type ?? type });
    } else if (v && typeof v === 'object') flatten(v, [...path, k], v.$type ?? type, out, file);
  }
}

export function loadTokens(dir, files) {
  const map = new Map(); const hash = createHash('sha256');
  for (const f of files) {
    const p = join(dir, f);
    if (!existsSync(p)) fail(`입력 파일 없음: ${p}`);
    const buf = readFileSync(p); hash.update(f + '\n').update(buf);
    flatten(JSON.parse(buf.toString('utf8')), [], undefined, map, f);
  }
  return { map, sha8: hash.digest('hex').slice(0, 8) };
}

const REF = /^\{([^}]+)\}$/;
function resolveValue(v, map, seen = []) {
  if (typeof v === 'string') {
    const m = REF.exec(v); if (!m) return v;
    if (seen.includes(m[1])) fail(`순환 참조: ${[...seen, m[1]].join(' -> ')}`);
    const t = map.get(m[1]); if (!t) fail(`해결 못한 참조: {${m[1]}}`);
    return resolveValue(t.value, map, [...seen, m[1]]);
  }
  if (Array.isArray(v)) return v.map((x) => resolveValue(x, map, seen));
  if (v && typeof v === 'object' && !('colorSpace' in v) && !('unit' in v)) {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolveValue(x, map, seen)]));
  }
  return v;
}
const num = (n) => String(Number(n.toFixed(4)));
function css(v) {
  if (typeof v === 'number') return num(v);
  if (typeof v === 'string') return v;
  if (Array.isArray(v)) return v.map((s) => (/[\s]/.test(s) ? `'${s}'` : s)).join(', ');
  if ('colorSpace' in v) {
    if (v.alpha === undefined || v.alpha === 1) return v.hex.toLowerCase();
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(v.hex.slice(i, i + 2), 16));
    return `rgb(${r} ${g} ${b} / ${num(v.alpha)})`;
  }
  if ('unit' in v) return `${num(v.value)}${v.unit}`;
  if ('offsetX' in v) return `${css(v.offsetX)} ${css(v.offsetY)} ${css(v.blur)} ${css(v.spread)} ${css(v.color)}`.replaceAll(/(^| )0px/g, '$10');
  fail(`지원하지 않는 값 모양: ${JSON.stringify(v)}`);
}
const cssVar = (name) => `--${name.replaceAll('.', '-')}`;

function lum(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
export function contrast(a, b) { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }

export function generate({ product, mode, density, tokensDir = join(ROOT, 'tokens'), candidate = null }) {
  const sp = SUPPORTED[product];
  if (!sp) fail(`지원하지 않는 제품: ${product}`);
  if (!sp.modes.includes(mode)) fail(`지원하지 않는 조합: ${product} × ${mode} (지원 조합 표 밖 — 조용한 기본값 없음)`);
  if (density && density !== sp.density) fail(`지원하지 않는 조합: ${product} × ${density} (제품 밀도는 ${sp.density} 고정)`);
  if (sp.candidateOnly && !candidate) fail(`${product}는 공식 지원 조합이 아니다. 미승인 후보는 --candidate <파일> 로만 생성한다`);
  if (candidate && !sp.candidateOnly) fail('--candidate 는 devai 에서만 쓸 수 있다');
  const dens = sp.density;
  const brandFile = candidate ? candidate : join(tokensDir, `brand.${sp.brand}.${mode}.tokens.json`);
  const files = ['foundation.tokens.json', `semantic.${mode}.tokens.json`, null, `density.${dens}.tokens.json`];
  const map = new Map(); const hash = createHash('sha256');
  for (const f of files) {
    const p = f ? join(tokensDir, f) : brandFile;
    if (!existsSync(p)) fail(`입력 파일 없음: ${p}`);
    const buf = readFileSync(p); hash.update((f ?? 'brand:' + (candidate ? 'candidate' : sp.brand)) + '\n').update(buf);
    flatten(JSON.parse(buf.toString('utf8')), [], undefined, map, f ?? brandFile);
    if (!f) { // 5토큰 누락 검사(§7.3-a)
      const miss = BRAND_KEYS.filter((k) => !map.has(k));
      if (miss.length) fail(`brand 5토큰 누락: ${miss.join(', ')} (${brandFile})`);
    }
  }
  const sha8 = hash.digest('hex').slice(0, 8);
  const R = (n) => resolveValue(map.get(n).value, map);
  const hexOf = (n) => { const v = R(n); if (!(v && v.hex)) fail(`${n} 가 색이 아니다`); return v.hex; };
  // 대비 검사(§7.3-b): on-strong 4.5, focus 3.0(비텍스트, page·work·card·brand.subtle 위)
  const checks = [['color.brand.on-strong', 'color.brand.strong', 4.5]]
    .concat(['color.bg.page', 'color.bg.work', 'color.surface.card', 'color.brand.subtle'].map((b) => ['color.focus', b, 3.0]));
  for (const [fg, bg, min] of checks) {
    const r = contrast(hexOf(fg), hexOf(bg));
    if (r < min) fail(`대비 미달: ${fg} on ${bg} = ${r.toFixed(2)}:1 (최소 ${min}:1)`);
  }
  const version = /v(\d+\.\d+\.\d+)/.exec(readFileSync(join(ROOT, 'VERSION'), 'utf8'))?.[1] ?? fail('VERSION 에서 버전을 못 읽음');
  const lines = [];
  const emit = (name, v) => lines.push(`  ${cssVar(name)}: ${css(v)};`);
  const sec = (t) => lines.push(`  /* ${t} */`);
  const names = [...map.keys()];
  sec('foundation (primitive, palette 제외)');
  for (const n of names) if (!n.startsWith('palette.') && !['shadow.overlay-light', 'shadow.overlay-dark'].includes(n) && !/^(color|typography|layout|shadow\.overlay$)/.test(n)) emit(n, R(n));
  sec('semantic + brand');
  for (const n of names) if (/^color\./.test(n) || n === 'shadow.overlay') emit(n, R(n));
  sec(`density.${dens}`);
  for (const n of names) {
    if (n.startsWith('layout.')) emit(n, R(n));
    else if (n.startsWith('typography.')) {
      const t = R(n);
      emit(`${n}.font-family`, t.fontFamily); emit(`${n}.font-size`, t.fontSize); emit(`${n}.font-weight`, t.fontWeight);
      emit(`${n}.line-height`, t.lineHeight); emit(`${n}.letter-spacing`, t.letterSpacing);
    }
  }
  sec('shadcn 별칭 (themes/theme-contract.md §2)');
  for (const [a, tgt] of Object.entries(SHADCN)) {
    if (!map.has(tgt)) fail(`shadcn 별칭 대상 토큰 없음: ${tgt}`);
    lines.push(`  --${a}: var(${cssVar(tgt)});`);
  }
  const head = [`/* foundation: v${version} · theme: ${candidate ? 'devai-candidate' : product}@${sha8}`,
    ` * product=${product} mode=${mode} density=${dens}`];
  if (candidate) head.push(' * 미승인 후보 — 정본 아님. Owner 승인 전 제품 적용·지원 조합 발효 아님(D2).');
  head.push(' * 생성물: scripts/theme-gen.mjs 가 유일한 쓰기 주체. 손으로 고치지 않는다. */');
  return `${head.join('\n')}\n[data-product="${product}"][data-mode="${mode}"] {\n  color-scheme: ${mode};\n${lines.join('\n')}\n}\n`;
}

export function outPath(product, mode, candidate) {
  return candidate ? join(ROOT, CAND_DIR, `theme.${product}.${mode}.candidate.css`) : join(ROOT, 'themes', `theme.${product}.${mode}.css`);
}

function main(argv) {
  const a = {}; const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (t === '--all' || t === '--check') a[t.slice(2)] = true;
    else if (t.startsWith('--')) a[t.slice(2)] = argv[++i] ?? fail(`${t} 값 없음`);
    else rest.push(t);
  }
  if (rest.length) fail(`알 수 없는 인자: ${rest.join(' ')}`);
  const tokensDir = a['tokens-dir'] ? resolve(a['tokens-dir']) : join(ROOT, 'tokens');
  if (a.all) {
    let bad = 0;
    for (const [product, sp] of Object.entries(SUPPORTED)) {
      if (sp.candidateOnly) continue;
      for (const mode of sp.modes) {
        const out = outPath(product, mode); const text = generate({ product, mode, tokensDir });
        if (a.check) { if (!existsSync(out) || readFileSync(out, 'utf8') !== text) { console.error(`DRIFT: ${relative(ROOT, out)}`); bad++; } }
        else { mkdirSync(dirname(out), { recursive: true }); writeFileSync(out, text); console.log(`wrote ${relative(ROOT, out)}`); }
      }
    }
    if (bad) fail(`생성물이 JSON과 다름: ${bad}개`);
    return;
  }
  const candidate = a.candidate ? resolve(a.candidate) : null;
  const text = generate({ product: a.product, mode: a.mode, density: a.density, tokensDir, candidate });
  if (candidate && !a.out) fail(`후보 생성은 --out 이 필수이며 ${CAND_DIR}/ 안만 허용한다(stdout 출력 없음)`);
  if (!a.out) { process.stdout.write(text); return; }
  const out = resolve(a.out);
  if (candidate && !(out + sep).startsWith(join(ROOT, CAND_DIR) + sep)) fail(`후보 생성물은 ${CAND_DIR}/ 안에만 쓴다`);
  mkdirSync(dirname(out), { recursive: true }); writeFileSync(out, text); console.log(`wrote ${relative(ROOT, out)}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)); }
  catch (e) { if (e instanceof ThemeError) { console.error(`FAIL: ${e.message}`); process.exit(1); } throw e; }
}
