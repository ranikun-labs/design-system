# Owner 실행 런북: `@ranikun-labs/react-ui` 최초 게시와 첫 소비

이 문서는 Owner가 순서대로 따르는 체크리스트입니다. 절차의 근거와 배경은 [`PUBLISHING.md`](PUBLISHING.md)에 있고, 여기서는 반복하지 않고 링크합니다.

**표기**
- **[직접 확인]** 이 저장소 또는 이 세션에서 실행해 확인함
- **[기존 보고]** 오케스트레이터가 수집했거나 앞선 보고에 있는 사실
- **[Owner 제공]** Owner가 제공한 사실. 원문은 이 세션에서 열지 않음
- **[공식 문서 검색 요약]** docs.github.com 검색 결과 요약. 원문 페이지는 이 세션에서 열지 않음. Owner 확인 필요
- **[NOT_RUN]** 아직 실행하지 않음
- **[NOT_VERIFIED]** 근거가 없어 확인하지 않음

**[2026-11-26 시점 이력]** 당시 패키지는 `private: true`이며 게시하지 않았습니다. 워크플로(`.github/workflows/react-ui-publish.yml`)는 그때까지 실행하지 않았습니다 [NOT_RUN]. 이후 `private: true`는 제거되었고(`0fbe171`) 2026-11-30에 0.1.0이 게시되었습니다. 현재 상태와 확인 범위는 [PUBLISHING.md](PUBLISHING.md) 상단 "현재 상태"를 봅니다. 아래 절차는 이 이력 위에서 읽습니다. 저장소 collaborator는 `aixion1506` 한 명(admin)입니다 [직접 확인 2026-11-26].

---

## 1. 조직 요금제와 보호 기능 확인

**목적:** 요금제에 따라 private 저장소에서 쓸 수 있는 보호 기능을 정합니다. 승인 방식은 여기서 정해집니다.

**Owner가 할 일:**
1. GitHub 조직 **Settings → Billing and plans** 화면을 엽니다.
2. 현재 플랜을 아래 결과 기록 칸에 적습니다.
3. 같은 화면의 **Actions 분(minutes) 포함량과 사용량**을 읽어 적습니다.

| 기능 (private 저장소 기준) | Free | Pro | Team | Enterprise |
|---|---|---|---|---|
| Environment required reviewers | 없음 [공식 문서 검색 요약: public만 가능] | 없음 [공식 문서 검색 요약: public만 가능] | 없음 [공식 문서 검색 요약: public만 가능] | [NOT_VERIFIED] |
| Wait timer | 없음 [공식 문서 검색 요약: public만 가능] | 없음 [공식 문서 검색 요약: public만 가능] | 없음 [공식 문서 검색 요약: public만 가능] | [NOT_VERIFIED] |
| Deployment branch/tag 제한 | 없음 [공식 문서 검색 요약] | 있음 [공식 문서 검색 요약] | 있음 [공식 문서 검색 요약] | [NOT_VERIFIED] |
| Environment secrets | 없음 [공식 문서 검색 요약] | 있음 [공식 문서 검색 요약] | 있음 [공식 문서 검색 요약] | [NOT_VERIFIED] |
| Branch protection / rulesets | [NOT_VERIFIED] (플랜 페이지에서 확인) | [NOT_VERIFIED] | [NOT_VERIFIED] | [NOT_VERIFIED] |
| Actions 분 포함량 | [NOT_VERIFIED] (Billing 화면의 숫자를 적음) | [NOT_VERIFIED] | [NOT_VERIFIED] | [NOT_VERIFIED] |

**결론 (Free/Pro/Team인 경우):** 실제 게시 승인은 **Owner 수동 dispatch + 저장소 변수 `REACT_UI_PUBLISHER` + private 가드**로 합니다. 이것은 절차적 게이트이며 보안 경계가 아닙니다([PUBLISHING.md §12.1](PUBLISHING.md)). Enterprise라면 보호 환경(required reviewers)을 나중에 별도 변경으로 추가할 수 있습니다.

**확인 방법:** 플랜 이름과 Actions 숫자를 Billing 화면에서 본 날짜와 함께 기록합니다.

**결과 기록**
| 항목 | 값 | 확인일 |
|---|---|---|
| 조직 플랜 | | |
| Actions 분 포함량 / 이번 달 사용량 | | |
| 승인 방식 결론 (Free/Pro/Team: 절차적 게이트 유지 / Enterprise: 추가 검토) | | |

