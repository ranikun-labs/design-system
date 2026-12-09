# Fault injection

각 케이스는 저장소 복사본(mktemp -d)에서 변형 후 그 복사본의 run-gate.sh를 돌린 결과야. 실제 트리는 바뀌지 않아. 케이스 5는 누락 파일이 check(필수 화면 없음)와 qa_static에서 FAIL, interaction에서 MISSING으로 잡히는지 봐. 케이스 8은 실행 예외가 ERROR(exit 2)로 잡히는지, 케이스 9는 Opus 리뷰에서 찾은 칩 글자 잘림이 X9로 잡히는지, 케이스 10은 v1.0.0 토큰 값이 바뀌면 고정 기준선(값 지문)으로 잡히는지 봐. 케이스 11~13은 D1 장식 검사(카드 그림자, 카드 테두리, 허용 목록 밖 아이콘)가 잡는지 봐. 케이스 14~18은 RPL-456 장식 허용 조건의 반례(업무 화면, 블록 밖, 미승인 svg, aria-hidden 누락, 블록당 2개)가 모두 D1-c FAIL로 막히는지 봐.

| # | case | expected exit | expected class | actual exit | classes fired | gate behaviour |
|---|---|---|---|---|---|---|
| 1 | typography: ds.css에 '.ds button { font: inherit; }' 추가 | 1 | interaction:FAIL:X8 | 1 | interaction:FAIL | PASS |
| 2 | touch: .btn--small::after 규칙 삭제 | 1 | interaction:FAIL:X3b | 1 | interaction:FAIL | PASS |
| 3 | static: fin-start-light에 두 번째 t-page-title h1 추가 | 1 | qa_static:FAIL:t-page-title | 1 | qa_static:FAIL | PASS |
| 4 | assertion: fin-result-d-light 칩 라벨 '함께 남기기' -> '남김' | 1 | interaction:FAIL: | 1 | check:FAIL, interaction:FAIL | PASS |
| 5 | missing input: fin-result-d-dark.html 삭제 | 1 | check:FAIL:required | 1 | check:FAIL, qa_static:FAIL, interaction:MISSING | PASS |
| 6 | result missing: SKIP_QA=1 | 3 | qa_static:MISSING | 3 | qa_static:MISSING(result file) | PASS |
| 7 | normal: 수정 없는 복사본 | 0 | - | 0 | (none) | PASS |
| 8 | exception: literal-exceptions.json을 깨진 JSON으로 | 2 | check:ERROR | 2 | check:ERROR | PASS |
| 9 | clipping (rc2 리뷰 추가): .select-chip의 flex-shrink: 0 삭제 | 1 | interaction:FAIL:X9 | 1 | interaction:FAIL | PASS |
| 10 | token value (v1.0.0 추가): foundation 첫 hex 값 변경 | 1 | check:FAIL:tokens.values | 1 | check:FAIL | PASS |
| 11 | D1-a (rc3 추가): 카드(.card)에 그림자 추가 | 1 | interaction:FAIL:D1-a | 1 | check:FAIL, interaction:FAIL | PASS |
| 12 | D1-b (rc3 추가): 카드(.card)에 1px 테두리 추가 | 1 | interaction:FAIL:D1-b | 1 | check:FAIL, interaction:FAIL | PASS |
| 13 | D1-c (rc3 추가): fin-start-light에 목록에 없는 장식 원형 아이콘 추가 | 1 | interaction:FAIL:D1-c | 1 | interaction:FAIL | PASS |
| 14 | RPL-456 allow 반례 1: 업무 화면(fin-start-light)에 승인 장식 에셋 삽입 | 1 | interaction:FAIL:not allowed | 1 | interaction:FAIL | PASS |
| 15 | RPL-456 allow 반례 2: 승인 장식 에셋을 빈 상태 블록 밖(main 바로 아래)에 삽입 | 1 | interaction:FAIL:outside | 1 | interaction:FAIL | PASS |
| 16 | RPL-456 allow 반례 3: 빈 상태 블록에 미승인 svg 삽입(aria-hidden 있음, 래퍼 없음) | 1 | interaction:FAIL:no decor wrapper | 1 | interaction:FAIL | PASS |
| 17 | RPL-456 allow 반례 4: 승인 장식 svg에서 aria-hidden 삭제 | 1 | interaction:FAIL:aria-hidden | 1 | interaction:FAIL | PASS |
| 18 | RPL-456 allow 반례 5: 빈 상태 블록에 승인 장식 2개(같은 에셋 래퍼 한 줄 복제) | 1 | interaction:FAIL:decor svgs | 1 | interaction:FAIL | PASS |
| 19 | RPL-456 지문 반례: 승인 장식에 크기(96→960), 변형(transform), 선(stroke) 주입 | 1 | interaction:FAIL:fingerprint | 1 | interaction:FAIL | PASS |
| 20 | RPL-456 화면 장식 수 반례: 같은 화면에 빈 상태 블록 2개, 블록마다 승인 장식 1개 | 1 | interaction:FAIL:decor svgs | 1 | interaction:FAIL | PASS |

Result: 20/20 cases behaved as expected.
