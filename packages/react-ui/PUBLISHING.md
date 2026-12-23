# 게시 준비와 게시 이력

`@ranikun-labs/react-ui`를 GitHub Packages(Private)로 게시하고, 제품이 설치해 쓰기까지 필요한 것을 정리합니다.

- **현재 상태:** 저장소의 `package.json`은 0.4.0이고, 0.4.0은 2026-12-22 private GitHub Packages에 게시되었습니다(게시 run 51093545063, 원본 main `6b8ce363`, conclusion success). 0.3.0은 2026-12-22 private GitHub Packages에 게시되었습니다(게시 run 50978969771, 원본 main `2492a59`, conclusion success). 0.2.0은 2026-12-21 private GitHub Packages에 게시되었습니다 [Owner 제공, 레지스트리 GET 200 기록, 게시 run ID 미기록]. 다음 게시와 가시성 변경은 Owner Gate입니다. `package.json`의 `"private": true`는 이미 제거되어 있습니다(커밋 `0fbe171`). 패키지 가시성(private/internal/public)은 GitHub 쪽 설정이며 **Private 유지**가 현재 결정입니다(Owner 결정 B, 2026-11-25). 한 번 공개하면 되돌릴 수 없다는 점은 아래 4절의 Owner 제공 사실을 봅니다.
  - 게시 이력 [직접 확인, Actions API와 실행 로그]: 2026-11-30 `React UI publish` 수동 실행(`workflow_dispatch`) 4건 중 1건은 실패이고 3건은 성공입니다. 마지막 성공 실행(run 46340720045, 02:24 UTC)의 로그에서 `DRY_RUN: false`, `npm publish` 출력의 `+ @ranikun-labs/react-ui@0.1.0`, 게시 후 버전·integrity 사후 검사 success를 확인했습니다. 앞의 두 건은 사후 검사 단계가 skipped입니다.
  - 따라서 2026-11-30 run 46340720045에서 0.1.0의 실제 게시(`dry_run=false`)와 버전·integrity 사후 검사가 성공한 것을 확인했습니다. 0.3.0의 게시 직후 존재는 run 50978969771, 0.4.0은 run 51093545063의 사후 검사로 확인했습니다. 그 밖의 레지스트리 직접 조회는 하지 않았습니다 [NOT_RUN]. 현재 가시성만 UNKNOWN입니다(Packages API가 403이라 확인하지 못했습니다). Private 유지 결정이 지켜지는지도 확인하지 못했습니다.
- **승인 경계:** 아래는 모두 별도 Owner 승인이 필요합니다. 이 문서 작성 시점(2026-11-25)의 승인 범위에 들어 있지 않습니다.
  - 패키지 가시성을 Public으로 전환 (잠금 (b), 현재 결정은 Private 유지)
  - 실제 publish
  - 태그 생성
  - 레지스트리·조직 설정 변경
- 표기 (문서 전체에서 같은 뜻):
  - **[직접 확인]** 이 저장소 또는 이 세션에서 실제로 실행해 확인한 것
  - **[기존 보고]** 오케스트레이터가 수집했거나 앞선 보고에 있는 사실. 이 세션에서 다시 실행하지 않음
  - **[Owner 제공]** Owner가 제공한 사실. 원문을 이 세션에서 열지 못함
  - **[메인 확인]** 메인 Orchestrator 세션이 공식 문서로 확인한 것. 이 Writer 세션은 원문을 열지 못했습니다(`docs.github.com` 미해석)
  - **[NOT_RUN]** 아직 실행하지 않은 것
  - **[NOT_VERIFIED]** 근거가 이 세션에 없어 확인하지 않은 것

## 1. 패키지 이름과 scope 규칙

| 항목 | 내용 | 근거 |
|---|---|---|
| 이름 | **`@ranikun-labs/react-ui`** (Owner 확정, 2026-11-25) | Owner 결정 |
| scope 규칙 | GitHub Packages의 npm 패키지는 scope가 소유자(조직) 이름이어야 합니다. 소유자 `ranikun-labs` → scope `@ranikun-labs` | [메인 확인] GitHub 문서 "Working with the npm registry" |
| 레지스트리 | `https://npm.pkg.github.com` | [메인 확인] 같은 문서. `package.json`의 `publishConfig.registry`에 이미 있음 [직접 확인] |
| 저장소 연결 | `package.json`의 `repository`(`url`, `directory: packages/react-ui`)로 이 저장소에 연결 | `package.json`에 있음 [직접 확인]. 연결 동작 자체는 [NOT_RUN] |
| 최초 공개 범위 | 조직 패키지는 처음 게시될 때 Private으로 만들어집니다 | [메인 확인] |

게시 승인 때 공식 문서 원문을 직접 다시 확인하세요. 문서 경로: `docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry`.

## 2. 게시본 내용 [직접 확인]

`pnpm --filter @ranikun-labs/react-ui pack` 결과입니다.

- 포함 파일 8개 [직접 확인, `pnpm pack` 2026-11-25]: `CHANGELOG.md`, `LICENSE`, `README.md`, `dist/index.d.ts`, `dist/index.js`, `dist/index.js.map`, `package.json`, `source.css`. `verify:pack`이 이 목록과 정확히 같은지 검사합니다(차이가 있으면 실패).
- `prepack`이 `tsup`으로 빌드하므로, `dist/`가 비어 있는 상태로 게시되지 않습니다.
- ESM 전용입니다. 소비자 TypeScript `moduleResolution`은 `bundler` 또는 `nodenext`여야 합니다.
- **tarball 감사 [직접 확인, 2026-11-25]**
  - sourcemap에 `sourcesContent`가 **있습니다**. 담긴 원본은 `src/lib/cn.ts`, `src/components/card.tsx` 두 파일뿐입니다(패키지 자체 소스). clsx·tailwind-merge 원본은 들어 있지 않습니다.
  - `dist/index.js`는 clsx, tailwind-merge, react, react/jsx-runtime을 **import로 참조**하고 인라인하지 않습니다.
  - 비밀값 검사(`ghp_`, `github_pat_`, `npm_` 토큰 형식, `_authToken`, `PRIVATE KEY`, `password`): 0건.
  - 글꼴·이미지·`preview/` 등 디자인 자산은 **없습니다**(목록 8개로 확인).
  - `packages/react-ui/LICENSE`는 저장소 루트 `LICENSE`(All rights reserved, 공개해도 사용·복제·수정·배포 권리 미부여)와 같은 고지에 패키지 한정 예외 단락을 더한 것입니다. THIRD_PARTY 고지는 번들된 서드파티 코드가 없으므로 필요하지 않습니다(의존성은 소비자가 설치합니다).
  - 소비자 Vite 프로덕션 빌드는 sourcemap을 내지 않습니다 [직접 확인: fixture `dist/assets`에 `.map` 없음]. 따라서 제품의 공개 번들에는 패키지 원본이 아니라 minify된 코드만 들어갑니다.
  - 2026-11-25 감사 당시 패킹된 package.json에는 `"private": true`가 있었다. 이후 2026-11-30 커밋 `0fbe171`에서 해당 필드를 제거했다. 실제 게시 및 사후 검사 결과는 상단 현재 상태를 참조한다.
- **라이선스:** 루트·패키지 `LICENSE`는 "저장소를 공개해도 사용·복제·수정·배포·상업적 이용 권리를 부여하지 않는다(All rights reserved)"고 적고 있습니다. 제품이 사용자에게 제공하는 빌드 결과물에 minify된 패키지 코드가 들어가는 것은 패키지 `LICENSE`의 "패키지 한정 예외" 단락이 Ranikun Labs 자체 제품에 한해 허용합니다. 소스 공개, 패키지 단독 재배포, 서브라이선스, 외부 제품 사용은 허용하지 않습니다.
- 같은 tarball을 저장소 밖 프로젝트에 설치해 검증하는 `pnpm verify:pack`이 CI에서 돕니다. React 19.2.8과 19.3.1 두 경우를 봅니다.

## 3. 게시 권한

