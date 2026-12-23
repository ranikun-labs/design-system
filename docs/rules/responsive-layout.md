# v1.1 규칙: 반응형 레이아웃

> **정식 규칙(v1.1 규칙 층, `docs/rules/`).** 승격 위치는 2026-12-07 `docs/rules/` 결정을 따라(원 초안 PR #16, Jira RPL-266).
> v1.0.0 원본(`docs/04` §4·§5 포함)과 MANIFEST는 바꾸지 않아. 위치·우선순위는 `docs/rules/README.md`. 제품 Host 계약·LOCK이 이 규칙보다 우선해.
> 승격 원칙(#15와 같음): **제품에 적용돼 근거가 있는 것만 정식 규칙**(§1), 나머지는 §3 **다음 단계 계획(비규범, 규칙 아님)**. 이 원칙의 적용은 병합 때 Owner 확인을 받아.

- 상태: 정식(2026-12-08, Owner 병합 확인). 재현 기준 SHA: Finance `finance-harness-fe` `151de2c`(이 세션 확인), Carelog `carelog-fe` dev `8bd0f1d`(Carelog R1·R2·R5 확인, R4 NOT_RUN).
- 해결할 문제: 넓은 화면에서 본문이 왼쪽 좁은 열에 붙는 등 "반응형이 깨진 것처럼" 보이는 일. 원 초안 §0.

## 1. 정식 규칙

| # | 규칙 | Finance 근거 (`151de2c`) | Carelog 근거 |
|---|---|---|---|
| R1 | **폭 단계 이름은 두 제품 공통:** 모바일·태블릿·데스크톱. **숫자는 각 제품 현재 Host 값 유지**(Finance 768/1024/1280, Carelog 가로 1100 2단 LOCK). **1200은 새로 만드는 화면에만 권고.** `docs/04` §4의 1100은 유지(Owner 2026-12-04 결정 ①) | `src/constants/layout.ts:8-15` `BREAKPOINTS` tablet 768·rail 1024(가로)·desktop 1280 | `src/components/layout/adaptiveHostModel.ts:12` 가용 폭 1100(레일 80px 포함 viewport 1180, `SideNavigationRail.tsx:10-11`). `8bd0f1d`, Main 독립 검수 확인 |
| R2 | **가운데 묶음(범위: 공개 랜딩과 앱 프레임):** 태블릿·데스크톱에서 페이지 내용은 최대 폭 안에서 가운데 정렬해. 왼쪽 정렬 묶음 금지. 위쪽 바와 본문은 같은 최대 폭·같은 가운데 축. **예외:** Carelog 인증 화면(`AuthLayout.tsx:18` 헤더 720 / `:35` 본문 560)은 폭이 다른 별도 틀 | `src/components/layout/PublicLayout.tsx:30` 바 `mx-auto max-w-5xl`, `src/pages/public/PublicHomePage.tsx:13` 본문 `mx-auto max-w-5xl` (`ba9a786`, 2026-12-04, RPL-266) | 공개 화면 `PublicLayout.tsx:22`, `PublicHomePage.tsx:16`(`8bd0f1d`, Main 독립 검수 확인) |
| R3 | **랜딩 틀:** 바깥 폭 **1024**(`max-w-5xl`), 위쪽 바와 본문이 같은 묶음, 글 열 **720** 가운데(Owner 2026-12-04 결정 ②) | `PublicHomePage.tsx:13-14`(바깥 `max-w-5xl`, 글 열 `mx-auto max-w-[720px]`), `PublicLayout.tsx:30` | 해당 없음(Carelog 공개 랜딩은 이번 범위 밖) — NOT_RUN |
| R4 | **상세 읽기 폭:** 상세 열(좌우 패딩 포함) 최대 **720**, 본문 672 가운데 | `src/constants/layout.ts:46-51` `JOURNAL_DETAIL_MAX_WIDTH_PX = 720`(본문 672) | 근거 없음 — **NOT_RUN** |
| R5 | **완료 조건(QA):** 화면 작업은 **375와 1440 확인**을 기본으로 포함(Light). 두 칸 화면은 Host 경계 폭도 함께. 320 Reflow·200% 확대(`docs/04` §4)와 전후 비교 기준선 393×852(`motion.md` §2)는 따로 유지. `docs/04` §4의 375·393 "보조 검증 폭"은 폭 넘침 확인용이고, 화면 작업 완료 조건은 R5가 더해. | `playwright.config.ts:42-45` 'Mobile 375'(375×812), `e2e/mobile-scroll.spec.ts:441` 1440×900 | `playwright.config.ts:22`(375), `:37-38`(1440) (`8bd0f1d`, Main 독립 검수 확인) |

- `[검사]` R2·R3: 1440에서 위쪽 바와 본문 묶음의 `getBoundingClientRect()` left·width가 같고, 묶음 중심이 남은 영역 중심과 같음. R4: 1360에서 상세 열 폭 ≤ 720. R5: PR에 375·1440 캡처 첨부.
- `[검사]` R5 게이트 증거: `images/screens/check-1440.json`(데스크톱 참조 시안 2개, 넘침·대비 실패 0을 check.py가 확인).
- `docs/04` §5 레이아웃 폭 목록에 1024 추가: **v1.1.0 반영 완료(2026-12-08).** `docs/04` §4에도 이 문서 링크와 R1~R5 한 줄 요약을 넣었어.

### 1.1 구성 패턴 고르기 (권장)

R1~R5 안에서 고르는 안내야. 움직임 패턴은 `motion.md` §1.13, 목록과 상세를 함께 쓰는 두 칸은 `wide-layout.md`를 따라. 구성은 움직임에 기대지 않아서, 움직임을 꺼도 모습이 같아야 해.

| 화면 목적 → 패턴 | 쓰지 말 때 | 지킬 것 |
|---|---|---|
| 주인공 하나를 먼저 보이기 → **비대칭 구성** | 비교·표·목록처럼 같은 무게가 뜻일 때 | 묶음은 가운데(R2)를 지키고 그 안에서만 무게를 달리해. 읽는 순서와 DOM 순서를 같게 둬 |
| 구역의 성격 바꾸기, 넓어야 읽히는 그림 보이기 → **전폭·확장 구성** | 이어 읽는 글, 연속된 모든 구역, 업무 화면 | 지금은 소개 화면(`motion.md` §1.12)에서 그림만 글 열 720보다 넓게, 바깥 1024 안까지 가능해(R3). 1024 밖은 아직 안 돼(§3.1). 구역의 단색 바탕 면은 이 표가 새로 허용하지 않아. 기존 R3와 `decoration.md` §1.2로 판단해 |
| 좁은 화면에서도 뜻의 순서 지키기 → **반응형 재배치**. 모든 화면 | 기기마다 다른 내용을 만들려 할 때 | 줄이지 말고 순서를 다시 놓아. 폭뿐 아니라 높이도 봐. 폭 확인은 R5와 320 Reflow를 따라 |

- 시연 그림 옆에 짝지은 짧은 설명은 1024 안에서 그림과 나란히 둘 수 있어. 이어 읽는 소개 글은 R3대로 720 가운데야.

## 2. UX 피드백 ①~⑥

원 초안 §5의 UX 피드백 6건(이메일 한 칸 로그인, Carelog 목록·메모, Assistant 미연결, Finance 랜딩·로그인 문구)은 레이아웃 규칙이 아니라 문구·인증 성격이라 **PR #14(UX 문구) 승격 때 다뤄(#14로 이관).** 그중 ⑤ Finance 랜딩 정렬은 위 R2·R3로 이미 반영됐어.

## 3. 다음 단계 계획 (비규범 — 규칙 아님)

> **이 절은 규칙이 아니야.** 제품 적용·근거가 아직 없거나 구현과 다른 항목이야. 따라 구현하지 말고, 제품 적용 → 근거 확인 → 승격 순서로 §1로 옮겨. 원본은 PR #16(열어 둠).

| 항목 | 계획 방향 | 정식으로 넣지 않은 이유 |
|---|---|---|
| 목록 틀 | 모바일 1열, 태블릿 1열 가운데 720, 데스크톱 두 칸 목록 360 + 상세 ≤720 | Finance 목록 칸은 `minmax(300px, 0.38fr)`(`src/styles/globals.css`)로 360 고정과 다름. 두 칸 동작은 PR #13(넓은 화면) 승격과 함께 |
| 폼 틀 | 1열 가운데 720, 모바일은 하단 고정 저장 | 제품 적용 근거 미확인(NOT_RUN) |
| 태블릿 탐색 위치 | 제품 Host(Finance 세로 헤더 한 줄 내비, 가로 1024 rail) | Host 계약 그대로라 공통 규칙으로 정할 것 없음. Carelog NOT_RUN |
| 틀 컴포넌트 | `PageFrame`(kind: landing·list·detail·form), `PageHeader`(title, meta, actions, back), `TwoPane`(list, detail, emptyDetail, activeFrom), `AppNav`(items, current) | 구현 근거 없음 |
| 화면 파일 금지·검사 | 화면 파일에서 `max-w-*`·`mx-auto`·고정 폭·`@media`로 페이지 묶음 만들기 금지, `rg -n 'max-w-\|mx-auto\|w-\[[0-9]+px\]\|@media' src/pages` 0 | 틀 컴포넌트가 없어 지금은 0이 될 수 없음(Finance `151de2c`에서 `PublicHomePage`·`AuthEntryPage`·`JournalDetailPage`·`JournalReviewPage`·`AskPage`에 `max-w` 있음) |
| 1200 기준의 Host 정렬 | 새 화면 권고 → 기존 화면 Host 값 변경 | Owner 결정 ①로 현재 값 유지 |

### 3.1 제안(발효 안 됨): 시연·배경을 랜딩 폭 1024보다 넓히는 조건

> **규칙이 아니야.** 따라 구현하지 마. R3(바깥 1024, 글 720)은 그대로고, 넓히려면 Owner의 별도 결정이 필요해.

아래를 모두 만족할 때만 허용하자는 제안이야. 숫자와 조건은 모두 가설이고 제품 실증은 NOT_RUN이야.

- 소개 화면(`motion.md` §1.12)에서만 써. 업무 화면과 입력 구역은 제외해.
- 글 열 720과 위쪽 바 1024는 넓히지 않아. 넓어지는 것은 시연 그림과 배경뿐이야.
- 1024 안에서는 시연의 글자나 관계가 읽히지 않는다는 것을 두 폭의 비교로 보여.
- 시연에는 최대 폭을 정해. 값은 실증 뒤 Owner가 정해.
- 가로 넘침이 0이야. 스크롤바 폭을 포함하는 `100vw`로 만들지 않고, 넘친 것을 `overflow: hidden`으로 숨기지 않아.
- 배경은 `decoration.md`의 개수·자리·높이 제한을 그대로 받아.
- 1440과 1920에서 시작선과 빈 공간이 의도대로 보이는지 사람이 확인해.

## 4. 확인 상태

- 이 세션 확인: Finance `151de2c` 파일·줄(§1, §3).
- Carelog `8bd0f1d`: R1·R2·R5는 Main 독립 검수 확인(2026-12-08). **R4는 근거 없음, NOT_RUN.**
- 원 초안: PR #16 `docs/drafts/v1.2-responsive-layout.md`(`d93dd42`).
