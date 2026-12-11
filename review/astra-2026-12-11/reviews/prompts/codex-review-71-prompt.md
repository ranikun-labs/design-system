[Codex 독립 검수 · carelog-fe#71 · RPL-254 · 읽기 전용]

역할: 독립 Reviewer. 작성 세션(main v2)과 다른 주체다. **읽기 전용**: 저장소·PR·Jira에 쓰지 않는다(댓글·커밋·push·승인 금지). 하위 Agent·세션·예약 금지.

## 대상 (고정)
- 저장소 `ranikun-labs/carelog-fe`, PR #71, base `dev`, **HEAD `bc0ec21`**. 다르면 멈추고 보고한다.
- 검수 범위는 #71 전체 diff(`779addb`, `bc0ec21` 두 커밋).

## 이 PR이 해결해야 하는 것
1. 저장 결과를 모를 때 폼 안 안내 문구가 화면 밖에 있어 안 보이던 문제 → 실패 시 안내로 스크롤해 보이게.
2. "일정을 저장했어요" 알림이 고객 상세 "다음 일정" 제목을 가리던 문제 → 알림을 하단 메뉴 위에 떠 있는 공통 부품으로(본문을 밀지 않음).
- 기준: design-system PR #11 `1bf6641` `docs/drafts/v1.1-motion-and-perceived-baseline.md` §1.6(위치)·§1.7(부품). 문구·알림 수명은 바꾸지 않는 것이 Owner 결정이다.

## 중점 확인 (실패 모드부터)
- 알림 등장·사라짐에서 본문 요소 위치가 바뀌는 경로가 남았는가(고객 상세·일정 화면, 375·768·1180·1440).
- 알림이 하단 메뉴·하단 고정 영역·iOS safe-area에 가려지거나 조작을 막는가(클릭 통과 `pointer-events-none`, 내부 버튼 없음).
- `role="status"` 라이브 영역이 계속 존재해 스크린리더가 놓치지 않는가. 고객 전환·이탈·재진입·수명 만료 상태 전이(부품 주석 1~8)가 깨지지 않았는가.
- 새 변수 `--surface-overlay`가 DS 토큰 값(#fff / #22262b)과 같은가. DS에 없는 새 값이 들어갔는가.
- 굵기 600 적용이 기준과 맞는가(§1.7 "type.body 600").
- 폼 실패 안내 스크롤이 5xx·네트워크 끊김 둘 다에서 동작하고, 포커스를 빼앗거나 반복 스크롤하지 않는가.
- e2e가 실제로 회귀를 잡는가(수정 전 FAIL이 의미 있는 단언인지). `elementFromPoint` 단언은 클릭 통과 규칙과 충돌해 빠진 것으로 보고됨 → 대체 단언이 충분한가.
- 범위 밖 변경(문구·수명·다른 화면) 유무.

## 실행 (가능하면)
- 코드 가져오기: `git fetch origin pull/71/head && git checkout --detach FETCH_HEAD` 후 `git rev-parse --short HEAD`가 `bc0ec21`인지 확인.
- 기준 원문: design-system 저장소에서 `git fetch origin pull/11/head && git show 1bf6641:docs/drafts/v1.1-motion-and-perceived-baseline.md`(§1.6·§1.7). 접근이 안 되면 위 요약을 기준으로 하고 `UNKNOWN(기준 원문 미확인)`으로 적는다.
- `pnpm install --frozen-lockfile`, 타입 검사, 단위 테스트, `pnpm test:e2e -- e2e/rpl-254-overlay-occlusion.spec.ts`. 못 하면 `NOT_RUN`.
- 참고: `format:check`·`verify:leakage` 실패는 dev에 원래 있던 것으로 보고됨. #71이 바꾼 파일에서 새로 생긴 실패만 Finding으로 낸다.

## 출력 (한국어)
- 결론 1줄: `MERGE_READY` / `CHANGES_REQUIRED` / `BLOCKED`
- Finding 목록: 심각도(`BLOCKER`/`MAJOR`/`MINOR`/`NOTE`) · 파일:줄 · 실패 시나리오 · 최소 수정안
- 실행한 검증과 결과, `NOT_RUN`·`UNKNOWN`
