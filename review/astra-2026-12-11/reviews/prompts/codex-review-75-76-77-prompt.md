Preflight: senior 1회 완료

[Codex 첫 검수 · carelog-fe #75·#76·#77 · RPL-253/257 · 2026-12-04]

## 목표
Carelog 저장 흐름의 화면 개선 PR 3개를 병합해도 되는지 PR별로 판정한다.
- #76: 저장이 실패하면 안내를 폼 안에 1개만 보여 준다. 상단 전역 배너 중복을 없앤다.
- #75: 저장 완료 알림이 부드럽게 나타나고 사라진다.
- #77: 일정 폼 패널과 확인창이 부드럽게 열리고 닫힌다.
Owner는 #75와 #77을 영상으로 확인해 승인했다. #76은 수정 전·후 영상을 Owner에게 전달했다.

## 역할·권한
- 역할: 독립 Reviewer다(작성한 개발 레인과 다른 주체). 읽기 전용이다.
- 금지: 소스 수정, commit, push, PR·Jira 쓰기(코멘트·리뷰 포함), merge, Draft 해제
- 허용: GitHub 읽기(`git fetch`, `gh api` GET)
- 하위 세션·예약을 만들지 않는다.
- 실행 구조: 검수 작업은 Terra Low 에이전트로 병렬 처리한다. 세션은 계획과 종합만 한다.

## 대상 (고정)
`ranikun-labs/carelog-fe`, 세 PR 모두 base는 `dev` `35d7eb644f59f80e7712a61ccc346fabcbe8472a`다.

| PR | HEAD (다르면 그 PR만 BLOCKED) | 변경 파일 |
|---|---|---|
| #76 | `9f6ae402c42b3d89f9afefbcb3dadaa88ef106e3` | 4개: `CustomerStoreContext.tsx`, `EventStoreContext.tsx`, `saveFailureBanner.integration.test.tsx`, `e2e/rpl-254-overlay-occlusion.spec.ts` |
| #75 | `01265637ac8960e0dbf4c77705ed8dba1eabf653` | 5개: `EventSavedNotice.tsx`·test, `EventForm.tsx`, `globals.css`, `e2e/rpl-254-overlay-occlusion.spec.ts` |
| #77 | `426d9465c064fac7e6f562289b8047a759f26471` | 10개: `MotionPanel.tsx`·test, `motion.ts`, `ConfirmDialog.tsx`·test, `LeaveGuard.test.tsx`, `CustomerDetailPage.tsx`·test, `saveSessionAcceptance.test.tsx`, `globals.css` |

- 가져오는 방법: `git fetch origin pull/<n>/head && git checkout --detach FETCH_HEAD`
- 검수 종류: 3개 모두 첫 검수다.
- CI `verify`는 3개 HEAD 모두 success다(같은 HEAD의 GitHub Actions에서 다시 확인한다).
- 디자인 기준값(design-system #11 §1)
  - 알림: 등장 200ms `ease-out`, 퇴장 120ms `ease-in`
  - 패널·확인창: 열림 280ms, 닫힘 200ms
  - 허용 시간 값: 120·200·280ms만
  - 감소 모드: 이동 없이 opacity만, 또는 즉시
  - 확인창: scale 효과 없음

## 확인할 것 (독립 갈래 3개 + 공통 1개, Terra Low 하위 작업 3개로 병렬, 결과만 모아 보고)

1. **#76 저장 실패 경로**
   - 저장 실패(5xx·네트워크·403)가 더 이상 전역 배너를 켜지 않는가.
   - 401은 기존 세션 복구로 그대로 가는가.
   - 목록·상세 읽기 실패의 배너는 유지되는가.
   - 실패가 조용히 사라지는 경로가 없는가. 폼 안 안내가 반드시 1개 보여야 한다.
   - 저장 실패를 성공으로 보이게 하는 경로가 없는가.
   - e2e 단언 반전("배너 visible" → "count 0")이 실제 겹침이나 누락을 놓치게 만들지 않는가. 즉 거짓 성공이 아닌가.

2. **#75 알림 움직임**
   - 값과 이징이 기준과 같은가.
   - 퇴장 후 unmount되는가.
   - 퇴장 중에도 클릭이 통과하는가.
   - 퇴장 중 다시 저장하면 알림이 1개만 보이는가.
   - 타이머·애니메이션 이벤트가 새지 않는가.
   - 감소 모드에서 맞게 분기하는가.
   - `EventForm.tsx`의 실패 안내에 200ms 페이드만 추가됐는가.
   - 문구·포커스·스크롤이 그대로인가.
   - `role=alert`가 늦게 읽히거나 두 번 읽히지 않는가.
   - e2e가 애니메이션 끝을 기다린 뒤 측정하도록 바뀐 부분이 기존 단언을 약하게 만들지 않는가.

3. **#77 패널·확인창 움직임**
   - 닫힘 애니메이션이 끝난 뒤 unmount되는가.
   - 닫히는 동안 `inert` 처리돼 입력·제출이 막히는가. 닫히는 중에 저장 버튼을 누르면 두 번 저장되지 않는가(중복 생성).
   - 닫히는 중에 다시 열면 패널이 1개만 보이는가.
   - 확인창의 포커스 이동, Esc, 배경 클릭 동작이 그대로인가.
   - LeaveGuard 이탈 보호가 애니메이션 때문에 우회되지 않는가. 확인 없이 입력이 사라지면 데이터 손실이다.
   - 기존 테스트 6곳을 "즉시"에서 `waitFor`로 바꾼 것이 단언 내용을 약하게 만들지 않았는가.

4. **공통: 병합 순서 #76 → #75 → #77**
   - `dev` 위에 #76을 적용하고, 그 위에 #75, 그 위에 #77을 적용할 때 충돌이 나는가. 로컬 임시 브랜치에서 `git merge --no-commit` 또는 `git cherry-pick -n`으로 시험하고 결과는 버린다. push는 하지 않는다.
   - 특히 `globals.css`(#75·#77)와 `e2e/rpl-254-overlay-occlusion.spec.ts`(#75·#76)를 본다.
   - `--motion-*` 토큰이 두 곳에 따로 정의되거나 값이 어긋나지 않는가.

## Terra Low 실행 전략
- **메인 세션의 역할**: 계획, 분배, 결과 종합, 최종 판정만 한다. 직접 코드를 읽거나 테스트를 돌리지 않는다.
- **하위 작업 4개를 Terra Low로 동시에 돌린다.**

| 작업 | 맡는 것 | 입력 | 출력 |
|---|---|---|---|
| A | #76 검수 (위 1번) | #76 HEAD | 판정 후보, Finding, 실행 검증, NOT_RUN |
| B | #75 검수 (위 2번) | #75 HEAD | 같음 |
| C | #77 검수 (위 3번) | #77 HEAD | 같음 |
| D | 병합 순서 충돌 시험 (위 4번) | dev + 세 HEAD | 충돌 파일, 토큰 중복 여부 |

- **작업 공간을 나눈다.** 하위 작업마다 `git worktree add`로 별도 폴더를 만들어 쓴다. 하위 작업끼리 폴더나 파일을 같이 쓰지 않는다. 다른 하위 작업의 결과를 고치지 않는다. 결과는 메인이 합친다.
- **메인은 하위 작업 결과를 그대로 믿지 않는다.** 결과에 쓰인 HEAD가 위 표의 HEAD와 같은지 확인한다. 하위 작업끼리 결과가 서로 다르면 둘 다 그대로 적고 "충돌"로 표시한다. 임의로 하나를 고르지 않는다.
- **실패하면 올려 쓰기를 1번만 한다.** 하위 작업이 같은 이유로 2번 실패하면 그 하위 작업만 상위 모델로 1회 다시 돌린다. 끝나면 다시 Terra Low로 돌아간다. 다른 하위 작업과 메인 세션은 모델을 바꾸지 않는다.
- **판정은 메인이 PR별로 따로 내린다.** 한 PR이 BLOCKED여도 다른 PR의 판정은 그대로 낸다.

## 실행 규칙
- 테스트는 갈래별 1회만 돌리고 반복하지 않는다.
- `pnpm install`이 사내 패키지 401로 실패하면 `NOT_RUN`으로 적고, 정적 확인과 같은 HEAD의 Actions 결과로 판정한다.
- 시간: 목표 25분이다. 40분을 넘기면 그 시점 결과로 보고하고 멈춘다.

## 범위 밖
- `verify:leakage` "목표가"(SchedulePage) 실패는 dev에 이미 있던 실패라 Finding으로 잡지 않는다.
- 다음 항목은 다른 작업에서 다룬다: 문구 교체(RPL-255 이후), 화면 폭 배치(RPL-266), Assistant 화면.

## 심각도
- MAJOR는 4가지뿐이다: 안전 경계 우회 / 데이터 손실·덮어쓰기 / 중복 실행·생성 / 거짓 성공.
- 그 밖은 MINOR이고 병합을 막지 않는다.
- 검수는 1라운드로 끝낸다. 안전 경계를 넘지 않는 공격적 우회 시나리오는 범위 밖이다.
- 과잉 차단도 결함이다. 실행하지 않은 검증은 `NOT_RUN`으로 적는다.

## 출력 (한국어)
1. PR별 판정: `MERGE_READY` / `CHANGES_REQUIRED` / `BLOCKED` + HEAD
2. Finding: 심각도 · PR · 파일:줄 · 재현 · 최소 수정안. 없으면 `없음`
3. 병합 순서 충돌 결과
4. 실행한 검증, `NOT_RUN`·`UNKNOWN`
5. 마지막 요약 표: PR | 판정 | 핵심 근거
