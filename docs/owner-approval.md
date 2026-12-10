# Owner 승인 검사 (owner-approval)

## 무엇을 보호하나, 왜

- 보호 대상은 검증 게이트의 **판정 정책**과 **생성 증거**를 가르는 파일이다.
  - 판정 정책: `verification/check.py`, `qa_static.py`, `interaction-test.js`, `run-gate.sh`
  - 예외·기준 목록: `verification/decoration-assets.json`, `contrast-exceptions.json`, `literal-exceptions.json`, `tokens-baseline.json`
  - 승인 검사 자체와 워크플로: `scripts/ci/check-owner-approval.mjs`, `scripts/test-owner-approval.mjs`, `.github/workflows/owner-approval.yml`, `.github/workflows/manifest-integrity.yml`, `.github/CODEOWNERS`
- 이유: 판정 기준을 고치면 같은 PR 안에서 실패를 통과로 바꿀 수 있다. 그래서 기준이 바뀌면 Owner 승인을 받게 한다.
- 보호하지 않는 것: `MANIFEST.sha256`(생성물), 검증 결과 보고서 `.md`(생성 증거). 이들은 실행 결과에서 다시 만들어지므로 승인 대상이 아니다.

## 승인 계약

- 변경된 PR의 **현재 HEAD**에 대해 Owner(`RULES_OWNER_LOGINS`)가 `APPROVED`를 남긴 경우에만 통과한다.
- 아래는 모두 FAIL이다.
  - PR 작성자 본인의 승인
  - 이전 HEAD에 대한 승인 (새 커밋을 push하면 이전 승인은 무효)
  - Owner 목록 미설정(fail-closed)
  - 보호 대상 파일의 삭제·이름 변경(이전 경로가 보호 대상이면 포함)
- 보호 대상이 없는 PR(문서만 변경 포함)은 리뷰 API를 호출하지 않고 통과한다.

## 발효 시점

- 이 워크플로(`pull_request_target`)는 **main에 병합되기 전에는 동작하지 않는다.**
- 따라서 이 검사를 도입하는 PR 자체는 이 검사로 보호되지 않는다. 도입 PR은 독립 검수와 Owner 병합 게이트로 검증한다.

## 강제 범위

- GitHub 요금제 제한(HTTP 403)으로 필수 상태 체크(branch protection required check)를 걸 수 없다.
- 따라서 강제는 **하네스 병합 규칙**으로만 한다. 병합 직전 Owner 승인을 재평가한다.
- GitHub 화면에서 누군가 수동으로 병합하면 이 검사는 막지 못한다.

## 설정

- 저장소 변수 `RULES_OWNER_LOGINS`에 Owner 로그인을 쉼표로 넣는다(예: `login1,login2`).
- 변수가 없거나 비어 있으면 보호 대상이 바뀐 PR은 FAIL이다.

## 알려진 한계

- 승인을 취소해도 검사 결과가 자동으로 빨개지지 않는다. 병합 직전에 승인을 다시 평가해야 한다.
- 승인 뒤에는 검사 job을 다시 실행해야 초록이 된다(Actions UI 재실행 또는 새 커밋).
- PR 작성 계정과 Owner 계정이 같으면 GitHub가 자기 PR 승인을 허용하지 않는다. 이 경우 정상 승인 경로가 없다. **Owner 결정 필요**: 작성 계정을 분리하거나, Owner가 다른 계정으로 승인할 수 있게 할지 정해야 한다.
