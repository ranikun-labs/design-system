# [Fable · Delta 확인] design-system #10·#11: 이전 검토 지적 11건이 새 head에서 닫혔는가

역할: 독립 검토자, **읽기 전용**.
- 저장소·PR에 쓰지 않는다. 코멘트·수정·push 금지.
- git은 `fetch`·`show`·`diff`·`grep`만 쓴다. 작업 트리를 바꾸는 checkout은 금지.
- 웹, 빌드, 하위 Agent·세션 생성, 예약 작업 금지.
- 결과는 Main에만 돌려준다.

## 고정 기준
| PR | 파일 | 이전 head | 새 head |
|---|---|---|---|
| #10 | `docs/drafts/v1.1-save-outcome-and-next-action.md` | `f96fe86` | `6ae14a4` |
| #11 | `docs/drafts/v1.1-motion-and-perceived-baseline.md` | `b497a61` | `41fc23a` |

- `<local>`에서 `git fetch origin pull/10/head pull/11/head`를 받는다.
- `git diff <이전>..<새> -- <파일>`로 바뀐 부분을 보고, 필요한 곳만 `git show <새>:<파일>`로 읽는다.
- 시작할 때 `gh api repos/ranikun-labs/design-system/pulls/{10,11}`로 head를 확인한다. 다르면 적는다.
- **바뀐 부분만 본다.** 처음부터 다시 검토하지 않는다.

## 확인할 지적 (이전 Fable 검토)
1. BLOCKER 말투: 세 문서 모두 `docs/04` §2 해요체인가
2. BLOCKER 시간 값: 상한 + 즉시 표시 허용 + 색·눌림 전역 120ms + 이징 구분 범위
3. MAJOR 400ms와 반복 로딩 충돌
4. MAJOR 감소 모드에서 색 전환 허용
5. MAJOR 넓은 폭 캡처, 제품별 `data-scroll-surface` 의미, 낡은 상태 문구 갱신
6. MAJOR #10 생성 전용 범위, Finance 수정 409 흐름
7. MAJOR 알림 수명 중복
8. MAJOR #10 §6 차이 4(Carelog 실패 단정)
9. MINOR C1 근거 정정
10. 추가: 주의 강조 감쇠 예외, 프로그램 스크롤
11. 추가: 규칙별 검사 방법 표기, "사용자 이해" 행을 관찰로 분리

## 추가로 볼 것 (작성 세션이 NOT_RUN으로 남긴 Carelog 근거)
- carelog-fe `origin/dev`(`1de2e03`)에서 아래 근거가 문서 서술과 맞는지 확인한다.
  - `src/i18n/messages/ko.ts:188-189`
  - `src/styles/globals.css:427,430`
  - `src/pages/SchedulePage.tsx:284`
  - `AgendaSkeleton.tsx:15`
  - scroll-surface 사용 방식
- 로컬 트리가 다른 브랜치에 있으므로 `git fetch origin dev` 후 `git show origin/dev:<파일>`로 읽는다.
- 수정 과정에서 **새로 생긴 모순**이 있는지 본다. 같은 대상을 두 문서가 다르게 정의한 곳이나, 상한 예외가 너무 넓어져 규칙이 무력해진 곳이 해당한다.

## 하지 말 것
- 이전 검토 범위 밖의 새 지적. 위 수정으로 새로 생긴 문제만 다룬다.
- 전제(Foundation 값, Owner 확정 체감 기준선)의 재논의. 문장 다듬기.

## 출력 (한국어, 25줄 이내)
1. 판정: PR별 1줄. `승격 후보(관찰 대기)` / `추가 수정 필요`. 새 head SHA를 함께 적는다.
2. 지적별 상태 1~11: `CLOSED` / `OPEN` / `UNKNOWN` + 근거 `파일:줄`
3. Carelog 근거 대조 결과: 항목별 일치 / 불일치
4. 새로 생긴 문제(있으면): 심각도, `파일:줄`, 최소 수정안
5. NOT_RUN / UNKNOWN
