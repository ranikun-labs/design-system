#!/usr/bin/env python3
"""Verification script (read-only on tokens/preview; writes only to verification/).

Tasks:
 1. DTCG resolution per combination + comparison with preview/tokens.css
 2. WCAG contrast matrix per combination -> verification/contrast-matrix.md
 3. Literal px/hex/rgba scan of preview/ds.css and inline <style> in preview/screens/*.html
 4. Forbidden visible-word grep in preview/screens and preview/candidates html
"""
import fnmatch
import hashlib
import json
import os
import re
import glob
import sys
import traceback
from pathlib import Path

ROOT = str(Path(__file__).resolve().parent.parent)   # repo root, independent of cwd and checkout location
TOK = os.path.join(ROOT, 'tokens')
PREV = os.path.join(ROOT, 'preview')
OUT = os.path.join(ROOT, 'verification')
JSON_OUT = os.path.join(OUT, 'out')
os.makedirs(OUT, exist_ok=True)
os.makedirs(JSON_OUT, exist_ok=True)

# result classes: PASS / FAIL (assertion) / ERROR (exception) / NOT_RUN / MISSING; WARN is non-blocking (known_debt)
RES = []


def rec(check, cls, detail=''):
    RES.append({'check': check, 'class': cls, 'detail': str(detail)[:400]})


EXPECTED_SCREENS = [
    'care-customer-carelogA-light', 'care-customer-d-dark', 'care-customer-d-light', 'care-customer-dark',
    'care-customer-desktop-light', 'care-customer-light', 'care-event-dark', 'care-event-light', 'care-list-dark',
    'care-list-light', 'fin-journal-d-dark', 'fin-journal-d-empty-dark', 'fin-journal-d-empty-light',
    'fin-journal-d-light', 'fin-journal-desktop-light', 'fin-result-d-dark', 'fin-result-d-light',
    'fin-result-d6-light', 'fin-result-d6q-light', 'fin-result-dark', 'fin-result-light', 'fin-start-dark',
    'fin-start-light']
DESKTOP_REF = {'fin-journal-desktop-light.html', 'care-customer-desktop-light.html'}  # non-normative reference

COMBOS = [
    # (label, mode, product, density, supported?)
    ('finance/light/comfortable', 'light', 'finance', 'comfortable', True),
    ('finance/dark/comfortable', 'dark', 'finance', 'comfortable', True),
    ('carelog-b/light/compact', 'light', 'carelog-b', 'compact', True),
    ('carelog-b/dark/compact', 'dark', 'carelog-b', 'compact', True),
    ('carelog-a/light/compact (cmp)', 'light', 'carelog-a', 'compact', False),
    ('carelog-a/dark/compact (cmp)', 'dark', 'carelog-a', 'compact', False),
    ('devai/light/comfortable', 'light', 'devai', 'comfortable', True),
    ('devai/dark/comfortable', 'dark', 'devai', 'comfortable', True),
]


def load(name):
    with open(os.path.join(TOK, name), encoding='utf-8') as f:
        return json.load(f)


def deep_merge(a, b):
    out = dict(a)
    for k, v in b.items():
        if isinstance(v, dict) and '$value' in v:
            out[k] = v  # leaf token replaces wholesale
        elif isinstance(v, dict) and isinstance(out.get(k), dict):
            out[k] = deep_merge(out[k], v)
        else:
            out[k] = v
    return out


def leaves(tree, prefix=()):
    for k, v in tree.items():
        if k.startswith('$'):
            continue
        if isinstance(v, dict):
            if '$value' in v:
                yield '.'.join(prefix + (k,)), v
            else:
                yield from leaves(v, prefix + (k,))


class RefErr(Exception):
    pass


REF = re.compile(r'^\{([^{}]+)\}$')


def lookup(tree, path):
    n = tree
    for part in path.split('.'):
        if not isinstance(n, dict) or part not in n:
            raise RefErr('unresolved alias {%s}' % path)
        n = n[part]
    if isinstance(n, dict) and '$value' in n:
        return n['$value']
    raise RefErr('alias {%s} is not a token' % path)


def resolve(tree, val, chain=()):
    if isinstance(val, str):
        m = REF.match(val)
        if m:
            p = m.group(1)
            if p in chain:
                raise RefErr('CYCLE ' + ' -> '.join(chain + (p,)))
            return resolve(tree, lookup(tree, p), chain + (p,))
        return val
    if isinstance(val, dict):
        return {k: resolve(tree, v, chain) for k, v in val.items()}
    if isinstance(val, list):
        return [resolve(tree, v, chain) for v in val]
    return val


def build(mode, product, density):
    tree = load('foundation.tokens.json')
    tree = deep_merge(tree, load('semantic.%s.tokens.json' % mode))
    tree = deep_merge(tree, load('brand.%s.%s.tokens.json' % (product, mode)))
    tree = deep_merge(tree, load('density.%s.tokens.json' % density))
    return tree


def resolve_tree(tree):
    res, errs = {}, []
    for path, leaf in leaves(tree):
        try:
            res[path] = resolve(tree, leaf['$value'])
        except RefErr as e:
            errs.append((path, str(e)))
    return res, errs


def hex_to_rgb(h):
    h = h.lstrip('#')
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def dtcg_rgba(c):
    r, g, b = hex_to_rgb(c['hex'])
    return (r, g, b, float(c.get('alpha', 1.0)))


def srgb_lum(rgb):
    def ch(v):
        v = v / 255.0
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = rgb
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def contrast(c1, c2):
    l1, l2 = srgb_lum(c1), srgb_lum(c2)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


# ---------------------------------------------------------------- CSS parsing
def parse_css(path):
    text = open(path, encoding='utf-8').read()
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
    text = re.sub(r'@font-face\s*\{[^}]*\}', '', text)
    rules = []
    for idx, m in enumerate(re.finditer(r'([^{}]+)\{([^{}]*)\}', text)):
        sel = m.group(1).strip()
        decls = []
        for d in m.group(2).split(';'):
            if ':' in d:
                a, b = d.split(':', 1)
                decls.append((a.strip(), b.strip()))
        rules.append((idx, sel, decls))
    return rules


def sel_match(sel, attrs):
    """Return specificity if selector matches attrs, else None. Supports :root and [attr] / [attr="v"] compounds."""
    if sel == ':root':
        return 0
    conds = re.findall(r'\[([\w-]+)(?:="([^"]*)")?\]', sel)
    rest = re.sub(r'\[([\w-]+)(?:="([^"]*)")?\]', '', sel).strip()
    if rest:
        return None  # unsupported selector form; should not occur in tokens.css
    for name, val in conds:
        if name not in attrs:
            return None
        if val and attrs[name] != val:
            return None
    return len(conds)


def css_vars_for(rules, attrs):
    applicable = []
    for idx, sel, decls in rules:
        for s in sel.split(','):
            spec = sel_match(s.strip(), attrs)
            if spec is not None:
                applicable.append((spec, idx, decls))
    vars_ = {}
    for spec, idx, decls in sorted(applicable, key=lambda x: (x[0], x[1])):
        for prop, val in decls:
            if prop.startswith('--'):
                vars_[prop] = val
    return vars_


def css_resolve(val, vars_):
    for _ in range(10):
        if 'var(' not in val:
            return val
        def rep(m):
            name = m.group(1)
            if name in vars_:
                return vars_[name]
            if m.group(2) is not None:
                return m.group(2).strip()
            return 'UNRESOLVED(%s)' % name
        val = re.sub(r'var\((--[\w-]+)(?:,\s*([^()]*))?\)', rep, val)
    return val


