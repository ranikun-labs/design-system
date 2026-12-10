# Owner 승인 검사 (owner-approval)

## 무엇을 보호하나, 왜

- 보호 대상은 **판정 입력·판정 기준·승인 검사 자체**다. 아래 16개 경로가 목록의 정본이며 `PROTECTED_PATHS`, `.github/CODEOWNERS`와 같은 집합이다.
  - 판정 정책: `verification/check.py`, `verification/qa_static.py`, `verification/interaction-test.js`, `verification/run-gate.sh`
  - 판정 기준·예외 목록: `verification/decoration-assets.json`, `verification/contrast-exceptions.json`, `verification/literal-exceptions.json`, `verification/tokens-baseline.json`
  - 판정 입력(증거이면서 게이트 입력): `images/screens/check-1440.json`(check.py가 넓은 화면 게이트 판정에 직접 읽는다)
  - 원본 무결성 기준: `MANIFEST.sha256`(v1.0.0 원본 해시를 고정한다. 이것을 바꾸면 원본 검증 대상이 바뀐다)
  - 승인 검사와 워크플로: `scripts/ci/check-owner-approval.mjs`, `scripts/test-owner-approval.mjs`, `.github/workflows/owner-approval.yml`, `.github/workflows/manifest-integrity.yml`, `.github/workflows/react-ui-publish.yml`(수동 배포 워크플로: 권한·시크릿 범위 변경), `.github/CODEOWNERS`
- 이유: 판정 기준이나 판정 입력을 같은 PR 안에서 고치면 실패를 통과로 바꿀 수 있다. 그래서 바뀌면 Owner 승인을 받게 한다.

### 보호하지 않는 것

- `.github/workflows/react-ui.yml`: 일반 CI다. 배포 권한이나 시크릿을 바꾸지 않는다.
- `package.json` scripts: 실행 편의 명령이다. 판정 기준이 아니다(판정 기준은 위 보호 파일에서 읽는다).
- `scripts/verify-pack.mjs`, `scripts/rehearse-publish.mjs`: 패키지 검증·리허설 도구다. 배포 판정은 워크플로와 보호 파일이 맡는다.
- `verification/fault-inject.sh`: 결함 주입 점검 도구다. 게이트의 실패 탐지를 증명하는 용도이며, 판정 결과를 직접 바꾸지 않는다.
- 보고서 `.md`(예: `verification/gate-summary.md`, `literal-values.md`): 실행 결과에서 다시 생성되는 산출물이라 승인 대상이 아니다.
- `preview/`: 검사 대상이지 정책이 아니다. 화면 시안이 바뀌면 게이트가 다시 판정한다.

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