| 주체 | 필요한 것 | 비고 |
|---|---|---|
| 게시를 실행하는 사람 | `ranikun-labs/design-system` 쓰기 권한, 패키지 쓰기 권한이 있는 토큰 | 개인 토큰은 로컬에서만 쓰고 저장소에 넣지 않습니다 |
| GitHub Actions에서 게시 | 워크플로 `permissions: packages: write`, `contents: read`. 인증은 `GITHUB_TOKEN` | [메인 확인] `GITHUB_TOKEN`으로 같은 저장소에 연결된 패키지 게시 가능. [2026-11-25 시점 이력] 게시 워크플로 `react-ui-publish.yml`(수동 실행 전용)을 준비했지만 그때는 실행하지 않았습니다 [NOT_RUN]. 2026-11-30 실행 이력은 상단 "현재 상태"를 봅니다. 12절 |

- 게시 워크플로를 만든다면 지금의 검증 워크플로(`.github/workflows/react-ui.yml`)와 **분리**하세요. 검증 워크플로는 `contents: read`만 가지며 secret을 쓰지 않습니다.
- 게시 트리거는 사람이 승인하는 방식(수동 실행 또는 보호된 환경의 승인)을 권장합니다. PR이나 push가 자동으로 게시하지 않게 합니다.
- 태그 생성은 별도 승인 대상입니다. 태그로 게시를 트리거하려면 누가 태그를 만들 수 있는지와 그 권한도 함께 정하세요.

## 4. 소비 저장소의 읽기 권한 (경로 2 방향 결정, 실제 부여는 별도 승인)

Private 패키지는 설치할 때도 읽기 권한이 필요합니다. 어떤 경로로 주는지는 Owner가 정합니다. 비교와 권장안은 10절, 결정 목록은 13절입니다.

- **공식 문서 사실 [Owner 제공] (원문 미확인, [NOT_VERIFIED]):** 이 세션은 `docs.github.com`을 열 수 없어 원문을 확인하지 못했습니다. Owner가 제공한 내용은 다음과 같습니다.
  - GitHub Packages의 npm 레지스트리는 **공개 패키지도 인증을 요구합니다.**
  - 패키지를 한 번 **공개하면 다시 비공개로 되돌릴 수 없습니다.**
  - 공개 저장소에 비공개 패키지 접근을 주면 **포크로 노출될 수 있습니다.**
- 세 소비 저장소(finance-harness-fe, carelog-fe, react-product-foundation)는 모두 **공개**입니다. 따라서 "소비 저장소에 읽기 권한을 준다"는 것은 공개 저장소에 직접 주지 않습니다(Owner 결정 2026-11-26). 비공개 전환 뒤 패키지 설정에서 그 저장소에 권한을 주는 경로 2만 남습니다.
- 포크 PR을 막는 설정은 **완료된 보안 검증이 아닙니다.** 공개 저장소에서 포크 PR이 패키지를 읽을 수 있는지는 확인하지 않았습니다 [NOT_VERIFIED].
- 권한이 없는 설치는 실패합니다. 리허설에서 잘못된 토큰은 레지스트리가 401로 거부했고, 토큰 변수가 없을 때도 인증 없는 요청이 401로 거부되었습니다 [직접 확인, 12.2 a]. 권한이 있는 저장소의 설치는 확인하지 않았습니다 [NOT_RUN].

## 5. 설치 인증 (로컬·CI·Cloudflare)

토큰은 **사용자 수준 `.npmrc`**에 둡니다. 프로젝트(저장소) `.npmrc`에는 레지스트리 줄만 둡니다.

이유 [직접 확인, 리허설 실행]: pnpm 11.15.1은 **프로젝트 `.npmrc`의 인증 항목에서 환경 변수를 치환하지 않고 무시합니다.** 경고 문구는 "Ignored project-level auth setting ... environment variables are not expanded in registry credentials that come from a project .npmrc"입니다. 그래서 인증 줄을 프로젝트 `.npmrc`에 두면 토큰이 전송되지 않습니다.

```
# 소비 저장소의 .npmrc (커밋함 — 레지스트리 줄만, 토큰 없음)
@ranikun-labs:registry=https://npm.pkg.github.com
```

```
# 사용자 수준 ~/.npmrc (커밋하지 않음 — 환경 변수 참조만, 값은 쓰지 않음)
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

| 환경 | 토큰 | 넣는 곳 | 상태 |
|---|---|---|---|
| 개발자 로컬 | 패키지 읽기 권한만 있는 개인 토큰 | 셸 환경 변수 `NODE_AUTH_TOKEN`, 사용자 `~/.npmrc`의 위 줄 | [NOT_RUN] |
| GitHub Actions(소비 저장소) | 경로 1: 읽기 토큰을 **환경 secret**으로 두고, 신뢰 이벤트의 설치 단계에서만 주입. 저장소에 패키지 접근 권한은 주지 않음. 경로 2: `GITHUB_TOKEN` + `packages: read`는 저장소를 비공개로 바꾸고 패키지 접근 권한을 준 뒤에만 사용 | 설치 단계에서만 `NODE_AUTH_TOKEN` 주입. `setup-node`의 `registry-url`이 사용자 설정 파일을 만듦(고정 SHA). 두 경로 모두 Owner 결정(13절) | [NOT_RUN] (형식은 기존 보고) |
| Cloudflare 빌드 | 패키지 읽기 전용 토큰 | 암호화된 빌드 환경 변수 `NODE_AUTH_TOKEN`, 빌드 중 사용자 `.npmrc` 작성 | [NOT_RUN] |

- **Actions의 설정 파일 (n2):** `setup-node`(고정 SHA `49933ea`)의 `registry-url`은 `$RUNNER_TEMP/.npmrc`에 `//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}`과 scope 레지스트리 줄을 쓰고, `NPM_CONFIG_USERCONFIG`로 그 파일을 가리킵니다. 즉 사용자 수준 설정이며, 이 형식이면 pnpm 11에서도 인증이 동작합니다 [기존 보고: 리뷰어가 setup-node 소스를 읽고 같은 형식을 로컬에서 재현]. 실제 GitHub Packages에서의 인증은 [NOT_VERIFIED]입니다. `setup-node`는 이후 단계에 placeholder `NODE_AUTH_TOKEN`을 export하므로, 게시 단계는 `secrets.GITHUB_TOKEN`으로 덮어씁니다.
- **Cloudflare:** 빌드 머신이 Private 레지스트리에 접근하지 못하면 설치 단계에서 실패합니다. 빌드가 사용자 `.npmrc`를 어떻게 만드는지 확인하지 않았습니다 [NOT_RUN]. 첫 이관 PR에서 미리보기 빌드로 확인하세요.
- **pnpm 동작 (n1) [직접 확인, 리허설 12.2; 버전 의존성은 기존 보고]:**
  1. 프로젝트 `.npmrc`의 `${NODE_AUTH_TOKEN}` 인증 줄은 **pnpm 11.15.1에서 무시됩니다**(위 경고, 직접 확인). 인증 헤더 없이 요청이 나갑니다.
  2. 같은 줄의 동작은 pnpm 버전에 따라 다릅니다. 리뷰어는 전역 pnpm 10.28.0에서는 환경 변수를 확장해 토큰을 실제로 보냈다고 관찰했습니다 [기존 보고]. 그래서 제품과 이 저장소의 `packageManager: pnpm@11.15.1` 고정이 중요합니다.
  3. 토큰 변수가 없으면 `Failed to replace env in config: ${NODE_AUTH_TOKEN}` 경고가 나고, 인증 없는 요청이 레지스트리에서 401로 거부됩니다(리허설 a1).
  4. 리허설 첫 실행에서는 `.npmrc` 전체가 무효가 되어 공개 npm 404가 나온 것처럼 보였습니다. 그 뒤 레이아웃을 바꿔 재현하지 못했습니다. scope 레지스트리 줄은 유지됩니다 [직접 확인].
  - 인증 실패처럼 보이지 않을 때는 pnpm의 경고 줄(`Ignored`, `Failed to replace`)을 먼저 봅니다.