**남는 한계:** 플랜 기능 표의 `[공식 문서 검색 요약]`은 원문을 열지 않은 요약입니다. Owner 확인 전까지 근거로 쓰지 않습니다.

---

## 2. 저장소 변수 `REACT_UI_PUBLISHER` 설정

**목적:** 실제 게시를 실행할 사람을 한 명으로 제한합니다. publish job의 첫 단계가 최초 실행자와 현재 실행자를 이 변수와 대조합니다([PUBLISHING.md §12.1](PUBLISHING.md)).

**Owner가 할 일:**
1. `ranikun-labs/design-system` 저장소의 **Settings → Secrets and variables → Actions**를 엽니다.
2. **Variables** 탭에서 **New repository variable**을 누릅니다.
3. Name: `REACT_UI_PUBLISHER`
4. Value: 본인의 GitHub 로그인명을 프로필에 보이는 대소문자 그대로 입력합니다. (예: `aixion1506`이 본인 로그인이면 그대로)
5. **Add variable**을 누릅니다.

**알아둘 점:**
- 변수는 secret이 아닙니다. 값이 화면과 로그에 보입니다. 로그인명은 공개 정보이므로 문제 없습니다. 토큰이나 비밀번호를 넣지 마세요.
- 실제 게시는 Owner가 **Run workflow**에서 시작한 새 `main` `workflow_dispatch`만 허용합니다. `github.actor`와 `github.triggering_actor`가 모두 `REACT_UI_PUBLISHER`와 일치하고 `github.run_attempt`가 `1`이어야 합니다. 변수가 없거나 조건이 어긋나면 게시 단계로 넘어가지 않습니다.
- **Re-run jobs**는 최초 실행자의 권한과 기존 SHA를 사용합니다. Owner가 다시 실행해도 실제 게시는 차단됩니다. 실패했다면 §7에 따라 레지스트리 상태를 확인한 뒤, 게시할 조건을 충족한 경우에만 Owner가 새로 **Run workflow**를 시작합니다. [GitHub 재실행 문서](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs)
- 쓰기 권한이 있는 사람은 다른 브랜치에서 워크플로 파일을 고쳐 `if: main` 조건을 지울 수 있습니다. 이 게이트는 `main` 머지 리뷰와 함께 있을 때만 의미가 있습니다([PUBLISHING.md §12.1](PUBLISHING.md)).
- collaborator가 한 명(`aixion1506`)이므로 현재는 받아들일 수 있습니다. collaborator를 추가하면 이 방식을 다시 검토합니다.

**테스트 (순서대로):**
1. Actions 탭 → React UI publish → **Run workflow** → Branch `main`, `dry_run` = `true` → 실행. 변수 없이도 **통과해야 합니다**(업로드하지 않음).
2. [이력: 지금은 실행하지 않음] `main`의 `package.json`에 `private: true`가 있는 동안에만 `dry_run` = `false`로 가드를 확인하는 테스트였습니다. `private: true`는 이미 제거되어 이 테스트는 더 할 수 없습니다(`dry_run` = `false`는 실제 게시입니다). 당시 기대 동작: 변수가 없으면 실행자 확인에서, 변수를 설정한 Owner의 새 실행이면 private 가드에서 실패해야 합니다. 어느 단계에서 실패했는지 기록합니다.

**결과 기록**
| 테스트 | 실행 번호 | 결과 (통과/실패) | 실패 단계 |
|---|---|---|---|
| 1. dry_run=true, 변수 없음 | | | |
| 2. dry_run=false, private:true | | | |

**남는 한계:** 변수는 실수 방지와 기록입니다. 쓰기 권한자에 대한 보안 경계가 아닙니다. 실제 GitHub에서의 동작은 [NOT_RUN]입니다.

---

## 3. 최초 게시의 Private 가시성 보장

**목적:** 최초 게시로 만들어지는 패키지가 공개되지 않게 합니다. **공개로 한 번 게시되면 되돌릴 수 없습니다** [Owner 제공].

