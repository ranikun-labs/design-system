# [Astra · 독립 연구 검토] 우리 디자인 시스템 문서와 반응형 기준을 대기업 사례와 비교

역할: 독립 연구 검토자. **읽기 전용**이다.
- 저장소·Jira·Confluence에 쓰지 않는다. PR 코멘트·리뷰도 쓰지 않는다.
- 이 환경에 저장소가 없으면 GitHub에서 고정 SHA로 읽는다: `https://github.com/<owner>/<repo>/blob/<SHA>/<경로>` 또는 `gh api repos/<owner>/<repo>/contents/<경로>?ref=<SHA>`. 접근이 안 되면 그 항목을 `NOT_RUN`으로 적고 멈추지 않는다.
- 외부 웹 조사는 **공식 1차 자료만** 쓴다(디자인 시스템 공식 사이트, W3C, 공식 기술 블로그). 2차 블로그·요약 글은 근거로 쓰지 않는다.
- 서버·빌드를 띄우지 않는다. 하위 Agent·세션·예약을 만들지 않는다. 1회만 본다.

## 왜 하는가
Finance·Carelog는 태블릿·데스크톱에서 "늘어난 휴대폰"처럼 어색하게 보였다. 원인은 우리 디자인 시스템의 반응형 기준이 구간만 정하고 칸 너비·배치를 "제품이 알아서"로 비워 둔 데 있었다. 그래서 v1.2 넓은 화면 규칙 초안(W1~W7)을 썼다.
이번 검토로 두 가지를 판단한다.
1. 이 초안이 업계 표준에 비춰 맞는 방향인가, 무엇이 빠졌나.
2. 우리 디자인 시스템 문서(Confluence 전략 문서 + Git 정본)가 대기업 디자인 시스템 문서와 비교해 무엇이 부족한가.
Owner는 결과를 보고 v1.2 초안을 고칠지, 문서 구조를 손볼지 정한다. **전면 개편은 하지 않는다.** 기존 규칙을 기본/상세로 넓히는 방향이 전제다.

## 전제 (다시 논의하지 않음)
- Foundation v1.0.0 값과 MANIFEST는 바꾸지 않는다.
- 제품 레이아웃 약속이 공통 규칙보다 우선한다.
  - Carelog: 두 칸은 가로 화면에서 사용 가능 폭 1100 이상일 때만 켜진다(메뉴 80px이라 실제 1180px부터). 1100 기준, 메뉴 80px, 가로 조건은 LOCK이다. 칸 비율은 LOCK 밖이다.
  - Finance: 문턱값이 디자인 시스템과 다르다. 768 / 1024 가로 / 1280, host 1360, 콘텐츠 폭 660·760(`src/constants/layout.ts`). 태블릿 세로는 상단 메뉴가 앱 헤더와 한 줄, 태블릿 가로부터 좌측 rail, 2칸은 필요한 맥락에서만(`docs/nav-map.md`:44-58).
  - 즉 지금 디자인 시스템(768/1100)·Finance(768/1024/1280)·Carelog(768/1180 실효) 세 문턱값이 다르다. 이 차이 자체가 검토 대상이다.
