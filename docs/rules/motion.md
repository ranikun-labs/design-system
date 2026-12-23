# v1.1 규칙: 움직임 최소 규칙과 체감 기준선

> **정식 규칙(v1.1 규칙 층, `docs/rules/`).** 승격 Owner 승인 2026-12-07(PR #11).
> v1.0.0 원본(`VERSION`, `MANIFEST.sha256`, `docs/01~10`, `AI_START_HERE.md`, 토큰)은 바꾸지 않아. 위치·우선순위는 `docs/rules/README.md`를 따라. 규칙은 문장으로 적고 새 토큰을 만들지 않아(시간 값 토큰화는 §7 기록).

- 상태: 정식 규칙(2026-12-07 승격, 원 초안 2026-12-03~04, PR #11). 구현 근거는 §8.
- **재현 기준 SHA(2026-12-07):** Finance `finance-harness-fe` `151de2c`(이 세션 확인), Carelog `carelog-fe` dev `8bd0f1d`(Main 대조). 이 밖의 SHA는 **승격 전 시점 기록**이야: `2168fad`(2026-12-02), `8a76e97`·`1de2e03`·`779addb`·`2a58004`(2026-12-03), `d4e066b`(2026-12-04, Finance #86 병합).
- 범위: 움직임 최소 규칙(시간·이징·감소 모드·금지·예외·떠 있는 알림), 변경 전후 비교 기준선, 제품 적용 체크, 관찰 질문. 화면 전환까지 넓힌 설계도는 PR #15(별도 승격).

## 0. 해결할 문제

- 독립 검토(Fable, 2026-12-03, Main 제공)에 따르면 정적 화면 결함은 대부분 해소됐고, 남은 가장 큰 격차는 **체감**(눌렀을 때 됐다고 느끼는지, 기다린다고 느끼는지)이야.
- 정본 `f283e76`에는 움직임 규칙이 없어. `docs/`·`tokens/`·`AI_START_HERE.md`·`preview/ds.css`에서 transition·animation·duration·easing·motion 검색 결과 0건(이 세션 확인).
- v1.1에 저장 알림과 Dialog가 들어오면, 규칙이 없을 때 제품마다 다르게 움직여. 그래서 화면을 더 만들기 전에 **최소 규칙과 비교 방법**부터 정해.

## 1. 움직임 최소 규칙

### 1.1 시간과 이징

검사 방법 표기: 각 규칙 옆 `[grep]` `[테스트]` `[캡처]` `[관찰]`은 합격을 판정하는 방법이야. `[관찰]`은 승격 게이트(§6)의 사용자 관찰 항목이야.

**아래 값은 상한이야.** 즉시 표시(애니메이션 없음)는 허용해.

| 대상 | 등장 | 퇴장 (한 단계 짧게) | 예 |
|---|---|---|---|
| 색·눌림 | 120ms | 120ms 이하(즉시 가능) | 버튼 hover·pressed, 칩 선택. **제품 전역 기본값 1곳**에서 120ms로 맞춤(컴포넌트마다 따로 정하지 않음) |
| 알림·패널 | 200ms | 120ms | 저장 알림(PR #10 §3), 인라인 확인 패널 |
| 시트·Dialog | 280ms | 200ms | BottomSheet, ConfirmDialog |

- 이징: 등장 `ease-out` / 퇴장 `ease-in` 구분은 **알림·패널·시트·Dialog에만** 적용해. 색·눌림 전환은 구분하지 않아.
- 상한: **1회성 전환**은 **400ms를 넘지 않아.** 반복 로딩 표시와 주의 강조 감쇠(§1.5)는 이 상한의 예외야.
- 검사: 제품 저장소 루트에서 `src/`를 대상으로 실행해(테스트 파일 제외). 결과가 0줄이 아니면 각 줄을 허용값(120·200·280ms, 1회성 400ms 이하, `ease-out`/`ease-in`)과 대조해.
  - `[grep]` 허용값 밖 Tailwind 클래스:
    `rg -n -o -g '*.{ts,tsx}' -g '!*.test.*' '\b(duration|ease)-[A-Za-z0-9\[\]._()-]+' src | grep -vE ':(duration-(120|200|280)|ease-(in|out))$'`
  - `[grep]` **기본값을 쓰는 축약 클래스**(`transition`, `transition-colors` 등은 `duration-*`이 없으면 Tailwind 기본 시간을 씀. Tailwind v4 기본은 150ms라 120ms 상한을 넘음 → 전역 기본값 1곳에서 120ms로 바꾸거나 클래스마다 지정):
    `rg -n -o -P -g '*.{ts,tsx}' -g '!*.test.*' '(^|[\s"'\''`:])transition(-(colors|opacity|transform|shadow|all))?(?=[\s"'\''`])' src`
  - `[grep]` CSS 축약형·개별 속성(`transition:`·`animation:` 축약형은 시간을 생략하면 기본값 0s·`ease`를 씀. 이징 생략도 위반):
    `rg -n -P -g '*.css' '\b(transition|animation)(-duration|-timing-function|-iteration-count)?\s*:' src`
  - `[테스트]` Playwright로 대상 요소의 `element.getAnimations()`를 읽어 `effect.getTiming()`의 `duration`·`easing`·`iterations`를 단언.
  - 승격 전 시점 기록(2026-12-03, finance-harness-fe `8a76e97`, 이 세션 실행): 허용값 밖 클래스 0줄, 기본값 축약 클래스 10건(예: `DecisionContextPanel.tsx:95` `transition-colors`), CSS 축약형 0줄. 전역 기본 시간 설정은 없음(Tailwind `^4.3.3` 기본값 사용). Carelog NOT_RUN.
- 시간 값 토큰(v1.1.0, §7): `motion.duration.short` 120ms · `motion.duration.medium` 200ms · `motion.duration.long` 280ms(`tokens/foundation.tokens.json`, 미리보기 `--motion-duration-*`). 토큰 값도 **상한**이야. 이징은 토큰이 아니라 키워드(`ease-out`/`ease-in`).

### 1.2 감소 모드 (`prefers-reduced-motion: reduce`)

- **이동·크기 변화만** 없애. 색 전환(§1.1 색·눌림)은 그대로 허용해.
- 등장·퇴장은 투명도 변화만 남기고, **120ms 이하**로 해.
- 프로그램 스크롤(`scrollTo`·`scrollIntoView`의 `behavior: 'smooth'`)은 감소 모드에서 **즉시 이동**(`behavior: 'auto'`)해. `[grep]` `behavior: 'smooth'` 위치마다 감소 모드 분기 확인
- 애니메이션이 없어도 **최종 상태는 똑같이** 보여야 해(알림이 나타나야 하면 나타난 상태로).
- 로딩 표시의 반복(펄스 등)도 멈추고, 로딩 상태는 텍스트나 정지 표시로 전달해.
- 검사: `[캡처]` Playwright `reducedMotion: 'reduce'`로 찍은 최종 상태가 기본 모드 최종 상태와 같은지 비교. `[grep]` 가드 없는 `animate-*`(§3 C1).

### 1.3 금지

| 금지 | 이유 |
|---|---|
| `transition-all` | 의도하지 않은 속성(크기·위치)까지 움직이고, 레이아웃 비용이 생김. `[grep]` |
| 높이·위치(`height`, `top`, `left`, `margin`) 애니메이션 | 레이아웃 재계산으로 끊김. 필요하면 `transform`·`opacity`만. `[grep]` `transition-property`·`transition-[height]` 등 속성 지정 |
| 1회성 전환의 400ms 초과 | 기다림으로 느껴짐. 반복 로딩·주의 강조 감쇠는 예외(§1.5). `[grep]` `[테스트]` |
| 로딩 외 반복 애니메이션 | 주의를 빼앗음. 로딩 반복도 감소 모드에서는 멈춤. `[grep]` `infinite`·`animate-*` |
| 화면 전체 너비 슬라이드 | 금지. 화면 이동 전환은 §1.10(제자리 fade, 목록→상세는 8px 이동 + fade)만 허용 |
| 입력을 늦추는 등장 효과 | 등장 중에도 바로 누르고 입력할 수 있어야 해. 포커스 이동을 애니메이션 끝까지 미루지 않음. `[테스트]` |

### 1.4 느낌 키워드와 움직임 연결

키워드는 기획 입력(근거 양식: `ranikun-labs/harness-foundation-docs` PR #57 Draft, Main 제공, 이 세션 원문 NOT_RUN)에서 **인용만** 해. 브랜드 성격 확정은 범위 밖이야.

| 제품 · 키워드 | 움직임에서 금지할 것 | 화면에서 볼 증거 | 영향 영역 |
|---|---|---|---|
| Carelog · 놓치지 않음 | 저장·상태 변경 알림이 200ms 안에 나타나지 않는 것(등장 시점만. 알림이 얼마나 남는지는 PR #10 후속 '오류·알림 수명' 범위). 알림이 본문을 밀어 방금 누른 자리를 바꾸는 것(§1.6) | 결과가 확인된 직후 **떠 있는 알림**(§1.6)이 "무엇이 저장됐고 어디서 다시 볼 수 있는지"를 말함(PR #10 §3.3). 저장된 항목이 화면에 보이면 그 항목에 §1.5 주의 강조 감쇠(1회·배경색·2초 이하)를 함께 쓸 수 있음 `[캡처]` | 저장 알림, 일정 상태 전환(`docs/05` §5) |
| Carelog · 이어짐 | 저장·재조회 중 화면이 깜빡이며 비었다가 다시 채워지는 것 | 재조회 중에도 확인된 일정이 자리에 남음(PR #10 §3.4) | 목록 갱신, 스켈레톤 |
| Carelog · 가볍게 | 280ms를 넘는 시트·Dialog, 입력을 막는 등장 효과 | 시트가 열리는 중에도 첫 입력이 바로 됨 | BottomSheet, 인라인 확인 |
| Finance · 차분함 | 반복 펄스·튀는 효과(scale 커짐), 강조색 깜빡임 | 결과 화면에 반복 움직임이 로딩 외 0개 | 결과·기록 화면 |
| Finance · 확인형 | 저장 전 "저장됨"처럼 보이는 낙관적 전환 | 서버 확인 뒤에만 완료 표시가 나타남(PR #10 §3.3) | 저장 알림, 제출 버튼 |

### 1.5 예외 범위

- **반복 로딩 표시:** 400ms 상한의 예외야. 감소 모드에서는 멈춰(§1.2).
- **주의 강조 감쇠:** 방금 바뀐 항목을 잠깐 강조했다가 흐리게 돌아가는 효과는 예외로 허용해. **임시 상한(Owner 2026-12-03): 1회만, 배경색 속성만, 2초 이하.** 감소 모드에서는 애니메이션 없이 색만 써. 예: Carelog 1.6초 강조(`globals.css:427`, `SchedulePage.tsx:283-285`, carelog-fe `1de2e03` 확인됨(독립 Delta 검토)).
  - 검사: `[grep]` 강조 keyframes가 `background-color`만 바꾸는지, 반복이 1회인지, duration이 2s 이하인지. 반복은 `infinite`뿐 아니라 **숫자 반복**(`animation-iteration-count: 2`, 축약형 `animation: … 3`)도 잡아.
    `rg -n -P -g '*.{css,ts,tsx}' -g '!*.test.*' 'infinite|iteration-count\s*:\s*(?!1\b)\d|animation\s*:[^;]*\s(\d+|infinite)\s*[;"'\''`]' src`
    keyframes 안 속성은 `rg -n -A6 '@keyframes' src --glob '*.css'`로 열어 `background-color` 외 속성이 0개인지 봐. Tailwind 유틸리티 `animate-*`의 반복은 §3 C1로 따로 검사해.
- 후속 후보(이번 범위 밖): 주의 강조 감쇠 상한의 최종 확정.
- 후속 후보(백로그, Owner 2026-12-03): 반복 횟수 검색 보강(위 `rg` 명령이 놓치는 반복 표기 보완).

### 1.6 잠깐 뜨는 알림의 위치 (본문을 밀지 않음, Owner 2026-12-03)

대상: 잠깐 떴다 사라지는 **성공 상태 문장**(저장 완료 등). 실패·결과 미확인·입력 오류는 대상이 아니야. 그건 PR #10 §3.5·§3.6대로 인라인(`role="alert"`)에 남아.

- **본문을 밀거나 당기지 않아.** 알림은 본문 흐름 밖에 떠 있어. 등장·사라짐 때문에 사용자가 누르려던 행의 자리가 바뀌면 안 돼(근거: carelog-fe `779addb` `EventSavedNotice.tsx` 주석 "밀면 방금 누른 자리의 행이 바뀌어 잘못 선택된다", Main 확인).
- **한 칸 화면:** 하단 고정 영역 또는 하단 메뉴 **바로 위**에 떠 있어(사이 간격 `space-8`).
- **넓은 화면(추천):** 주 내용 영역(rail·목록 칸 제외) 아래 가운데, 화면 아래에서 `layout-page-gutter`만큼 띄움. 두 칸이면 행동이 일어난 칸 아래 가운데.
- **가려지지 않는 기준:** 알림 아래 끝 = 화면 아래 − (하단 메뉴 높이 또는 하단 고정 영역 높이 중 있는 것) − `space-8` − `env(safe-area-inset-bottom)`. 둘 다 없으면 화면 아래 − `space-16` − 안전 영역. 하단 고정 영역(`docs/04` §5 96px `scroll-padding-bottom` 행)이 있으면 그 영역 위에 놓아 버튼을 가리지 않아.
- **한 번에 하나.** 새 알림이 오면 이전 알림을 바꿔 써(쌓지 않음).
- **클릭은 통과해**(`pointer-events: none`). 알림 안에 버튼·링크를 두지 않아. 행동이 필요하면 인라인으로 둬.
- 등장·퇴장 시간과 감소 모드는 §1.1(알림 200ms / 120ms)·§1.2를 그대로 써. 얼마나 남는지(수명)는 PR #10 후속 범위야.
- `[테스트]` 알림 등장 전·등장 후·사라진 후에 알림 바로 아래(또는 위)의 본문 요소 `getBoundingClientRect().top`이 같음. 알림 영역을 클릭하면 아래 요소가 클릭됨. 알림 아래 끝이 하단 메뉴·하단 고정 영역 위쪽보다 위에 있음.

### 1.7 떠 있는 알림 부품 모양 (기존 토큰만)

| 속성 | 토큰·값 | 라이트 | 다크 |
|---|---|---|---|
| 배경 | `color.surface.overlay` | `#ffffff` | `#22262b` |
| 글자 | `color.text.strong`, 타이포 `type.body`(굵기 600) | `#191f28` (대비 16.56:1) | `#f2f4f6` (대비 13.8:1) |
| 성공 아이콘(선택) | `color.status.success.fg`, 20px 아이콘 박스(`docs/04` §5) | `#0a6b3b` (6.61:1) | `#5fd08f` (7.9:1) |
| 여백 | 위아래 `space-12`, 좌우 `space-16`, 아이콘-글자 `space-8` | 같음 | 같음 |
| 반경 | `radius.inset` (12) | 같음 | 같음 |
| 최대 폭 | 한 칸: 화면 폭 − 2×`layout-page-gutter`. 넓은 화면: **Owner 결정(§1.8-3)**, 시안은 360 | 같음 | 같음 |
| 줄바꿈 | 최대 2줄, `word-break: keep-all`. 말줄임 금지(문장을 줄여서 해결) | 같음 | 같음 |
| 그림자 | `shadow.overlay` — **Owner 결정(§1.8-1)**. 토큰 설명이 "Modal, bottom sheet, popover only"라서 | `0 8px 28px` 16% | `0 8px 28px` 50% |
| 전달 | `role="status"` `aria-live="polite"` | 같음 | 같음 |

- 대비는 이 세션에서 `preview/tokens.css` hex로 계산(WCAG 상대 휘도). 모두 일반 텍스트 4.5:1 이상.
- **시안(Owner 확인용):** `docs/rules/assets/float-notice-375-light.png`, `docs/rules/assets/float-notice-375-dark.png`(375×812, DPR 2, 원본 `docs/rules/assets/float-notice-preview.html` = `preview/screens/care-list-light.html` + 알림). 알림 아래 끝과 하단 메뉴 위쪽 간격 8px 측정.
- 시안에서 본 점: 라이트는 회색 페이지 위라 테두리 없이도 구분됨. 흰 카드 위에서는 그림자가 없으면 경계가 사라져. 다크는 `surface.overlay`(#22262b)와 카드(#1a1d21) 차이가 작아 그림자에 기대.

### 1.8 Owner 결정 (알림)

**확정(Owner 2026-12-03, 아래 추천 3개 승인):**
1. 떠 있는 알림에 `shadow.overlay` 사용. 값은 그대로, 토큰 설명 추가는 승격 때.
2. 반전 배경은 만들지 않음. Owner 관찰에서 알림이 눈에 띄지 않으면 재검토.
3. 넓은 화면 최대 폭은 360 재사용.

참고: 시안 문구("목록에서 다시 볼 수 있어요")는 예시야. Carelog #71은 현재 문구를 유지하고, 문구 변경은 별도로 다뤄.
- 문구 정합(PR #14 UX 라이팅 기준): 시안의 "일정을 저장했어요. 목록에서 다시 볼 수 있어요."는 27자로 #14 §2 성공 알림 상한(1줄 24자, 틀 "[무엇을] [했어요].")을 넘어. #14 기준 문구는 "일정을 저장했어요."이고, 어디서 다시 보는지는 화면이 보여 주면 말하지 않아. 시안 PNG는 위치·모양 확인용이라 다시 찍지 않았어.

결정 전 기록:

| # | 질문 | 추천 1개 | 이유 |
|---|---|---|---|
| 1 | 떠 있는 알림에 `shadow.overlay`를 써도 되나(토큰 설명은 Modal·시트·popover 전용) | **쓴다.** 값은 그대로, 승격 때 설명에 "떠 있는 알림"을 추가 | 떠 있는 알림은 popover처럼 본문 위에 뜨는 층이야. 그림자 없이 `line.border`만 쓰면 흰 카드·다크 카드 위에서 경계가 약해 |
| 2 | 반전 배경(어두운 토스트)이 필요한가 | **만들지 않는다.** `surface.overlay` + 그림자로 감 | 반전 배경 토큰이 없고, 새로 만들면 라이트·다크 4조합 대비 검증과 새 토큰이 필요해. 차분함(Finance)·가볍게(Carelog)와도 맞아 |
| 3 | 넓은 화면 최대 폭 | **360**(`docs/04` §5 기존 레이아웃 값 재사용) | 새 값을 만들지 않고, 한 줄 문장이 읽기 좋은 길이 |

### 1.9 화면 요소 전환 (정식, 2026-12-08 승격)

제품에 적용되고 Owner 관찰이 끝난 화면 요소 전환만 여기 둬. 원 초안은 PR #15 `docs/drafts/v1.2-motion-transitions.md`(`613f399`)의 설계도 M3·M4·M5야. 나머지 행(M6·M7·M8)은 §9 **다음 단계 계획(비규범)**이야.

| # | 대상 | 방식 | 시간·이징 | 감소 모드 |
|---|---|---|---|---|
| M3 | 패널·시트 | 투명도 + 짧은 이동(`transform: translateY`). 이동은 transform으로 짧게(Carelog `--motion-travel` 8px). 높이·위치 속성 애니메이션과 전체 높이 슬라이드는 금지(§1.3) | 등장 **280ms** `ease-out`, 퇴장 **200ms** `ease-in`. **transform·opacity만** | 이동 없이 투명도만, 120ms 이하(§1.2) |
| M4 | 확인창 | 창 투명도 + 덮개 투명도. **크기 변화 없음(scale 금지).** 일반 모드는 작은 이동(8px rise) 허용 — 이동은 transform으로 짧게, 높이·위치 속성 애니메이션과 전체 높이 슬라이드는 금지(§1.3) | 등장 **280ms** `ease-out`, 퇴장 **200ms** `ease-in`. transform·opacity만 | 투명도만, 120ms 이하(§1.2) |
| M5 | 알림 | §1.6~§1.8을 따름(여기서 다시 정하지 않음) | §1.1 알림 200/120 | §1.2 |

- 근거(제품 적용): Carelog dev `8bd0f1d` — M3는 **인라인 패널**(`MotionPanel`: opacity + 짧은 translateY 8px, 덮개 없음), M4는 `ConfirmDialog`(주석 "창 opacity·작은 이동, scale 없음"). 둘 다 `MOTION_ENTER_MS=280`, `MOTION_EXIT_MS=200`(`motion.ts`, Main 확인). **바텀시트 + 덮개 형태는 제품 미적용** → §9 계획.
- 감소 모드: 충족 (carelog-fe dev `3c052d6`, RPL-367: fade 분기 120ms, 코드·단위 테스트 기준). 런타임 실측 NOT_RUN.
- 근거(관찰): Owner 2026-12-07 "280/200 동작과 감소 모드 fade 좋아요"(§7).
- Finance: 공통 `Dialog`(`src/components/ui/dialog.tsx`)에 전환 미적용(`151de2c`). 제품 후속.
- `[테스트]` 대상 요소의 `getAnimations()`에서 등장 280·퇴장 200, 이징 `ease-out`/`ease-in`. `reducedMotion: 'reduce'`에서 transform 변화 없음·duration ≤ 120.

### 1.10 화면 이동 전환 (정식, 2026-12-08 승격)

§9 계획이던 M1·M2 중 제품 적용·Owner 관찰·실측이 §9 정의와 같은 것만 옮겼어.

| # | 대상 | 방식 | 시간·이징 | 감소 모드 |
|---|---|---|---|---|
| M1 | 화면 이동: 아래 탭끼리 | 제자리 fade, 밀지 않음 | 200ms | 투명도만 120ms(§1.2) |
| M2 | 화면 이동: 목록→상세, 뒤로 | 살짝 밀기 8px(transform) + fade. 화면 전체 너비 슬라이드 아님(§1.3) | 앞으로 200ms `ease-out`, 뒤로 120ms `ease-in` | fade만 120ms(§1.2) |

- 근거(제품 적용): Carelog #81, dev `a29600e` — `RouteEnterMotion.tsx`, `routeEnterVariant.ts`, `AdaptiveHost.tsx`(Main 확인). Main 실측: 앞 200, 뒤 120, 탭 200, 감소 모드 전부 120 fade. 이징 키워드는 실측하지 않음(NOT_RUN).
- 근거(관찰): Owner 2026-12-08 "자연스러워요".
- Finance: **미적용**(화면 이동 전환 없음).
- **알려진 한계(MINOR):** Carelog 첫 진입 때 뒤로 애니메이션이 나옴. 제품 후속 **RPL-378**.
- `[테스트]` 브라우저 단언은 NOT_RUN.

### 1.11 불러오는 화면의 배치 (뼈대 화면, Owner 승인 2026-12-23)

- **곧 나올 배치와 맞춰.** 머리, 첫 묶음의 시작, 행 구조(제목과 보조줄)의 자리를 실제 화면과 같게 둬. 내용이 도착해도 이 세 자리는 바뀌지 않아. 실제 개수, 빈 결과, 실패, 글 길이 차이로 생기는 이동은 예외야. `[캡처]`
- **보이는 영역 안에서만 그려.** 하단 메뉴나 하단 고정 영역 밑으로 넘기지 않아. `[캡처]`
- **개수를 모르면 많아 보이게 꾸미지 않아.** 실제 개수로 읽힐 숫자나 문구도 넣지 않아. `[캡처]`
- **불러오는 중임을 글로도 알려.** 감소 모드에서는 §1.2대로 텍스트나 정지 표시로 전달해. `[테스트]` 브라우저 단언은 NOT_RUN(아직 없음).
- **두 면 화면은 불러오는 동안도 두 면을 유지해.** 한 면으로 줄였다가 다시 나누지 않아. `[캡처]`
- **이미 보여 준 내용이 있으면 뼈대로 덮지 않아.** 재조회 중에는 확인된 내용을 자리에 남겨. `[캡처]`
- **`[캡처]` 찍는 법:** 같은 화면과 폭에서 불러오는 중과 내용이 도착한 뒤를 짝지어 찍고 나란히 비교해. 두 면 화면은 두 면이 켜진 폭에서도 찍어.
- 반복 움직임은 §1.2·§1.5를 따라. 내용 도착 때의 fade는 아직 계획이야(§9 M7).
- 제품 적용 확인: NOT_RUN.

## 2. 변경 전후 비교 기준선

체감 변화를 말로만 주장하지 않으려고, 화면 변경 PR은 아래 조건으로 **전후 캡처를 나란히** 붙여.

| 항목 | 기준 |
|---|---|
| 대상 | 같은 화면, 같은 fixture(같은 데이터) |
| 크기 | 393×852, DPR 2가 기준선. **넓은 화면에서만 생기는 결함은 해당 폭의 캡처를 추가**해 |
| 테마 | Light·Dark 둘 다 |
| 커밋 | 변경 전 커밋과 변경 후 커밋을 각각 캡처하고 SHA를 캡처 옆에 적음 |
| 스크롤 | 페이지 스크롤만이 아니라 **내부 스크롤 영역**까지. `data-scroll-surface` 속성이 붙은 영역을 끝까지 캡처. 속성의 의미가 제품마다 달라 아래처럼 찍어 |
| 움직임 | 정지 캡처는 애니메이션이 끝난 최종 상태. 감소 모드 캡처를 한 벌 더(최종 상태가 같은지 확인) |

`data-scroll-surface`의 제품별 의미:

| 제품 | 의미 | 캡처 지시 | 확인 |
|---|---|---|---|
| Finance | **현재 활성 영역 1개**에만 붙음. 넓은 화면에서 목록·상세 등 안쪽 영역이 마운트되면 그 영역이 표시를 넘겨받고, 언마운트되면 바깥 영역으로 돌아감 | 활성 1개. 캡처 시점마다 `[data-scroll-surface]`를 다시 찾아 그 1개를 끝까지 캡처. 넓은 폭에서 활성 영역이 바뀌는 화면(목록·상세 등)은 상태별로 따로 캡처 | finance-harness-fe `dev` `8a76e97`(#83 병합) `src/components/layout/scrollSurface.ts`, `src/components/journal/JournalWorkspace.tsx:42,54` 이 세션 확인 |
| Carelog | Finance와 같이 **현재 활성 영역 1개**. 주 스크롤 영역일 때만 조건부로 붙음(`data-scroll-surface={isPrimaryScrollPane ? '' : undefined}`). 고정 식별자는 별도 속성 `data-root-scroll-surface` | Finance와 같음 | carelog-fe `dev` `2a58004`(Main 확인): `CustomersPage.tsx:49`, `CustomerDetailPage.tsx:318`, `CustomerCreatePage.tsx:67`, `CustomerEditPage.tsx:98`, `AssistantSurface.tsx:173`, `AppRouter.test.tsx:319`가 정확히 1개 단언. 이 세션 NOT_RUN |

현재 상태:
- 두 제품 모두 부착 완료. Finance `8a76e97`(이 세션 확인), Carelog `2a58004`(Main 확인, 이 세션 NOT_RUN). 캡처 지시는 두 제품이 같아.
- 두 제품 모두 `toHaveScreenshot`·web-vitals·PerformanceObserver 0건(Fable 검토, Main 제공. 이 세션 미확인 = NOT_RUN).

캡처 스크립트 재사용 조건:
- 절대 경로 금지. 저장소 루트를 스크립트 위치에서 계산해(예: 이 저장소 `verification/interaction-test.js`의 `path.resolve(__dirname, '..')` + `file://` 방식. 다만 이 스크립트는 DPR을 지정하지 않아 기본 1이야).
- 고정 포트 금지. 개발 서버가 필요하면 빈 포트를 받아 쓰고 주소를 출력해.
- 입력은 커밋 SHA, 화면 경로, fixture 이름. 출력은 `{화면}-{테마}-{sha}.png`처럼 다시 만들 수 있는 이름.
- Fable 검토에서 쓴 캡처 스크립트의 위치·내용은 UNKNOWN(이 세션에서 보지 못함).
- 이 비교는 **사람이 보는 증거**야. 시각 회귀 CI 게이트는 만들지 않아(§5).

## 3. 제품 적용 체크 (Codex 레인 완료 조건)

제품 코드는 이 PR에서 고치지 않아. 아래는 제품 레인이 완료를 판단할 기준이야.

| # | 완료 조건 | 현재 근거 |
|---|---|---|
| C1 | 감소 모드 가드 없는 `animate-pulse` **0건** (`motion-safe:` 접두사 또는 `prefers-reduced-motion` 처리) `[grep]` | Finance **0건**(`151de2c`: `LazyLoadingFallback.tsx:22`·`AskPage.tsx:83` `motion-safe:`, #86). Carelog 0건은 `1de2e03`(2026-12-03) 확인, `8bd0f1d` 재확인 NOT_RUN. 승격 전 시점 기록(2026-12-03, `8a76e97`): Finance 2건 남아 있었음 |
| C2 | `transition-all` **0건 유지** `[grep]` | Finance 0건(`151de2c`). Carelog 0건은 `1de2e03`(2026-12-03) 확인, `8bd0f1d` 재확인 NOT_RUN |
| C3 | 위반 3건의 전후 캡처를 §2 기준으로 PR에 첨부 `[캡처]` | 아래 표 |
| C4 | 잠깐 뜨는 성공 알림이 본문을 밀지 않음(§1.6) `[테스트]` 등장·사라짐 전후 아래 요소 `top` 불변, 클릭 통과, 하단 메뉴·고정 영역 위 | Carelog 구현됨: `EventSavedNotice.tsx` 떠 있는 알림, 본문을 밀지 않음(`8bd0f1d`, Main 대조). `[테스트]` 단언 여부 NOT_RUN. 승격 전 시점 기록(2026-12-03, `779addb`): 흐름에 넣어 본문을 밀었음(carelog-fe#71로 수정). Finance 해당 없음(잠깐 뜨는 알림 없음) |
| C5 | 떠 있는 알림 모양이 §1.7 표의 토큰만 씀 `[grep]` 알림 컴포넌트에 hex·rgba 리터럴 0, 그림자는 `shadow-overlay`만 `[테스트]` 라이트·다크 글자 대비 ≥ 4.5:1 | Carelog 구현됨(`EventSavedNotice.tsx`, `8bd0f1d`, Main 대조). 토큰만 쓰는지 `[grep]`·대비 `[테스트]`는 NOT_RUN. Finance 해당 없음 |

C3 위반 3건:

| 위반 | 근거 | 기준 문서 | 확인 |
|---|---|---|---|
| Finance 날짜 형식 | `src/lib/date.ts:13-14`: `DATE_PARTS`가 `year: 'numeric', month: '2-digit', day: '2-digit'`, `DATE_TIME_PARTS`가 여기에 2자리 시·분을 더함 | `docs/04` §3: 같은 해 "M월 D일 (요일)", 날짜+시각 "M월 D일 HH:mm", 상세 머리 "YYYY년 M월 D일 (요일) HH:mm" | 코드 이 세션 확인. 화면 렌더 결과는 NOT_RUN |
| 해요체 혼용 | Finance `src/i18n/messages/ko.ts`의 저장 문구가 합니다체(예: "기록을 저장하지 못했습니다. 입력을 확인한 뒤 다시 시도하세요.", `app.journalNew.form.saveFailed`) | `docs/04` §2: "해요체로 일관", 금지 예 "저장에 실패했습니다" | 일부 문자열 이 세션 확인. 전체 혼용 범위는 NOT_RUN |
| Carelog 표면 반전 | 앱 화면이 흰 바탕·회색 카드. `AppShell.tsx:42`는 `bg-page`인데 화면은 흰색 | `docs/02` 표면 계층, F3 X-07, Owner F3 결정(Foundation 배경·카드 계층 적용) | Main 제공. 원인 **UNKNOWN**(Codex 조사 예정), 이 세션 NOT_RUN |

참고: 말투 기준은 두 초안 모두 `docs/04` §2(해요체)야. PR #10도 같은 기준을 적었고, PR #10에 인용한 Finance 합니다체 문구는 현재 상태 인용이야.

## 4. 관찰 질문 (UX-08)

`[관찰]` 관찰은 **Owner가 직접** 하고, **규칙을 적용한 화면이 나온 뒤**에 해(Owner 2026-12-03). 승격 조건의 관찰 항목은 그대로 유지해. 아래 세 질문을 그대로 쓰고, 답은 화면·순간·근거(무엇을 보고)로 기록해.

1. "방금 누른 게 됐다는 걸 언제, 뭘 보고 아셨어요?"
2. "기다린다고 느낀 순간이 어디였나요?"
3. "처음 봤을 때 믿고 맡길 앱처럼 보였나요? 어색한 한 곳만 짚어 주세요."

- 1은 §1.1 알림 시간과 PR #10 §3.3(저장 확인)의 표현이 실제로 읽히는지 확인해.
- 2는 400ms 상한과 로딩 표시가 체감과 맞는지 확인해.
- 3은 키워드(§1.4)를 사용자가 느끼는지 확인해.
- 관찰 완료(2026-12-07, Owner 직접). 결과는 §7.

## 5. 이번에 하지 않는 것

화면 전환 애니메이션 추가, INP 자동 측정, 시각 회귀 CI 게이트, Chromatic·Storybook, 브랜드 재정의, Carelog CM-6(Date/Time Picker·업무 밀도), 제품 코드 수정(Codex 레인), 새 토큰, 정본 승격.

(원 초안 당시 기준 기록. 이후 시트·확인창 전환은 §1.9, 화면 이동 전환 M1·M2는 §1.10으로 승격됐고, 나머지는 §9 계획이야.)

## 6. 승격 조건

### 6.1 v1.0.0 원본 연결 (v1.1.0 반영, 2026-12-08. QA 항목만 v1.1.x 후속)

| 대상 | 위치 | 반영 내용 |
|---|---|---|
| 표면 규칙 **(v1.1.0 반영 완료)** | `docs/02-foundation.md` §4 "오버레이" 행(현재: `color.surface.overlay` + `shadow.overlay` + `color.scrim` / 모달, 바텀시트. 그림자는 여기만) | 같은 행의 "언제" 칸을 "모달, 바텀시트, **떠 있는 알림**. 그림자는 여기만"으로 바꾸고, 예외 칸에 "떠 있는 알림은 `color.scrim` 없음(본문을 가리지 않음, §1.6)"을 적음. 새 행을 만들지 않아(같은 표면 층) |
| 토큰 설명 **(v1.1.0 반영 완료)** | `tokens/foundation.tokens.json` `shadow.overlay-light`의 `$description`(현재 "Modal, bottom sheet, popover only. Cards have no shadow.")(`overlay-dark`에는 설명이 없음) | "Modal, bottom sheet, popover, floating notice only. Cards have no shadow." **값은 그대로**(Owner 2026-12-03). 설명만 바뀌어도 토큰 파일 sha가 바뀌므로 `verification/tokens-baseline.json`·MANIFEST 갱신 절차를 같이 밟아(값 지문은 동일해야 함, FD-6 선례) |
| QA 체크리스트 **(v1.1.3 반영 완료)** | `docs/06-qa-checklist.md` 새 항목(빈 ID 사용). 항목 수(39, `AI_START_HERE.md` §2)와 판정 방법(자동·사람) 구분, 제품 테스트 근거까지 함께 정해야 해서 v1.1.0에 넣지 않음 | **N1** 떠 있는 알림이 본문을 밀지 않음(§1.6 `[테스트]`, 기준: 아래 요소 `top` 변화 0, 클릭 통과, 하단 메뉴·고정 영역 위). **N2** 떠 있는 알림 모양이 §1.7 토큰만 쓰고 라이트·다크 글자 대비 ≥ 4.5:1. **N3** 움직임 시간·이징·감소 모드(§1.1·§1.2, `[grep]`·`getAnimations()`) |
| 움직임 규칙 본문 **(v1.1.0 반영 완료)** | **`docs/rules/motion.md`(이 문서)**(Owner 결정 2026-12-07, 2026-12-04 "`docs/02` §9 다음" 결정을 대체). `docs/02` §5에 시간 토큰 3단계와 이 문서 링크 1줄 | 시간 값 토큰화는 §7(완료) |

### 6.2 증거 칸

| 증거 | 기준 | Finance | Carelog |
|---|---|---|---|
| §3 C1 감소 모드 가드 없는 `animate-pulse` | 0건 + 확인 SHA | **0건**(finance-harness-fe #86 `d4e066b`로 `LazyLoadingFallback.tsx:22`·`AskPage.tsx:83` `motion-safe:` 적용, `151de2c`에서 재확인 — 이 세션) | 0건(`1de2e03`, 2026-12-03 독립 Delta 검토). `8bd0f1d` 재확인 **NOT_RUN** |
| §3 C2 `transition-all` | 0건 + 확인 SHA | 0건(`151de2c`, 이 세션 재확인) | 0건(`1de2e03`, 2026-12-03). `8bd0f1d` 재확인 **NOT_RUN** |
| §3 C4·C5 떠 있는 알림 | `[테스트]` 통과 + SHA | 해당 없음(잠깐 뜨는 알림 없음) | 구현됨: `EventSavedNotice.tsx` 본문 밀지 않음·등장 200/퇴장 120 (Main 대조 carelog-fe dev `8bd0f1d`). `[테스트]` 단언 여부 NOT_RUN |
| §2 전후 캡처 | 캡처 위치(PR 링크) | **대기** | **대기** |
| §4 관찰 질문 1 ("방금 누른 게 됐다는 걸 언제, 뭘 보고") | Owner 답 기록 | 해당 화면 없음(Carelog로 관찰) | **관찰 완료(2026-12-07, Owner 직접):** 저장 알림 "바로 알겠어요", 폼 안 실패 표시 "알 수 있어요" |
| §4 관찰 질문 2 ("기다린다고 느낀 순간") | Owner 답 기록 | 해당 화면 없음 | **관찰 완료(2026-12-07, Owner 직접):** 280/200 동작과 감소 모드 fade "좋아요" |

- 관찰 질문 1·2는 Owner가 직접 해. 이 문서나 AI가 대신 답을 쓰지 않아.

### 6.3 절차 (승격 당시 기준, 기록)

- 6.2가 모두 채워지고, 관찰에서 규칙을 적용한 화면이 문제로 지목되지 않음.
- 독립 검수(2026-12-04 Astra 검토를 Owner가 독립 검토로 인정, 재검토는 수정분 Delta만) → Owner 승인 → 6.1 위치에 반영.

## 7. 승격 기록

- 2026-12-07 Owner가 승격을 승인했어.
- **관찰 완료(2026-12-07, Owner 직접):**
  - 저장 알림: 바로 알겠어요
  - 폼 안 실패 표시: 알 수 있어요
  - 280/200 동작과 감소 모드 fade: 좋아요
  - 모션 시간 토큰(120·200·280): v1.1.0 릴리스 때 추가(Owner 결정) → 추가 완료(아래)
  - 근거 영상: Carelog dev `8bd0f1d`에서 375(일반·감소 모드)·1440 폭으로 저장 성공·네트워크 실패·서버 실패를 녹화(Main 준비)
- 반영된 Owner 확정 항목: 주의 강조 감쇠 1회·배경색만·2초 이하(§1.5), 잠깐 뜨는 알림은 본문을 밀지 않음(§1.6), 떠 있는 알림에 `shadow.overlay` 사용·반전 배경 없음·넓은 화면 최대 폭 360(§1.8), 시간 값 토큰화는 승격 때 결정(아래), 본문 위치 `docs/rules/motion.md`(§6.1).
- **시간 값 토큰화(Owner 결정 2026-12-07):** v1.1.0 릴리스 때 `120`·`200`·`280` 세 값을 토큰으로 추가. 이징은 키워드(`ease-out`/`ease-in`) 유지.
- **토큰화 완료(v1.1.0, 2026-12-08, RPL-391):** `tokens/foundation.tokens.json` `motion.duration.short`(120ms)·`motion.duration.medium`(200ms)·`motion.duration.long`(280ms), `$type: duration`. 미리보기 `preview/tokens.css` `--motion-duration-short|medium|long`, `verification/check.py`가 값 대조. 이징 토큰은 만들지 않았어. 제품 코드(Carelog `MOTION_ENTER_MS`/`MOTION_EXIT_MS` 등)를 토큰으로 옮기는 일은 각 제품 후속이야.

## 8. 구현 근거

| 규칙 | Finance | Carelog (Main 대조, carelog-fe dev `8bd0f1d`) |
|---|---|---|
| §1.1 알림 200/120 | 해당 없음(잠깐 뜨는 알림 없음) | `EventSavedNotice.tsx` 등장 200ms `ease-out`(8px 상승)·퇴장 120ms `ease-in`, 표시 6초 |
| §1.1·§1.9 패널·확인창 280/200 | 공통 `Dialog`에 전환 없음(`151de2c` `dialog.tsx`, 검수 확인) — 미적용 | `MotionPanel`(인라인 패널, 덮개 없음)·`ConfirmDialog` 280/200(`motion.ts` `MOTION_ENTER_MS=280`, `MOTION_EXIT_MS=200`). 감소 모드 fade는 120ms 충족 (carelog-fe dev `3c052d6`, RPL-367: fade 분기 120ms, 코드·단위 테스트 기준). 런타임 실측 NOT_RUN |
| §1.1 색·눌림 120(전역 기본값 1곳) | `transition-colors` 기본 150ms 사용(`button.tsx:25` 등) — 미적용 | NOT_RUN |
| §1.2 감소 모드 | 로딩 깜빡임 `motion-safe:`(#86, `151de2c` 확인) | 알림 fade만(JS 분기 `EventSavedNotice.tsx:170-178`, `globals.css:509-546`). 퇴장 fade 120ms **충족**. 등장 fade 120ms 충족 (carelog-fe dev `3c052d6`, RPL-367: 감소 모드 등장 200→120ms, 코드·단위 테스트 기준). 런타임 실측 NOT_RUN |
| §1.3 `transition-all` 0 | 0건(`151de2c`, 이 세션) | 0건(`1de2e03`, 2026-12-03 독립 Delta 검토). `8bd0f1d` 재확인 NOT_RUN |
| §1.5 주의 강조 감쇠 | 해당 없음 | 1.6초 강조(`globals.css:427`, `SchedulePage.tsx:283-285`, `1de2e03`) |
| §1.6 알림 본문 밀지 않음 | 해당 없음 | `EventSavedNotice.tsx`(떠 있는 알림) |

## 9. 다음 단계 계획 (비규범 — 규칙 아님)

> **이 절은 규칙이 아니야.** (M1·M2는 §1.10으로 승격됨, 2026-12-08) PR #15 설계도 중 아직 제품 적용·관찰이 끝나지 않은 행이야. 따라 구현하지 말고, 제품 적용 → Owner 관찰 → 승격 순서로 하나씩 §1.9로 옮겨. 원본은 PR #15(열어 둠).

| # | 대상 | 계획 방향 | 상태 |
|---|---|---|---|
| M3b | 바텀시트 + 배경 덮개(scrim) | 아래에서 짧게 올라옴(transform) + 덮개 투명도, 280/200. 전체 높이 슬라이드 금지(§1.3) | 제품 미적용 |
| M6 | 버튼 눌림 | 색 120ms(전역 기본값 1곳). 작아짐은 **보류**(Owner 2026-12-04) | P2(색) |
| M7 | 로딩·뼈대 화면 | 뼈대 즉시, 내용 도착 시 fade 120ms, 반복은 `motion-safe`에서만 | P2 |
| M8 | 목록 항목 추가·삭제 | 추가는 주의 강조 감쇠(§1.5), 삭제는 즉시 빠지고 알림. 높이 애니메이션 없음 | P3 |