## 6. Secret 보호

- 토큰은 **읽기 전용, 최소 범위, 만료 기한 있음**으로 만듭니다. 게시용 쓰기 토큰과 설치용 읽기 토큰을 같은 것으로 쓰지 않습니다.
- `.npmrc`에는 `${NODE_AUTH_TOKEN}` 자리표시자만 두고 값을 넣지 않습니다. 토큰 값이 든 `.npmrc`는 커밋하지 않습니다.
- CI에서 토큰을 설치 단계에만 주고, 빌드·시험 단계에는 넘기지 않습니다.
- `pull_request_target`으로 외부 코드를 secret과 함께 실행하지 않습니다.
- 토큰이 노출되면 즉시 폐기하고 새로 만든 뒤, 쓰는 곳(로컬·CI·Cloudflare)을 모두 바꿉니다.

## 7. 버전 관리와 Rollback

- **버전 규칙(제안):** SemVer를 따릅니다.
  - 컴포넌트 API를 깨는 변경(prop 이름·제거, export 제거) → major
  - 새 컴포넌트나 새 prop → minor
  - 내부 수정 → patch
  - 첫 게시 전까지는 `0.x`로 두고, 두 제품이 실제로 쓰기 시작하면 `1.0.0`을 검토합니다.
- **Foundation 버전과는 다른 축입니다.** 디자인 계약(v1.0.0)과 패키지 버전을 혼동하지 않도록, 패키지 CHANGELOG에 "기준 Foundation 버전"을 함께 적습니다.
- **제품은 정확한 버전으로 고정합니다**(예: `"@ranikun-labs/react-ui": "0.1.0"`, `^` 없이). 공통 UI 변경이 제품에 자동으로 들어가지 않게 하고, 올릴 때마다 시각·기능 회귀를 확인하기 위해서입니다.
- **Rollback 절차:**
  1. 문제가 생긴 제품은 이전 버전 번호로 되돌리는 PR을 올립니다. lockfile까지 함께 바꿉니다. 이게 기본 대응입니다.
  2. 잘못된 버전은 지우기보다 **새 patch 버전**으로 고쳐 게시합니다. 게시한 버전을 지우면 그 버전을 고정한 다른 제품의 설치가 깨집니다.
  3. 게시본 삭제는 보안 문제(예: 비밀값 포함)일 때만 Owner 승인 후 합니다.
- **워크플로와의 대조:** `react-ui-publish.yml`에는 삭제 단계가 없습니다. 같은 버전을 다시 게시하는 경로도 없습니다(사전 검사가 막음). 수정은 새 patch 버전을 `packages/react-ui/package.json`에 올린 뒤 같은 워크플로로 게시합니다. 이미 있는 버전은 pnpm이 조용히 넘어가므로(12.1), 워크플로의 사전 검사가 재게시를 막습니다. 레지스트리 자체의 거부 동작은 GitHub Packages에서 확인하지 않았습니다 [NOT_VERIFIED].
- 삭제가 필요하면 Owner가 패키지 설정에서 직접 합니다. 이 절차는 그 경로를 다루지 않습니다.

## 8. 제품 설치와 회귀 검증 방법

이관은 Fable F3 주요 Finding 해소 이후, 제품마다 별도 PR로 합니다.

1. 제품에 `.npmrc`(5절)와 정확한 버전을 추가하고 설치합니다.
2. 전역 CSS에 한 줄을 추가합니다.
   ```css
   @import '@ranikun-labs/react-ui/source.css';
   ```
3. 제품의 `src/components/ui/card.tsx`와 `cn`을 패키지 import로 바꿉니다. **토큰 정의(`--radius-card` 등)는 제품에 그대로 둡니다.**
4. 회귀 검증:
   - **기능:** 제품의 기존 시험 전체와, 패키지에서 가져온 `card.test.tsx` 기준을 통과해야 합니다.
   - **React 한 벌:** `pnpm why react`가 1 version이어야 합니다. 제품 번들에 React가 한 벌인지도 확인합니다. 이 저장소의 `fixtures/react-ui-consumer/scripts/check-bundle.mjs` 방식을 그대로 쓸 수 있습니다. 복사본은 번들 모듈 id가 가리키는 패키지 루트 경로 기준으로 셉니다. 같은 버전이 두 경로에 있으면 두 벌로 셉니다. 실제 빌드 검증은 Vite 8·pnpm 기준이고, 다른 설치 방식과 Rollup 기반 id 형태는 합성 id 시험으로만 확인했습니다.
   - **스타일:** 화면에서 패키지 컴포넌트가 토큰대로 보이는지 확인합니다(반경·색·타이포). Vite 빌드 CSS에 클래스가 있다는 것만으로는 `source.css` 한 줄의 효과를 증명하지 못합니다(`@tailwindcss/vite`가 모듈 그래프에서도 클래스를 찾음). `source.css` 자체의 효과는 이 저장소의 `check-source.mjs`가 CI에서 검증합니다.
   - **시각:** 바꾸기 전과 후의 주요 화면을 같은 폭(320·375·393·768·1024·1280)과 Light/Dark로 캡처해 비교합니다. 실브라우저 픽셀 비교는 이 저장소에서 아직 하지 않았습니다 [NOT_RUN].
5. **Carelog:** `carelog-fe`의 `src/components/ui/design-foundation-drift.test.ts`와 `design-foundation.lock.json`은 Finance 복사본을 고정합니다. `card.tsx`를 패키지 import로 바꾸면 lock의 `verbatim` 항목이 깨지므로, 같은 PR에서 lock을 갱신하거나 그 항목을 패키지 기준으로 바꿉니다.
6. **`cn` 토큰 목록:** 제품 `globals.css`에 반경이나 `type-*` 역할을 추가하면, 패키지 `src/lib/cn.ts`의 목록도 함께 늘려야 합니다. 아직 자동 검사가 없습니다.

## 9. 게시 직전 점검표

[2026-11-25 시점 점검표] 게시는 아래가 모두 끝난 뒤의 마지막 단계입니다. 칸 옆에 적은 상태는 그 시점 기준입니다. 2026-11-30 최초 게시(run 46340720045) 이력은 상단 "현재 상태"를 봅니다. 향후 게시마다 이 점검을 다시 적용합니다.

- [x] 패키지 검증 게이트: typecheck, test, `verify:consumer`, `verify:bundle-check`, `verify:react-mismatch`, `verify:pack`, `verify:publish-rehearsal`, `verify:manifest` [직접 확인]
- [x] tarball 감사(2절) [직접 확인]
- [x] CHANGELOG 0.1.0 (기준 Foundation v1.0.0) 작성, 패키지에 포함 [직접 확인]
- [ ] 4절 공식 문서 사실 원문 확인 — [NOT_VERIFIED] (이 세션에서 열 수 없음) [Owner 제공]
- [ ] 라이선스 예외 결정 (2절, 13절): Owner가 기존 예외를 유지할지, 문구를 바꿀지 결정한다 — Owner
- [x] 패키지 가시성 Private 유지 (잠금 (b)) — Owner 결정 B [Owner 제공]
- [x] `private: true` 제거 (`0fbe171`에서 반영)
- [ ] 소비 경로 결정 (10절, Actions 설치 포함) — Owner
- [ ] 저장소 변수 `REACT_UI_PUBLISHER`에 Owner 로그인명 설정 (12.1, 13절) — 실제 게시 전 [NOT_RUN]
- [ ] main의 `React UI`·`Manifest integrity` CI 통과 — 머지 후 확인 [NOT_RUN]
- [ ] 게시 워크플로 dry run 성공 — private 상태에서도 exit 0이므로 성공은 게시 가능성을 뜻하지 않음 (12.1) [NOT_RUN]
- [ ] 사전·사후 버전 검사가 GitHub Packages에서 동작 확인 (12.1) [NOT_RUN]
- [이력] 위 점검표의 [ ]와 [NOT_RUN]은 2026-11-25 시점 상태입니다. 2026-11-30 run 46340720045에서 `dry_run=false` 게시와 사후 검사가 success였지만, 이 칸들을 완료로 바꾸지 않았습니다. 현재 `REACT_UI_PUBLISHER` 값과 패키지 가시성은 UNKNOWN이며, 향후 게시마다 점검을 다시 적용합니다.
- [ ] 소비 저장소 설치 인증 설정 (4·5·11절) — Owner 결정 후 [NOT_RUN]
- [ ] 첫 소비 제품의 Cloudflare 설치 인증 확인 (5절) [NOT_RUN]

