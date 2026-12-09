#!/usr/bin/env bash
# Fault injection: proves the gate (run-gate.sh) really fails when something is broken.
# Each case runs on a throw-away copy of the repo (mktemp -d); the real tree is never modified.
# Output: verification/fault-injection.md. Exit 0 only if every case behaved as expected.
set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REPORT="$ROOT/verification/fault-injection.md"
RESULTS="$(mktemp)"

# ONLY="13 14" bash verification/fault-inject.sh runs only those case ids and merges their rows into the existing report.
ONLY="${ONLY:-}"
run_case() {   # id | description | expected_exit | expected_part:class(:needle) | mutate-command (run inside the copy) | env assignment
  local id="$1" desc="$2" want="$3" expect="$4" mut="$5" envs="${6:-}"
  if [ -n "$ONLY" ]; then case " $ONLY " in *" $id "*) ;; *) return 0;; esac; fi
  local tmp; tmp="$(mktemp -d)"
  tar -C "$ROOT" --exclude=./verification/out -cf - . | tar -C "$tmp" -xf -
  ( cd "$tmp" && eval "$mut" ) >/dev/null 2>&1
  ( cd "$tmp" && env $envs bash verification/run-gate.sh >"$tmp/gate.log" 2>&1 ); local rc=$?
  python3 -I - "$tmp" "$id" "$desc" "$want" "$expect" "$rc" >>"$RESULTS" <<'PY'
import json, os, sys
tmp, cid, desc, want, expect, rc = sys.argv[1:7]
rc = int(rc); want = int(want)
fired, ok_class = [], False
exp_part, exp_cls, *needle = expect.split(':') if expect != '-' else ('-', '-')
needle = needle[0] if needle else ''
for part in ('check', 'qa_static', 'interaction'):
    p = os.path.join(tmp, 'verification', 'out', part + '.json')
    if not os.path.exists(p):
        fired.append('%s:MISSING(result file)' % part)
        if exp_part == part and exp_cls == 'MISSING':
            ok_class = True
        continue
    d = json.load(open(p, encoding='utf-8'))
    for r in d.get('failures', []):
        cls = r.get('class') or r.get('result')
        text = '%s %s' % (r.get('check') or r.get('name'), r.get('detail') or r.get('observed') or '')
        tag = '%s:%s' % (part, cls)
        if tag not in fired:
            fired.append(tag)
        if exp_part == part and exp_cls == cls and needle in text:
            ok_class = True
if expect == '-':
    ok_class = not fired
behaves = (rc == want) and ok_class
print(json.dumps({'id': cid, 'desc': desc, 'want': want, 'expect': expect, 'rc': rc, 'fired': fired, 'ok': behaves}, ensure_ascii=False))
PY
  rm -rf "$tmp"
}

run_case 1 "typography: ds.css에 '.ds button { font: inherit; }' 추가" 1 "interaction:FAIL:X8" \
  "printf '\n.ds button { font: inherit; }\n' >> preview/ds.css"
run_case 2 "touch: .btn--small::after 규칙 삭제" 1 "interaction:FAIL:X3b" \
  "sed -i '/^\.btn--small::after/d' preview/ds.css"
run_case 3 "static: fin-start-light에 두 번째 t-page-title h1 추가" 1 "qa_static:FAIL:t-page-title" \
  "sed -i 's#</main>#<h1 class=\"t-page-title\">두 번째</h1></main>#' preview/screens/fin-start-light.html"
run_case 4 "assertion: fin-result-d-light 칩 라벨 '함께 남기기' -> '남김'" 1 "interaction:FAIL:" \
  "sed -i 's#-label\">함께 남기기<#-label\">남김<#g' preview/screens/fin-result-d-light.html"
run_case 5 "missing input: fin-result-d-dark.html 삭제" 1 "check:FAIL:required" \
  "rm preview/screens/fin-result-d-dark.html"