def parse_css_color(s):
    s = s.strip()
    m = re.fullmatch(r'#([0-9a-fA-F]{6})', s)
    if m:
        return hex_to_rgb(m.group(1)) + (1.0,)
    m = re.fullmatch(r'rgba?\(([^)]*)\)', s)
    if m:
        parts = [p.strip() for p in m.group(1).split(',')]
        r, g, b = [int(round(float(x))) for x in parts[:3]]
        a = float(parts[3]) if len(parts) > 3 else 1.0
        return (r, g, b, a)
    return None


def fmt_rgba(t):
    r, g, b, a = t
    return '#%02x%02x%02x' % (r, g, b) + ('' if abs(a - 1) < 1e-9 else ' a=%g' % a)


# ------------------------------------------------------ DTCG -> CSS mapping
NOT_EXPORTED_NOTE = {
    'palette': 'palette primitive (never exported; by design)',
    'shadow.overlay-light': 'intermediate alias (shadow.overlay is exported)',
    'shadow.overlay-dark': 'intermediate alias (shadow.overlay is exported)',
    'size.rail-note': '',
}


def map_token(path, value_kind_field=None):
    """Return (css_name or None, reason-if-None)."""
    parts = path.split('.')
    head = parts[0]
    if head == 'palette':
        return None, 'palette primitive (by design)'
    if path in ('shadow.overlay-light', 'shadow.overlay-dark'):
        return None, 'intermediate alias (shadow.overlay is exported)'
    if head == 'color':
        return '--color-' + '-'.join(parts[1:]), None
    if head == 'shadow' and path == 'shadow.overlay':
        return '--shadow-overlay', None
    if head == 'space':
        return '--space-' + parts[1], None
    if head == 'radius':
        return '--radius-' + parts[1], None
    if path == 'size.touch-min':
        return '--touch-min', None
    if path == 'size.rail':
        return '--rail-width', None
    if path == 'size.control-small':
        return '--control-height-small', None
    if head == 'size':
        return None, 'consumed via layout.* (control-height/list-row-min) only'
    if path == 'font.family.sans':
        return '--font-sans', None
    if head == 'motion' and len(parts) == 3 and parts[1] == 'duration':
        return '--motion-duration-' + parts[2], None  # v1.1.0
    if head == 'font':
        return None, 'font scale consumed via typography roles'
    if head == 'layout':
        special = {'control-height': '--control-height', 'list-row-min': '--list-row-min'}
        return special.get(parts[1], '--layout-' + parts[1]), None
    if head == 'typography':
        role = parts[1]
        if value_kind_field == 'fontSize':
            return '--type-%s-size' % role, None
        if value_kind_field == 'lineHeight':
            return '--type-%s-line' % role, None
        return None, 'typography.%s.%s not exported per role' % (role, value_kind_field)
    return None, 'no mapping rule'


def expected_items(resolved):
    """Build (path, css_name, kind, expected, extra) for every DTCG token that maps to a CSS var."""
    items, unmapped = [], []
    for path, val in sorted(resolved.items()):
        head = path.split('.')[0]
        if head == 'typography':
            role_path = '.'.join(path.split('.')[:2])
            if path.count('.') != 1:
                continue
            fs = val['fontSize']['value']
            lh = val['lineHeight']
            items.append((role_path + '.fontSize', '--type-%s-size' % path.split('.')[1], 'px', fs, None))
            items.append((role_path + '.lineHeight', '--type-%s-line' % path.split('.')[1], 'lineh', lh, fs))
            # fontWeight/letterSpacing -> --type-<role>-weight/-tracking: mapped, checked in task1b
            for f in ('fontFamily',):
                unmapped.append((role_path + '.' + f, 'typography.fontFamily not exported per role'))
            continue
        if head == 'shadow':
            if path == 'shadow.overlay':
                items.append((path, '--shadow-overlay', 'shadow', val, None))
            else:
                unmapped.append((path, NOT_EXPORTED_NOTE.get(path, 'intermediate alias')))
            continue
        if head == 'palette':
            unmapped.append((path, 'palette primitive (by design)'))
            continue
        css, reason = map_token(path)
        if css is None:
            unmapped.append((path, reason))
            continue
        if head == 'color':
            items.append((path, css, 'color', val, None))
        elif head == 'font' and path == 'font.family.sans':
            items.append((path, css, 'font', val, None))
        elif isinstance(val, dict) and val.get('unit') == 'ms':
            items.append((path, css, 'ms', val['value'], None))  # v1.1.0 motion.duration.*
        elif isinstance(val, dict) and 'value' in val and 'unit' in val:
            items.append((path, css, 'px', val['value'], None))
        else:
            unmapped.append((path, 'unhandled type'))
    return items, unmapped


def compare_combo(label, mode, product, density, resolved, rules):
    attrs = {'data-product': product, 'data-mode': mode, 'data-density': density}
    vars_ = css_vars_for(rules, attrs)
    items, unmapped = expected_items(resolved)
    rows, matched, mism, missing = [], 0, [], []
    for path, css, kind, exp, extra in items:
        if css not in vars_ and not any(css == r for r in ()):
            missing.append((path, css))
            continue
        raw = vars_[css]
        got = css_resolve(raw, vars_)
        ok = False
        if kind == 'color':
            dt = dtcg_rgba(exp)
            cs = parse_css_color(got)
            ok = cs is not None and cs[:3] == dt[:3] and abs(cs[3] - dt[3]) < 0.005
            dts = fmt_rgba(dt)
            css_s = got
        elif kind == 'px':
            m = re.fullmatch(r'(-?[\d.]+)px', got)
            ok = m is not None and abs(float(m.group(1)) - float(exp)) < 1e-9
            dts = '%gpx' % exp
            css_s = got
        elif kind == 'ms':
            m = re.fullmatch(r'(-?[\d.]+)ms', got)
            ok = m is not None and abs(float(m.group(1)) - float(exp)) < 1e-9
            dts = '%gms' % exp
            css_s = got
        elif kind == 'lineh':
            fs = extra
            dts = '%g x %g = %.3gpx (tol 0.5)' % (fs, exp, fs * exp)
            m = re.fullmatch(r'(-?[\d.]+)px', got)
            ok = m is not None and abs(float(m.group(1)) - fs * exp) <= 0.5
            css_s = got
        elif kind == 'font':
            names = [x.strip().strip('"\'') for x in got.split(',')]
            ok = names == [x for x in exp]
            dts = ', '.join(exp)
            css_s = got
        elif kind == 'shadow':
            col = exp['color']
            dt_col = dtcg_rgba(col)
            nums = [exp['offsetX']['value'], exp['offsetY']['value'], exp['blur']['value'], exp['spread']['value']]
            m_col = re.search(r'rgba?\([^)]*\)', got)
            rest = re.sub(r'rgba?\([^)]*\)', '', got).split()
            try:
                cnums = [float(t.replace('px', '')) for t in rest]
                cnums += [0.0] * (4 - len(cnums))
                cs = parse_css_color(m_col.group(0)) if m_col else None
                ok = cnums == [float(x) for x in nums] and cs is not None and cs[:3] == dt_col[:3] and abs(cs[3] - dt_col[3]) < 0.005
            except ValueError:
                ok = False
            dts = '%s %s' % (' '.join('%gpx' % x for x in nums), fmt_rgba(dt_col))
            css_s = got
        else:
            ok, dts, css_s = False, '?', got
        matched += 1
        if not ok:
            mism.append((label, path, css, dts, css_s))
    # CSS vars (any selector) not mapped from DTCG
    return {
        'label': label, 'compared': matched, 'mismatch': mism, 'missing': missing,
        'unmapped': unmapped, 'vars': vars_,
    }


