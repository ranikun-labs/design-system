# v1.1 규칙: 넓은 화면 두 칸 동작

> **정식 규칙(v1.1 규칙 층, `docs/rules/`).** 정식(2026-12-08, Owner 병합 확인). 원 초안 PR #13(`docs/drafts/v1.2-wide-layout.md`, `18333f7`), Jira RPL-256. 승격 위치는 2026-12-07 `docs/rules/` 결정.
> v1.0.0 원본과 MANIFEST는 바꾸지 않아. 위치·우선순위는 `docs/rules/README.md`. **제품 Host 계약·LOCK이 우선해**(Finance Tablet Portrait 상단 한 줄 내비, Carelog 가로 1100 2단 LOCK). 구간 값(768/1100 등)은 권고 그대로야(`responsive-layout.md` R1).
> 승격 원칙(Owner 2026-12-08): **제품 코드 근거로 적용이 확인된 W만 정식**(§1), 근거 없는 W는 §3 **다음 단계 계획(비규범, 규칙 아님)**, 위반이 알려진 것은 §2 **알려진 미충족**.

- 재현 기준 SHA: Finance `finance-harness-fe` dev `41a9820`(2026-12-08, 이 세션 확인. #13 당시 근거 `fb2556a`는 재확인함). Carelog `carelog-fe` dev `a29600e`(Main 대조 2026-12-08: W1·W3·전환 폭은 Main 직접 확인, 나머지는 Main 보조 에이전트 조사).
- **정식으로 둔 기준(#20·#21 선례):** Finance 기준 구현이 있고 Owner가 결정한 방향(2026-12-03·04 #13 결정)인 W는 정식으로 두고, Carelog가 아직 따르지 않으면 §2 알려진 미충족에 올려. 두 제품 모두 구현이 없거나 근거가 없는 W는 §3 계획.
- Carelog 두 칸 전환 조건: `adaptiveHostModel.ts:12` `availableWidth >= 1100 && 가로`. availableWidth는 rail 80px(`SideNavigationRail.tsx:23`, 주석 :10-11)을 뺀 폭이라 화면 폭 기준 1180(코드 추론, INFERENCE).
- 적용 범위: 두 칸을 쓰는 모든 화면(현재 쓰는 곳과 새로 쓰는 조건은 `docs/04` §4)에서 **두 칸이 실제로 켜진 폭**(켜지는 폭은 Host가 정함). 새로 두 칸을 쓰는 화면도 §1의 W3~W7을 지켜. 브라우저 `[테스트]`는 이번에 새로 만들지 않았어(NOT_RUN). 아래 테스트 근거는 제품 저장소에 이미 있는 것.
- 소개 화면에서 그림과 설명을 나란히 두는 구성은 목록과 상세의 두 칸이 아니야. `responsive-layout.md` §1.1에서 골라. 움직임은 `motion.md` §1.12야.
- 상세 열·본문 폭(720/672)은 `responsive-layout.md` **R4**가 정해. 여기서 다시 정하지 않아.
- **v1.1.0 반영 완료(2026-12-08):** `docs/04` §4에 이 문서 링크와 정식 W3~W7 한 줄 요약을 넣었어(원 초안 §5 표 전체는 옮기지 않음. 계획 W는 §1로 승격될 때 요약에 더해).

## 1. 정식 규칙

| # | 규칙 | Finance 근거 (`41a9820`) | Carelog 근거 (`a29600e`) |
|---|---|---|---|
| W3 | 두 칸에서는 **옆 목록으로 돌아가는 중복 버튼만** 숨겨. 제목 구조(h1)는 DOM에 남겨 | `src/pages/JournalDetailPage.tsx:45-46`(주석), `src/styles/globals.css:432-438`(`.journal-detail-header` `display: contents`, `.journal-detail-back` `display: none`), `e2e/journal-adaptive.spec.ts:282` "hides the Detail back link only where the two-pane workspace is shown" | **미충족:** `CustomerDetailPage.tsx:324-327` `onBack`이 화면 모드와 상관없이 항상 보임 (Main 확인) → §2 |
| W4 | 칸의 주 행동은 칸 머리 안(제목 줄 오른쪽이 기본). 강도는 `docs/02` §7 | 목록 칸 머리의 작은 "새 기록" 링크 `src/components/journal/JournalList.tsx:228-236`, 44px 대상 `e2e/journal-adaptive.spec.ts:144` | **일부:** 수정 링크는 `PageHeader` `trailing`으로 제목 줄(:328-333). "+ 일정"(`CustomerDetailPage.tsx:417`, 정의 :241-262)은 두 칸에서 NOT_RUN (`a29600e`, Main 보조 에이전트 조사) |
| W5 | **미선택**(안내 1줄 + 유도 1줄, 버튼 0, 목록이 비면 그리지 않음)과 **열 수 없는 상세**(없음·권한 없음 안내 + 목록으로)를 구분 | 미선택 `src/components/journal/JournalWorkspace.tsx:22,37,60-66`(`detailPrompt`, `hasSelectableRecords`), 열 수 없는 상세 `src/pages/JournalDetailPage.tsx:97-100,339`(`notFound` + `listAction`) | **미충족:** 선택 전엔 상세 칸 자체가 없음(`AdaptiveHost.tsx:436` `hasSecondary`), 없음·권한 없음 모두 `AppNotFoundPage`(`CustomerDetailPage.tsx:181`)로 구분 없음 (`a29600e`, Main 보조 에이전트 조사) → §2 |
| W6 | rail = 주 화면 이동, 헤더 = 제품·현재 화면 식별·계정·화면 모드. rail 폭에서 헤더에 주 화면 이동 항목을 두지 않아. Finance 세로 태블릿 헤더 한 줄 내비는 보존 | `src/components/layout/TabLayout.tsx:35-37`(헤더 내비 자리는 상단 내비 폭에서만 사용 `isTopNav ? headerNavSlot : null`), `src/components/layout/AppShell.tsx:69` 헤더 슬롯, `docs/nav-map.md` Viewport 표·상단 내비 설명 | **충족(해당 범위):** 상단 헤더 없이 rail만(`AppShell.tsx:20-60`), 내비 중복 없음, 계정 접근은 rail 설정 링크. "헤더 유지"는 해당 없음 (`a29600e`, Main 보조 에이전트 조사) |
| W7 | 활성 보조 행동에 Disabled 모양(배경 있는 버튼·입력칸은 `surface.control` + `text.tertiary`, 배경 없는 글자 버튼과 선택 칩은 `text.disabled`)을 쓰지 않아. Disabled 모양은 실제 비활성에서만 | `rg 'text-disabled' src` 결과 2곳 모두 `disabled:` 변형(`src/components/ui/text-field.tsx:27`, `src/features/journal-edit/JournalEditor.tsx:90`) — 활성 행동 사용 0 | **충족(grep 기준):** `text-disabled`는 `text-field.tsx:28` 한 곳, `disabled:` 조건. 대비·조작은 NOT_RUN (`a29600e`, Main 보조 에이전트 조사) |

- `[검사]` W3: 복귀 링크 숨김은 위 e2e가 담당. W4: 44px 대상은 위 e2e가 담당(Finance). W7: `rg -n 'text-disabled|bg-control.*text-tertiary|text-tertiary.*bg-control' src --glob '!*.test.*'` 결과마다(한 줄에 함께 적힌 클래스만 찾아. 여러 줄로 나뉜 것은 사람이 봐) 같은 요소에 `disabled`/`aria-disabled` 변형이 있는지. 대비(4.5:1/3:1) 검사는 NOT_RUN.

## 2. 알려진 미충족

| # | 내용 | 근거 | 티켓 |
|---|---|---|---|
| W3 | Carelog 두 칸에서도 뒤로 버튼이 보임 | `CustomerDetailPage.tsx:324-327` (Main 확인) | RPL-376 |
| W5 | Carelog 미선택 상태 없음, 없음·권한 없음 구분 없음 | `AdaptiveHost.tsx:436` `hasSecondary`, `CustomerDetailPage.tsx:181` `AppNotFoundPage` | RPL-376 |

## 3. 다음 단계 계획 (비규범 — 규칙 아님)

> **이 절은 규칙이 아니야.** 제품 코드 근거로 적용이 아직 확인되지 않은 항목이야. 제품 적용 → 근거 확인 → 승격 순서로 §1로 옮겨. 원본은 PR #13(열어 둠).

| # | 계획 내용(원 초안) | 정식으로 넣지 않은 이유 |
|---|---|---|
| W1 | 목록 칸 기본 선호 폭 360, 상세 칸은 남은 폭(상세 폭은 R4). "원래 기록 \| 복기 작성"에는 미적용 | 두 제품 모두 미구현: Finance 비율 폭 `minmax(300px, 0.38fr)`(`src/styles/globals.css:392`), Carelog `AdaptiveHost.tsx:814` `grid-cols-2`(1:1)·두 칸 상세 폭 상한 없음(:842-851). 티켓 Finance **RPL-375**, Carelog **RPL-376** |
| W3 보강 | 두 칸에서도 상세 안 하위 경로 복귀와 브라우저 뒤로가기는 유지 | 인용한 e2e(`journal-adaptive.spec.ts:282`)는 복귀 링크 숨김만 확인. 하위 경로·브라우저 뒤로 근거 없음 |
| W4 보강 | 긴 제목·200% 확대에서 겹치면 행동을 다음 줄로 허용 | 인용한 e2e(`:144`)는 44px 대상만 확인. 줄바꿈 근거 없음 |
| W2 | 같은 위계의 두 칸 제목은 공통 시작선(상자 정렬 ≤1px + 글자 기준선 캡처) | 두 제품 모두 정렬 장치·테스트 근거 없음(Carelog 목록 h1 `CustomersPage.tsx:56`, 상세 `PageHeader` :324-327, 렌더링 NOT_RUN) |
| W8 | 한 칸 ↔ 두 칸 전환 중 선택 ID·입력값·목록 복귀 위치 보존 | Finance 근거 없음. Carelog 일부(선택·스크롤 보존 `AdaptiveHost` :49-54·:631-660, `CustomersPage.tsx:26-41`, 모드 전환 시 다시 그림 :696, 입력값은 추론) — 테스트 없음 |
| W9 | 상세 주소: 직접 진입·새로고침·뒤로·앞으로에서 같은 기록, 창 크기 변경은 이력 추가 없음 | 두 제품 모두 상세 고유 경로는 있음(Finance `APP_ROUTE_PATHS.journalDetail`, Carelog :494-500, 크기 변경 때 navigate 없음 :121-156). history 단언 테스트 없음 |
| W10 | 좁은 폭에서 상세를 닫으면 고른 목록 항목으로 포커스 복귀, 넓은 폭 크기 변경에 포커스 유지 | 근거 없음. Finance는 두 칸 선택 → 상세 제목 포커스(`e2e/flow-harness.spec.ts:120`)만, Carelog는 일정·폼에만 포커스 복귀(:699-746) |
| 검사 폭 | 짧은 가로 폰, Finance 1023↔1024, Carelog 1179↔1180, 같은 폭 세로. 힌지 제외 | 검사 실행 근거 없음 |

## 4. 확인 상태

- 이 세션 확인: Finance `41a9820` 파일·줄(§1~§3).
- Carelog `a29600e`: Main 대조 반영(2026-12-08). 브라우저 `[테스트]`는 두 제품 모두 NOT_RUN.