run_case 6 "result missing: SKIP_QA=1" 3 "qa_static:MISSING" "true" "SKIP_QA=1"
run_case 7 "normal: 수정 없는 복사본" 0 "-" "true"
run_case 8 "exception: literal-exceptions.json을 깨진 JSON으로" 2 "check:ERROR" \
  "printf '{broken' > verification/literal-exceptions.json"
run_case 9 "clipping (rc2 리뷰 추가): .select-chip의 flex-shrink: 0 삭제" 1 "interaction:FAIL:X9" \
  "sed -i 's/ position: relative; flex-shrink: 0; }/ position: relative; }/' preview/ds.css"
run_case 10 "token value (v1.0.0 추가): foundation 첫 hex 값 변경" 1 "check:FAIL:tokens.values" \
  "sed -i '0,/\"hex\": \"#[0-9a-fA-F]\\{6\\}\"/s//\"hex\": \"#000001\"/' tokens/foundation.tokens.json"
run_case 11 "D1-a (rc3 추가): 카드(.card)에 그림자 추가" 1 "interaction:FAIL:D1-a" \
  "printf '\n.card { box-shadow: 0 1px 2px rgba(0,0,0,.2); }\n' >> preview/ds.css"
run_case 12 "D1-b (rc3 추가): 카드(.card)에 1px 테두리 추가" 1 "interaction:FAIL:D1-b" \
  "printf '\n.card { border: 1px solid #ccc; }\n' >> preview/ds.css"
run_case 13 "D1-c (rc3 추가): fin-start-light에 목록에 없는 장식 원형 아이콘 추가" 1 "interaction:FAIL:D1-c" \
  "sed -i 's#</main>#<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/></svg></main>#' preview/screens/fin-start-light.html"

run_case 14 "RPL-456 allow 반례 1: 업무 화면(fin-start-light)에 승인 장식 에셋 삽입" 1 "interaction:FAIL:not allowed" \
  "sed -i 's#</main>#<div class=\"empty-decor\" data-ds-decor=\"finance-home-empty-stack-v2\"><svg width=\"96\" height=\"64\" viewBox=\"0 0 96 64\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"16\" y=\"4\" width=\"40\" height=\"54\" rx=\"6\" style=\"fill:var(--color-line-border)\"/></svg></div></main>#' preview/screens/fin-start-light.html"

run_case 15 "RPL-456 allow 반례 2: 승인 장식 에셋을 빈 상태 블록 밖(main 바로 아래)에 삽입" 1 "interaction:FAIL:outside" \
  "sed -i 's#<main class=\"page\">#<main class=\"page\"><div class=\"empty-decor\" data-ds-decor=\"finance-home-empty-stack-v2\"><svg width=\"96\" height=\"64\" viewBox=\"0 0 96 64\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"16\" y=\"4\" width=\"40\" height=\"54\" rx=\"6\" style=\"fill:var(--color-line-border)\"/></svg></div>#' preview/screens/fin-home-empty-decor-light.html"

run_case 16 "RPL-456 allow 반례 3: 빈 상태 블록에 미승인 svg 삽입(aria-hidden 있음, 래퍼 없음)" 1 "interaction:FAIL:no decor wrapper" \
  "sed -i 's#<button#<svg aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/></svg><button#' preview/screens/fin-home-empty-decor-light.html"

run_case 17 "RPL-456 allow 반례 4: 승인 장식 svg에서 aria-hidden 삭제" 1 "interaction:FAIL:aria-hidden" \
  "sed -i 's#aria-hidden=\"true\" focusable=\"false\"><rect x=\"16\"#focusable=\"false\"><rect x=\"16\"#' preview/screens/fin-home-empty-decor-light.html"

run_case 18 "RPL-456 allow 반례 5: 빈 상태 블록에 승인 장식 2개(같은 에셋 래퍼 한 줄 복제)" 1 "interaction:FAIL:decor svgs" \
  "sed -i '/data-ds-decor=/p' preview/screens/fin-home-empty-decor-light.html"