T1 = {}


# ---------------------------------------------------------------- Task 1
def task1():
    rules = parse_css(os.path.join(PREV, 'tokens.css'))
    all_css_names = set()
    for _, _, decls in rules:
        for prop, _v in decls:
            if prop.startswith('--'):
                all_css_names.add(prop)
    lines = ['# Task 1: DTCG <-> tokens.css comparison', '']
    summary, all_mism, all_missing, dtcg_unexp = [], [], [], {}
    all_mapped = set()
    res_all = {}
    errors = []
    for label, mode, product, density, supported in COMBOS:
        tree = build(mode, product, density)
        resolved, errs = resolve_tree(tree)
        res_all[label] = resolved
        for e in errs:
            errors.append((label, e[0], e[1]))
        r = compare_combo(label, mode, product, density, resolved, rules)
        for path, css, kind, exp, extra in expected_items(resolved)[0]:
            all_mapped.add(css)
        for path, reason in r['unmapped']:
            dtcg_unexp.setdefault(path, reason)
        summary.append((label, len(resolved), r['compared'], len(r['mismatch']), len(r['missing']), len(errs)))
        all_mism += r['mismatch']
        all_missing += [(label,) + m for m in r['missing']]
    lines.append('## Resolution summary (per combo)')
    lines.append('| combo | tokens resolved | compared to CSS | mismatches | DTCG->CSS var not defined | unresolved/cycle |')
    lines.append('|---|---|---|---|---|---|')
    for s in summary:
        lines.append('| %s | %d | %d | %d | %d | %d |' % s)
    lines.append('')
    lines.append('## Unresolved aliases / cycles: %d' % len(errors))
    for e in errors:
        lines.append('- %s | %s | %s' % e)
    lines.append('')
    # mismatch table (dedupe identical path/value across combos)
    lines.append('## Mismatches (DTCG vs CSS)')
    lines.append('| combo | path | CSS var | DTCG | CSS |')
    lines.append('|---|---|---|---|---|')
    seen = set()
    for m in all_mism:
        key = (m[1], m[2], m[3], m[4])
        lines.append('| %s | %s | %s | %s | %s |' % m)
    if not all_mism:
        lines.append('| (none) | | | | |')
    lines.append('')
    lines.append('## DTCG tokens whose CSS var is missing (per combo)')
    for m in all_missing:
        lines.append('- %s | %s | %s' % (m[0], m[1], m[2]))
    if not all_missing:
        lines.append('- (none)')
    lines.append('')
    # CSS vars without DTCG counterpart
    # typography weight/tracking are mapped by rule (TASK1b checks values)
    for role in ROLES:
        all_mapped.add('--type-%s-weight' % role)
        all_mapped.add('--type-%s-tracking' % role)
    css_only = sorted(n for n in all_css_names if n not in all_mapped)
    lines.append('## CSS variables with no DTCG counterpart')
    for n in css_only:
        lines.append('- %s' % n)
    if not css_only:
        lines.append('- (none)')
    lines.append('')
    lines.append('## DTCG tokens with no CSS counterpart (reason)')
    for p in sorted(dtcg_unexp):
        lines.append('- %s : %s' % (p, dtcg_unexp[p]))
    lines.append('')
    # radius/space check against foundation (explicit)
    fnd, _ = resolve_tree(load('foundation.tokens.json'))
    lines.append('## Foundation radius/space vs :root (direct check)')
    rules_root = css_vars_for(rules, {})
    for p in sorted(fnd):
        if p.split('.')[0] in ('space', 'radius'):
            css, _ = map_token(p)
            got = rules_root.get(css)
            exp = fnd[p]['value']
            ok = got is not None and re.fullmatch(r'(-?[\d.]+)px', got) and abs(float(got[:-2]) - exp) < 1e-9
            lines.append('- %s %gpx vs %s=%s : %s' % (p, exp, css, got, 'OK' if ok else 'MISMATCH'))
    out_path = os.path.join(OUT, 'token-compare.md')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines) + '\n')
    # neutral status aliases: raw DTCG value must be the alias, and must resolve to the CSS var value
    alias_ok, alias_lines = True, ['', '## color.status.neutral alias check', '']
    for mode, want in (('light', ('{color.text.secondary}', '{color.surface.control}')),
                       ('dark', ('{color.text.secondary}', '{color.surface.control}'))):
        raw = load('semantic.%s.tokens.json' % mode)
        fg_raw = raw['color']['status']['neutral']['fg']['$value']
        bg_raw = raw['color']['status']['neutral']['bg']['$value']
        ok_raw = (fg_raw, bg_raw) == want
        alias_ok &= ok_raw
        alias_lines.append('- %s raw: fg=%s bg=%s : %s' % (mode, fg_raw, bg_raw, 'OK' if ok_raw else 'MISMATCH'))
    for label, mode, product, density, supported in COMBOS:
        rs = res_all[label]
        attrs = {'data-product': product, 'data-mode': mode, 'data-density': density}
        vars_ = css_vars_for(rules, attrs)
        for leaf, cssn in (('fg', '--color-status-neutral-fg'), ('bg', '--color-status-neutral-bg')):
            tgt = 'color.text.secondary' if leaf == 'fg' else 'color.surface.control'
            dv = rs.get('color.status.neutral.' + leaf)
            cv = css_resolve(vars_.get(cssn, ''), vars_)
            tv = rs.get(tgt)
            ok = dv is not None and tv is not None and dv == tv and cv != ''
            alias_ok &= bool(ok)
            alias_lines.append('- %s %s: resolved=%s target(%s)=%s css=%s : %s' % (
                label, leaf, dv, tgt, tv, cv, 'OK' if ok else 'MISMATCH'))
    alias_lines.append('- alias result: %s' % ('PASS' if alias_ok else 'FAIL'))
    with open(out_path, 'a', encoding='utf-8') as f:
        f.write('\n'.join(alias_lines) + '\n')
    print('TASK1 neutral alias check:', 'PASS' if alias_ok else 'FAIL', '(%d lines)' % len(alias_lines))
    print('TASK1 combos:', [(s[0], s[2], s[3], s[4], s[5]) for s in summary])
    print('TASK1 resolution errors:', len(errors))
    for m in all_mism:
        print('TASK1 MISMATCH', m)
    print('TASK1 DTCG->CSS missing:', len(all_missing))
    print('TASK1 CSS-only vars:', css_only)
    print('TASK1 DTCG no-CSS count:', len(dtcg_unexp))
    print('TASK1 written', os.path.relpath(out_path, ROOT))
    T1.update(errors=errors, mism=all_mism, missing=all_missing, alias_ok=alias_ok, css_only=css_only)
    return res_all


# ---------------------------------------------------------------- Task 2
CONTRAST_PAIRS = []
TEXT = 4.5
NONTEXT = 3.0
for t in ['text.strong', 'text.body', 'text.secondary', 'text.tertiary']:
    for s in ['bg.page', 'surface.card', 'surface.inset']:
        CONTRAST_PAIRS.append((t, s, TEXT, 'text'))
for st in ['success', 'warning', 'danger', 'conflict', 'info', 'neutral']:
    CONTRAST_PAIRS.append(('status.%s.fg' % st, 'status.%s.bg' % st, TEXT, 'text'))
for st in ['success', 'warning', 'danger', 'conflict', 'info', 'neutral']:
    CONTRAST_PAIRS.append(('status.%s.fg' % st, 'surface.card', TEXT, 'text'))
