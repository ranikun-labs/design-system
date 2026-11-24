# 정적 QA counts (static, rc2)

- 구분: 정적 (HTML DOM parse only). 자체 검증.
- 규범 화면 = preview/screens/*.html 중 baseline(fin-result-{light,dark}, care-customer-{light,dark}, care-customer-carelogA-light)과 데스크톱 참고 시안 2종을 뺀 것. 나머지는 reference로 따로 보고하고 FAIL로 세지 않음.
- 필수(FAIL 대상): t-page-title <=1, t-key-value <=1 (.key-block 밖), .check 포커스 불가, .checkbox role+aria-checked, .select-chip aria-pressed, K1 <=2 (영역 규칙).
- Strong 개수는 REPORT ONLY (docs/02 §7, 사람이 판단). 기계 FAIL 없음.

## 규범 화면 (16)
| file | t-page-title | t-key-value (밖/전체) | t-reading | key-block | chip groups | K1 | Strong (report only) | .check focusable | .checkbox bad | .select-chip bad |
|---|---|---|---|---|---|---|---|---|---|---|
| care-customer-d-dark.html | 1 | 0/1 | 0 | 1 | 0 | 2 | 0 | 0 | 0 | 0 |
| care-customer-d-light.html | 1 | 0/1 | 0 | 1 | 0 | 2 | 0 | 0 | 0 | 0 |
| care-event-dark.html | 1 | 0/0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| care-event-light.html | 1 | 0/0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| care-list-dark.html | 1 | 0/0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| care-list-light.html | 1 | 0/0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| fin-journal-d-dark.html | 1 | 0/0 | 1 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |
| fin-journal-d-empty-dark.html | 1 | 0/0 | 1 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |
| fin-journal-d-empty-light.html | 1 | 0/0 | 1 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |
| fin-journal-d-light.html | 1 | 0/0 | 1 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |
| fin-result-d-dark.html | 1 | 0/0 | 0 | 0 | 1 | 2 | 1 | 0 | 0 | 0 |
| fin-result-d-light.html | 1 | 0/0 | 0 | 0 | 1 | 2 | 1 | 0 | 0 | 0 |
| fin-result-d6-light.html | 1 | 0/0 | 0 | 0 | 1 | 2 | 1 | 0 | 0 | 0 |
| fin-result-d6q-light.html | 1 | 0/0 | 0 | 0 | 1 | 2 | 1 | 0 | 0 | 0 |
| fin-start-dark.html | 1 | 0/0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| fin-start-light.html | 1 | 0/0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |

## Reference: baseline + 데스크톱 참고 시안 (7, 보고만)
| file | t-page-title | t-key-value (밖/전체) | t-reading | key-block | chip groups | K1 | Strong (report only) | .check focusable | .checkbox bad | .select-chip bad |
|---|---|---|---|---|---|---|---|---|---|---|
| care-customer-carelogA-light.html | 1 | 0/0 | 1 | 0 | 0 | 2 | 1 | 0 | 0 | 0 |
| care-customer-dark.html | 1 | 0/0 | 1 | 0 | 0 | 2 | 1 | 0 | 0 | 0 |
| care-customer-desktop-light.html | 1 | 0/0 | 1 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |
| care-customer-light.html | 1 | 0/0 | 1 | 0 | 0 | 2 | 1 | 0 | 0 | 0 |
| fin-journal-desktop-light.html | 1 | 0/0 | 1 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |
| fin-result-dark.html | 1 | 0/0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| fin-result-light.html | 1 | 0/0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |

## Failures (0)
- (none)

## Strong 분포 (report only)
- care-customer-d-dark.html=0, care-customer-d-light.html=0, care-event-dark.html=1, care-event-light.html=1, care-list-dark.html=0, care-list-light.html=0, fin-journal-d-dark.html=0, fin-journal-d-empty-dark.html=0, fin-journal-d-empty-light.html=0, fin-journal-d-light.html=0, fin-result-d-dark.html=1, fin-result-d-light.html=1, fin-result-d6-light.html=1, fin-result-d6q-light.html=1, fin-start-dark.html=1, fin-start-light.html=1