run_case 19 "RPL-456 지문 반례: 승인 장식에 크기(96→960), 변형(transform), 선(stroke) 주입" 1 "interaction:FAIL:fingerprint" \
  "sed -i 's#<svg width=\"96\" height=\"64\"#<svg width=\"960\" height=\"64\"#; s#rx=\"6\" style=\"fill:var(--color-line-border)\"/>#rx=\"6\" style=\"fill:var(--color-line-border);stroke:red\" transform=\"scale(1.5)\"/>#' preview/screens/fin-home-empty-decor-light.html"

run_case 20 "RPL-456 화면 장식 수 반례: 같은 화면에 빈 상태 블록 2개, 블록마다 승인 장식 1개" 1 "interaction:FAIL:decor svgs" \
  "sed -i 's#</main>#<section class=\"section\"><div class=\"card\"><div class=\"empty-state\" data-ds-state=\"empty\"><div class=\"empty-decor\" data-ds-decor=\"finance-home-empty-stack-v2\"><svg width=\"96\" height=\"64\" viewBox=\"0 0 96 64\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"16\" y=\"4\" width=\"40\" height=\"54\" rx=\"6\" style=\"fill:var(--color-line-border)\"/><rect x=\"28\" y=\"8\" width=\"40\" height=\"54\" rx=\"6\" style=\"fill:var(--color-surface-inset)\"/><rect x=\"40\" y=\"12\" width=\"40\" height=\"50\" rx=\"6\" style=\"fill:var(--color-surface-control)\"/></svg></div></div></div></section></main>#' preview/screens/fin-home-empty-decor-light.html"

python3 -I - "$RESULTS" "$REPORT" "${ONLY:-}" <<'PY'
import json, os, re, sys
results, report, only = sys.argv[1], sys.argv[2], sys.argv[3]
new = [json.loads(l) for l in open(results, encoding='utf-8') if l.strip()]
def line(r):
    return '| %s | %s | %s | %s | %s | %s | %s |' % (r['id'], r['desc'], r['want'], r['expect'], r['rc'],
                                                  ', '.join(r['fired']) or '(none)', 'PASS' if r['ok'] else 'FAIL')
rows = {}
# ONLY runs merge into the existing table so untouched case rows keep their last recorded result.
if only and os.path.exists(report):
    for l in open(report, encoding='utf-8'):
        m = re.match(r'^\| (\d+) \|', l)
        if m:
            rows[int(m.group(1))] = l.rstrip('\n')
for r in new:
    rows[int(r['id'])] = line(r)
ids = sorted(rows)
bad = [i for i in ids if rows[i].endswith('| FAIL |')]
intro = ('각 케이스는 저장소 복사본(mktemp -d)에서 변형 후 그 복사본의 run-gate.sh를 돌린 결과야. 실제 트리는 바뀌지 않아. '
         '케이스 5는 누락 파일이 check(필수 화면 없음)와 qa_static에서 FAIL, interaction에서 MISSING으로 잡히는지 봐. '
         '케이스 8은 실행 예외가 ERROR(exit 2)로 잡히는지, 케이스 9는 Opus 리뷰에서 찾은 칩 글자 잘림이 X9로 잡히는지, '
         '케이스 10은 v1.0.0 토큰 값이 바뀌면 고정 기준선(값 지문)으로 잡히는지 봐. 케이스 11~13은 D1 장식 검사(카드 그림자, 카드 테두리, 허용 목록 밖 아이콘)가 잡는지 봐. '
         '케이스 14~18은 RPL-456 장식 허용 조건의 반례(업무 화면, 블록 밖, 미승인 svg, aria-hidden 누락, 블록당 2개)가 모두 D1-c FAIL로 막히는지 봐.')
L = ['# Fault injection', '', intro, '',
     '| # | case | expected exit | expected class | actual exit | classes fired | gate behaviour |', '|---|---|---|---|---|---|---|']
L += [rows[i] for i in ids]
L += ['', 'Result: %d/%d cases behaved as expected.' % (len(ids) - len(bad), len(ids))]
open(report, 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print('\n'.join(L))
sys.exit(1 if bad else 0)
PY
rc=$?
rm -f "$RESULTS"
exit $rc