CONTRAST_PAIRS += [
    ('brand.deep', 'brand.subtle', TEXT, 'text'),
    ('brand.strong', 'brand.subtle', TEXT, 'text'),
    ('brand.deep', 'surface.card', TEXT, 'text'),
    ('brand.on-strong', 'brand.strong', TEXT, 'text'),
    ('status.danger.on-solid', 'status.danger.solid', TEXT, 'text'),
    ('text.body', 'surface.control', TEXT, 'text'),
    ('line.control', 'surface.card', NONTEXT, 'non-text'),
    ('line.control', 'bg.page', NONTEXT, 'non-text'),
    ('focus', 'bg.page', NONTEXT, 'non-text'),
    ('focus', 'surface.card', NONTEXT, 'non-text'),
    ('focus', 'brand.subtle', NONTEXT, 'non-text'),
    ('brand.strong', 'surface.card', NONTEXT, 'non-text'),
]
# 작업 바탕(color.bg.work): 글자 7쌍은 4.5:1, 입력칸 선과 focus는 3:1. 구분선(line.divider)은 대비 쌍이 아니라 여백과 함께 사람이 판단한다(docs/02 §4).
CONTRAST_PAIRS += [(t, 'bg.work', TEXT, 'text') for t in ['text.strong', 'text.body', 'text.secondary', 'text.tertiary', 'brand.deep', 'brand.strong', 'status.danger.fg']]
CONTRAST_PAIRS += [('line.control', 'bg.work', NONTEXT, 'non-text'), ('focus', 'bg.work', NONTEXT, 'non-text')]
# 브랜드 글자·초점의 나머지 면(v1.3.0): bg.page·inset 위의 브랜드 글자와 inset 위 focus. 제품 값은 이 쌍을 이미 통과한다(Carelog 옅은 면 4.46 known gap은 기존 항목).
CONTRAST_PAIRS += [('brand.deep', 'bg.page', TEXT, 'text'), ('brand.strong', 'bg.page', TEXT, 'text'), ('brand.deep', 'surface.inset', TEXT, 'text'), ('brand.strong', 'surface.inset', TEXT, 'text'), ('focus', 'surface.inset', NONTEXT, 'non-text')]


def color_of(resolved, short):
    path = 'color.' + short
    if path not in resolved:
        return None
    return dtcg_rgba(resolved[path])[:3]


CONTRAST_EXC_PATH = os.path.join(OUT, 'contrast-exceptions.json')


def load_contrast_exceptions():
    # 파일이 없으면 예외 0건으로 본다(그러면 후보 토큰 실패가 FAIL로 남아 조용히 통과하지 않는다).
    # 파일이 있는데 읽을 수 없으면 예외를 던져 ERROR가 된다.
    if not os.path.exists(CONTRAST_EXC_PATH):
        return []
    with open(CONTRAST_EXC_PATH, encoding='utf-8') as f:
        return json.load(f).get('exceptions', [])


def task2(res_all):
    rows = []
    fails = []
    hexes = {}
    header = ['pair (fg on bg)', 'req'] + [c[0] for c in COMBOS]
    for fg, bg, req, kind in CONTRAST_PAIRS:
        row = ['`%s` on `%s`' % (fg, bg), '%g:1' % req]
        for label, *_ in COMBOS:
            rs = res_all[label]
            a, b = color_of(rs, fg), color_of(rs, bg)
            if a is None or b is None:
                row.append('UNRESOLVED')
                fails.append((label, fg, bg, 'UNRESOLVED'))
                continue
            ratio = contrast(a, b)
            ok = ratio >= req
            row.append('%.2f %s' % (ratio, 'PASS' if ok else 'FAIL'))
            if not ok:
                fails.append((label, fg, bg, '%.2f < %g' % (ratio, req)))
                hexes[(label, fg, bg)] = ('#%02x%02x%02x' % a, '#%02x%02x%02x' % b)
        rows.append(row)

    # 지문 예외: combo·fg·bg·fg_hex·bg_hex가 모두 같은 실패만 known gap(WARN)으로 낮춘다.
    # 값이 하나라도 바뀌면 불일치 -> FAIL. 어떤 실패와도 맞지 않는 항목(stale 포함)은 FAIL.
    exc = load_contrast_exceptions()
    used = set()
    real, known = [], []
    for f in fails:
        label, fg, bg, detail = f
        key = (label, fg, bg)
        hit = None
        if key in hexes:
            fh, bh = hexes[key]
            for i, e in enumerate(exc):
                if (e.get('combo'), e.get('fg'), e.get('bg'), e.get('fg_hex'), e.get('bg_hex')) == (label, fg, bg, fh, bh):
                    hit = i
                    break
        if hit is None:
            real.append(f)
        else:
            used.add(hit)
            known.append((f, exc[hit].get('reason', '')))
    stale = [e for i, e in enumerate(exc) if i not in used]

    lines = ['# Task 2: WCAG contrast matrix (DTCG resolved values)', '',
             'Text pairs need 4.5:1, non-text pairs need 3:1 (WCAG 1.4.3 / 1.4.11). Ratio computed from sRGB relative luminance of the resolved hex values.',
             'Combos: finance/light/comfortable, finance/dark/comfortable, carelog-b/light/compact, carelog-b/dark/compact, and carelog-a light/dark (compact, comparison only).',
             'Known candidate gaps (verification/contrast-exceptions.json) keep the true ratio and FAIL marker here; the gate reports them as WARN, not PASS.', '']
    lines.append('| ' + ' | '.join(header) + ' |')
    lines.append('|' + '---|' * len(header))
    for r in rows:
        lines.append('| ' + ' | '.join(r) + ' |')
    lines.append('')
    lines.append('## Resolved hex per combo')
    lines.append('| token | ' + ' | '.join(c[0] for c in COMBOS) + ' |')
    lines.append('|' + '---|' * (len(COMBOS) + 1))
    toks = ['bg.page', 'surface.card', 'surface.inset', 'surface.control', 'text.strong', 'text.body', 'text.secondary',
            'text.tertiary', 'line.control', 'brand.strong', 'brand.deep', 'brand.subtle', 'brand.on-strong',
            'status.danger.solid', 'status.danger.on-solid', 'status.success.fg', 'status.success.bg', 'status.warning.fg',
            'status.warning.bg', 'status.danger.fg', 'status.danger.bg', 'status.conflict.fg', 'status.conflict.bg',
            'status.info.fg', 'status.info.bg', 'status.neutral.fg', 'status.neutral.bg']
    for t in toks:
        cells = []
        for label, *_ in COMBOS:
            c = color_of(res_all[label], t)
            cells.append('#%02x%02x%02x' % c if c else 'UNRESOLVED')
        lines.append('| %s | %s |' % (t, ' | '.join(cells)))
    lines.append('')
    known_keys = {f[:3] for f, _ in known}
    lines.append('## FAIL list (%d; 후보 토큰 known gap %d)' % (len(fails), len(known)))
    for f in fails:
        note = ' (known candidate gap: 후보 토큰, Jira RPL-463)' if f[:3] in known_keys else ''
        lines.append('- %s : `%s` on `%s` = %s%s' % (f + (note,)))
    with open(os.path.join(OUT, 'contrast-matrix.md'), 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(lines) + '\n')
    print('TASK2 pairs: %d x %d combos = %d checks; FAIL count = %d (real %d, known gap %d, stale/unmatched exception %d)' % (
        len(CONTRAST_PAIRS), len(COMBOS), len(CONTRAST_PAIRS) * len(COMBOS), len(fails), len(real), len(known), len(stale)))
    for f in real:
        print('TASK2 FAIL', f)
    for f, reason in known:
        print('TASK2 KNOWN_GAP', f, '| exception:', reason)
    for e in stale:
        print('TASK2 STALE_EXCEPTION', e)
    return real, known, stale