## 10. 소비 경로 비교와 권장안

세 소비 저장소(finance-harness-fe, carelog-fe, react-product-foundation)는 모두 **공개**입니다. 패키지는 **Private 유지**가 결정입니다. 그래서 설치 경로를 정해야 합니다. 비용이 적은 것부터 적었습니다.

| 대안 | 방법 | 결과와 비용 | 판단 |
|---|---|---|---|
| **1. 제품 저장소 공개 유지, 신뢰 경로에서만 설치** | 개발자 로컬: 읽기 전용 PAT을 환경 변수로. GitHub Actions: 보호 브랜치 push와 같은 저장소 PR에서만, 환경 secret의 읽기 토큰으로(이 Actions 부분도 Owner HOLD 대상). 제품 저장소에 패키지 접근 권한은 주지 않음. Cloudflare DEV 빌드: 암호화 빌드 변수 | 공개 PR의 CI는 패키지를 설치할 수 없습니다. 외부 기여자는 패키지를 쓰는 제품을 빌드할 수 없습니다. 신뢰하지 않는 브랜치의 미리보기 빌드에는 토큰을 주면 안 됩니다. `pull_request_target`은 쓰지 않습니다 | **현재 권장 (가장 비용이 적음).** 대신 패키지를 import하는 제품의 공개 PR 검증은 패키지 없이는 돌 수 없습니다 |
| **2. 제품 저장소를 비공개로 전환 후 패키지 읽기 권한** | Owner가 저장소 가시성을 Private으로 바꾼 뒤, 그 저장소에 패키지 읽기 권한을 줍니다. `packages: read`의 `GITHUB_TOKEN`으로 설치하므로 PAT이 필요 없습니다 [NOT_VERIFIED: 이 방식의 세부 동작] | 공개 PR CI가 정상 동작합니다. 포크 노출 문제가 대부분 사라집니다. 비용: 비공개 저장소의 Actions 분 사용량, 공개 노출 상실 | 공개 PR 검증이 필요하면 이 경로. Owner 게이트 |
| 3. dist를 제품 저장소에 복사(vendoring) | 빌드 결과물을 제품 저장소에 커밋 | 코드가 공개됩니다. 보호 목표와 정면으로 충돌 | **기각** |
| (참고) git 의존성 | 비공개 저장소를 git 주소로 설치 | 여전히 토큰이 필요하고 얻는 것이 없음 | **기각** |

**이미 공개된 복사본** [기존 보고, 2026-11-25]: 제품 저장소에는 UI 소스가 이미 복사돼 있습니다. 예: `finance-harness-fe` `src/components/ui/card.tsx`, `carelog-fe`의 같은 계열 복사본. 그러므로 이 컴포넌트들은 "비공개 보호"가 이미 달성되지 않았습니다. 보호가 의미 있는 것은 **새로 추가하는 공통 컴포넌트**뿐입니다.

**권장:** 현재는 **대안 1**을 택하되, 공개 PR에서 패키지 import 코드를 검증할 수 없다는 비용을 Owner가 받아들이는 것을 전제로 합니다. 공개 PR 검증이 꼭 필요해지면 **대안 2**로 바꿉니다. 대안 2로 가려면 제품 저장소 가시성 변경이 먼저입니다.

**Owner 결정 (2026-11-26):** Finance·Carelog는 **경로 2**(비공개 전환 방향)로 갑니다. 실제 가시성 변경은 별도 Owner 승인이며, 11.1의 영향 확인을 먼저 합니다. RPF는 공개 스타터로 유지하고, 내부 패키지 사용은 기본 템플릿과 분리된 옵트인입니다. **공개 저장소에 패키지 접근 권한을 직접 주지 않습니다.** 과거 공개 이력, 포크, 클론, 캐시는 비공개 전환 뒤에도 공개 상태로 남습니다(소급 비공개 전환 아님).

## 11. 소비 저장소별 절차 (Owner 결정 후에만, 모두 NOT_RUN)

공통 사실 [기존 보고, 오케스트레이터 2026-11-25; 이 세션은 원격 저장소를 다시 쓰지 않았습니다]:
- finance-harness-fe (공개): 기본 브랜치 `master`, 작업 브랜치 `dev` `f686c52`
- carelog-fe (공개): `dev` `9c3a028`, `main` `c4d67d4`
- react-product-foundation (공개, 스타터): `main` `c0aa5db`
- 셋 모두 `packageManager: pnpm@11.15.1`, react `^19.2.8`, `@tailwindcss/vite` `^4.3.3`, `pnpm-workspace.yaml`에 `minimumReleaseAgeExclude`(react, react-dom 19.2.8, @vitejs/plugin-react 6.0.4), `.npmrc` 없음.
- 셋 모두 Cloudflare Workers 정적 자산(`./dist`, SPA fallback)으로 배포하고, 빌드에 SSR prerender(`vite build --ssr src/entry-server.tsx`)가 있습니다.
- CI는 `permissions: contents: read`, `pnpm install --frozen-lockfile`입니다.

**모든 제품 공통 단계** (경로 결정 후):
1. `.npmrc`에 레지스트리 줄만 추가합니다. 토큰은 5절의 사용자 수준 설정에 둡니다.
2. `"@ranikun-labs/react-ui": "0.1.0"` (정확히 고정, `^` 없음).
3. 전역 CSS에 `@import '@ranikun-labs/react-ui/source.css';` 한 줄 (Tailwind import 다음).
4. `pnpm-workspace.yaml`의 `minimumReleaseAgeExclude`에 `'@ranikun-labs/react-ui@0.1.0'`을 **명시적으로** 넣습니다. 이유: 이 항목 없이 설치하면 pnpm이 그 파일을 자동으로 고칩니다(12.2 c, 직접 확인). 명시적으로 넣어 두면 설치가 `pnpm-workspace.yaml`을 자동 수정하지 않습니다(12.2 c, 직접 확인). frozen-lockfile에서도 같은 검사가 돌며, 예외를 빼면 `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`으로 실패합니다(12.2 g2, 직접 확인). 실제 GitHub Actions 실행은 [NOT_RUN].
5. Actions 설치 (m6): 공개 저장소의 CI에 **읽기 토큰을 넣는 것은 Owner 결정(13절 1번)에 묶입니다.** 경로 1을 택해도 Actions 부분은 HOLD입니다. 경로 1에서는 읽기 토큰을 환경 secret으로 두고, 신뢰 이벤트(보호 브랜치 push, 같은 저장소 PR)의 설치 단계에서만 `NODE_AUTH_TOKEN`으로 주입합니다. 저장소에 패키지 접근 권한(`packages: read` `GITHUB_TOKEN` 방식)은 **주지 않습니다**. 그 방식은 경로 2(저장소 비공개 전환 후)에서만 씁니다. 토큰 종류: classic PAT의 `read:packages` 범위는 넓고, fine-grained 토큰의 GitHub Packages npm 지원은 [NOT_VERIFIED]. 공개 PR에서 패키지를 설치하지 않는 워크플로는 이 토큰을 받지 않습니다.
6. Cloudflare 빌드: 암호화 빌드 변수 `NODE_AUTH_TOKEN`(읽기 전용 토큰).

**finance-harness-fe (dev 브랜치):**
- `src/components/ui/card.tsx`와 `cn`을 패키지 import로 바꿉니다. 토큰 정의(`--radius-card` 등)는 제품에 그대로 둡니다.
- 워크플로: `pull_request` 트리거가 있으므로 공개 PR에서 설치가 필요하면 5번 단계의 경로 결정이 먼저입니다.

