# Codex Delta 재검수 프롬프트 v1 (2026-12-03) — 한 세션 병렬

> 아래 전체를 Codex 세션 하나에 붙여넣는다.

$adaptive-goal-closure

[Design Main → Codex · 독립 Reviewer 전용 · Delta 확인 · Owner 승인 2026-12-03]

## 목표
지난 Codex 검수의 지적 사항이 새 head에서 닫혔는지 확인한다. 그리고 수정 과정에서 새 문제가 생기지 않았는지 본다.
결과로 PR별 `병합 후보`/`승격 후보` 또는 `수정 필요`를 낸다.

## 실행 방식
- 이 세션의 Main은 조율과 종합만 한다. 검수 내용을 대신 쓰지 않는다.
- 하위 Reviewer 2개를 **동시에** 실행한다. 지난번과 같은 모델이다.
  - Delta 1 (코드): Sol·Mid
  - Delta 2 (문서): Terra·Low
- 하위 Agent는 이 2개만 만든다. 세션 생성, 예약, 추가 Agent는 금지한다.
- 지정한 모델을 쓸 수 없으면 더 비싼 모델로 바꾸지 않는다. 그 검수를 `BLOCKED`로 보고한다.
- 읽기 전용이다. 수정, commit, push, PR 코멘트·리뷰, Draft 해제, Merge, 승격을 하지 않는다.
- **바뀐 부분만 본다.** `git diff <이전 head>..<새 head>`로 보고, 처음부터 전면 재검토하지 않는다.
- 범위 밖의 새 지적은 `BLOCKER`급일 때만 올린다.
- 두 결과가 모이면 하나로 종합한다. 판정·SHA·NOT_RUN은 줄이지 않는다.
  - 형식: 🔴 Owner 결정 → PR별 판정 표 → 지적별 CLOSED/OPEN → 새 문제 → NOT_RUN
- 고정 head가 다르면 멈추고 차이만 보고한다.