# ---------------------------------------------------------------- Task 3
def strip_var(line):
    # remove var(...) (one nesting level) so literals inside var() are not counted
    prev = None
    while prev != line:
        prev = line
        line = re.sub(r'var\((?:[^()]|\([^()]*\))*\)', lambda m: ' ' * len(m.group(0)), line)
    return line


LIT_PX = re.compile(r'(?<![\w.#-])(-?\d*\.?\d+)px\b')
LIT_HEX = re.compile(r'#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b')
LIT_FN = re.compile(r'\b(rgba?|hsla?)\(')


def load_exceptions():
    with open(os.path.join(OUT, 'literal-exceptions.json'), encoding='utf-8') as f:
        return json.load(f)


def _where_ok(entry_where, where):
    return entry_where in ('any', where)


def _entry_matches(e, where, selector, value):
    if not _where_ok(e.get('where', 'any'), where):
        return False
    if 'value' in e and e['value'] != value:
        return False
    if 'pattern' in e and not re.search(e['pattern'], value):
        return False
    if e.get('selector') and not re.search(e['selector'], selector or ''):
        return False
    return True


def classify_literal(exc, where, selector, value):
    """-> 'EXCEPTION' | 'KNOWN_DEBT' | 'UNLISTED'"""
    for e in exc.get('exceptions', []):
        if _entry_matches(e, where, selector, value):
            return 'EXCEPTION', e.get('reason', '')
    for e in exc.get('known_debt', []):
        if _entry_matches(e, where, selector, value):
            return 'KNOWN_DEBT', e.get('reason', '')
    return 'UNLISTED', ''


def scan_block(text, first_line, label, where):
    text = re.sub(r'/\*.*?\*/', lambda m: re.sub(r'[^\n]', ' ', m.group(0)), text, flags=re.S)
    out = []
    selector = ''
    for i, raw in enumerate(text.split('\n')):
        ln = first_line + i
        if '{' in raw:
            selector = raw.split('{')[0].strip()
        s = strip_var(raw)
        for rx, kind in ((LIT_PX, 'px'), (LIT_HEX, 'hex'), (LIT_FN, 'fn')):
            for m in rx.finditer(s):
                val = m.group(0) if kind != 'fn' else m.group(0) + '...)'
                out.append((label, ln, val, where, selector, raw.strip()[:110]))
    return out


def scan_style_attrs(text, label):
    out = []
    for m in re.finditer(r'style="([^"]*)"', text):
        ln = text[:m.start()].count('\n') + 1
        decl = strip_var(m.group(1))
        for rx, kind in ((LIT_PX, 'px'), (LIT_HEX, 'hex'), (LIT_FN, 'fn')):
            for x in rx.finditer(decl):
                val = x.group(0) if kind != 'fn' else x.group(0) + '...)'
                out.append((label, ln, val, 'screens:style-attr', '', m.group(1)[:110]))
    return out


def task3():
    exc = load_exceptions()
    results = []
    ds_text = open(os.path.join(PREV, 'ds.css'), encoding='utf-8').read()
    results += scan_block(ds_text, 1, 'ds.css', 'ds.css')
    screen_summary = []
    for p in sorted(glob.glob(os.path.join(PREV, 'screens', '*.html'))):
        text = open(p, encoding='utf-8').read()
        name = os.path.basename(p)
        n_before = len(results)
        for m in re.finditer(r'<style[^>]*>(.*?)</style>', text, flags=re.S):
            first = text[:m.start(1)].count('\n') + 1
            results += scan_block(m.group(1), first, name + ' <style>', 'screens:style-block')
        results += scan_style_attrs(text, name)
        screen_summary.append((name, len(results) - n_before))
    classified = []
    for r in results:
        c, why = classify_literal(exc, r[3], r[4], r[2])
        classified.append(r + (c, why))
    cnt = {'EXCEPTION': 0, 'KNOWN_DEBT': 0, 'UNLISTED': 0}
    for r in classified:
        cnt[r[6]] += 1
    lines = ['# Task 3: literal px/hex/rgba in ds.css, screen inline <style> blocks and style="..." attributes', '',
             'Each literal is matched against verification/literal-exceptions.json (docs/04-guidelines.md 5 exception table).',
             'EXCEPTION = listed; KNOWN_DEBT = WARN (non-blocking); UNLISTED = FAIL.', '',
             '- total %d; EXCEPTION %d; KNOWN_DEBT %d; UNLISTED %d' % (len(classified), cnt['EXCEPTION'], cnt['KNOWN_DEBT'], cnt['UNLISTED']),
             '', '## Per screen (literal occurrences: style blocks + style attributes)']
    for n, c in screen_summary:
        lines.append('- %s : %d' % (n, c))
    lines += ['', '## Occurrences (file:line | literal | class | source)']
    for r in classified:
        lines.append('- %s:%d | `%s` | %s | `%s`' % (r[0], r[1], r[2], r[6], r[5]))
    with open(os.path.join(OUT, 'literal-values.md'), 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(lines) + '\n')
    print('TASK3 literals: total %d EXCEPTION %d KNOWN_DEBT %d UNLISTED %d' % (len(classified), cnt['EXCEPTION'], cnt['KNOWN_DEBT'], cnt['UNLISTED']))
    print('TASK3 written', os.path.relpath(os.path.join(OUT, 'literal-values.md'), ROOT))
    return classified


# ---------------------------------------------------------------- Task 4
FORBIDDEN = [
    ('Ask', re.compile(r'\bAsk\b')),
    ('ask (ci)', re.compile(r'\bask\b', re.I)),
    ('AI 질문', re.compile(r'AI 질문')),
    ('분석 시작', re.compile(r'분석 시작')),
    ('Snapshot', re.compile(r'Snapshot', re.I)),
    ('스냅샷', re.compile(r'스냅샷')),
]


def strip_anno(t):
    # review annotations (.anno) are not product UI: blank them (keep newlines) before UI-copy checks
    return re.sub(r'<span class="anno">.*?</span>', lambda m: re.sub(r'[^\n]', ' ', m.group(0)), t, flags=re.S)


def visible_lines(text):
    t = re.sub(r'<style[^>]*>.*?</style>', lambda m: re.sub(r'[^\n]', ' ', m.group(0)), text, flags=re.S)
    t = re.sub(r'<script[^>]*>.*?</script>', lambda m: re.sub(r'[^\n]', ' ', m.group(0)), t, flags=re.S)
    t = re.sub(r'<!--.*?-->', lambda m: re.sub(r'[^\n]', ' ', m.group(0)), t, flags=re.S)
    t = strip_anno(t)
    return t


def task4():
    files = sorted(glob.glob(os.path.join(PREV, 'screens', '*.html')) + glob.glob(os.path.join(PREV, 'candidates', '*.html')))
    hits_vis, hits_raw = [], []
    for p in files:
        text = open(p, encoding='utf-8').read()
        vis = visible_lines(text).split('\n')
        raw = text.split('\n')
        rel = os.path.relpath(p, ROOT)
        for i, line in enumerate(raw, 1):
            for name, rx in FORBIDDEN:
                if rx.search(line):
                    hits_raw.append((rel, i, name, line.strip()[:120]))
        for i, line in enumerate(vis, 1):
            for name, rx in FORBIDDEN:
                for m in rx.finditer(line):
                    # visible text: strip tags from the matched line for display
                    txt = re.sub(r'<[^>]+>', ' ', line).strip()
                    hits_vis.append((rel, i, name, txt[:120]))
    lines = ['# Task 4: forbidden visible words', '', 'Files: preview/screens/*.html and preview/candidates/*.html', '',
             '## Hits in visible text (tags, style and script removed): %d' % len(hits_vis)]
    for h in hits_vis:
        lines.append('- %s:%d | %s | %s' % h)
    lines += ['', '## All raw hits (including attributes, class names, CSS, comments): %d' % len(hits_raw)]
    for h in hits_raw:
        lines.append('- %s:%d | %s | %s' % h)
    with open(os.path.join(OUT, 'forbidden-words.md'), 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(lines) + '\n')
    print('TASK4 files scanned:', len(files))
    print('TASK4 visible hits:', len(hits_vis))
    for h in hits_vis:
        print('  VIS', h)
    print('TASK4 raw hits:', len(hits_raw))
    for h in hits_raw[:60]:
        print('  RAW', h)
    return hits_vis


