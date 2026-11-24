#!/usr/bin/env python3
"""Task 3 (정적 QA counts) for preview/screens/*.html and preview/candidates/journal-C*.html.

Read-only on preview/. Writes verification/qa-static.md.
Parses with html.parser and a stack so that [role=dialog] / .modal ancestry is respected.
"""
import fnmatch
import glob
import json
import os
import sys
import traceback
from html.parser import HTMLParser
from pathlib import Path

ROOT = str(Path(__file__).resolve().parent.parent)   # repo root, independent of cwd and checkout location
PREV = os.path.join(ROOT, 'preview')
OUT = os.path.join(ROOT, 'verification', 'qa-static.md')
JSON_OUT = os.path.join(ROOT, 'verification', 'out')
os.makedirs(JSON_OUT, exist_ok=True)

RES = []  # classes: PASS / FAIL / ERROR / NOT_RUN / MISSING (INFO = report only, never blocking)


def rec(check, cls, detail=''):
    RES.append({'check': check, 'class': cls, 'detail': str(detail)[:400]})


EXPECTED = [
    'care-customer-carelogA-light', 'care-customer-d-dark', 'care-customer-d-light', 'care-customer-dark',
    'care-customer-desktop-light', 'care-customer-light', 'care-event-dark', 'care-event-light', 'care-list-dark',
    'care-list-light', 'fin-journal-d-dark', 'fin-journal-d-empty-dark', 'fin-journal-d-empty-light',
    'fin-journal-d-light', 'fin-journal-desktop-light', 'fin-result-d-dark', 'fin-result-d-light',
    'fin-result-d6-light', 'fin-result-d6q-light', 'fin-result-dark', 'fin-result-light', 'fin-start-dark',
    'fin-start-light']
BASELINE_FILES = {'fin-result-light.html', 'fin-result-dark.html', 'care-customer-light.html', 'care-customer-dark.html',
                  'care-customer-carelogA-light.html'}
DESKTOP_FILES = {'fin-journal-desktop-light.html', 'care-customer-desktop-light.html'}

VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
FOCUSABLE_TAGS = {'a', 'button', 'input', 'select', 'textarea', 'summary', 'iframe'}


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag = tag
        self.attrs = dict(attrs)
        self.parent = parent
        self.children = []
        self.in_dialog = bool(parent and parent.in_dialog) or (
            self.attrs.get('role') == 'dialog' or 'modal' in self.classes())
        if parent is not None:
            parent.children.append(self)

    def classes(self):
        return (self.attrs.get('class') or '').split()

    def has_class(self, c):
        return c in self.classes()

    def descendants(self):
        for ch in self.children:
            yield ch
            yield from ch.descendants()

    def is_focusable(self):
        a = self.attrs
        if self.tag in FOCUSABLE_TAGS:
            if self.tag == 'a' and 'href' not in a:
                return 'tabindex' in a
            if 'disabled' in a and self.tag != 'a':
                return False
            if a.get('type') == 'hidden':
                return False
            return True
        if 'tabindex' in a and a['tabindex'] not in ('-1',):
            return True
        if a.get('contenteditable') in ('', 'true'):
            return True
        return False


class Doc(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('#root', [], None)
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.stack[-1])
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        Node(tag, attrs, self.stack[-1])

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                break


def parse(path):
    d = Doc()
    with open(path, encoding='utf-8') as f:
        d.feed(f.read())
    return d.root


def walk(node):
    for ch in node.children:
        yield ch
        yield from walk(ch)


def classify(name):
    if name.startswith(('fin-start', 'fin-result', 'care-event')) or name.startswith('journal-C'):
        return 'completion'
    return 'browse'


DELTA_GLOBS = ['fin-journal-d*', 'care-customer-d*', 'care-list*']

# comparison baselines (C-set): listed in the K1 table but never counted as violations
BASELINES = BASELINE_FILES


def chip_groups(nodes):
    """K1 chip groups: each <section> (else parent element) that contains a .select-chip, counted once."""
    groups = set()
    for n in nodes:
        if n.has_class('select-chip'):
            anc = n.parent
            while anc is not None and anc.tag not in ('section', '#root'):
                anc = anc.parent
            if anc is None or anc.tag == '#root':
                anc = n.parent
            groups.add(id(anc))
    return len(groups)


def is_delta(name):
    # literal glob from the task: also matches care-customer-dark / -desktop-light / fin-journal-desktop-light
    return any(fnmatch.fnmatch(name, g) for g in DELTA_GLOBS)


def is_delta_strict(name):
    # stricter reading: the '-d-' Delta marker only (care-list has no marker, so it is kept)
    return ('-d-' in name) or name.startswith('care-list')


def analyse(p):
    name = os.path.basename(p)
    root = parse(p)
    nodes = list(walk(root))
    pt = [n for n in nodes if n.has_class('t-page-title')]
    kv = [n for n in nodes if n.has_class('t-key-value')]
    strong = [n for n in nodes if n.has_class('btn--strong') and not n.in_dialog]
    check_bad = sum(1 for n in nodes if n.has_class('check') for d in n.descendants() if d.is_focusable())
    cb = [n for n in nodes if n.has_class('checkbox')]
    cb_bad = [n for n in cb if n.attrs.get('role') != 'checkbox' or 'aria-checked' not in n.attrs]
    sc = [n for n in nodes if n.has_class('select-chip')]
    sc_bad = [n for n in sc if 'aria-pressed' not in n.attrs]
    reading = len([n for n in nodes if n.has_class('t-reading')])
    keyblk = len([n for n in nodes if n.has_class('key-block')])

    def inside_kb(n):
        q = n.parent
        while q is not None:
            if q.has_class('key-block'):
                return True
            q = q.parent
        return False
    kv_out = [n for n in kv if not inside_kb(n)]
    cgroups = chip_groups(nodes)
    k1 = len(pt) + reading + len(kv_out) + keyblk + cgroups
    return dict(name=name, pt=len(pt), kv=len(kv), kv_out=len(kv_out), strong=len(strong), reading=reading,
                keyblk=keyblk, cgroups=cgroups, k1=k1, check_focusable=check_bad, checkbox=len(cb),
                checkbox_bad=len(cb_bad), chip=len(sc), chip_bad=len(sc_bad))