## 고정 기준
| PR | 이전 검수 head | 새 head | CI |
|---|---|---|---|
| finance-harness-fe [#84](https://github.com/ranikun-labs/finance-harness-fe/pull/84) | `c2b4cb7` | `11f06c7` | verify·e2e·dialog-harness 통과 |
| carelog-fe [#69](https://github.com/ranikun-labs/carelog-fe/pull/69) | `90a0293` | `87cbd51` | verify 통과 |
| design-system [#10](https://github.com/ranikun-labs/design-system/pull/10) | `0ac9840` | `09e5525` | MANIFEST 통과 |
| design-system [#11](https://github.com/ranikun-labs/design-system/pull/11) | `2d2bc6c` | `21545ab` | MANIFEST 통과 |
| design-system [#12](https://github.com/ranikun-labs/design-system/pull/12) | `6e6ddf0` | `e25ff95` | MANIFEST 통과 |

- 저장소가 이 환경에 없으면 `gh api repos/<owner>/<repo>/compare/<이전>...<새>` 또는 `contents/<경로>?ref=<SHA>`로 읽는다.

## 이번 라운드 Owner 결정 (재논의하지 않는다)
- Finance 온보딩 기능 설명 4문장(ko.ts:717·721·725·729)의 해요체 변경을 승인했다.
- Carelog에서 저장 결과를 알 수 없을 때 다음 행동: 입력을 유지한 채 앱 안에서 확인하게 한다. 새로고침 안내는 금지다.
- Finance 해석 불가 날짜는 이번 PR에서 원문 표시로 고친다.
- 5xx는 "결과 불명확"으로 분류한다. "쓰지 않음 확정"은 4xx 거절에만 쓴다.
  - 근거: finance-harness-be main `ba167d8`. 커밋 RPC가 실패하면 데이터는 저장됐는데 응답이 500일 수 있다(추정, 재현 없음).
- 연도 판단은 기록 시간대가 우선이고, 없으면 제품(서비스) 기본 시간대를 쓴다.

## Delta 1 (Sol·Mid) — 코드
**#84 Finance — 지난 지적**
1. MAJOR: 해석 불가 날짜를 원문으로 표시 (`date.ts` :74, :95 경로). `not-a-date`, 2/30, 25시, 잘못된 시간대
2. MAJOR: 출처 기준일 호출부 `AskPage.tsx:359`, `DecisionContextPanel.tsx:218·305`를 ko 정밀형으로
   - `LocalGeneralAnalysis.tsx:377`은 작성자가 "영문 고정 합성 fixture라 대상 아님"이라고 판단했다. 이 판단이 맞는지 본다.
3. MINOR: `product-policy.md:41`의 형태 선택 기준과 연도 기준. 날짜만 있는 값을 서비스 기본 시간대로 바꾼 구현이 맞는지 본다.
4. NOTE: PR 본문의 Owner 확인 범위

**#84 Finance — 이번 추가 변경 (5xx 문구, 커밋 `72bbd06..11f06c7`)**
5. 생성·복기·저장된 복기·삭제/복구에서 5xx·network·해석 실패를 결과 불명확 문구로 바꿨는가. 4xx 거절은 그대로인가.
6. 생성 재시도가 같은 Idempotency-Key를 재사용한다는 주장이 코드와 맞는가.
7. **Main이 본 불일치 의심**
   - 복기 저장(JournalReviewPage): "다시 시도하기 전에 저장된 복기가 있는지 먼저 확인"
   - 저장된 복기(SavedRetrospectives): "같은 내용으로 다시 시도"
   - 저장 방식(멱등 여부)이 달라 다르게 쓴 것이 맞는지, 하나로 맞춰야 하는지 판단한다.

**#69 Carelog — 지난 지적**
8. MAJOR: 조회 실패와 저장 실패 문구 분리
   - `loadNetwork`·`loadProtocol` 신설, `getCarelogLoadMessageKey`
   - 조회 위치 6곳: SchedulePage:421, CustomerDetailPage:168·361, CustomersPage:81, CustomerEditPage:61, EventDetailPage:141
   - 빠진 조회 위치나, 잘못 바뀐 저장 위치가 있는가
9. MAJOR: 새로고침 안내를 제거하고 "입력은 그대로 있어요. 목록에서 저장됐는지 확인해 주세요"로 바꿨다
   - 앱 안에서 다시 불러오는 공용 수단은 없다고 작성자가 보고했다.
   - en 문구도 같은 기준으로 바뀌었는가
10. MINOR: `WeekStrip.tsx:21` 배경 제거. 다크 모드 영향
11. 바뀐 ko·en 문구가 e2e 기대값과 맞는가. 작성자는 "해당 단언 없음"이라고 보고했다.

## Delta 2 (Terra·Low) — 문서
**#10**
1. MAJOR: 생성 409를 §3.6.1 "생성 충돌"(결과 불명확)로 분리했는가 (:126, :143)
2. MINOR: 검사 지표를 "비정상 쓰기 응답"과 "쓰기 성공 후 조회 실패"로 분리했는가 (:172-173)
3. MINOR: Carelog 현재 상태 (:187)
   - 지금은 "head 확인 대기"로 적혀 있다. 실제 head는 `87cbd51`(미병합)이다. 이것은 Finding이 아니라 갱신 메모로 적는다.
4. 5xx 결과 불명확 분류와 동작별 다음 행동 (:121, :134, :136, :139, :184)
   - Finance #84 `11f06c7`의 실제 문구와 모순 없는가 (샘플 대조)

**#11**
5. MINOR: 검사 명령(:33-41, :68)
   - 축약형, 기본값, 숫자 반복을 잡는가
   - 명령을 실제로 실행할 수 있는가
   - 신규 발견 "Finance 축약 transition 10건 = Tailwind v4 기본 150ms > 120ms 상한"이 제품 레인 후보로만 기록됐는가 (규칙 값 변경 아님)

**#12**
6. MAJOR: 연도 기준(:33)이 Owner 결정 및 #84 구현과 같은가
7. MINOR: 24시간제 검사(:66-69)
   - 옵션(hourCycle h23), 문자열, 출력 단언 3단이 실행 가능한가
   - "ko Intl 기본 12시간제" 서술이 정확한가

## 하지 말 것
- 문장 다듬기
- Owner 확정값과 위 결정의 재논의
- 범위 밖 새 규칙 제안

## 출력 (한국어, 전체 40줄 이내)
1. 🔴 Owner 결정이 필요한 것: 추천 1개씩. 없으면 `없음`
2. PR별 판정 1줄: `병합 후보` / `승격 후보` / `수정 필요` + 새 head
3. 지적별 상태 (Delta 1: 1~11, Delta 2: 1~7)
   - `CLOSED` / `OPEN` / `UNKNOWN`
   - 근거 `파일:줄`
4. 새로 생긴 문제: 심각도 · `파일:줄` · 최소 수정안
5. NOT_RUN / UNKNOWN