# ---------------------------------------------------------------- Task 4b (contract strings, updated)
def _read(name):
    return open(os.path.join(PREV, 'screens', name), encoding='utf-8').read()


SECTION_RX = re.compile(r'<section class="section">.*?</section>', re.S)


def contract_rows():
    rows = []  # (contract, file, PASS/FAIL, note)
    # 복기 section: "복기하기" button must precede the timeline / empty text in DOM order (R3). Desktop reference files excluded.
    for nm in ['fin-journal-d-light', 'fin-journal-d-dark', 'fin-journal-d-empty-light', 'fin-journal-d-empty-dark']:
        name = nm + '.html'
        p = os.path.join(PREV, 'screens', name)
        if not os.path.exists(p):
            rows.append(('fin-journal-d: retro entry', name, 'FAIL', 'required file missing'))
            continue
        t = open(p, encoding='utf-8').read()
        seg_start = t.find('>복기</h2>')
        seg_end = t.find('</section>', seg_start) if seg_start >= 0 else -1
        seg = t[seg_start:seg_end] if seg_start >= 0 else ''
        i_btn = seg.find('복기하기')
        if 'empty' in name:
            ok = seg_start >= 0 and 0 <= i_btn and seg.find('class="timeline"') < 0 and seg.count('class="card') == 1
            rows.append(('fin-journal-d-empty: 진입점이 섹션 첫 카드 안(빈 상태 문장 다음), 타임라인 없음', name,
                         'PASS' if ok else 'FAIL', 'btn@%d cards=%d' % (i_btn, seg.count('class="card'))))
            ok2 = '아직 복기하지 않았어요' in t and 0 <= t.find('아직 복기하지 않았어요') < t.find('복기하기', t.find('아직 복기하지 않았어요'))
            rows.append(('fin-journal-d-empty: "아직 복기하지 않았어요" 다음에 복기하기', name, 'PASS' if ok2 else 'FAIL', ''))
        else:
            i_body = seg.find('class="timeline"')
            ok = seg_start >= 0 and i_btn >= 0 and i_body >= 0 and i_btn < i_body
            rows.append(('fin-journal-d: 복기하기가 복기 목록(타임라인)보다 위', name,
                         'PASS' if ok else 'FAIL', 'btn@%d timeline@%d' % (i_btn, i_body)))
    # rc2 copy contract, fin-result-d*
    for nm in ['fin-result-d-light', 'fin-result-d-dark', 'fin-result-d6-light', 'fin-result-d6q-light']:
        name = nm + '.html'
        p = os.path.join(PREV, 'screens', name)
        if not os.path.exists(p):
            rows.append(('fin-result-d: required file', name, 'FAIL', 'required file missing'))
            continue
        t = strip_anno(open(p, encoding='utf-8').read())
        for needle in ('함께 남기기', '판단 기록 남기기', '학습 노트로 남기기', '학습 노트', '검토 전체는 기록에 남지 않아요',
                       '검토 맥락도 판단 기록에 함께 남기기', '검토 맥락을 판단 기록에 함께 남겨야 사실을 고를 수 있어요.'):
            rows.append(('fin-result-d: contains "%s"' % needle, name, 'PASS' if needle in t else 'FAIL', ''))
        rows.append(('fin-result-d: does NOT contain "남김"', name, 'PASS' if t.count('남김') == 0 else 'FAIL', 'count=%d' % t.count('남김')))
        secs = SECTION_RX.findall(t)
        note_secs = [x for x in secs if '학습 노트로 남기기' in x]
        if len(note_secs) != 1:
            rows.append(('fin-result-d: 학습 노트 section 1개', name, 'FAIL', 'sections=%d' % len(note_secs)))
        else:
            sec = note_secs[0]
            bad = ('id="ctx"' in sec) or ('role="checkbox"' in sec) or ('select-chip' in sec)
            rows.append(('fin-result-d: #ctx 체크박스와 .select-chip이 "학습 노트로 남기기" 섹션 밖', name,
                         'FAIL' if bad else 'PASS', ''))
    # terminology over every screen: old words 0 (screen present or not is checked elsewhere)
    old = ('학습 기록', '판단 기록 쓰기', '학습 기록 쓰기')
    counts = {w: 0 for w in old}
    for p in sorted(glob.glob(os.path.join(PREV, 'screens', '*.html'))):
        t = open(p, encoding='utf-8').read()
        for w in old:
            counts[w] += t.count(w)
    for w in old:
        rows.append(('all screens: "%s" 0 occurrences' % w, 'preview/screens/*.html', 'PASS' if counts[w] == 0 else 'FAIL', 'count=%d' % counts[w]))
    # presence of rc2 canon words somewhere on the screens
    alltext = ''
    for p in sorted(glob.glob(os.path.join(PREV, 'screens', '*.html'))):
        alltext += strip_anno(open(p, encoding='utf-8').read())
    for w in ('학습 노트', '판단 기록 남기기', '학습 노트로 남기기'):
        rows.append(('all screens: contains "%s"' % w, 'preview/screens/*.html', 'PASS' if w in alltext else 'FAIL', ''))
    return rows


def contract():
    rows = contract_rows()
    lines = ['# Contract strings (정적, rc2)', '',
             '- 구분: 정적 (raw text over preview/screens/*.html; .anno review annotations ignored; inline script included, not rendered)',
             '- 자체 검증 (same session, not independent review).',
             '- fin-journal-d-* = fin-journal-d-{light,dark}, fin-journal-d-empty-{light,dark}; fin-result-d* = d-{light,dark}, d6-light, d6q-light. Desktop reference files are excluded.',
             '', '| contract | file | result | note |', '|---|---|---|---|']
    for r in rows:
        lines.append('| %s | %s | %s | %s |' % r)
    npass = sum(1 for r in rows if r[2] == 'PASS')
    lines += ['', 'Tally: PASS %d / %d, FAIL %d' % (npass, len(rows), len(rows) - npass)]
    with open(os.path.join(OUT, 'contract-strings.md'), 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(lines) + '\n')
    print('CONTRACT tally: PASS %d / %d' % (npass, len(rows)))
    for r in rows:
        if r[2] != 'PASS':
            print('CONTRACT FAIL', r)
    return rows


# ---------------------------------------------------------------- Task 1b (added)
# fontWeight + letterSpacing per typography role vs --type-<role>-weight / -tracking.
ROLES = ['page-title', 'section-title', 'content-title', 'key-value', 'body', 'reading',
         'supporting', 'meta', 'label']


