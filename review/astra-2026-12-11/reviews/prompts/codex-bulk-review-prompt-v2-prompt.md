# Codex 일괄 검수 프롬프트 v2 (2026-12-03) — 한 세션 병렬

> 아래 전체를 Codex 세션 하나에 그대로 붙여넣는다.

$adaptive-goal-closure

[Design Main → Codex · 독립 Reviewer 전용 · Owner 승인 2026-12-03]

## 실행 방식 (이 세션의 Main이 지킬 것)
- 이 세션의 Main은 조율과 종합만 한다. 검수 내용을 직접 대신 쓰지 않는다.
- 아래 두 검수를 하위 Reviewer 2개로 **동시에** 실행한다. Owner가 승인한 모델은 다음과 같다.
  - 검수 1(코드 PR 2개): Sol·Mid
  - 검수 2(문서 PR 3개): Terra·Low
- 하위 Agent는 이 2개만 만든다. 세션 생성, 예약, 추가 Agent는 금지한다.
- 지정한 모델·추론 강도를 쓸 수 없으면 더 비싼 모델로 바꾸지 않는다. 그 사실을 보고하고 해당 검수는 `BLOCKED`로 둔다.
- 두 Reviewer 모두 읽기 전용이다. 수정, commit, push, PR 코멘트·리뷰, Draft 해제, Merge, 승격을 하지 않는다.
- 두 결과가 모두 모이면 하나로 종합한다. 판정·Finding·SHA·NOT_RUN은 줄이거나 합치지 않는다.
  - 형식: 🔴 Owner 결정 → PR별 판정 표 → Finding 목록 → NOT_RUN/UNKNOWN
- 결과는 이 대화에만 돌려준다. Owner가 Design Main에 전달한다.

---

## 검수 1 (Sol·Mid) — Finance #84 · Carelog #69 코드 검수

### 목표
디자인 규칙 v1.1 위반을 고친 두 PR이 의도대로 고쳐졌는지, 새 문제를 만들지 않았는지 판정한다.
Owner는 이 결과를 보고 직접 써 보는 관찰과 병합 여부를 정한다.

### 역할과 경계
- 너는 Reviewer다. 작성자(Haiku Writer)와 다른 주체다. 읽기 전용이다(위 실행 방식).
- 고정 head가 아래와 다르면 검수를 멈추고 차이만 보고한다.