- v1.1(#10 저장 결과, #11 움직임, #12 날짜)은 이번 범위 밖이다.

## 기준 자료
- **세 저장소(design-system, finance-harness-fe, carelog-fe)는 비공개다.** 접근이 안 되면 맨 아래 부록 A~D(Main이 고정 SHA에서 그대로 옮긴 원문)를 근거로 쓰고, 부록에 없는 파일은 `NOT_RUN`으로 적는다.
- **Confluence 전략 문서:** https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/42500098 "AI Native Design Engineering — 외부 기술 흡수와 디자인 시스템 발전 전략" v2(2026-11-24). 접근이 안 되면 아래 요약을 원문 대신 쓴다(Main이 v2에서 옮김).
  - 목차: 1 핵심 판단 / 2 현재 자산과 Gap / 3 외부 원문(OpenAI·토스·네이버·Atlassian, 외부 기술 카탈로그) / 4 구조와 동작 / 5 B+C 표현 문법 / 6 진화 로드맵(성숙도 6단계: Foundation → Grammar → Executable Components → AI-readable → AI Toolchain → Ecosystem) / 7 유스케이스와 Pilot AC / 8 외부 기술 흡수·거버넌스 / 9 다른 개발 영역 확장 / 10 다음 결정 / 11 문서 상태
  - 반응형 관련 서술은 두 곳뿐이다. §5 표 "환경" 행: "제품 브랜드 / Light·Dark / 밀도 / Responsive — 제품 Host와 기존 계약 우선. 신규 제품 실제 요구 발생 시 확장." §7.1 AC: "320/375/393 및 제품별 Responsive 검증".
  - 정본 위치: 토큰 값·컴포넌트 규범·디자인 QA는 Design System Git이 소유하고, Confluence는 전략·연구 문서다(§2.2).
- **Git 정본:** `ranikun-labs/design-system` 커밋 `f283e76` 기준으로 읽는다.
  - `AI_START_HERE.md`, `docs/02-foundation.md`, `docs/04-guidelines.md` §4 반응형, §5 스케일 밖 값(220·360·720 등 "FE Host 결정")
- **v1.2 초안:** https://github.com/ranikun-labs/design-system/pull/13 head `101d967`, `docs/drafts/v1.2-wide-layout.md`.
- **제품 약속:**
  - Carelog `ranikun-labs/carelog-fe` `dev` `f8b5145`: `docs/design/carelog/README.md` "Responsive foundation"(:100-125)
  - Finance `ranikun-labs/finance-harness-fe` `dev` `5714fe9`: `docs/nav-map.md`(:44-58), `docs/product-policy.md`, `src/constants/layout.ts`
- Confluence 문서 §3·§3.2의 AI 도구 후보(Figma MCP, Storybook, DESIGN.md 등)는 이미 조사됐다. 다시 조사하지 않는다. 이번에는 반응형·레이아웃과 문서 구조만 본다.
- **비교 대상(공식 자료, 해당하는 것만):** Material Design 3 (window size classes, canonical layouts의 list-detail), Apple HIG (layout, size classes, split view), Microsoft Fluent 2 (layout/responsive), IBM Carbon (2x grid, breakpoints), Atlassian Design (grid/layout), Shopify Polaris 등. W3C WCAG 2.2 1.4.10 Reflow, 1.4.4 Resize text. 한국 기업(토스·네이버 등)은 공개 1차 자료가 있을 때만 쓴다.

## 확인할 것
1. **반응형 기준의 틀:** 대기업은 기기 이름이 아니라 무엇을 기준으로 나누나(창 크기 클래스, 사용 가능 폭, 컨테이너 기준 등). 세 문턱값(DS 768/1100, Finance 768/1024/1280, Carelog 실효 1180)을 공통 기준으로 묶어야 하는지, 공통 "구간 이름"만 두고 값은 제품이 정해도 되는지 추천 1개를 낸다.
2. **목록·상세 2칸 패턴:** 칸 너비(고정/비율/최소·최대), 상세 미선택 상태, 뒤로가기, 선택 유지, 화면 크기가 바뀔 때 상태 보존, 포커스 이동 순서를 대기업은 어떻게 정하나. W1~W5와 비교한다.
3. **상단 바와 내비게이션의 역할 분리(W6 보류 건):** 사이드 내비·레일이 있을 때 상단 앱 바를 어떻게 다루나. 우리 추천안(상단 바 유지, 메뉴=이동, 상단 바=화면 이름·계정·모드)이 업계 관례와 맞나.
4. **v1.2에서 빠진 것:** 실패모드 위주로 본다. 예: 가로 폰, 접는 기기, 글자 200% 확대, 320 Reflow, 창 크기 변경 중 입력 중인 내용 보존, 칸별 주소(딥링크).
5. **문서 구조 비교:** 대기업 디자인 시스템 문서는 반응형·레이아웃 규칙을 어떤 구조로 싣나(원칙 → 기준 → 패턴 → 예시 → 검사). 우리 Confluence 전략 문서와 Git 정본의 역할 분리는 맞나. 빠진 문서(예: 레이아웃 패턴 문서, 결정 기록)는 무엇인가.

## 하지 말 것
- 새 디자인 시스템 설계나 전면 개편 제안
- 우리 Foundation 값, Carelog LOCK 값, v1.1 내용의 재논의
- 출처 없는 "대기업은 보통 ~한다" 서술. 근거마다 URL을 붙인다.

## 출력 (한국어, 60줄 이내)
1. 결론 3줄: v1.2 초안이 맞는 방향인가 / 가장 큰 빈칸 1개 / 추천 1개
2. 업계 비교 표: 항목 | Material·Apple·Fluent·Carbon 등 공식 기준(URL) | 우리 현재 | 차이와 위험
3. v1.2 W1~W7별 판정: `유지` / `수정`(최소 수정안) / `추가 필요`
4. v1.2에 추가할 규칙 후보: 최대 5개, 각각 근거 URL과 `[검사]` 방법 1줄
5. 문서 구조 개선: 최대 3개, 추천 1개 명시
6. Owner 결정 필요: 추천 1개씩
7. 근거 구분: 공식 자료 확인(SOURCE) / 추론(INFERENCE) / 확인 못 함(UNKNOWN, NOT_RUN)

---

## 부록 (저장소가 비공개라 접근이 안 될 때 원문 대신 쓴다. Main이 고정 SHA에서 그대로 옮김)

### A. design-system `f283e76` `docs/04-guidelines.md` §4 반응형
```
## 4. 반응형

- 아래는 공통 **기본 권고**야. 제품 Host와 기존 계약이 우선해: Finance Tablet Portrait 상단 내비게이션 등 기존 Finance Host 배치를 보존하고, Carelog의 가로 1100 이상 2단 LOCK은 그대로야.
- 폰 단일 열이 기본이야. 768부터 좁은 레일, 1100부터 사이드 내비를 써(권고).
- 데스크톱은 폰 화면을 늘리지 않고 구성을 다시 짜(목록 | 상세, 본문 | 보조).
- 2-pane은 Finance 저널 목록 | 상세, 복기의 원래 기록 | 복기 작성, Carelog 고객 목록 | 방문 상세에만 써.
- 320 CSS px에서도 가로 스크롤 없이 보여야 해(WCAG 1.4.10). 글자 200% 확대(1.4.4)는 FE 단계에서 검증해(NOT_RUN).
- 375와 393은 보조 검증 폭이야.
```
§5 스케일 밖 값 중 레이아웃 행:
```
| 393, 1360, 220, 360 | 미리보기 프레임, 사이드 내비, 2-pane 열 폭 | 레이아웃 폭(토큰 대상 아님, FE Host가 결정) |
| 852, 860, 720 | 미리보기 최소 높이, 읽기 폭 최대 | 미리보기 프레임 / 데스크톱 가독 폭(Host 결정) |
```

### B. carelog-fe `dev` `f8b5145` `docs/design/carelog/README.md` Responsive foundation
```

## Responsive foundation

- `375px`: phone, single column, bottom navigation.
- `768px` portrait: single column, side navigation rail, content width approximately `520px`.
- `1024px` portrait: large-mobile single column, content width approximately `560px`.
- A two-pane composition may activate only when available width is at least `1100px` and the
  viewport is landscape.
- `1180px+` landscape is two-pane capable.

Shell behaviour (PR-2) and where it deliberately differs from the Foundation v1.0.0 responsive
recommendation (0-767 bottom tabs, 768-1099 narrow rail, 1100+ sidebar / two-pane). **The Host
contract wins**; the differences are:

- The 80px rail is also the width that makes `availableWidth = viewport - 80`. A two-pane therefore
  starts at a **1180px** landscape viewport, not 1100. At a 1100px landscape viewport
  `availableWidth` is 1020, so the host stays single-column by contract (not a defect). The
  v1.0.0 "1100+ sidebar" is not adopted; a wider sidebar would raise the threshold further.
- Changing the 1100 threshold, the 80px rail width, or the landscape condition changes the LOCK
  value and needs an Owner gate. PR-2 changes none of them (`adaptiveHostModel.test.ts` pins them).
- Safe area: top/left/right are applied once on `AppShell` (and the public/auth chrome), bottom by
  `BottomNavigation` (phone) or the shell (>= 768). The viewport already uses `viewport-fit=cover`.
```

### C. finance-harness-fe `dev` `5714fe9` `docs/nav-map.md`
```

| Viewport | Primary navigation | Content contract |
| --- | --- | --- |
| Phone | 하단 검토/저널 | 단일 column. 검토 결과·작성·상세·복기는 context back navigation 사용 |
| Tablet Portrait | 상단 검토/저널 — 앱 헤더의 제품 이름·내비·로그인과 **한 줄** | 480px phone cap 없는 readable single column |
| Tablet Landscape | 좌측 rail 검토/저널 | 필요한 맥락에서만 2-pane |
| Desktop | 좌측 rail 검토/저널, Bottom Navigation 없음 | 최대 2 major surfaces |

Breakpoint·콘텐츠 폭 값은 [`src/constants/layout.ts`](../src/constants/layout.ts)가 명시한다
(768 / 1024 landscape / 1280, host 1360, 콘텐츠 660·760, 터치 44). Tablet 이상은 DOM도
내비가 본문 앞이고, Phone은 본문 뒤(하단)다. 모든 `/app` 화면 첫 포커스는 본문 건너뛰기 링크이고,
그 대상은 `<main id="main">`(`MAIN_LANDMARK_ID`)이다. 768 경계에서 내비가 다시 마운트돼도
직전에 내비 링크에 있던 포커스는 같은 탭으로 이어받는다.

상단 내비 viewport(`TOP_NAV_MEDIA_QUERY`: 768~1023, 1024~1279 세로)에서는 `TabLayout`이
내비를 앱 헤더 안(`HeaderNavSlotContext`)으로 옮겨 **제품 이름 → 내비 → 로그인** 한 줄을
만든다(DOM 순서 = 시각 순서). 내비는 자체 막대를 갖지 않고, 계약(`BOTTOM_TABS`·`aria-current`·
단일 `<nav>`·본문 건너뛰기)은 그대로다. 헤더 밖 내비는 Phone 하단과 rail(1024 가로·1280+)뿐이다.

2-pane 저널 상세 열은 pane이 넓어져도 최대 720(`JOURNAL_DETAIL_MAX_WIDTH_PX`, padding 포함)에서
가운데에 묶는다. 1280+ 검토 결과의 보조 열은 보이는 높이(100dvh − 헤더 − 여백)를 넘으면 열 안에서
```

### D. design-system PR #13 `101d967` `docs/drafts/v1.2-wide-layout.md` 전문
````markdown
# [DRAFT · 비규범] v1.2 넓은 화면 레이아웃: 2-pane 기본/상세 규칙

> **이 문서는 규범이 아니야.** `AI_START_HERE.md` §2 읽는 순서와 §3 충돌 우선순위에 들어가지 않고, `docs/02`·`docs/04`를 바꾸지 않아. MANIFEST에도 등록하지 않아(MANIFEST는 v1.0.0 원본 목록).
> 정본 반영은 `AI_START_HERE.md` §7 절차(두 제품 확인 → 독립 검수 → Owner 승인 → `docs/04` §4·§5, `docs/02` §8·§9, QA 갱신)로만 해.

- 상태: Draft (2026-12-03), base `main` `f283e76`. v1.1 초안(#10·#11·#12)과 독립.
- 말투는 `docs/04` §2(해요체), 작성 원칙은 `README.md` "규칙 작성 원칙"(충돌하면 먼저 기본/상세로 확장, 예외는 최후 수단).

## 0. 해결할 문제

태블릿·데스크톱에서 앱이 **늘어난 휴대폰**처럼 보여. 정본 `docs/04` §4는 구간(폰 단일 열 / 768 좁은 레일 / 1100 사이드 내비, 권고)과 2-pane 사용처만 정하고, 칸 너비·읽기 폭은 §5에서 "FE Host가 결정"(220, 360, 720)으로 남겨 뒀어. 제목 정렬·주 행동 위치·빈 상세는 규칙이 없어. 그래서 두 제품이 각자 다르게 만들었어.

이 초안은 `docs/04` §4를 **기본(구간·사용처, 지금 그대로) + 상세(2-pane 안쪽 구성)**로 확장해. 새 토큰·색·간격 값은 만들지 않아.

**기존 Host 계약이 우선해(`docs/04` §4 첫 줄).** Finance Tablet Portrait 상단 내비, Carelog 가로 1100 이상 2단 LOCK은 건드리지 않아. 후보가 이 계약과 부딪히면 규칙으로 쓰지 않고 §3 Owner 결정으로 올려.

## 1. 근거

| 근거 | 위치 | 확인 |
|---|---|---|
| Main 관찰 7건 (768·1280 Light 캡처) | Main 세션 로컬 이미지. Finance #84 `fb2556a` 저널 목록·상세, Carelog #69 `87c77f0` 일정·고객 상세 | 이미지 이 세션 열람 불가. 서술만 근거 |
| Finance 레이아웃 코드 | finance-harness-fe PR #84 head `fb2556a`: `src/constants/layout.ts`, `src/styles/globals.css:378-403`, `src/components/journal/JournalWorkspace.tsx`, `src/components/layout/AppShell.tsx`, `src/pages/JournalDetailPage.tsx:45-46`, `docs/nav-map.md:44-60` | 이 세션 직접 확인 |
| Carelog 코드 | carelog-fe `87c77f0` | **NOT_RUN** (이 세션 저장소 접근 없음) |

관찰 한계: 일부 화면이 휑한 건 fixture 데이터가 적은 탓도 있어. 이건 규칙 근거로 쓰지 않아.

## 2. 상세 규칙 (2-pane 안쪽)

적용 범위: `docs/04` §4가 2-pane을 허용한 곳(Finance 저널 목록 | 상세, 복기 원래 기록 | 복기 작성, Carelog 고객 목록 | 방문 상세)에서 **2-pane이 실제로 켜진 폭**. 언제 켜지는지는 각 제품 Host가 정해(Finance 1024 가로·1280 이상, Carelog 가로 1100 이상 LOCK).

### W1. 목록 칸은 고정 폭, 상세 칸이 나머지 — **채택**

- 목록 칸은 `docs/04` §5의 기존 값 **360**으로 고정해. 상세 칸은 나머지를 채우고, 안쪽 읽기 본문은 기존 값 **720**을 넘지 않게 가운데 묶어.
- 이유: 비율(fr)로 나누면 넓은 화면에서 목록이 상세만큼 커져서 위계가 뒤집혀(관찰 1).
- Carelog 2단 LOCK은 "언제 2단인가"만 정해. 칸 비율은 LOCK 밖이라 이 규칙과 부딪히지 않아(LOCK 원문 대조는 NOT_RUN).
- 두 제품 현재 → 이행 후보:
  - Finance: 목록 `minmax(300px, 0.38fr)`(`globals.css:392`) → 360 고정 후보. 상세 720 상한은 이미 있음(`JOURNAL_DETAIL_MAX_WIDTH_PX`).
  - Carelog: 1280에서 목록이 화면의 약 50%(관찰 1) → 360 고정 + 상세 채움 후보. 코드 NOT_RUN.
- `[검사]` `[테스트]` Playwright 1280×800·1360×900에서 목록 칸 `getBoundingClientRect().width === 360`, 상세 읽기 본문 폭 ≤ 720 단언.

### W2. 두 칸의 제목은 같은 기준선 — **채택**

- 목록 칸 제목과 상세 칸 제목의 위쪽 여백·글자 역할(`type-section-title` 등 같은 타이포 역할)을 맞춰 **같은 기준선**에 놓아.
- 이유: 두 칸이 한 화면이라는 신호. 어긋나면 두 앱을 붙여 놓은 것처럼 보여(관찰 2).
- 두 제품 현재 → 이행 후보: 두 제품 모두 어긋남(관찰 2, 어느 제품 화면인지 Main 서술에 구분 없음). 원인 코드는 NOT_RUN.
- `[검사]` `[테스트]` 2-pane 폭에서 두 칸 제목 요소의 `getBoundingClientRect().top` 차이 ≤ 1px(또는 텍스트 baseline을 `Range.getClientRects()`로 비교).

### W3. 2-pane에서는 상세의 뒤로가기를 숨김 — **채택**

- 뒤로가기는 **좁은 화면 전용**이야. 목록이 옆에 있으면 숨겨. 접근성 이름·제목 구조(h1)는 DOM에 남겨.
- 이유: 목록이 이미 보이는데 뒤로가기가 있으면 "어디로 돌아가지?"가 생겨(관찰 3).
- 두 제품 현재 → 이행 후보:
  - Finance: 이미 그렇게 함(`JournalDetailPage.tsx:45-46` 주석, `globals.css`가 2-pane 조건에서 숨김). **기준 구현.**
  - Carelog: 2분할 상세에 뒤로가기가 남아 있음(관찰 3) → Finance 방식 후보. 코드 NOT_RUN.
- `[검사]` `[테스트]` 2-pane 폭에서 상세 뒤로가기 요소가 `toBeHidden()`, 좁은 폭에서 `toBeVisible()`.

### W4. 칸의 주 행동은 칸 제목 줄 오른쪽 — **채택**

- 칸 단위 주 행동(예: "+ 일정")은 그 칸 제목과 **같은 줄 오른쪽**에 둬. 혼자 한 줄을 차지하지 않아. 강도는 `docs/02` §7 세 질문으로 정해(목록 칸이면 보통 Subtle).
- 제목이 길어 한 줄에 안 들어가면 제목이 먼저 줄바꿈하고 행동은 오른쪽 위에 남아. 320 폭 단일 열 규칙(`docs/04` §4 Reflow)은 그대로야.
- 이유: 행동이 혼자 한 줄이면 내용이 한 줄 밀리고, 칸의 머리가 두 개로 보여(관찰 4).
- 두 제품 현재 → 이행 후보: Carelog 768에서 "+ 일정"이 혼자 한 줄(관찰 4) → 제목 줄 오른쪽 후보. Finance 해당 없음 확인은 NOT_RUN.
- `[검사]` `[테스트]` 칸 제목과 주 행동 버튼의 `getBoundingClientRect()` 세로 범위가 겹침(같은 줄). `[캡처]` 768·1280.

### W5. 상세 미선택 상태(빈 상세) — **채택**

- 2-pane에서 아무것도 고르지 않았으면 상세 칸에 **안내 1줄 + 선택 유도 1줄**을 가운데 둬. 행동 버튼은 두지 않아(행동은 목록 칸에 있음).
- 목록이 비어 있으면 빈 상세를 그리지 않고 목록 칸의 빈 상태가 화면을 책임져(같은 원인을 두 곳에 말하지 않음).
- 두 제품 현재 → 이행 후보:
  - Finance: 이미 있음(`JournalWorkspace.tsx` `detailPrompt.heading`·`description`, 목록이 비면 그리지 않음 `hasSelectableRecords`). **기준 구현.**
  - Carelog: 정의 없음(관찰 5) → Finance 방식 후보. 코드 NOT_RUN.
- `[검사]` `[테스트]` 상세 경로가 아닐 때 상세 칸에 제목 1개 + 설명 1개, 버튼 0개. 목록이 비면 상세 칸 내용 0.

### W6. 사이드 내비와 상단 바가 함께 보일 때 — **보류 (Owner 결정, §3-1)**

- 관찰 6: Finance 1280에서 왼쪽 rail과 상단 앱 헤더가 함께 보여.
- Finance Host 근거가 있어: `docs/nav-map.md:46`(Desktop: 좌측 rail), `:57`("헤더 밖 내비는 Phone 하단과 rail뿐") — 즉 rail 폭에서도 앱 헤더(제품 이름·로그인·화면 모드)는 **현재 계약상 존재**해(`AppShell.tsx` 헤더는 폭과 상관없이 렌더). 그래서 규칙으로 쓰지 않고 Owner 결정으로 올려.
- `[검사]` 결정 뒤: `[테스트]` 1280에서 `nav` 요소 개수와 헤더 내 내비 슬롯 비어 있음 단언.

### W7. 넓은 화면의 보조 행동이 비활성처럼 보임 — **채택 (기존 규칙 적용)**

- 새 규칙이 아니라 `docs/02` §7 적용이야. "AI에게 물어보기" 같은 보조 행동은 Neutral 또는 Text로 낮춰도 되지만, **활성 행동에 Disabled 모양(`surface.control` + `text.disabled`)을 쓰지 않아.** Disabled 모양은 실제로 못 누를 때만 써.
- 넓은 화면에서는 주변 여백이 커져 낮은 강도가 더 흐리게 보여. 강도를 올릴지는 세 질문으로 다시 판단해.
- 두 제품 현재: 관찰 7(어느 제품인지 Main 서술에 없음, Carelog `AssistantSurface`로 추정·NOT_RUN). 원인이 Disabled 조합인지 단순히 낮은 대비인지 UNKNOWN.
- `[검사]` `[grep]` 활성 버튼·칩에 `text-disabled`(또는 `text.disabled` 매핑 클래스)가 `disabled`·`aria-disabled` 없이 쓰인 곳 0건: `rg -n 'text-disabled' src --glob '!*.test.*'` 결과마다 같은 요소에 `disabled`/`aria-disabled`가 있는지 확인. `[관찰]` 강도 판단은 사람 판정.

## 3. Owner 결정 필요

| # | 질문 | 추천 1개 | 이유 |
|---|---|---|---|
| 1 | rail이 있을 때 상단 앱 헤더를 없앨까(W6) | **헤더를 유지하고 역할을 나눠:** rail = 화면 이동, 헤더 = 계정·화면 모드·제품 이름. 헤더 높이는 줄이지 않고 내비 항목은 헤더에 두지 않음 | Finance nav-map 계약을 바꾸지 않고 "두 내비가 겹친다"는 인상만 없앰. 헤더를 없애면 로그인·화면 모드 자리를 새로 정해야 해서 Host 변경이 커짐 |
| 2 | 넓은 화면 규칙을 "권고"로 둘까 "규칙"으로 올릴까 | **구간(768/1100 등)은 권고 유지, W1~W5(2-pane이 켜진 뒤의 안쪽 구성)는 규칙** | 구간은 Host 계약이 이미 제품마다 달라(Finance 1024/1280, Carelog 1100 LOCK) 규칙으로 묶으면 충돌. 안쪽 구성은 두 제품이 같은 문제를 겪고 Finance에 기준 구현이 있어 규칙으로 올릴 근거가 있음 |
| 3 | 목록 칸 폭 360이 Carelog 업무 밀도(Compact)에도 맞는가 | **360으로 시작하고 Carelog 캡처로 확인** | 기존 값 재사용 원칙. Carelog 전용 값이 필요하면 근거와 함께 따로 올림(새 값은 지금 만들지 않음) |

## 4. 열린 질문 (결정하지 않음)

- **저장 결과 메시지를 어느 표면(인라인·배너·토스트)에 보여줄지.** 관찰: 토스트가 "다음 일정" 제목을 가림, 저장 결과 불명확 인라인 문구가 상단 연결 배너에 가림. 개별 버그는 개발 레인으로 넘어갔고, 여기서는 질문만 남겨. v1.1 #10(저장 결과)·후속 "오류·알림 수명"과 함께 다뤄야 해.

## 5. 범위 밖

정본 수정, 승격, Merge, 제품 코드, v1.1 PR 수정, 새 토큰·색·간격 값, 구간(breakpoint) 값 변경, Carelog LOCK 변경, Finance Tablet Portrait 상단 내비 변경.

## 6. 확인 상태

- 이 세션 확인: Finance PR #84 `fb2556a` 레이아웃 코드(§1 표).
- NOT_RUN: Carelog 코드 전부(`87c77f0`), 캡처 이미지, Carelog LOCK 원문(칸 비율이 LOCK 밖이라는 판단 포함), W2·W4의 원인 코드.
- UNKNOWN: W7 원인(Disabled 조합인지 대비인지)과 해당 제품.
````