def task1b(res_all):
    rules = parse_css(os.path.join(PREV, 'tokens.css'))
    lines = ['', '## Typography weight / tracking (added: 9 roles x 6 combos)', '',
             '| combo | role | fontWeight DTCG | --type-*-weight | letterSpacing DTCG | --type-*-tracking | result |',
             '|---|---|---|---|---|---|---|']
    n_checks, fails = 0, []
    for label, mode, product, density, supported in COMBOS:
        attrs = {'data-product': product, 'data-mode': mode, 'data-density': density}
        vars_ = css_vars_for(rules, attrs)
        rs = res_all[label]
        for role in ROLES:
            base = 'typography.%s' % role  # resolved leaf: dict with fontWeight/letterSpacing
            node = rs.get(base)
            if not isinstance(node, dict) or 'fontWeight' not in node or 'letterSpacing' not in node:
                fails.append((label, role, 'DTCG role missing'))
                lines.append('| %s | %s | MISSING | | | | FAIL |' % (label, role))
                continue
            fw = node['fontWeight']
            ls = node['letterSpacing']
            n_checks += 2
            css_w = css_resolve(vars_.get('--type-%s-weight' % role, ''), vars_)
            css_t = css_resolve(vars_.get('--type-%s-tracking' % role, ''), vars_)
            ok_w = css_w.strip().isdigit() and int(css_w) == int(fw) if isinstance(fw, int) else False
            m = re.fullmatch(r'(-?[\d.]+)px', css_t.strip())
            ok_t = (isinstance(ls, dict) and ls.get('unit') == 'px' and m is not None
                    and abs(float(m.group(1)) - float(ls['value'])) < 1e-9)
            res = 'PASS' if (ok_w and ok_t) else 'FAIL'
            if res == 'FAIL':
                fails.append((label, role, 'w=%s/%s t=%s/%s' % (fw, css_w, ls, css_t)))
            lines.append('| %s | %s | %s | %s | %s %s | %s | %s |' % (
                label, role, fw, css_w, ls.get('value') if isinstance(ls, dict) else ls,
                ls.get('unit') if isinstance(ls, dict) else '', css_t, res))
    # em-unit scan over raw tokens/*.json (letterSpacing must be px)
    em_hits = []
    counter = {'letter': 0}
    for p in sorted(glob.glob(os.path.join(TOK, '*.json'))):
        data = json.load(open(p, encoding='utf-8'))
        def walk(node, path):
            if isinstance(node, dict):
                for k, v in node.items():
                    if k == 'letterSpacing':
                        counter['letter'] += 1
                        val = v.get('$value', v) if isinstance(v, dict) else v
                        if isinstance(val, dict):
                            if val.get('unit') != 'px':
                                em_hits.append((os.path.basename(p), path, json.dumps(val)))
                        elif isinstance(val, str) and re.search(r'\bem\b', val):
                            em_hits.append((os.path.basename(p), path, val))
                    walk(v, path + '/' + k)
        walk(data, '')
    letter_count = counter['letter']
    lines += ['', '### letterSpacing unit scan (tokens/*.json)',
              '- letterSpacing nodes scanned: %d' % letter_count,
              '- non-px / em occurrences: %d' % len(em_hits)]
    for h in em_hits:
        lines.append('  - %s %s %s' % h)
    with open(os.path.join(OUT, 'token-compare.md'), 'a', encoding='utf-8') as f:
        f.write('\n'.join(lines) + '\n')
    print('TASK1b weight/tracking checks: %d; FAIL: %d' % (n_checks, len(fails)))
    for f in fails:
        print('TASK1b FAIL', f)
    print('TASK1b letterSpacing nodes: %d; em/non-px hits: %d' % (letter_count, len(em_hits)))
    for h in em_hits:
        print('TASK1b EM', h)
    return fails, em_hits


def _strip_description(o):
    if isinstance(o, dict):
        return {k: _strip_description(v) for k, v in o.items() if k != '$description'}
    if isinstance(o, list):
        return [_strip_description(x) for x in o]
    return o


def _value_fingerprint(path):
    data = json.load(open(path, encoding='utf-8'))
    return hashlib.sha256(json.dumps(_strip_description(data), sort_keys=True, ensure_ascii=False).encode()).hexdigest()


# v1.0.0 동결 기준선 대조에서 "v1.1 추가분"으로 뺄 수 있는 경로. 코드에 고정한다(baseline JSON으로 넓힐 수 없다).
V1_1_ALLOWED_STRIP = {
    'tokens/foundation.tokens.json': ('motion', 'palette.gray-dark.350'),
    'tokens/semantic.light.tokens.json': ('color.decor.sheet.back', 'color.decor.sheet.mid', 'color.decor.sheet.front', 'color.bg.work'),
    'tokens/semantic.dark.tokens.json': ('color.decor.sheet.back', 'color.decor.sheet.mid', 'color.decor.sheet.front', 'color.bg.work'),
}


def _path_get(data, dotted):
    node = data
    for k in dotted.split('.'):
        if not isinstance(node, dict) or k not in node:
            return None
        node = node[k]
    return node


def _strip_paths(data, paths):
    """paths를 지우고, 지워서 비게 된 부모 dict도 지운다(v1.0.0에는 그 부모가 없었다)."""
    for dotted in paths:
        keys = dotted.split('.')
        chain = [data]
        for k in keys[:-1]:
            nxt = chain[-1].get(k) if isinstance(chain[-1], dict) else None
            if not isinstance(nxt, dict):
                break
            chain.append(nxt)
        else:
            chain[-1].pop(keys[-1], None)
            for i in range(len(chain) - 1, 0, -1):
                if not chain[i]:
                    chain[i - 1].pop(keys[i - 1], None)
    return data


def check_tokens_hash():
    """v1.0.0: tokens/* must match verification/tokens-baseline.json (byte sha256), and each token file's
    value fingerprint ($description removed) must equal the recorded one, which equals rc1/rc2 values.
    The baseline is a committed file, not MANIFEST.sha256, so regenerating the manifest cannot hide a change."""
    base = os.path.join(ROOT, 'verification', 'tokens-baseline.json')
    if not os.path.exists(base):
        rec('tokens.baseline', 'MISSING', 'verification/tokens-baseline.json not found')
        return
    want = json.load(open(base, encoding='utf-8')).get('files', {})
    if not want:
        rec('tokens.baseline', 'MISSING', 'no files in tokens-baseline.json')
        return
    for rel, w in sorted(want.items()):
        p = os.path.join(ROOT, rel)
        if not os.path.exists(p):
            rec('tokens.sha256 ' + rel, 'MISSING', 'file not found')
            continue
        got = hashlib.sha256(open(p, 'rb').read()).hexdigest()
        rec('tokens.sha256 ' + rel, 'PASS' if got == w['sha256'] else 'FAIL', '' if got == w['sha256'] else 'got %s want %s' % (got[:12], w['sha256'][:12]))
        if 'value_fingerprint' in w:
            fp = _value_fingerprint(p)
            rec('tokens.values ' + rel, 'PASS' if fp == w['value_fingerprint'] else 'FAIL', '' if fp == w['value_fingerprint'] else 'token values changed')
        if 'v1_0_0_value_fingerprint' in w:
            # v1.0.0 기준선 검사: 최상위 motion 그룹(v1.1 추가분)을 뺀 값이 v1.0.0 지문과 같아야 한다.
            # v1.1.0 sha/지문을 같이 고쳐도 이 검사가 기존 non-motion 토큰 변경을 잡는다.
            with open(p, encoding='utf-8') as fh:
                data = json.load(fh)
            # 제외 경로는 코드 상수(V1_1_ALLOWED_STRIP)만 쓴다. baseline의 v1_0_0_strip은 이 허용 목록의 부분집합이고
            # 토큰 파일에 실제로 있는 경로일 때만 인정한다(strip 목록을 넓혀 기존 값 변경을 가리는 우회 차단, RPL-498).
            allowed = V1_1_ALLOWED_STRIP.get(rel, ())
            declared = w.get('v1_0_0_strip', [])
            bad = [x for x in declared if x not in allowed]
            missing = [x for x in declared if x in allowed and _path_get(data, x) is None]
            rec('tokens.v1_0_0_strip allowlist ' + rel, 'FAIL' if (bad or missing) else 'PASS',
                '' if not (bad or missing) else 'not allowed: %s; not in token file: %s' % (bad, missing))
            data = _strip_paths(data, allowed)
            fp_v1 = hashlib.sha256(json.dumps(_strip_description(data), sort_keys=True, ensure_ascii=False).encode()).hexdigest()
            ok = fp_v1 == w['v1_0_0_value_fingerprint']
            rec('tokens.v1_0_0 non-motion values ' + rel, 'PASS' if ok else 'FAIL',
                '' if ok else 'non-motion token values differ from v1.0.0 baseline (got %s want %s)' % (fp_v1[:12], w['v1_0_0_value_fingerprint'][:12]))
    for p in sorted(glob.glob(os.path.join(TOK, '*'))):
        rel = 'tokens/' + os.path.basename(p)
        if rel not in want:
            rec('tokens.sha256 ' + rel, 'FAIL', 'file not listed in tokens-baseline.json (extra file)')