### 고정 기준
| PR | 저장소 | base | 고정 head | CI |
|---|---|---|---|---|
| [#84](https://github.com/ranikun-labs/finance-harness-fe/pull/84) | ranikun-labs/finance-harness-fe | dev `8a76e97` | `c2b4cb7` | verify·e2e·dialog-harness 통과 |
| [#69](https://github.com/ranikun-labs/carelog-fe/pull/69) | ranikun-labs/carelog-fe | dev `2a58004` | `90a0293` | verify 통과 |

- 받는 방법: `git fetch origin pull/<n>/head`, 그다음 `git diff <base>..<head>`
  - 표의 base SHA를 그대로 쓴다.
  - carelog-fe dev는 그 뒤 `0dd0b36`으로 1커밋 앞서 있다. 바뀐 파일은 `e2e-real/dev-auth-guard/carelog.sh` 하나로 #69와 무관하고, PR은 mergeable clean이다. 이것은 Finding이 아니다.
- design-system 저장소가 이 작업 환경에 없으면 정본·초안은 `gh api repos/ranikun-labs/design-system/contents/<경로>?ref=<SHA>`로 읽는다.
- 정본 규칙: design-system `main` `f283e76`의 `docs/04-guidelines.md`
  - §2: 해요체, "무슨 일 → 왜(알면) → 다음 행동"
  - §3: 날짜·시각
- 날짜 확장 초안: design-system PR #12 `6e6ddf0`의 `docs/drafts/v1.1-date-display-tiers.md`
  - 기본형: `8월 15일 (토) 10:00`. 다른 해면 `2025년 8월 15일 (금) 10:00`
  - 정밀형: `2026. 12. 03. 14:30`
  - ko 24시간제. en은 바꾸지 않는다.
  - 기본/정밀은 제품이 아니라 상황으로 고른다.

### 무엇을 봐야 하나 (위험 순서)
**#84 Finance**
1. `src/lib/date.ts`
   - 기본형·정밀형 함수가 시간대, 같은 해/다른 해, 해석 불가 값의 원문 표시, en 불변을 지키는가
   - 연도 판단 기준 시간대는 "기록 시간대 기준"으로 Owner가 확정했다.
   - 작성자가 작업 중 `getCurrentLocalDateTimeInput`을 실수로 지웠다가 복구했다고 보고했다. export·동작이 dev와 같은지 확인한다.
2. 호출부 분류
   - 기본형은 목록 행, 최근 활동, JournalRecordCard다. 나머지는 정밀형이다.
   - 초안의 고르는 기준과 맞는가. 빠진 호출부는 없는가.
3. `docs/product-policy.md` "시각 표기"가 초안과 모순 없는가
4. `ko.ts` 해요체 변경 약 60문장
   - 의미가 바뀌거나, 정책·법적 고지 문구까지 바뀌었는가. PR 본문의 "Owner 확인" 표시와 대조한다.
5. 넓은 화면 저널 잘림 수정(`globals.css` `.journal-workspace`)
   - 원인 설명과 수정이 맞는가
   - 좁은 화면이나 다른 레이아웃에 회귀가 없는가

**#69 Carelog**
1. 바탕/카드 계층
   - `AppShell`·`SchedulePage`에 `bg-page`가 적용됐는가
   - 상세·메모·오류·일정 상세의 `bg-inset` → `bg-card` 범위가 "바탕 위에 직접 놓인 칸"만인가. 카드 안의 칸까지 바꾸지 않았는가
   - 다크 모드에서도 바탕과 카드가 구분되는가
   - 토큰 값은 바뀌지 않았어야 한다.
2. `ko.ts`
   - 해요체 변경을 본다.
   - network·protocol 실패 문구 "저장됐는지 확인하지 못했어요"가 결과를 단정하지 않고 다시 확인하는 행동을 안내하는가
   - `EventForm`·`CustomerForm`이 이 문구를 같이 쓰는지 확인한다.
3. e2e 기대값 갱신 7개 파일: 문구만 바뀌었고 테스트 의도는 약해지지 않았는가

**공통**
- `data-scroll-surface`는 "현재 활성 영역 정확히 1개" 계약이다. Carelog는 `AppRouter.test.tsx:319`가 이를 단언한다. 두 PR이 이 계약을 깨지 않는가
- 움직임·전환·토큰·Foundation 값 변경이 섞여 들어왔는가. 이번 범위에서는 금지다.

### 이미 확인된 것 (다시 조사하지 않는다)
- CI: 위 표대로 통과
- Main이 캡처를 직접 열어 확인한 것
  - Finance: 1280 넓은 화면에서 저널이 끝까지 스크롤된다.
  - Finance: 목록 `8월 12일 (수) 14:30`(기본형), 상세 `2026. 08. 12. 14:31`(정밀형)
  - Carelog: 고객 상세 "다음 일정" 흰 카드가 회색 바탕과 구분된다.
- 범위 밖으로 알려진 것. Finding으로 올리지 않는다.
  - Carelog `SettingsPage`의 선택 안 된 버튼 `bg-inset`
  - Carelog `e2e/foundation.spec.ts:7` "기능 보기" 중복. dev에서부터 있던 실패다.
  - 움직임 수정 후보: Finance `LazyLoadingFallback.tsx:20`, `AskPage.tsx:82`, `DecisionContextPanel.tsx:101`, Carelog `SchedulePage.tsx:183`

### 출력 (한국어, PR별 25줄 이내)
1. 판정: PR별 1줄. `병합 후보` / `수정 필요`. 고정 head를 함께 적는다.
2. Finding: 심각도(`BLOCKER`/`MAJOR`/`MINOR`/`NOTE`) · `파일:줄` · 무엇이 문제인가 · 최소 수정안
3. 위 "무엇을 봐야 하나" 항목별 상태: `PASS` / `FAIL` / `NOT_RUN` / `UNKNOWN`
4. Owner 결정이 필요한 것: 예) 정책 문구. 추천 1개를 붙인다.
5. NOT_RUN / UNKNOWN

---

## 검수 2 (Terra·Low) — design-system #10 · #11 · #12 문서 검수

### 목표
디자인 규칙 v1.1 초안 3개를 정본으로 승격하기 전에, 서로 모순이 없고 실제 앱 코드와 맞는지 판정한다.
결과로 승격 후보인지, 무엇을 고쳐야 하는지를 낸다.

### 역할과 경계
- 너는 독립 Reviewer이고 읽기 전용이다(위 실행 방식).
- Fable 독립 검토와 Delta 확인은 이미 끝났다.
  - 처음부터 전면 재검토하지 않는다. 아래 확인 항목만 본다.

### 고정 기준
| PR | 파일 | 고정 head |
|---|---|---|
| [#10](https://github.com/ranikun-labs/design-system/pull/10) | `docs/drafts/v1.1-save-outcome-and-next-action.md` | `0ac9840` |
| [#11](https://github.com/ranikun-labs/design-system/pull/11) | `docs/drafts/v1.1-motion-and-perceived-baseline.md` | `2d2bc6c` |
| [#12](https://github.com/ranikun-labs/design-system/pull/12) | `docs/drafts/v1.1-date-display-tiers.md`, `README.md` | `6e6ddf0` |

- base는 셋 다 `main` `f283e76`이다.
- 받는 방법: `git fetch origin pull/{10,11,12}/head`, 그다음 `git show <head>:<파일>`
- 승격 절차: `AI_START_HERE.md` §7. MANIFEST가 잠겨 있다.

### 확인할 것
1. 세 문서끼리의 모순
   - 같은 대상을 다르게 정의한 곳이 있는가. 예: 저장 실패 문구, 알림 수명, 날짜가 들어간 문구.
   - #12의 README 작성 원칙("규칙이 부딪히면 먼저 쓰임이 다른지 확인하고, 다르면 기본/상세로 확장한다. 예외는 최후 수단")에 #10·#11의 "제품 예외" 항목이 어긋나는가.
     - 어긋나면 확장으로 바꿀 후보를 제안한다.
2. 정본 `docs/04-guidelines.md`와의 관계
   - 초안이 정본을 직접 바꾸지 않았는가(비규범 Draft 유지)
   - 승격할 때 정본의 어느 절이 바뀌어야 하는지가 명확한가
3. 검사 방법
   - 각 규칙에 붙은 `[grep]`·테스트 검사 방법이 실제로 실행 가능한 명령·경로인가
4. 실제 코드와의 대조. 샘플만 본다.
   - 두 제품 저장소에 접근할 수 없으면 `gh api .../contents/<경로>?ref=<SHA>`로 읽는다.
   - 그것도 안 되면 `NOT_RUN`으로 적는다.
   - #12 예시가 Finance PR #84 `c2b4cb7`의 `src/lib/date.ts` 결과와 같은가
   - #10의 Carelog 실패 문구 서술이 PR #69 `90a0293`의 `ko.ts`와 같은가
5. #11의 Owner 확정값이 그대로 들어갔는가. 값 자체는 재논의하지 않는다.
   - 색·눌림 120ms 전역
   - 400ms 상한, 반복 로딩은 제외
   - 감소 모드에서 색 전환 허용
   - 강조 감쇠는 1회만, 배경색만, 2초 이하

### 하지 말 것
- 문장 다듬기
- Foundation 값과 Owner 확정값의 재논의
- 범위 밖의 새 규칙 제안

### 출력 (한국어, 30줄 이내)
1. 판정: PR별 1줄. `승격 후보` / `수정 필요`. head를 함께 적는다.
2. Finding: 심각도 · `파일:줄` · 최소 수정안
3. 확인 항목 1~5의 상태: `PASS` / `FAIL` / `NOT_RUN` / `UNKNOWN`
4. Owner 결정 필요 사항: 추천 1개
5. NOT_RUN / UNKNOWN