**근거 (공식 문서 검색 요약):** GitHub Packages의 npm 패키지는 조직에 속하며, 저장소의 **접근 권한(access)**을 상속할 수 있습니다. 상속은 저장소를 **최초 게시 전에** 연결했을 때만 이루어지고, 조직 소유자는 자동 상속을 끌 수 있습니다. npm 최초 게시의 기본 가시성은 확인하지 못했습니다 [NOT_VERIFIED]. 그래서 **게시 전 설정과 게시 직후 확인을 둘 다 합니다.**

**Owner가 할 일 (게시 전):**
1. 조직 **Settings → Packages**를 엽니다. 패키지 생성을 제한하는 옵션(멤버가 공개 패키지를 만들 수 없게 하는 설정)의 정확한 이름과 위치를 확인하고 설정합니다 [NOT_VERIFIED: 옵션 이름을 Owner가 화면에서 확인].
2. `package.json`의 `repository`(url, directory)를 그대로 둡니다. 이 저장소에 연결되어 있어야 접근 권한 상속이 가능합니다 [기존 보고].

**Owner가 할 일 (게시 직후, 필수):**
1. 조직의 **Packages** 페이지에서 `@ranikun-labs/react-ui`를 엽니다.
2. **Package settings**를 엽니다.
3. 가시성(Visibility)이 **Private**인지 확인합니다.
4. **Manage access**에서 누가 접근하는지 목록을 확인합니다. 저장소 연결이 기대한 대로인지 봅니다.
5. 아래 결과 기록 칸에 적습니다.

**Public으로 보이면:** 모든 소비를 중단합니다. 공지하지 않습니다. 삭제·재게시 여부는 Owner가 결정합니다. 공개 전환은 되돌릴 수 없으므로 [PUBLISHING.md §7](PUBLISHING.md)의 Rollback 절차를 따르고, 같은 버전 번호를 다시 쓰지 않습니다.

**결과 기록**
| 항목 | 값 | 확인일 |
|---|---|---|
| 게시 직후 가시성 | (Private / Public) | |
| Manage access 목록 | | |
| 패키지 생성 제한 설정 (옵션 이름과 값) | | |

**남는 한계:** 최초 게시의 기본 가시성은 [NOT_VERIFIED]입니다. 이 확인 전까지 "Private으로 게시된다"고 보지 않습니다.

---

## 4. Finance·Carelog Private 전환 전 영향

**목적:** 두 제품 저장소를 비공개로 바꾸기 전에 비용과 자동화 영향을 확인합니다. 실제 변경은 별도 승인입니다([PUBLISHING.md §11.1](PUBLISHING.md)).

**Owner가 할 일:**
1. **Actions 사용량:** Billing 화면의 **Usage**에서 저장소별 이번 달 Actions 사용량을 읽습니다. private 포함량과 비교합니다 [NOT_VERIFIED: private 포함량은 플랜 화면에서 확인].
2. **비용 큰 워크플로** [기존 보고]:
   - finance-harness-fe: `dev-frontend-verify`, `dialog-e2e`, `finance-journal-edit`, `rpl34-journal-create-be12`, `rpl34-journal-create`
   - carelog-fe: `carelog-fe-ci`, `rpl64-redirect-safety`
3. **Cloudflare:** Cloudflare 대시보드 Workers Builds의 GitHub 연결에서 **설치된 GitHub 앱의 저장소 접근 권한**에 전환 대상 저장소가 계속 들어 있는지 확인합니다. 전환 뒤 미리보기 빌드가 여전히 시작되는지 한 번 확인합니다 [NOT_VERIFIED].
4. **보안 기능:** 플랜 페이지에서 private 저장소에 대해 secret scanning, push protection, code scanning, branch protection/rulesets가 어떻게 되는지 확인합니다 [NOT_VERIFIED].
5. **기존 이력:** 전환 전 공개 커밋, 기존 클론, 포크, 캐시는 공개 상태로 남습니다. 소급 적용되지 않습니다 [Owner 제공 방향].
6. **외부 기여자:** 전환 뒤 외부 기여자와 포크 PR은 접근을 잃습니다. 공개 PR CI가 어떻게 되는지 [NOT_VERIFIED].

**결정 기록**
| 저장소 | Actions 사용량 확인 | Cloudflare 확인 | 보안 기능 확인 | 결정 (go / hold) | 결정일 |
|---|---|---|---|---|---|
| finance-harness-fe | | | | | |
| carelog-fe | | | | | |

