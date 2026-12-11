Preflight: senior 1회 완료

[Codex 첫 검수 · finance-harness-fe#86 · RPL-253 · 2026-12-04]

## 목표
움직임 줄이기 설정을 켠 사용자에게 Finance 로딩 표시가 깜빡이지 않게 한 변경이 맞는지 확인하고, 병합해도 되는지 판정한다. 디자인 규칙 #11 승격 조건 C1("감소 모드 가드 없는 animate-pulse 0건")을 채우는 변경이다.

## 역할·권한
- 독립 Reviewer(작성한 개발 레인과 다른 주체), 읽기 전용이다.
- 금지: 소스 수정, commit, push, PR·Jira 쓰기(코멘트·리뷰 포함), merge, Draft 해제.
- **허용: GitHub 읽기**(`git fetch`, `gh api` GET).
- 하위 세션·예약은 만들지 않는다.
- 구현·테스트·검수는 Terra Low 에이전트로 병렬 처리하고, 세션은 계획·종합만 한다.

## 대상 (고정)
- `ranikun-labs/finance-harness-fe` PR #86, base `dev` `9880b7e`
- HEAD `495c5e00cfe21ead31e1d23b8c7303ad50e088fd`. 실제 HEAD가 다르면 `BLOCKED`로 보고하고 멈춘다.
- 받는 법: `git fetch origin pull/86/head && git checkout --detach FETCH_HEAD`
- 검수 종류: **첫 검수**. 변경은 2파일 +5/−2다.
  - `src/components/layout/LazyLoadingFallback.tsx`: 5줄 바뀜. 접두사 추가 외에 다른 변경이 있는지 본다.
  - `src/pages/AskPage.tsx`

## 확인할 것 (독립 갈래 2개, Terra Low 하위 작업 2개로 병렬 처리하고 결과만 모아 보고)
1. 파일별 diff: `motion-safe:` 처리가 맞는가. 기본 모드의 모습·접근성(`aria-*`, 로딩 안내 텍스트)이 그대로인가. 접두사 외 변경이 있다면 왜 바뀌었는가.
2. 검사 명령:
   - `git grep -n "animate-pulse" src`에서 `motion-safe:` 없는 결과 0건
   - `git grep -n "transition-all" src` 0건
   - 같은 HEAD의 GitHub Actions 결과
- 테스트는 갈래별 1회만 실행하고 반복하지 않는다. `pnpm install`이 사내 패키지 401로 실패하면 `NOT_RUN`으로 두고 정적 확인과 CI 결과로 판정한다.
- 시간: 목표 10분. 15분을 넘기면 그 시점 결과로 보고하고 멈춘다.

## 심각도
- MAJOR는 4가지만이다: 안전 경계 우회 / 데이터 손실·덮어쓰기 / 중복 실행·생성 / 거짓 성공.
- 그 밖은 MINOR이고 병합을 막지 않는다.
- 이 변경은 게이트에 영향 없는 표시 변경이라 1라운드로 끝낸다. 안전 경계를 넘지 않는 공격적 우회 시나리오는 범위 밖이다.
- 과잉 차단도 결함이다. 실행하지 않은 검증은 `NOT_RUN`으로 적는다.

## 출력 (한국어)
1. 판정: `MERGE_READY` / `CHANGES_REQUIRED` / `BLOCKED` + HEAD
2. Finding: 심각도 · 파일:줄 · 재현 · 최소 수정안. 없으면 `없음`
3. 실행한 검증, `NOT_RUN`·`UNKNOWN`
4. 마지막 요약 표: 항목 | 결과 | 근거
