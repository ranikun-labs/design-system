# Astra 최종 검토 프롬프트 v1 (2026-12-03) — v1.1 승격 전 마지막 1회

> Owner 승인 후 Astra 세션 하나에 그대로 붙여넣는다.

[Design Main → Astra · 독립 최종 검토 · 읽기 전용 · 1회]

## 목표
디자인 규칙 v1.1 초안 3개(#10·#11·#12)를 정본으로 올려도 되는지 마지막으로 판정한다.
Fable 검토 → Codex 2회(전체·Delta)는 이미 끝났다. 이 검토는 "올렸을 때 정본이 깨지지 않는가"만 본다.
결과로 PR별 `승격 가능` / `승격 보류`를 낸다. Owner는 이 결과로 승격을 결정한다.

## 역할과 경계
- 너는 독립 Reviewer다. 작성자(Design System 세션)·Codex와 다른 주체다.
- 읽기 전용이다. 수정, commit, push, PR 코멘트·리뷰, Draft 해제, Merge, 승격을 하지 않는다.
- 하위 Agent·세션 생성, 예약을 하지 않는다.
- 1회만 본다. 처음부터 전면 재검토하지 않는다.
- 고정 head가 아래와 다르면 멈추고 차이만 보고한다.

## 고정 기준
| PR | 파일 | 고정 head |
|---|---|---|
| [#10](https://github.com/ranikun-labs/design-system/pull/10) 저장 결과·다음 행동 | `docs/drafts/v1.1-save-outcome-and-next-action.md` | `cbe8aa8` |
| [#11](https://github.com/ranikun-labs/design-system/pull/11) 움직임·체감 기준 | `docs/drafts/v1.1-motion-and-perceived-baseline.md` | `9c78caa` |
| [#12](https://github.com/ranikun-labs/design-system/pull/12) 날짜 기본/정밀 | `docs/drafts/v1.1-date-display-tiers.md`, `README.md` | `30c3b26` |

- base는 셋 다 `main` `f283e76`. 셋 다 Draft, MANIFEST 검사 통과.
- 읽는 방법: `git fetch origin pull/{10,11,12}/head` 후 `git show <head>:<파일>`. 저장소가 없으면 `gh api repos/ranikun-labs/design-system/contents/<경로>?ref=<SHA>`.
- 정본: `main` `f283e76`의 `docs/04-guidelines.md`(§2 문구, §3 날짜·시각, §4 반응형), `docs/02-foundation.md`, `AI_START_HERE.md`.

## 확인할 것 (이것만)
1. **승격 시 바뀌는 정본 위치가 명확한가**
   - 초안마다 "정본의 어느 절을 어떻게 바꾸는지"가 적혀 있고, 그대로 옮겨도 정본의 다른 절과 부딪히지 않는가.
2. **세 문서끼리 같은 대상을 다르게 말하지 않는가**
   - 예: 저장 실패 문구와 날짜가 들어간 문구, 알림 수명과 움직임 상한.
3. **"예외 대신 기본/상세 확장" 원칙(#12 README)과 어긋나는 "제품 예외"가 남아 있지 않은가**
4. **Owner 확정값이 그대로 들어갔는가** (값 자체는 재논의 금지)
   - 5xx = 결과 불명확. "쓰지 않음 확정"은 4xx 거절(400·404·409·410)에만.
   - 다음 행동: 생성은 같은 Idempotency-Key로 재시도 안전 / 수정은 먼저 다시 읽기 / 삭제·복구는 계약 조건(revision=expected+1)에서만 재시도 성공, 409·불명확이면 다시 읽기.
   - 움직임: 색·눌림 120ms 전역, 400ms 상한(반복 로딩 제외), 감소 모드에서 색 전환 허용, 강조 감쇠 1회·배경색만·2초 이하.
   - 날짜: 기본형 `8월 15일 (토) 10:00`, 다른 해 `2025년 8월 15일 (금) 10:00`, 정밀형 `2026. 12. 03. 14:30`, ko 24시간제, en 불변, 연도 기준은 기록 시간대 → 없으면 서비스 기본 시간대.
5. **초안 자체의 승격 조건이 충족됐는가** (#10 §8, #11 머리말·§6, #12 머리말)
   - 두 제품 적용 확인: Finance #84·Carelog #69가 병합됐고 해당 규칙을 실제로 구현했는가(Carelog 날짜 기본/정밀 포함)
   - 사용자 관찰(#10·#11): Owner가 적용 화면에서 직접 관찰한 기록이 있는가
   - 미충족이면 그 PR은 `승격 보류`이고, 빠진 조건을 이름으로 적는다.

## 이미 끝난 것 (다시 올리지 않는다)
- Codex 2회 지적은 모두 닫혔다. 아래는 백로그로 이미 등록됐다. Finding으로 올리지 않는다.
  - Finance instant 값의 2/30 정규화, mock 복기 문구, #11·#12 검사 명령(grep) 강화
  - Finance 축약 transition 10건(Tailwind 기본 150ms > 120ms), 움직임 수정 후보 4곳
  - Carelog 생성 요청의 Idempotency-Key 부재(제품·BE 레인)
- 제품 PR(Finance #84 `fb2556a`, Carelog #69 `87c77f0`)은 이 검토 대상이 아니다. 정합성 샘플 대조가 필요할 때만 읽는다.
- 넓은 화면 레이아웃 규칙은 v1.2에서 따로 다룬다. 이번 범위 밖이다.

## 하지 말 것
- 문장 다듬기, Owner 확정값 재논의, 범위 밖 새 규칙 제안
- `BLOCKER`가 아닌 새 지적은 `NOTE`로만, 3개 이내

## 출력 (한국어, 25줄 이내)
1. 🔴 Owner 결정이 필요한 것: 추천 1개씩. 없으면 `없음`
2. PR별 판정 1줄: `승격 가능` / `승격 보류` + head
3. 확인 항목 1~5: `PASS` / `FAIL` / `NOT_RUN` / `UNKNOWN` + 근거 `파일:줄`
4. Finding: 심각도(`BLOCKER`/`MAJOR`/`MINOR`/`NOTE`) · `파일:줄` · 최소 수정안
5. NOT_RUN / UNKNOWN