**남는 한계:** 이 표의 대부분은 [NOT_VERIFIED]입니다. 숫자와 화면을 직접 본 뒤에만 `go`로 바꿉니다.

---

## 5. 최소 권한 읽기 토큰

**원칙:** 설치에는 **읽기 전용** 토큰만 씁니다. 쓰기 토큰(게시용)은 설치에 쓰지 않습니다. 토큰 값은 저장소, 워크플로 파일, 채팅, 로그에 쓰지 않습니다.

| 경로 | 토큰 | 두는 곳 | 상태 |
|---|---|---|---|
| 비공개 제품 저장소의 GitHub Actions | `GITHUB_TOKEN` + `permissions: packages: read` (PAT 없음). 패키지 설정에서 그 저장소에 **Read** 권한 부여 필요 | 워크플로 설치 단계의 `NODE_AUTH_TOKEN`, 사용자 수준 `.npmrc`는 `setup-node`의 `registry-url`이 만듦 [기존 보고] | [NOT_RUN] |
| 개발자 로컬 | 클래식 PAT, 범위 `read:packages`만, 짧은 만료 | 사용자 수준 `~/.npmrc`. 값은 환경 변수로 참조. 또는 `npm login --scope=@ranikun-labs --registry=https://npm.pkg.github.com` | pnpm 11의 사용자 수준 환경 변수 확장은 [NOT_VERIFIED]. 프로젝트 수준은 무시됨을 리허설에서 확인 [직접 확인] |
| Cloudflare Workers DEV 빌드 | 전용 읽기 전용 클래식 PAT | 암호화 빌드 변수 `NODE_AUTH_TOKEN`. 자동 설치를 비활성화하고, 빌드 명령에서 사용자 수준 npm 설정을 먼저 준비 | [NOT_RUN] |
| Claude Code 클라우드 세션 | 네트워크 secret(`npm.pkg.github.com`용)을 환경 설정에 등록 | 환경 설정의 secret. 저장소와 채팅에는 값을 쓰지 않음 | [NOT_VERIFIED] |
| Codex | — | — | [NOT_RUN] |

**Cloudflare 설치 순서**