def main():
    present = {os.path.basename(p) for p in glob.glob(os.path.join(PREV, 'screens', '*.html'))}
    rows = []
    for n in EXPECTED:
        f = n + '.html'
        if f not in present:
            rec('screen present ' + f, 'FAIL', 'required screen file missing')
            continue
        r = analyse(os.path.join(PREV, 'screens', f))
        r['group'] = 'reference' if (f in BASELINE_FILES or f in DESKTOP_FILES) else 'normative'
        rows.append(r)
        if r['group'] == 'normative':
            rec('t-page-title <=1 ' + f, 'PASS' if r['pt'] <= 1 else 'FAIL', 'count=%d' % r['pt'])
            rec('t-key-value <=1 outside .key-block ' + f, 'PASS' if r['kv_out'] <= 1 else 'FAIL', 'count=%d' % r['kv_out'])
            rec('.check not focusable ' + f, 'PASS' if r['check_focusable'] == 0 else 'FAIL', 'count=%d' % r['check_focusable'])
            rec('.checkbox role+aria-checked ' + f, 'PASS' if r['checkbox_bad'] == 0 else 'FAIL', 'bad=%d/%d' % (r['checkbox_bad'], r['checkbox']))
            rec('.select-chip aria-pressed ' + f, 'PASS' if r['chip_bad'] == 0 else 'FAIL', 'bad=%d/%d' % (r['chip_bad'], r['chip']))
            rec('K1 <=2 (region rule) ' + f, 'PASS' if r['k1'] <= 2 else 'FAIL', 'K1=%d' % r['k1'])
    norm = [r for r in rows if r['group'] == 'normative']
    ref = [r for r in rows if r['group'] == 'reference']
    L = ['# 정적 QA counts (static, rc2)', '',
         '- 구분: 정적 (HTML DOM parse only). 자체 검증.',
         '- 규범 화면 = preview/screens/*.html 중 baseline(fin-result-{light,dark}, care-customer-{light,dark}, care-customer-carelogA-light)과 데스크톱 참고 시안 2종을 뺀 것. 나머지는 reference로 따로 보고하고 FAIL로 세지 않음.',
         '- 필수(FAIL 대상): t-page-title <=1, t-key-value <=1 (.key-block 밖), .check 포커스 불가, .checkbox role+aria-checked, .select-chip aria-pressed, K1 <=2 (영역 규칙).',
         '- Strong 개수는 REPORT ONLY (docs/02 §7, 사람이 판단). 기계 FAIL 없음.', '']
    def table(rs):
        out = ['| file | t-page-title | t-key-value (밖/전체) | t-reading | key-block | chip groups | K1 | Strong (report only) | .check focusable | .checkbox bad | .select-chip bad |',
               '|---|---|---|---|---|---|---|---|---|---|---|']
        for r in rs:
            out.append('| %s | %d | %d/%d | %d | %d | %d | %d | %d | %d | %d | %d |' % (
                r['name'], r['pt'], r['kv_out'], r['kv'], r['reading'], r['keyblk'], r['cgroups'], r['k1'], r['strong'],
                r['check_focusable'], r['checkbox_bad'], r['chip_bad']))
        return out
    L += ['## 규범 화면 (%d)' % len(norm)] + table(norm) + ['', '## Reference: baseline + 데스크톱 참고 시안 (%d, 보고만)' % len(ref)] + table(ref)
    fails = [r for r in RES if r['class'] in ('FAIL', 'ERROR', 'MISSING')]
    L += ['', '## Failures (%d)' % len(fails)] + (['- %s: %s' % (r['check'], r['detail']) for r in fails] or ['- (none)'])
    L += ['', '## Strong 분포 (report only)', '- ' + ', '.join('%s=%d' % (r['name'], r['strong']) for r in norm)]
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write('\n'.join(L) + '\n')
    print('normative', len(norm), 'reference', len(ref), 'failures', len(fails))
    for r in fails:
        print('FAIL', r['check'], r['detail'])
    return {'normative': len(norm), 'reference': len(ref),
            'strong_report_only': {r['name']: r['strong'] for r in rows}}


def write_summary(extra=None):
    counts = {c: 0 for c in ('PASS', 'FAIL', 'ERROR', 'NOT_RUN', 'MISSING')}
    for r in RES:
        counts[r['class']] += 1
    bad = [r for r in RES if r['class'] in ('FAIL', 'ERROR', 'MISSING')]
    code = 2 if counts['ERROR'] else (1 if (counts['FAIL'] or counts['MISSING']) else 0)
    with open(os.path.join(JSON_OUT, 'qa_static.json'), 'w', encoding='utf-8') as f:
        json.dump({'script': 'qa_static.py', 'counts': counts, 'failures': bad, 'report': extra or {}, 'exit': code},
                  f, ensure_ascii=False, indent=1)
    print('QA_STATIC SUMMARY', json.dumps(counts), 'exit', code)
    return code


if __name__ == '__main__':
    extra = None
    try:
        extra = main()
    except Exception:
        traceback.print_exc()
        rec('qa_static.py top level', 'ERROR', traceback.format_exc().strip().splitlines()[-1])
    sys.exit(write_summary(extra))
