#!/usr/bin/env python3
"""RPL-498: 동결 기준선의 strip 목록으로 기존 토큰 값 변경을 가리는 우회를 check.py가 막는지 검사한다.
사용: python3 -I verification/test-baseline-strip.py [<트리>/verification/check.py]   (기본: 같은 폴더의 check.py. 수정 전 커밋을 풀어 둔 트리의 check.py를 주면 수정 전 결과를 낼 수 있다)
통과 조건: (1) 현재 저장소 상태 PASS, (2) strip에 color.line을 넣고 border 값을 바꾼 우회는 FAIL,
(3) 토큰 파일에 없는 경로를 strip에 넣으면 FAIL. 수정 전 check.py로 돌리면 (2)에서 테스트가 실패해야 한다."""
import copy, hashlib, importlib.util, json, os, shutil, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
TARGET = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(HERE, 'check.py')
REPO = os.path.dirname(os.path.dirname(TARGET))   # 검사 대상 check.py가 있는 트리의 tokens/·baseline을 쓴다
DARK = 'tokens/semantic.dark.tokens.json'


def load_module():
    spec = importlib.util.spec_from_file_location('check_under_test', TARGET)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def strip_desc(o):
    if isinstance(o, dict):
        return {k: strip_desc(v) for k, v in o.items() if k != '$description'}
    if isinstance(o, list):
        return [strip_desc(i) for i in o]
    return o


def fp(data):
    return hashlib.sha256(json.dumps(strip_desc(data), sort_keys=True, ensure_ascii=False).encode()).hexdigest()


def run_case(mutate):
    """저장소의 tokens/와 baseline을 임시 폴더에 복사해 mutate(tmp_root, baseline)로 바꾼 뒤 check_tokens_hash를 돌린다."""
    tmp = tempfile.mkdtemp(prefix='strip-test-')
    try:
        shutil.copytree(os.path.join(REPO, 'tokens'), os.path.join(tmp, 'tokens'))
        os.makedirs(os.path.join(tmp, 'verification'))
        base = json.load(open(os.path.join(REPO, 'verification', 'tokens-baseline.json'), encoding='utf-8'))
        mutate(tmp, base)
        json.dump(base, open(os.path.join(tmp, 'verification', 'tokens-baseline.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
        m = load_module()
        m.ROOT, m.TOK, m.RES = tmp, os.path.join(tmp, 'tokens'), []
        m.check_tokens_hash()
        return [r for r in m.RES if r['class'] != 'PASS']
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def bypass(tmp, base):
    """반례: strip에 color.line을 넣고 line.border 값을 바꾼 뒤 sha·지문을 전부 다시 맞춘다."""
    p = os.path.join(tmp, DARK)
    d = json.load(open(p, encoding='utf-8'))
    d['color']['line']['border']['$value'] = '{palette.gray-dark.500}'
    open(p, 'w', encoding='utf-8').write(json.dumps(d, indent=1, ensure_ascii=False))
    w = base['files'][DARK]
    w['v1_0_0_strip'] = ['color.line']
    w['sha256'] = hashlib.sha256(open(p, 'rb').read()).hexdigest()
    w['value_fingerprint'] = fp(d)
    v1 = copy.deepcopy(d)
    v1['color'].pop('line')
    w['v1_0_0_value_fingerprint'] = fp(v1)


def ghost_path(tmp, base):
    """토큰 파일에 없는 경로를 strip에 넣는다(허용 목록 안이어도 파일에 없으면 FAIL)."""
    p = os.path.join(tmp, DARK)
    d = json.load(open(p, encoding='utf-8'))
    del d['color']['decor']['sheet']['mid']
    open(p, 'w', encoding='utf-8').write(json.dumps(d, indent=1, ensure_ascii=False))
    w = base['files'][DARK]
    w['sha256'] = hashlib.sha256(open(p, 'rb').read()).hexdigest()
    w['value_fingerprint'] = fp(d)


cases = [
    ('현재 저장소 상태는 통과', lambda t, b: None, False),
    ('strip에 color.line을 넣고 border 값을 바꾼 우회는 차단', bypass, True),
    ('토큰 파일에 없는 경로가 strip에 있으면 차단', ghost_path, True),
]
failed = 0
for name, fn, expect_fail in cases:
    bad = run_case(fn)
    ok = bool(bad) == expect_fail
    failed += not ok
    print('%s  %s  (non-PASS %d)' % ('PASS' if ok else 'FAIL', name, len(bad)))
sys.exit(1 if failed else 0)
