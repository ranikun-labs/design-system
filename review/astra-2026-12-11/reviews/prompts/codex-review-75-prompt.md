Preflight: senior 1회 완료

[Codex 첫 검수 · carelog-fe#75 · RPL-257 · 2026-12-04]

## 목표
Carelog 저장 알림이 부드럽게 나타나고 사라지는 변경이 맞는지 확인하고, 병합해도 되는지 판정한다. 이전에는 알림이 "틱" 하고 켜졌다 꺼졌다(Owner 관찰). Owner는 수정 후 영상을 보고 "부드럽다"고 통과시켰다.

## 역할·권한
- 독립 Reviewer(작성한 개발 레인과 다른 주체), 읽기 전용이다.
- 금지: 소스 수정, commit, push, PR·Jira 쓰기, merge, Draft 해제.
- **허용: GitHub 읽기**(`git fetch`, `gh api` GET).
- 하위 세션·예약은 만들지 않는다.
- 구현·테스트·검수는 Terra Low 에이전트로 병렬 처리하고, 세션은 계획·종합만 한다.

## 대상 (고정)
- `ranikun-labs/carelog-fe` PR #75, base `dev` `35d7eb644f59f80e7712a61ccc346fabcbe8472a`
- HEAD `01265637ac8960e0dbf4c77705ed8dba1eabf653`. 다르면 `BLOCKED`로 보고하고 멈춘다.
- 받는 법: `git fetch origin pull/75/head && git checkout --detach FETCH_HEAD`
- 검수 종류: **첫 검수**. 변경 파일 5개: `EventSavedNotice.tsx`, `EventSavedNotice.test.tsx`, `EventForm.tsx`, `globals.css`, `e2e/rpl-254-overlay-occlusion.spec.ts`
- 기준값(design-system PR #11 §1 표): 알림 등장 200ms `ease-out`, 퇴장 120ms `ease-in`. 감소 모드에서는 위치 이동 없이 opacity만 바뀌거나 즉시 사라진다. 허용 시간 값은 120·200·280ms뿐이다.

## 확인할 것 (독립 갈래 3개, Terra Low 하위 작업 3개로 병렬 처리하고 결과만 모아 보고)
1. **알림**(`EventSavedNotice.tsx`·`globals.css`)
   - 값과 이징이 위 기준과 같은가.
   - 퇴장이 끝난 뒤 unmount하는가.
   - 퇴장 중에도 클릭이 통과하고 위치가 그대로인가.
   - 퇴장 중 다시 저장하면 알림이 1개만 보이는가.
   - 타이머·애니메이션 이벤트 정리가 새지 않는가(빠른 연속 저장, unmount 중 이벤트).
   - 감소 모드 분기가 맞는가.
2. **폼 실패 안내**(`EventForm.tsx`)
   - 200ms 페이드인만 추가됐는가.
   - 문구·포커스·스크롤(RPL-254 Finding 1 수정)이 바뀌지 않았는가.
   - `role=alert` 안내가 애니메이션 때문에 늦게 읽히거나 두 번 읽히지 않는가.
3. **e2e 1줄 변경**(`rpl-254-overlay-occlusion.spec.ts`)
   - 애니메이션 종료를 기다린 뒤 측정하도록 바뀌었다.
   - 이 변경이 기존 단언(겹침 없음, 8px 간격, 클릭 통과)을 약하게 만들지 않는가. 즉 거짓 성공 여부를 본다.
- 테스트는 갈래별 1회만 실행하고 반복하지 않는다. `pnpm install`이 사내 패키지 401로 실패하면 `NOT_RUN`으로 두고 정적 확인과 같은 HEAD의 GitHub Actions 결과로 판정한다.
- 시간: 목표 15분. 25분을 넘기면 그 시점 결과로 보고하고 멈춘다.

## 범위 밖
- RPL-257의 나머지(하단 고정 영역 기준·넓은 화면 테스트)는 별도 작업이다.
- 위쪽 경고 배너, 문구, 화면 전환 움직임은 다른 작업이다.
- `verify:leakage` "목표가"(SchedulePage) 실패는 dev에 이미 있던 실패라 이 PR의 Finding이 아니다.

## 심각도
- MAJOR는 4가지만이다: 안전 경계 우회 / 데이터 손실·덮어쓰기 / 중복 실행·생성 / 거짓 성공. e2e가 약해져서 실제 겹침을 놓치면 "거짓 성공"이다.
- 그 밖은 MINOR이고 병합을 막지 않는다.
- 1라운드로 끝낸다. 안전 경계를 넘지 않는 공격적 우회 시나리오는 범위 밖이다.
- 과잉 차단도 결함이다. 실행하지 않은 검증은 `NOT_RUN`으로 적는다.

## 출력 (한국어)
1. 판정: `MERGE_READY` / `CHANGES_REQUIRED` / `BLOCKED` + HEAD
2. Finding: 심각도 · 파일:줄 · 재현 · 최소 수정안. 없으면 `없음`
3. 실행한 검증, `NOT_RUN`·`UNKNOWN`
4. 마지막 요약 표: 항목 | 결과 | 근거
