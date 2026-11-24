# Contract strings (정적, rc2)

- 구분: 정적 (raw text over preview/screens/*.html; .anno review annotations ignored; inline script included, not rendered)
- 자체 검증 (same session, not independent review).
- fin-journal-d-* = fin-journal-d-{light,dark}, fin-journal-d-empty-{light,dark}; fin-result-d* = d-{light,dark}, d6-light, d6q-light. Desktop reference files are excluded.

| contract | file | result | note |
|---|---|---|---|
| fin-journal-d: 복기하기가 복기 목록(타임라인)보다 위 | fin-journal-d-light.html | PASS | btn@105 timeline@122 |
| fin-journal-d: 복기하기가 복기 목록(타임라인)보다 위 | fin-journal-d-dark.html | PASS | btn@105 timeline@122 |
| fin-journal-d-empty: 진입점이 섹션 첫 카드 안(빈 상태 문장 다음), 타임라인 없음 | fin-journal-d-empty-light.html | PASS | btn@272 cards=1 |
| fin-journal-d-empty: "아직 복기하지 않았어요" 다음에 복기하기 | fin-journal-d-empty-light.html | PASS |  |
| fin-journal-d-empty: 진입점이 섹션 첫 카드 안(빈 상태 문장 다음), 타임라인 없음 | fin-journal-d-empty-dark.html | PASS | btn@272 cards=1 |
| fin-journal-d-empty: "아직 복기하지 않았어요" 다음에 복기하기 | fin-journal-d-empty-dark.html | PASS |  |
| fin-result-d: contains "함께 남기기" | fin-result-d-light.html | PASS |  |
| fin-result-d: contains "판단 기록 남기기" | fin-result-d-light.html | PASS |  |
| fin-result-d: contains "학습 노트로 남기기" | fin-result-d-light.html | PASS |  |
| fin-result-d: contains "학습 노트" | fin-result-d-light.html | PASS |  |
| fin-result-d: contains "검토 전체는 기록에 남지 않아요" | fin-result-d-light.html | PASS |  |
| fin-result-d: contains "검토 맥락도 판단 기록에 함께 남기기" | fin-result-d-light.html | PASS |  |
| fin-result-d: contains "검토 맥락을 판단 기록에 함께 남겨야 사실을 고를 수 있어요." | fin-result-d-light.html | PASS |  |
| fin-result-d: does NOT contain "남김" | fin-result-d-light.html | PASS | count=0 |
| fin-result-d: #ctx 체크박스와 .select-chip이 "학습 노트로 남기기" 섹션 밖 | fin-result-d-light.html | PASS |  |
| fin-result-d: contains "함께 남기기" | fin-result-d-dark.html | PASS |  |
| fin-result-d: contains "판단 기록 남기기" | fin-result-d-dark.html | PASS |  |
| fin-result-d: contains "학습 노트로 남기기" | fin-result-d-dark.html | PASS |  |
| fin-result-d: contains "학습 노트" | fin-result-d-dark.html | PASS |  |
| fin-result-d: contains "검토 전체는 기록에 남지 않아요" | fin-result-d-dark.html | PASS |  |
| fin-result-d: contains "검토 맥락도 판단 기록에 함께 남기기" | fin-result-d-dark.html | PASS |  |
| fin-result-d: contains "검토 맥락을 판단 기록에 함께 남겨야 사실을 고를 수 있어요." | fin-result-d-dark.html | PASS |  |
| fin-result-d: does NOT contain "남김" | fin-result-d-dark.html | PASS | count=0 |
| fin-result-d: #ctx 체크박스와 .select-chip이 "학습 노트로 남기기" 섹션 밖 | fin-result-d-dark.html | PASS |  |
| fin-result-d: contains "함께 남기기" | fin-result-d6-light.html | PASS |  |
| fin-result-d: contains "판단 기록 남기기" | fin-result-d6-light.html | PASS |  |
| fin-result-d: contains "학습 노트로 남기기" | fin-result-d6-light.html | PASS |  |
| fin-result-d: contains "학습 노트" | fin-result-d6-light.html | PASS |  |
| fin-result-d: contains "검토 전체는 기록에 남지 않아요" | fin-result-d6-light.html | PASS |  |
| fin-result-d: contains "검토 맥락도 판단 기록에 함께 남기기" | fin-result-d6-light.html | PASS |  |
| fin-result-d: contains "검토 맥락을 판단 기록에 함께 남겨야 사실을 고를 수 있어요." | fin-result-d6-light.html | PASS |  |
| fin-result-d: does NOT contain "남김" | fin-result-d6-light.html | PASS | count=0 |
| fin-result-d: #ctx 체크박스와 .select-chip이 "학습 노트로 남기기" 섹션 밖 | fin-result-d6-light.html | PASS |  |
| fin-result-d: contains "함께 남기기" | fin-result-d6q-light.html | PASS |  |
| fin-result-d: contains "판단 기록 남기기" | fin-result-d6q-light.html | PASS |  |
| fin-result-d: contains "학습 노트로 남기기" | fin-result-d6q-light.html | PASS |  |
| fin-result-d: contains "학습 노트" | fin-result-d6q-light.html | PASS |  |
| fin-result-d: contains "검토 전체는 기록에 남지 않아요" | fin-result-d6q-light.html | PASS |  |
| fin-result-d: contains "검토 맥락도 판단 기록에 함께 남기기" | fin-result-d6q-light.html | PASS |  |
| fin-result-d: contains "검토 맥락을 판단 기록에 함께 남겨야 사실을 고를 수 있어요." | fin-result-d6q-light.html | PASS |  |
| fin-result-d: does NOT contain "남김" | fin-result-d6q-light.html | PASS | count=0 |
| fin-result-d: #ctx 체크박스와 .select-chip이 "학습 노트로 남기기" 섹션 밖 | fin-result-d6q-light.html | PASS |  |
| all screens: "학습 기록" 0 occurrences | preview/screens/*.html | PASS | count=0 |
| all screens: "판단 기록 쓰기" 0 occurrences | preview/screens/*.html | PASS | count=0 |
| all screens: "학습 기록 쓰기" 0 occurrences | preview/screens/*.html | PASS | count=0 |
| all screens: contains "학습 노트" | preview/screens/*.html | PASS |  |
| all screens: contains "판단 기록 남기기" | preview/screens/*.html | PASS |  |
| all screens: contains "학습 노트로 남기기" | preview/screens/*.html | PASS |  |

Tally: PASS 48 / 48, FAIL 0
