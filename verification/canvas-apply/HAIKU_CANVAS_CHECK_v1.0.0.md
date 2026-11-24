# Haiku 검증 리포트: Design System 캔버스 v1.0.0 (읽기 전용)

- 실행 모델: claude-haiku-5-5 (Haiku 5.5)
- 대상: https://claude.ai/artifact/BT6c7c5PNY8RQYLaxWuXgU, 버전 1795520200-aa00, 파일 156개
- 사용 도구: Artifact(list/read)만. 게시·삭제·고정 없음. STAGE/PUB/LIVE_OLD는 읽기만 함.
- 작업 폴더: <scratch>/haiku-canvas/
- 요청된 리포트 경로(scratchpad 루트)는 "W 아래에만 쓴다" 규칙에 따라 여기에 씀: .../haiku-canvas/HAIKU_CANVAS_CHECK_v1.0.0.md

## 결과 요약

| # | 점검 | 결과 | 근거 |
|---|---|---|---|
| 1 | 목록: 버전 id, 파일 목록 | PASS | 버전 1795520200-aa00 확인. 파일 156개. 핵심 해시 접두 확인: design-system.json e88132ef, tokens.json 5499f6cf, bundle.css 106974aa, Modal/preview 2e4f4366, ScrFinResultLight 7ceb1bdf |
| 2 | 게시본 바이트 vs PUB (변경 101 + design-system.json + 보관 30 = 132) | PASS (불일치 0) | 132개 전부 다운로드 후 sha256 비교, 불일치 0. PUB 트리는 정확히 132개 |
| 3a | 이동 전 30개 경로 부재 | PASS | 30개 전부 read 실패(게시 안 됨). Badge 포함 |
| 3b | 보관본이 LIVE_OLD와 바이트 동일 | PASS (30/30) | archived/<p> sha == LIVE_OLD/<p> sha, 불일치 0 |
| 4 | 폰트 유지 (9599f12fd42fc0bc) | PASS (목록 해시로만 확인) | 목록에 project/fonts/PretendardVariable.woff2 9599f12fd42fc0bc. 바이트 다운로드는 안 함(NOT_RUN: 로컬 바이트 대조 없음, LIVE_OLD에도 fonts 폴더 없음) |
| 4b | project/tokens.css, manifest.json, api/ | 없음 | read 실패, 목록에도 없음. 우리가 쓴 것 없음 |
| 5 | tokens 컴파일 + 렌더 점검 (게시본 사본) | PASS | compile_tokens GRAMMAR PASS, tokens.css와 tokens.json이 STAGE와 sha 동일. 미리보기 46개: JS 오류 0, 가로 넘침 0, 대비 실패 0, 24px 미만 대상 0, 폰 화면 44px 미만 대상 0, 라벨 잘림 0, 폰트 로드 OK |
| 5b | 화면 카드 17개 본문·높이 vs SRC | PASS | check_screens 문제 0. 텍스트 일치 17/17, 높이 차 0 |
| 6a | "학습 기록" (보관본 제외) | PASS (0) | 보관본(archived)에만 존재. 활성 파일 0 |
| 6b | "판단 기록 쓰기" | PASS (0) | 0 |
| 6c | "판단 기록 남기기" + "학습 노트로 남기기" | PASS | ScrFinResultLight, ScrFinResultDark, ScrFinResult6QuietLight 각 1개씩 |
| 6d | 금지어 (Ask, AI 질문, 분석 시작, Snapshot, 스냅샷) 가시 텍스트 | PASS (0) | 미리보기 가시 텍스트 검사 |
| 6e | 비규범 참고 시안 문구 | PASS | ScrCareCustomerDesktopRef, ScrFinJournalDesktopRef 각 3회 |
| 6f | Carelog 화면 README에 "Carelog LOCK" | PASS | ScrCare* 7개 README 모두 포함 |
| 7 | 모달 키보드 (modal_check) | PASS 12/12 | 열림 시 취소 포커스, 배경 inert, Tab 순환, Shift+Tab, ESC=취소, 포커스 복귀 (ESC·취소·확정 3경로), 칩 aria-disabled와 복원 |
| 8 | design-system.json | PASS | title "Ranikun Labs Design Foundation". lastChange.note에 v1.0.0 포함. 나머지 키는 LIVE_OLD와 동일(lastChange만 변경) |

## 참고 사항 (판정 아님)
- 기존 lastChange.note는 v1.1 리뷰 문구였고, 새 문구는 v1.0.0 적용 문구임.
- 보관본(archived)에는 "학습 기록" 등 옛 용어가 그대로 있음. 활성 화면에는 없음.
- 점검 1의 목록 해시는 전체 156개를 옮겨 적지 않음. 대신 132개를 실제 다운로드해 해시를 직접 계산함(더 강한 검증).
- 모두 PASS. 실행하지 못한 항목은 4번 폰트 바이트 대조 1건뿐(NOT_RUN, 사유 위 표).