**carelog-fe (dev→main):**
- 모든 공통 단계 + `src/components/ui/design-foundation-drift.test.ts`와 루트 `design-foundation.lock.json`: Finance 복사본을 고정하는 `verbatim` 항목(card)이 바뀝니다. 같은 PR에서 lock을 갱신하거나 그 항목을 패키지 기준으로 바꿉니다.
- `carelog-fe-ci.yml`(pull_request → main)과 `rpl64-redirect-safety.yml`(push)의 설치 권한을 5번대로 점검합니다.

**react-product-foundation (스타터):**
- 기본 동작은 **패키지 없이 그대로**입니다. 스타터의 공개 기본값에 `.npmrc`나 패키지 의존성을 넣지 않습니다.
- 내부 제품이 옵트인하는 경우에만: `.npmrc` 템플릿 + 의존성 + `source.css` 한 줄 + `minimumReleaseAgeExclude` 항목을 추가합니다.
- `wrangler.template.jsonc` 메모: 빌드 변수 `NODE_AUTH_TOKEN`은 옵트인한 제품에서만 필요합니다.
- RPF `pr-verify.yml`의 `packages: read`는 **경로 2**(저장소 비공개 전환 후 패키지 접근 권한 부여)를 택하고 옵트인한 경우에만 추가합니다. 경로 1이면 읽기 토큰은 환경 secret으로만 두며, 공개 저장소 CI에 넣는 것은 13절 HOLD 대상입니다.
- **이 저장소는 RPF를 바꾸지 않았습니다.** RPF 변경은 별도 PR로 나중에 합니다.

### 11.1 Private 전환 전 영향 확인 (Finance·Carelog)

Owner가 조직 Settings와 Billing에서 확인합니다. 아래는 모두 [NOT_VERIFIED] 입니다(이 세션에서 확인하지 않음). 확인 전에는 전환하지 않습니다.
- [ ] Actions 분과 저장소 용량: 조직 플랜에서 private 저장소의 포함량과 초과 요금
- [ ] 브랜치 보호와 rulesets: 조직 플랜에서 private 저장소에 제공되는지
- [ ] 보안 기능: secret scanning, push protection, code scanning, Dependabot alerts가 private 저장소에서 무료인지, 유료이거나 없는지(공개 저장소에서는 무료였던 기능)
- [ ] 환경 보호(required reviewers): Free·Pro·Team의 private 저장소에서는 제공되지 않습니다 [Owner 제공]. 이 문서는 환경 보호를 승인 경계로 쓰지 않습니다(12.1).
- [ ] Cloudflare Workers Builds: GitHub 앱의 private 저장소 접근 허용 여부, 빌드 중 설치 토큰(암호화 빌드 변수 `NODE_AUTH_TOKEN`과 사용자 수준 `.npmrc` 작성 방법)
- [ ] 공개 이력 잔존: 전환 전 공개 커밋, 기존 클론, 포크, 캐시는 공개 상태로 남습니다. 비공개 전환은 소급 적용되지 않습니다.
- [ ] 전환 뒤 제품 워크플로: 패키지 설정에서 그 저장소에 읽기 권한을 준 뒤에만 `GITHUB_TOKEN` + `permissions: packages: read`를 씁니다.
- [ ] 외부 포크 PR: 비공개 전환 뒤 포크 PR의 CI가 어떻게 되는지 [NOT_VERIFIED].

## 12. 게시 워크플로와 리허설 결과

### 12.1 `react-ui-publish.yml` (수동 실행 전용. 2026-11-25 시점에는 실행하지 않음 [NOT_RUN]. 2026-11-30 실행 이력은 상단 "현재 상태")

두 job입니다.

| job | 권한·환경 | 하는 일 |
|---|---|---|
| `verify` | `contents: read`, 환경 없음, 토큰 없음 | 고정 lockfile 설치 → typecheck, test, `verify:consumer`, `verify:bundle-check`, `verify:react-mismatch` → 한 번만 `pnpm pack`. 같은 tarball을 `verify:pack`과 `verify:publish-rehearsal`에 전달. `verify:manifest`와 tarball 해시 재대조 후 파일을 artifact `react-ui-publish-bundle`로 올리고 최초 SHA-256을 job output `tgz_sha256`으로 냄. 검사 스크립트는 artifact에 넣지 않음 |
| `publish` | `needs: verify`, 보호 환경 없음, `packages: write` | 같은 커밋(`github.sha`)에서 검사 스크립트 한 파일만 sparse checkout. 설치·빌드 없음. 실행자·새 실행 확인(실제 게시만) → artifact tgz의 SHA-256을 verify 출력과 대조 → 가드 → 사전 검사 → 게시(또는 dry run) → 사후 검사. 토큰은 이 job의 단계에만 주입 |

- 입력 `dry_run`(기본 `true`). `true`면 `npm publish --dry-run`만 하고, 사전 검사는 정보용(실패해도 계속), 사후 검사는 건너뜁니다. 실제 게시(`false`)는 새 `main` `workflow_dispatch` 실행(`github.run_attempt == 1`)에서만 허용되며, `github.actor`와 `github.triggering_actor` 모두 저장소 변수 `REACT_UI_PUBLISHER`와 일치해야 합니다. 변수가 비어 있거나 조건이 하나라도 어긋나면 실패합니다. dry run은 업로드하지 않으므로 변수 없이 실행됩니다.
- 실제 게시는 `npm publish <tgz> --ignore-scripts --registry https://npm.pkg.github.com`입니다. 검증된 tarball을 그대로 올리고, 게시 단계에서 `prepack`(tsup)이나 설치 스크립트를 실행하지 않기 위해서입니다.
- 두 job 모두 `if: github.ref == 'refs/heads/main'`입니다. 워크플로 파일을 고르는 쓰기 권한자는 자기 브랜치에서 이 조건을 지울 수 있으므로, 이것은 **절차적 게이트**이지 보안 경계가 아닙니다.

**승인 모델 (2026-11-26 Owner 결정):**
1. 실제 게시는 Owner(저장소의 유일한 collaborator `aixion1506`, [직접 확인 2026-11-26])가 `main`에서 수동으로 실행합니다.
2. [이력: 2026-11-26 결정 시점의 조건] 실행 전에 두 가지가 필요했습니다: (a) private 해제를 담은 별도 Owner 승인 PR 머지(`0fbe171`로 반영됨), (b) 저장소 변수 `REACT_UI_PUBLISHER`에 Owner 로그인명 설정(현재 값은 확인하지 못함, UNKNOWN). 첫 단계가 위 실행자·새 실행 조건을 검사합니다. 다음 게시에도 같은 조건이 필요합니다.
3. 환경 보호 규칙(required reviewers)은 쓰지 않습니다. Free·Pro·Team의 private 저장소에서는 제공되지 않습니다 [Owner 제공]. 조직의 실제 플랜은 [NOT_VERIFIED](Owner가 Settings → Billing에서 확인).
4. 이 게이트는 실수 방지와 기록입니다. 저장소 쓰기 권한자는 워크플로 파일을 바꿔 조건을 지울 수 있으므로 보안 경계가 아닙니다.

**실제 게시 실패 후:** GitHub의 **Re-run jobs**는 최초 실행자의 권한과 기존 SHA를 사용합니다. 실행 단계와 레지스트리의 버전·무결성 상태를 확인하고 §7의 복구 기준을 따릅니다. 다시 게시할 조건이 충족되면 Owner가 **Run workflow**에서 `main`의 새 실행을 시작합니다. 게시 워크플로를 실행할 수 없으면 원인을 해결한 뒤 진행합니다.