1. Finance·Carelog의 DEV 커밋에는 현재 **Workers Builds** 체크가 표시됩니다. 각 Workers 서비스의 빌드 환경 변수에 `SKIP_DEPENDENCY_INSTALL=1`을 설정합니다. Workers Builds 공식 문서는 `1` 또는 `true`를 지원합니다. 별도 **Pages** 프로젝트를 쓸 경우에는 Pages 프로젝트의 빌드 환경에 같은 변수를 둡니다. 실제 변수 적용과 인증 설치는 두 제품 모두 [NOT_RUN]입니다. [Workers 빌드 이미지](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/#skip-dependency-install) · [Pages 빌드 이미지](https://developers.cloudflare.com/pages/configuration/build-image/#skip-dependency-install)
2. 승인된 DEV 빌드에서 암호화 변수 `NODE_AUTH_TOKEN`과 제품의 고정 Node·pnpm 버전을 준비합니다. 프로젝트 `.npmrc`에는 `@ranikun-labs:registry=https://npm.pkg.github.com`만 둡니다.
3. 사용자 수준 npm 설정을 준비한 뒤 고정 lockfile로 설치하고 기존 빌드 명령을 실행합니다. 아래에서 `pnpm run build`는 해당 서비스의 기존 빌드 명령에 맞춥니다.

   ```sh
   set +x
   set -eu
   : "${NODE_AUTH_TOKEN:?Cloudflare 읽기 전용 빌드 변수가 필요합니다}"
   umask 077
   user_npmrc=$(mktemp)
   trap 'rm -f "$user_npmrc"' EXIT
   printf '%s\n' '//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}' > "$user_npmrc"
   NPM_CONFIG_USERCONFIG="$user_npmrc" pnpm install --frozen-lockfile
   unset NODE_AUTH_TOKEN
   pnpm run build
   ```

   인증 실패 시 빌드를 중단합니다. 로그에는 설치·빌드 결과만 남기고 변수 값과 npm 설정 파일을 출력하지 않습니다.

**세분화 PAT(fine-grained):** GitHub Packages의 npm 설치를 지원하는지 [NOT_VERIFIED]. 지원이 확인되기 전에는 클래식 PAT(`read:packages`)만 씁니다.

**발급 (Owner):** 개인 계정 설정의 Developer settings에서 토큰을 만듭니다. 범위는 `read:packages`만 고르고, 만료일은 짧게(예: 30~90일) 둡니다. 값은 한 번만 보이므로 바로 해당 환경 변수나 secret에 넣습니다.

**교체와 폐기:**
1. 만료 전에 새 토큰을 만들어 Cloudflare 암호화 변수와 로컬 환경 변수를 바꿉니다.
2. 이전 토큰은 Developer settings에서 **삭제(revoke)**합니다.
3. 유출이 의심되면 즉시 삭제하고, 쓰는 곳 전부를 새 값으로 바꿉니다([PUBLISHING.md §6](PUBLISHING.md)).

**결과 기록**
| 경로 | 토큰 발급일 | 만료일 | 두는 곳 확인 | 마지막 교체일 |
|---|---|---|---|---|
| 로컬 | | | | |
| Cloudflare | | | | |

**남는 한계:** 클래식 PAT의 `read:packages` 범위는 넓은 편입니다. fine-grained 지원 여부와 pnpm 11 사용자 수준 확장은 [NOT_VERIFIED]입니다.

---

## 6. `private: true` 제거(완료)와 라이선스 결정

**상태:** `packages/react-ui/package.json`의 `"private": true`는 이미 제거되어 있습니다(커밋 `0fbe171`). 이 절에 있던 제거 PR 안내는 삭제했습니다.

**남은 결정:** Owner가 기존 예외를 유지할지, 문구를 바꿀지 결정한다. ([PUBLISHING.md §2](PUBLISHING.md))
- (a) 기존 예외를 유지합니다. 현재 `LICENSE`는 All rights reserved이며, 패키지 한정 예외 단락이 자체 제품 번들 배포를 허용합니다.
- (b) 예외 문구를 바꿉니다. 현재 문구는 `packages/react-ui/LICENSE`를 확인합니다.

**확인 방법:** 선택한 (a)/(b)를 `packages/react-ui/LICENSE`의 현재 예외 단락과 대조해 기록합니다.

**결과 기록**
| 항목 | 값 |
|---|---|
| PR 번호 | |
| 라이선스 선택 (a/b) | |
| CI 통과 (커밋) | |
| 독립 검토자 / 결과 | |

**남는 한계:** 머지 뒤에도 게시는 일어나지 않습니다. 게시는 dispatch 한 번으로만 일어납니다. 승인과 게시 순서는 [PUBLISHING.md §15](PUBLISHING.md)를 봅니다. 이 문서의 §8은 게시 뒤에 하는 검증 단계입니다.

---

## 7. 최초 게시 실패와 integrity 불일치 복구

공통 원칙: **실패한 단계와 레지스트리의 버전·무결성을 먼저 확인합니다.** 버전을 확인할 수 없으면 게시를 중단합니다. 다시 게시할 조건이 충족됐을 때 Owner가 `main`에서 새 **Run workflow**를 시작합니다. [PUBLISHING.md §7](PUBLISHING.md#7-버전-관리와-rollback)

| 상황 | 올라간 것 | 할 일 |
|---|---|---|
| **(a) verify job 실패** | 없음 | 원인을 수정하고 레지스트리 상태 확인 후 새 Owner dispatch를 진행합니다. |
| **(b) 실행자 확인·private 가드·사전 검사 실패** | 이번 실행에서 게시하지 않음 | 설정과 레지스트리 상태를 확인합니다. 버전이 이미 있으면 무결성을 확인하고 같은 버전을 다시 게시하지 않습니다. |
| **(c) `npm publish` 실패 (401/403/409/네트워크)** | 불확실 | 아래 명령으로 버전 존재 여부를 확인합니다. 있으면 해당 tarball의 SHA-512와 레지스트리 무결성을 대조합니다. 없으면 실패 원인을 처리한 뒤 새 Owner dispatch로 진행합니다. |
| **(d) 사후 검사: 버전 없음** | 확인 필요 | 잠시 뒤 사후 조회만 다시 합니다. 여전히 확인할 수 없으면 원인을 조사합니다. |
| **(e) integrity 불일치** | 레지스트리의 무결성이 검증값과 다름 | 아래 복구 절차를 따릅니다. |
| **(f) 실수로 공개 게시됨** | 공개 | §3의 "Public으로 보이면" 절차와 별도 Owner 삭제 승인을 따릅니다. |

**(e) 복구 절차**

1. 해당 버전의 신규 설치를 중지합니다. 이미 사용 중인 제품은 이전 정상 버전과 lockfile을 함께 되돌리는 PR을 냅니다. 이전 버전이 없으면 해당 제품의 패키지 도입을 보류하거나 도입 변경을 되돌립니다.
2. 원인을 수정한 뒤 승인받은 새 patch 버전으로 전체 검증을 진행합니다. Owner가 새 dispatch에서 게시합니다.
3. 패키지 버전 삭제는 보안상 필요한 경우에만 별도 Owner 승인 후 진행합니다. 삭제 가능 여부는 [NOT_VERIFIED]입니다. 삭제한 버전 번호는 다시 쓰지 않습니다.
4. 실행 번호, 기대·관측 무결성, 가시성, 영향 및 복구 조치를 기록합니다.

**(c)에서 확인하는 명령 (로컬, 토큰은 환경 변수로만):**
```
node scripts/publish-version-check.mjs --registry https://npm.pkg.github.com --name @ranikun-labs/react-ui --version <버전>
```
종료 코드: 0은 레지스트리에서 조회되지 않음, 1은 이미 있음, 2는 확인 불가(토큰·네트워크·응답 오류). 실제 GitHub에서의 결과는 [NOT_RUN]입니다.

**결과 기록**
| 날짜 | 상황 (a–f) | 실행 번호 | 조치 | 결과 |
|---|---|---|---|---|
| | | | | |

---

## 8. 게시 후에만 확인 가능한 수락 조건

전체 목록은 [PUBLISHING.md §16](PUBLISHING.md)입니다. 여기서는 **게시 뒤에만 확인할 수 있는 것**만 요약합니다.

- [ ] 패키지 가시성이 Private이고, Manage access 목록이 기대와 같음 (§3)
- [ ] 패키지가 저장소에 연결되어 접근 권한이 기대대로 상속됨 [NOT_VERIFIED] (§3)
- [ ] 비공개 제품 저장소의 GitHub Actions에서 `GITHUB_TOKEN`(`packages: read`)으로 설치가 됨 (§5)
- [ ] 권한 없는 요청과 잘못된 토큰의 응답(401/404)과 요청 경로 형식 `/@ranikun-labs%2freact-ui`가 받아들여짐 [NOT_VERIFIED]
- [ ] GitHub에서 사후 검사의 integrity가 검증한 tarball과 같음
- [ ] Cloudflare DEV 빌드가 암호화 변수로 인증 설치됨 (§5)

---

## 9. 게시 이후 실행 순서

각 단계는 앞 단계가 끝난 뒤에 합니다. 제품 코드 변경은 **각 제품의 Writer**가 합니다. v1.0.0 원본 파일은 고정입니다.

1. **Card·cn 대표 소비:** 하나의 대표 컴포넌트(`Card`, `cn`)만 패키지 import로 바꿉니다.
2. **Finance·Carelog 보존 확인:** 제품의 토큰, 브랜드, 밀도가 제품에 그대로 남는지 봅니다.
3. **실제 CI와 Cloudflare DEV 인증 설치:** GitHub Actions와 Cloudflare에서 설치가 되는지 봅니다.
4. **React 단일 인스턴스 회귀:** 번들에 React가 한 벌이고 Hook·Context가 제품 인스턴스를 쓰는지 봅니다.
5. **RPF 옵트인:** 스타터 기본 템플릿은 토큰 없이 그대로 동작하고, 옵트인 경로만 패키지를 씁니다.
6. **신규 React 프로젝트 실증:** 새 프로젝트가 설치, 실행, CI 통과를 하는지 봅니다.
7. **검증된 컴포넌트 확대:** 한 번에 하나씩, 각각 검증하며 늘립니다.
8. **F3 동작 계약 v1.1 승격:** [`products.md`](../../products.md)의 "v1.1 후보"에서 실제 제품으로 검증된 것만 올립니다.

**남는 한계:** 이 순서 전체는 [NOT_RUN]입니다. 게시 전에는 아무 단계도 실행되지 않았습니다.
