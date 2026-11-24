#!/usr/bin/env bash
# Verification gate. Runs check.py, qa_static.py and interaction-test.js from the repo root.
# Exit: 0 all clear | 1 any FAIL | 2 any ERROR | 3 a result file is MISSING (e.g. a part did not run).
# Env: SKIP_QA=1 skips qa_static.py (used by fault-inject.sh to prove a missing result is detected).
set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT" || exit 2
OUTD="verification/out"
mkdir -p "$OUTD"
rm -f "$OUTD"/*.json            # stale results must never satisfy the gate

rc_check=NA; rc_qa=NA; rc_int=NA
python3 -I verification/check.py;  rc_check=$?
if [ "${SKIP_QA:-0}" = "1" ]; then
  echo "SKIP_QA=1: qa_static.py not run"
else
  python3 -I verification/qa_static.py; rc_qa=$?
fi
node verification/interaction-test.js; rc_int=$?

missing=""
for f in check qa_static interaction; do
  [ -f "$OUTD/$f.json" ] || missing="$missing $f.json"
done

python3 -I - "$ROOT" "$rc_check" "$rc_qa" "$rc_int" "$missing" <<'PY'
import json, os, sys
root, rc_check, rc_qa, rc_int, missing = sys.argv[1:6]
rows = []
L = ['# Gate summary', '', '| part | exit | PASS | FAIL | ERROR | NOT_RUN | MISSING | WARN |', '|---|---|---|---|---|---|---|---|']
for part, rc in (('check', rc_check), ('qa_static', rc_qa), ('interaction', rc_int)):
    p = os.path.join(root, 'verification', 'out', part + '.json')
    if not os.path.exists(p):
        L.append('| %s | %s | - | - | - | - | MISSING | - |' % (part, rc))
        continue
    d = json.load(open(p, encoding='utf-8'))
    c = d['counts']
    L.append('| %s | %s | %s | %s | %s | %s | %s | %s |' % (part, rc, c.get('PASS', 0), c.get('FAIL', 0), c.get('ERROR', 0),
                                                       c.get('NOT_RUN', 0), c.get('MISSING', 0), c.get('WARN', 0)))
for part in ('check', 'qa_static', 'interaction'):
    p = os.path.join(root, 'verification', 'out', part + '.json')
    if not os.path.exists(p):
        continue
    d = json.load(open(p, encoding='utf-8'))
    fl = d.get('failures', [])
    L += ['', '## %s failures (%d)' % (part, len(fl))]
    for r in fl[:40]:
        L.append('- %s %s | %s' % (r.get('class') or r.get('result'), r.get('check') or r.get('name'), r.get('detail') or r.get('observed', '')))
    if fl == []:
        L.append('- (none)')
    for r in d.get('warnings', []):
        L.append('- WARN %s | %s' % (r['check'], r['detail']))
    for r in d.get('not_run', []):
        L.append('- NOT_RUN %s %s | %s' % (r['file'], r['name'], r['observed']))
if missing.strip():
    L += ['', '## MISSING result files', '- ' + missing.strip()]
open(os.path.join(root, 'verification', 'gate-summary.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
PY

if [ -n "$missing" ]; then echo "GATE: MISSING result:$missing"; exit 3; fi
code=0
for rc in "$rc_check" "$rc_qa" "$rc_int"; do
  [ "$rc" = "NA" ] && continue
  if [ "$rc" -ge 2 ] 2>/dev/null; then code=2; elif [ "$rc" -ne 0 ] && [ "$code" -lt 1 ]; then code=1; fi
done
echo "GATE exit $code (check=$rc_check qa_static=$rc_qa interaction=$rc_int)"
exit $code