def check_screens_present():
    for n in EXPECTED_SCREENS:
        ok = os.path.exists(os.path.join(PREV, 'screens', n + '.html'))
        rec('screen present ' + n, 'PASS' if ok else 'FAIL', '' if ok else 'required screen file missing')


def check_desktop_1440():
    # 넓은 화면 게이트 증거(R5, docs/rules/responsive-layout.md): 1440 캡처 결과가 있고 가로 넘침·대비·에러가 없어야 한다.
    p = os.path.join(ROOT, 'images', 'screens', 'check-1440.json')
    if not os.path.exists(p):
        rec('desktop 1440 evidence', 'FAIL', 'images/screens/check-1440.json not found')
        return
    try:
        data = json.load(open(p, encoding='utf-8'))
    except Exception as e:
        rec('desktop 1440 evidence', 'FAIL', 'check-1440.json unreadable: %s' % e)
        return
    for ref in sorted(DESKTOP_REF):
        name = os.path.splitext(ref)[0] + '-1440'
        r = data.get(name)
        if r is None:
            rec('desktop 1440 ' + name, 'FAIL', 'entry missing in check-1440.json')
            continue
        bad = []
        if r.get('W') != 1440:
            bad.append('W=%s (want 1440)' % r.get('W'))
        if r.get('sw') != r.get('W'):
            bad.append('overflow sw=%s W=%s' % (r.get('sw'), r.get('W')))
        if r.get('fails'):
            bad.append('contrast fails=%d' % len(r['fails']))
        if r.get('errs'):
            bad.append('errs=%d' % len(r['errs']))
        rec('desktop 1440 ' + name, 'FAIL' if bad else 'PASS', '; '.join(bad))


def run_task(name, fn):
    try:
        return fn()
    except Exception:
        rec(name, 'ERROR', traceback.format_exc().strip().splitlines()[-1])
        print('ERROR in', name, file=sys.stderr)
        traceback.print_exc()
        return None


def main():
    check_screens_present()
    check_desktop_1440()
    check_tokens_hash()
    res = run_task('task1 token resolution/CSS compare', task1)
    if res is not None:
        rec('token resolution (aliases/cycles)', 'PASS' if not T1['errors'] else 'FAIL', '%d unresolved' % len(T1['errors']))
        rec('DTCG vs tokens.css values', 'PASS' if not T1['mism'] else 'FAIL', '%d mismatches' % len(T1['mism']))
        rec('DTCG var present in tokens.css', 'PASS' if not T1['missing'] else 'FAIL', '%d missing' % len(T1['missing']))
        rec('neutral status alias', 'PASS' if T1['alias_ok'] else 'FAIL', '')
        rec('tokens.css vars without DTCG', 'PASS' if not T1['css_only'] else 'WARN', ','.join(T1['css_only'])[:200])
        r1b = run_task('task1b weight/tracking', lambda: task1b(res))
        if r1b is not None:
            rec('typography weight/tracking', 'PASS' if not r1b[0] else 'FAIL', '%d fails' % len(r1b[0]))
            rec('letterSpacing px only', 'PASS' if not r1b[1] else 'FAIL', '%d hits' % len(r1b[1]))
        f2 = run_task('task2 contrast', lambda: task2(res))
        if f2 is not None:
            real, known, stale = f2
            rec('WCAG contrast (%d pairs x %d combos)' % (len(CONTRAST_PAIRS), len(COMBOS)), 'PASS' if not real else 'FAIL', '%d fails' % len(real))
            if known:
                rec('WCAG contrast: candidate-token known gaps', 'WARN',
                    '; '.join('%s %s on %s = %s' % (f[0], f[1], f[2], f[3]) for f, _ in known)[:400])
            if stale:
                rec('WCAG contrast: exception entries (stale or unmatched)', 'FAIL',
                    '; '.join('%s %s on %s' % (e.get('combo'), e.get('fg'), e.get('bg')) for e in stale)[:400])
    else:
        for n in ('typography weight/tracking', 'WCAG contrast'):
            rec(n, 'NOT_RUN', 'task1 raised an error')
    lit = run_task('task3 literal scan', task3)
    if lit is not None:
        unl = [r for r in lit if r[6] == 'UNLISTED']
        kd = [r for r in lit if r[6] == 'KNOWN_DEBT']
        rec('literal scan: unlisted literals', 'PASS' if not unl else 'FAIL',
            '%d unlisted%s' % (len(unl), ': ' + '; '.join('%s:%d %s' % (r[0], r[1], r[2]) for r in unl[:8]) if unl else ''))
        rec('literal scan: known_debt (inline style corrections)', 'WARN' if kd else 'PASS', '%d occurrences, 후속: Finance 전체 디자인에서 ds.css로 공통화' % len(kd))
    hv = run_task('task4 forbidden words', task4)
    if hv is not None:
        rec('forbidden words outside .anno', 'PASS' if not hv else 'FAIL', '%d visible hits' % len(hv))
    rows = run_task('contract strings', contract)
    if rows is not None:
        for r in rows:
            rec('contract: %s [%s]' % (r[0], r[1]), r[2], r[3])
    write_summary()


def write_summary():
    counts = {c: 0 for c in ('PASS', 'FAIL', 'ERROR', 'NOT_RUN', 'MISSING', 'WARN')}
    for r in RES:
        counts[r['class']] = counts.get(r['class'], 0) + 1
    bad = [r for r in RES if r['class'] in ('FAIL', 'ERROR', 'MISSING')]
    code = 2 if counts['ERROR'] else (1 if (counts['FAIL'] or counts['MISSING']) else 0)
    summary = {'script': 'check.py', 'counts': counts, 'failures': bad,
               'warnings': [r for r in RES if r['class'] == 'WARN'], 'exit': code}
    with open(os.path.join(JSON_OUT, 'check.json'), 'w', encoding='utf-8') as f:
        json.dump(summary, f, ensure_ascii=False, indent=1)
    print('CHECK SUMMARY', json.dumps(counts), 'exit', code)
    for r in bad:
        print('  %s %s | %s' % (r['class'], r['check'], r['detail']))
    return code


if __name__ == '__main__':
    try:
        main()
        code = 2 if any(r['class'] == 'ERROR' for r in RES) else (1 if any(r['class'] in ('FAIL', 'MISSING') for r in RES) else 0)
    except Exception:
        traceback.print_exc()
        rec('check.py top level', 'ERROR', traceback.format_exc().strip().splitlines()[-1])
        write_summary()
        code = 2
    sys.exit(code)