**가드와 검사 (m4):**
- **가드:** tarball 안 `package/package.json`을 읽어 `name`이 `@ranikun-labs/react-ui`인지, 비-dry run에서 `private`이 `true`가 아닌지 확인합니다. 실패하면 게시하지 않습니다.
- **사전 검사:** `scripts/publish-version-check.mjs`가 레지스트리에 `@ranikun-labs/react-ui@<version>`이 있으면 exit 1로 실패합니다. 404는 "아직 없음"으로 보고 계속합니다. 401·네트워크·다른 상태는 exit 2로 실패합니다.
  - 이유: 워크플로는 `npm publish <tgz>`로 게시합니다. 사전 검사는 이중 안전장치입니다. 이미 있는 버전을 npm과 GitHub Packages가 어떻게 거부하는지는 [NOT_VERIFIED]입니다. 참고로 pnpm은 이미 있는 버전을 실패시키지 않고 "There are no new packages that should be published"를 출력한 뒤 exit 0으로 끝났습니다 [직접 확인]. 리뷰어도 로컬 서버에서 같은 동작을 재현했습니다 [기존 보고].
- **사후 검사(비-dry run):** `--expect-present --expect-integrity <sha512>`로 버전이 있고, 레지스트리 packument의 `dist.integrity`가 publish job이 SHA-256 대조를 통과한 tarball에서 계산한 SHA-512 값과 같은지 확인합니다. 다르면 exit 1, 값이 없으면 exit 2입니다. 리허설 f가 일치·불일치·값 없음·잘못된 조합을 확인했습니다 [직접 확인].
- **한계:** 토큰이 패키지를 읽지 못하면 GitHub가 404를 줄 수 있습니다. 그러면 사전 검사는 통과하고 재게시 거부는 레지스트리에 맡겨집니다. 또 GitHub Packages가 요청 경로 형식 `/@ranikun-labs%2freact-ui`(npm·pnpm이 쓰는 형식, `@`는 그대로)를 받는지 [NOT_VERIFIED]. 리허설은 이 형식의 요청을 로컬 레지스트리에서 보내고 기록을 확인했습니다(12.2 f).
- **리허설 f**(12.2)가 사전·사후 검사 로직을 로컬 레지스트리에서 실행했습니다 [직접 확인]. GitHub Packages에 대한 실행은 [NOT_RUN]입니다. [이력] 이후 2026-11-30 run 46340720045에서 GitHub Packages에 대한 사전·사후 검사 단계가 success였습니다. 이 칸의 [NOT_RUN]은 2026-11-25 시점 표기입니다.

**artifact와 액션 고정 (m2):** 액션은 커밋 SHA로 고정했습니다. 확인 명령은 `git ls-remote https://github.com/actions/<name> refs/tags/<tag>`입니다 [직접 확인, 이 세션].

| 액션 | 태그 | 커밋 SHA |
|---|---|---|
| `actions/upload-artifact` | v4.6.2 | `ea165f8d65b6e75b540449e92b4886f43607fa02` |
| `actions/download-artifact` | v4.3.0 (`refs/tags/v4.*` 목록 중 가장 높은 태그) | `d3f86a106a0bac45b974a628896c90dbdf5c8093` |

- 두 액션의 메이저 버전은 같고 마이너 버전이 다릅니다. artifact 포맷 호환성은 이 세션에서 확인하지 않았습니다 [NOT_VERIFIED].
- 다른 액션(checkout, pnpm/action-setup, setup-node)은 `react-ui.yml`과 같은 SHA를 씁니다.

**남은 한계:** (1) 토큰은 publish 단계에만 있습니다. (2) **공급망 경로:** verify는 설치·빌드·시험(서드파티 코드 포함)을 같은 작업 트리에서 실행합니다. 악성 의존성이 있으면 tarball을 바꾼 뒤 올릴 수 있습니다. sha256 대조는 job 사이의 전달만 지키며 악성 빌드는 막지 못합니다. 실질적 통제는 main에 들어가기 전의 코드 리뷰와 Owner의 환경 승인입니다 [NOT_VERIFIED: 이 경로의 실제 공격 가능성은 검증하지 않음]. (3) verify의 워크플로 파일은 쓰기 권한자가 바꿀 수 있습니다(1절 절차적 게이트).

**로컬 관찰 (토큰 없음, 실제 게시 없음) [직접 확인]:**
- pnpm: `pnpm --filter @ranikun-labs/react-ui publish --dry-run --no-git-checks` → `There are no new packages that should be published`, exit 0. private 패키지를 거부하지 않고 건너뜁니다. dry run은 게시 가능성을 증명하지 않습니다.
- npm: `npm publish <tgz> --dry-run --ignore-scripts --registry https://npm.pkg.github.com`(`private: true`가 든 tarball, 토큰 없음) → 게시 계획(`+ @ranikun-labs/react-ui@0.1.0`)을 출력하고 exit 0입니다. npm도 dry run에서는 private을 거부하지 않았습니다. 따라서 private 차단은 가드 단계에 달려 있습니다.

### 12.2 로컬 레지스트리 리허설 (`pnpm run verify:publish-rehearsal`, 실제 게시 없음)

구성: 127.0.0.1의 임시 레지스트리가 `@ranikun-labs/react-ui`만 제공하고(packument와 tarball), 모든 요청에 `Authorization: Bearer`를 요구합니다. 없거나 틀리면 401입니다. 임시 소비자는 `"@ranikun-labs/react-ui": "0.1.0"`을 정확히 고정합니다. 프로젝트 `.npmrc`에는 scope 레지스트리 줄만 두고, 토큰은 임시 사용자 설정(`NPM_CONFIG_USERCONFIG`)에 환경 변수 참조로만 둡니다(5절과 같은 구조). 토큰 값은 파일에 쓰지 않습니다.

- 임시 소비자는 `packageManager: pnpm@11.15.1`로 고정하고, 실행 시작 때 저장소가 해석하는 pnpm이 11.15.1인지 확인합니다. 고정하지 않으면 `pnpm` 셔임이 기본 버전을 고르는데, 이 저장소 세션에서 기본값 10.28.0이 선택되어 결과가 달라졌습니다(c가 실패, `Done ... using pnpm v10.28.0`) [직접 확인]. 그 실행은 pnpm 10.28.0의 관찰이며 11.15.1의 결과가 아닙니다. 그 실행에서는 run b가 exit 0이었고 항목을 추가하지 않았습니다.
- 설치와 pnpm 호출은 비동기입니다. 같은 프로세스가 레지스트리를 서비스하므로 동기 호출이면 레지스트리가 응답하지 못해 설치가 시간 초과됩니다(리허설 작성 중 확인).
- 리허설 레지스트리는 `private`을 뺀 manifest를 서비스합니다. 실제 레지스트리는 private 패키지를 받지 않으므로 그 상태를 흉내 낸 것입니다.
- **실제 GitHub Packages가 아닙니다.** 실제 인증 경로와 레지스트리 거부 동작은 [NOT_RUN]입니다.
- 종료 시 SIGINT/SIGTERM을 받으면 pnpm 자식 프로세스를 끊고 레지스트리를 닫고 임시 폴더를 지웁니다.

리허설 실행 결과 [직접 확인, 최종 실행, 로그 발췌 원문]:

