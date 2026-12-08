# v1.1 규칙 층 (`docs/rules/`)

v1.0.0 원본(`MANIFEST.sha256` 대상: `docs/01~10`, `AI_START_HERE.md`, `CHANGELOG.md`, 토큰)은 동결돼 있어. v1.1부터 승격되는 공통 규칙은 원본을 고치지 않고 이 폴더에 둬.

## 읽는 순서와 우선순위

1. `AI_START_HERE.md`(v1.0.0)를 먼저 읽어.
2. 그다음 이 폴더의 규칙을 읽어. 같은 주제에서 이 폴더 규칙이 v1.0.0 문서(`docs/04`·`docs/05`)와 다르면 **이 폴더가 우선**이야(더 나중에 승격된 규칙).
3. 제품 기능 계약 정본과 제품 Host·LOCK은 여전히 이 폴더보다 우선해(`AI_START_HERE.md` §3-1·§3-2).
4. `docs/drafts/`는 비규범 초안이야. 따라 만들지 마.
5. 이 규칙 층은 `AI_START_HERE.md` §3 항목 6의 "캔버스 v1.1 문서"(`reference/canvas-v1.1/`)가 **아니야.** 또 토큰 값과 `docs/02` Foundation보다 **아래**야(§3 항목 3·4). 같은 주제에서 `docs/04`·`docs/05`보다만 우선해.

## 규칙 목록

| 규칙 | 파일 | 승격 | 원 초안 PR |
|---|---|---|---|
| 저장 결과와 다음 행동 | `save-outcome-and-next-action.md` | 2026-12-07 Owner 승인 | #10 |
| 움직임 최소 규칙과 체감 기준선 | `motion.md` (시안 `assets/float-notice-*`) | 2026-12-07 Owner 승인 | #11 |
| 화면 요소 전환(시트·폼 패널·확인창) | `motion.md` §1.9 (나머지 계획은 §9, 비규범) | 2026-12-08 Owner 결정(일부 승격) | #15 |
| 반응형 레이아웃(폭 단계·가운데 묶음·랜딩·상세 폭·375+1440) | `responsive-layout.md` (나머지 계획은 §3, 비규범) | 2026-12-08 (근거 있는 항목만, 병합 때 Owner 확인) | #16 |

## 변경 기록

`docs/rules/CHANGELOG.md`.