```
[PASS] a. no/invalid token fails: a1 (unset) exit=1; registry answered the unauthenticated request with 401: true (requests: none->401). a2 (wrong) exit=1; registry answered auth=wrong with 401: true. a1 failure reason: [ERR_PNPM_FETCH_401] GET http://127.0.0.1:39327/@ranikun-labs%2Freact-ui: Unauthorized - 401
[PASS] b. dummy token install succeeds, Authorization sent: with dummy token and exclusion: exit=0; authorized requests: /@ranikun-labs/react-ui, /@ranikun-labs/react-ui/-/react-ui-0.1.0.tgz. Without exclusion (run b): exit=0
[PASS] c. minimumReleaseAge: detected without exclusion, explicit exclusion installs without rewriting pnpm-workspace.yaml: run b (no exclusion): exit=0; pnpm-workspace.yaml gained '@ranikun-labs/react-ui@0.1.0': true; pnpm output matched "Added N entry to minimumReleaseAgeExclude": true. Run c (explicit exclusion): exit=0; pnpm-workspace.yaml unchanged by install: true.
[PASS] d. consumer typecheck/test/build/check:bundle/check:source: run typecheck: exit=0; run test: exit=0; run build: exit=0; run check:bundle: exit=0; run check:source: exit=0
[PASS] e. lockfile records integrity; token string absent from the temp root: lock integrity (sha512-LUGrJl9ZGq7sd...) recorded=true; tarball URL in lock=false (informational); token string found in: nothing (grep -rIl over the whole temp root, grep exit 1). Lock entry:   '@ranikun-labs/react-ui@0.1.0': |     resolution: {integrity: sha512-LUGrJl9ZGq7sd9MCnVYkbbKuBz/qfL59hiAzW7S2XT7qWNhxdVkpqxd+9EyQn91Krd+Dlq8QcSxopiKqbHOKaw==} |     peerDependencies: |       '@types/react': ^19.2.0 |       react: ^19.2.0 |       react-dom: ^19.2.0
[PASS] f. publish version guard (pre-check refuses existing version; post-check confirms presence; malformed and timeout exit 2; request path form): pre 0.1.0 token=dummy: exit=1 (expected 1) @ranikun-labs/react-ui@0.1.0 already exists: refusing to publish | pre 0.2.0 token=dummy: exit=0 (expected 0) @ranikun-labs/react-ui@0.2.0 is not published: OK to publish | pre 0.2.0 token=none: exit=2 (expected 2) unexpected HTTP 401 from http://127.0.0.1:39327/@ranikun-labs%2freact-ui | pre 404 package: exit=0 (expected 0) @ranikun-labs/not-published not found (404): no version published yet | post 0.1.0: exit=0 (expected 0) @ranikun-labs/react-ui@0.1.0 is present after publish | post 0.2.0: exit=1 (expected 1) @ranikun-labs/react-ui@0.2.0 is NOT present after publish | pre malformed 200 {}: exit=2 (expected 2) packument from http://127.0.0.1:39327/@ranikun-labs%2fmalformed has no versions object (malformed) | pre slow endpoint, 500 ms timeout: exit=2 (expected 2) request to http://127.0.0.1:39327/@ranikun-labs%2fslow failed or timed out (500 ms): The operation was aborted due to timeout | post 0.1.0 integrity equals verified tarball: exit=0 (expected 0) @ranikun-labs/react-ui@0.1.0 is present and its integrity equals the verified tarball (sha512-LUGrJl9ZGq7sd9MCnVYkbbKuBz/qfL59hiAzW7S2XT7qWNhxdVkpqxd+9EyQn91Krd+Dlq8QcSxopiKqbHOKaw==) | post 0.1.0 integrity differs: exit=1 (expected 1) @ranikun-labs/react-ui@0.1.0 integrity differs: served sha512-LUGrJl9ZGq7sd9MCnVYkbbKuBz/qfL59hiAzW7S2XT7qWNhxdVkpqxd+9EyQn91Krd+Dlq8QcSxopiKqbHOKaw==, verified sha512-qq8kt1OZWrj3Ju41+wyhLOvyMqhGJC6cOjDLqTEEm+HZMD6UIYSimLu9PzN0pTnuAGfYW2v7OiwwRj6THwoS8Q== | post version without dist.integrity: exit=2 (expected 2) @ranikun-labs/nointegrity@0.1.0 has no dist.integrity in the packument (cannot compare) | expect-integrity without expect-present: exit=2 (expected 2) --expect-integrity is only valid with --expect-present | request paths the script sent (raw): /@ranikun-labs%2freact-ui, /@ranikun-labs%2fnot-published, /@ranikun-labs%2fmalformed, /@ranikun-labs%2fslow, /@ranikun-labs%2fnointegrity; all start with /@ranikun-labs%2f: true
[PASS] g. frozen-lockfile install with the explicit exclusion (lockfile from run c): g1: exit=0; pnpm-lock.yaml and pnpm-workspace.yaml unchanged: true. Last output lines: Already up to date | Done in 379ms using pnpm v11.15.1

OBSERVATION (not a check) minimumReleaseAgeStrict: true, no exclusion: exit=1
[ERR_PNPM_NO_MATURE_MATCHING_VERSION] 1 version does not meet the minimumReleaseAge constraint:
  @ranikun-labs/react-ui@0.1.0 was published at 2026-11-26T01:32:18.636Z, within the minimumReleaseAge cutoff (2026-11-25T01:32:31.479Z)

OBSERVATION (not a check) g2: frozen-lockfile install after removing '@ranikun-labs/react-ui@0.1.0' from pnpm-workspace.yaml
exit=1; pnpm-lock.yaml changed: false; pnpm-workspace.yaml changed by the install: false
[ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION] 1 lockfile entries failed verification:
  @ranikun-labs/react-ui@0.1.0 was published at 2026-11-26T01:32:18.636Z, within the minimumReleaseAge cutoff (2026-11-25T01:32:40.282Z)
```

추가 관찰 [직접 확인]:
- **a:** 토큰 변수가 없을 때 레지스트리가 인증 없는 요청(`auth=none`)을 받아 `401`로 거부했습니다. 경고 `Failed to replace env in config: ${NODE_AUTH_TOKEN}`가 함께 나왔습니다.
- **c, run b (명시적 예외 없음):** pnpm 11.15.1은 최소 공개 기간을 어긴 0.1.0을 막지 않고, 출력에 `Added 1 entry to minimumReleaseAgeExclude in pnpm-workspace.yaml (set minimumReleaseAgeStrict to true to gate these updates with a prompt)`를 남기며 **소비자의 `pnpm-workspace.yaml`에 `'@ranikun-labs/react-ui@0.1.0'`을 자동으로 추가했습니다.** 설치는 exit 0입니다. 리뷰 지적에 따라 이 자동 수정이 검사 c의 근거입니다.
- **c, run c (예외를 미리 씀):** 설치 exit 0, `pnpm-workspace.yaml`은 설치 전후로 같습니다(자동 수정 없음).
- **strict 관찰 (검사 아님):** `minimumReleaseAgeStrict: true`, 예외 없음 → exit 1, `[ERR_PNPM_NO_MATURE_MATCHING_VERSION] 1 version does not meet the minimumReleaseAge constraint: @ranikun-labs/react-ui@0.1.0 was published at 2026-11-26T01:32:18.636Z, within the minimumReleaseAge cutoff (2026-11-25T01:32:31.479Z)`. 즉 strict 모드는 게시 직후 버전을 설치에서 막습니다. cutoff는 **설치 시각에서 24시간을 뺀 값**입니다(관찰: 설치 시각 기준 전날 같은 시각).
- **e:** 무결성 값은 pack마다 달라질 수 있습니다. 이 최종 실행의 tarball은 npm dry run의 `integrity: sha512-LUGrJl9ZGq7sd[...]SxopiKqbHOKaw==`과 같은 바이트입니다. 앞선 실행(`sha512-nG0mfG…`)과는 다른 빌드였습니다.

[2026-11-25 리허설 시점] 리허설은 실제 GitHub Packages가 아니므로 다음은 [NOT_RUN]이었습니다: GitHub의 토큰 검사, 권한 없는 토큰의 응답(404 여부), 같은 버전 재게시 거부, 사전·사후 검사의 실제 GitHub 응답. [이력] 2026-11-30 run 46340720045에서 사전·사후 검사의 실제 실행은 success였습니다. 나머지(토큰 검사, 권한 없는 토큰의 응답, 같은 버전 재게시 거부)는 확인하지 않았습니다.

### 12.3 실행 환경별 상태

| 환경 | 상태 | 근거 |
|---|---|---|
| 개발자 로컬 | [NOT_RUN] | 사용자 수준 `~/.npmrc`에 읽기 전용 토큰. 실제 설치는 확인하지 않음 |
| Claude Code 클라우드 세션(이 세션) | [직접 확인] 로컬 목 레지스트리 리허설만 | 토큰을 쓴다면 세션 프록시가 `npm.pkg.github.com`에 주입하는 네트워크 secret으로만 둡니다(저장소와 채팅에 값을 두지 않음) [NOT_VERIFIED] |
| Codex | [NOT_RUN] | 이 세션에서 실행하지 않음 |
| GitHub Actions | [기존 보고] `setup-node`의 `registry-url`이 사용자 수준 `.npmrc`를 만듦. [2026-11-25 시점] 워크플로 실행은 [NOT_RUN]이었고, 2026-11-30 run 46340720045로 실행되었습니다(이력) | 12.1 |
| Cloudflare DEV 빌드 | [NOT_RUN] | 암호화 빌드 변수 미설정 |

**이 로컬 목 레지스트리 리허설은 GitHub Packages 게시 성공이 아닙니다.** 실제 게시와 설치의 증거는 16절의 첫 실제 게시 후 확인 항목입니다.

## 13. Owner 결정과 Owner-only 작업

**결정 (Owner, 2026-11-26):**
1. **Finance·Carelog:** 경로 2(비공개 전환 방향)로 갑니다. 실제 가시성 변경은 **별도 Owner 승인**이고, 전환 전에 11.1의 영향 확인을 끝냅니다.
2. **RPF:** 공개 스타터로 유지합니다. 내부 패키지 사용은 기본 템플릿과 분리된 옵트인입니다. RPF 변경은 별도 PR입니다.
3. **공개 저장소에 패키지 접근 권한을 직접 주지 않습니다.** 과거 공개 이력, 포크, 클론, 캐시는 비공개 전환 후에도 공개 상태로 남습니다. 소급 비공개 전환이 아닙니다.
4. **패키지 가시성:** Private 유지입니다([Owner 제공] 공개 전환은 되돌릴 수 없음).
5. **라이선스 예외:** Owner가 기존 예외를 유지할지, 문구를 바꿀지 결정한다. 2절을 봅니다. 파일은 지금 바꾸지 않습니다.
6. **포크 PR 정책:** 포크 PR이 패키지를 읽을 수 있는지 정책을 정합니다. 포크 차단은 완료된 보안 검증이 아닙니다 [NOT_VERIFIED].
7. **`private: true` 제거:** 완료(`0fbe171`).

**Owner만 할 수 있는 작업 (이 작업에서 하지 않았습니다):**
- 저장소 변수 `REACT_UI_PUBLISHER`에 Owner의 GitHub 로그인명을 설정합니다. 실제 게시 전에 필요합니다(12.1). 저장소 collaborator는 `aixion1506` 한 명(admin)입니다 [직접 확인 2026-11-26].
- 읽기 전용 토큰 발급(로컬 개발자용, Cloudflare용). 게시용 토큰과 같은 것을 쓰지 않습니다. classic PAT의 `read:packages`는 범위가 넓고, fine-grained 토큰의 GitHub Packages npm 지원은 [NOT_VERIFIED].
- Cloudflare 프로젝트에 암호화 빌드 변수 `NODE_AUTH_TOKEN` 설정(경로 2 전환 뒤).
- 패키지 설정에서 소비 저장소에 읽기 권한 부여(경로 2 전환과 영향 확인 뒤).
- 워크플로 실행: dry run 먼저, 그다음 실제 게시. 태그 생성은 별도 승인입니다.

## 14. 판정

| 항목 | 판정 | 근거 (라벨) |
|---|---|---|
| 패키지 게시 준비 (기술) | [2026-11-25 판정, 이력] **준비 완료, HOLD** (Owner 승인 대기: REACT_UI_PUBLISHER 설정, private 해제 PR). **현재:** 2026-11-30 run 46340720045에서 게시와 사후 검사가 성공했습니다. 가시성 확인과 Owner 승인의 완료 여부는 UNKNOWN입니다(완료로 표시하지 않음) | 검증 게이트 통과 [직접 확인]. 당시 실제 GitHub Packages 게시·인증·사전·사후 검사는 [NOT_RUN]이었고, 이후 run 46340720045 로그로 게시와 사후 검사 성공을 확인했습니다 |
| 실제 제품 소비 | **HOLD** (Finance·Carelog 비공개 전환 승인과 영향 확인 대기) | 경로 2 방향 결정 [Owner 제공]. 조직 플랜 [NOT_VERIFIED]. 제품 CI·Cloudflare는 [NOT_RUN]. 소비 실증은 16절 |

라벨은 문서 상단 표기 규칙과 같습니다.

## 15. 승인 순서

[이력 포함] Owner가 처음 소비까지 밟을 순서입니다. 각 단계는 앞 단계가 끝난 뒤에만 합니다. 5·6단계에 해당하는 실행(dry run과 실제 게시)이 2026-11-30에 있었습니다(run 46340720045). 향후 게시마다 3~7단계를 다시 적용합니다. 각 단계의 현재 완료 여부(`REACT_UI_PUBLISHER` 값, 패키지 가시성 확인, 향후 게시 승인)는 UNKNOWN이며 완료로 표시하지 않습니다.

1. PR #6 머지 (검증 게이트 통과 확인 후).
2. 조직 플랜과 결제 확인: Settings → Billing에서 private 저장소의 Actions 분·저장소 용량, 보호 규칙, 보안 기능 제공 여부를 확인합니다 [NOT_VERIFIED].
3. 저장소 변수 `REACT_UI_PUBLISHER`에 Owner 로그인명을 설정합니다.
4. Owner가 기존 예외를 유지할지, 문구를 바꿀지 결정한다. 2절을 봅니다.
5. `main`에서 dry run을 수동 실행합니다. 아티팩트 sha256과 검사 결과를 확인합니다.
6. 실제 게시를 수동 실행합니다. 사후 검사(버전과 integrity)를 확인합니다.
7. 패키지 설정에서 가시성이 Private인지 확인합니다.
8. Finance·Carelog 비공개 전환: 11.1 영향 확인을 마친 뒤 별도 승인으로 합니다.
9. 전환된 저장소에 패키지 읽기 권한을 부여합니다(패키지 설정).
10. 로컬과 Cloudflare용 읽기 전용 토큰을 발급하고, 사용자 수준 설정과 암호화 변수에만 둡니다.
11. 제품 Writer가 대표 소비 PR을 엽니다(16절). 한 번에 모든 컴포넌트를 바꾸지 않습니다.
- 태그는 별도 승인입니다.

## 16. 첫 실제 게시 후 소비 실증 AC

이 항목은 **첫 실제 게시 뒤에만** 확인할 수 있습니다. 지금은 모두 [NOT_RUN]입니다. 로컬 목 레지스트리 리허설은 이 항목의 증거가 아닙니다.

- [ ] 비공개 제품 저장소에서 `GITHUB_TOKEN`(`packages: read`)으로 실제 인증 설치가 됩니다.
- [ ] 권한 없는 저장소와 잘못된 토큰의 응답(401/404)이 문서와 맞습니다. 요청 경로 형식 `/@ranikun-labs%2freact-ui`가 받아들여집니다.
- [ ] 사후 검사의 integrity가 검증한 tarball과 같습니다(`--expect-integrity`).
- [ ] frozen-lockfile CI 설치가 minimumReleaseAge 예외와 함께 통과합니다(12.2 g1을 실제 환경에서 확인).
- [ ] Finance·Carelog의 `Card`·`cn`이 패키지 import로 바뀌고, 제품 토큰·브랜드·밀도는 제품에 남습니다.
- [ ] Carelog `design-foundation.lock.json`과 drift 시험이 갱신됩니다.
- [ ] 실제 제품 번들에 React가 한 벌이고 Hook·Context가 제품 인스턴스를 씁니다(check-bundle 방식).
- [ ] Light/Dark, 반응형(320·375·393·768·1024·1280), 접근성, 기존 시험에 회귀가 없습니다.
- [ ] GitHub Actions 인증 설치와 Cloudflare DEV 빌드(암호화 변수)가 됩니다.
- [ ] RPF 기본 템플릿은 토큰 없이 설치·실행됩니다. 옵트인 경로는 동작합니다.
- [ ] 새 React 프로젝트가 설치, 실행, CI 통과를 합니다.

범위: 첫 소비는 **대표 컴포넌트 하나(`Card`·`cn`)만** 교체합니다. 모든 컴포넌트를 한 번에 바꾸지 않습니다. 실제 제품 변경은 각 제품의 Writer가 합니다.
