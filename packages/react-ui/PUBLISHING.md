# 게시 준비 (아직 게시하지 않음)

`@ranikun-labs/react-ui`를 GitHub Packages(Private)로 게시하고, 제품이 설치해 쓰기까지 필요한 것을 정리합니다.

- **현재 상태:** 게시하지 않았습니다. 잠금은 두 가지이고 둘 다 **Private 유지**가 현재 결정입니다(Owner 결정 B, 2026-11-25).
  - (a) `package.json`의 `"private": true`: **npm publish만** 막습니다. 제거는 Owner 승인 사항입니다.
  - (b) GitHub Packages의 **패키지 가시성**(private/internal/public): GitHub 쪽 설정입니다. 한 번 공개하면 되돌릴 수 없다는 점은 아래 4절의 Owner 제공 사실을 봅니다.
- **승인 경계:** 아래는 모두 별도 Owner 승인이 필요합니다. 이 문서 작성 시점(2026-11-25)의 승인 범위에 들어 있지 않습니다.
  - `private: true` 제거 (잠금 (a))
  - 패키지 가시성을 Public으로 전환 (잠금 (b), 현재 결정은 Private 유지)
  - 실제 publish
  - 태그 생성
  - 레지스트리·조직 설정 변경
- 표기:
  - **[직접 확인]** 이 저장소에서 실제로 실행해 확인한 것
  - **[메인 확인]** 메인 Orchestrator 세션이 공식 문서로 확인한 것. 이 Writer 세션은 원문을 열지 못했습니다(`docs.github.com` 미해석)
  - **[NOT_RUN]** 아직 실행하지 않은 것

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
  - `packages/react-ui/LICENSE`는 저장소 루트 `LICENSE`와 같은 내부 전용 고지입니다. THIRD_PARTY 고지는 번들된 서드파티 코드가 없으므로 필요하지 않습니다(의존성은 소비자가 설치합니다).
  - 소비자 Vite 프로덕션 빌드는 sourcemap을 내지 않습니다 [직접 확인: fixture `dist/assets`에 `.map` 없음]. 따라서 제품의 공개 번들에는 패키지 원본이 아니라 minify된 코드만 들어갑니다.
  - 패킹된 `package.json`에는 아직 `"private": true`가 있습니다. 게시 전 제거가 필요합니다(잠금 (a)).
- **라이선스 (Owner 결정 필요, 파일은 바꾸지 않음):** 루트·패키지 `LICENSE`는 "외부 공개, 재배포, 제3자 제공은 Owner 승인 없이 할 수 없다"고 적고 있습니다. 제품이 사용자에게 제공하는 빌드 결과물에 minify된 패키지 코드가 들어가는 것이 "재배포"로 읽힐 수 있습니다. 명확화 문장 후보(Owner가 결정): "Ranikun Labs 자체 제품의 빌드 결과물에 포함해 사용자에게 제공하는 것은 재배포가 아닌 허용된 내부 사용입니다." 이 문장을 넣을지 여부와 문구는 Owner가 정합니다.
- 같은 tarball을 저장소 밖 프로젝트에 설치해 검증하는 `pnpm verify:pack`이 CI에서 돕니다. React 19.2.8과 19.3.1 두 경우를 봅니다.

## 3. 게시 권한

| 주체 | 필요한 것 | 비고 |
|---|---|---|
| 게시를 실행하는 사람 | `ranikun-labs/design-system` 쓰기 권한, 패키지 쓰기 권한이 있는 토큰 | 개인 토큰은 로컬에서만 쓰고 저장소에 넣지 않습니다 |
| GitHub Actions에서 게시 | 워크플로 `permissions: packages: write`, `contents: read`. 인증은 `GITHUB_TOKEN` | [메인 확인] `GITHUB_TOKEN`으로 같은 저장소에 연결된 패키지 게시 가능. 게시 워크플로 `react-ui-publish.yml`(수동 실행 전용)을 준비했지만 실행하지 않았습니다 [NOT_RUN]. 12절 |

- 게시 워크플로를 만든다면 지금의 검증 워크플로(`.github/workflows/react-ui.yml`)와 **분리**하세요. 검증 워크플로는 `contents: read`만 가지며 secret을 쓰지 않습니다.
- 게시 트리거는 사람이 승인하는 방식(수동 실행 또는 보호된 환경의 승인)을 권장합니다. PR이나 push가 자동으로 게시하지 않게 합니다.
- 태그 생성은 별도 승인 대상입니다. 태그로 게시를 트리거하려면 누가 태그를 만들 수 있는지와 그 권한도 함께 정하세요.

## 4. 소비 저장소의 읽기 권한 (Owner 결정 필요, 계획 아님)

Private 패키지는 설치할 때도 읽기 권한이 필요합니다. 어떤 경로로 주는지는 Owner가 정합니다. 비교와 권장안은 10절, 결정 목록은 13절입니다.

- **공식 문서 사실 [Owner 제공, 원문 미확인 NOT_VERIFIED]:** 이 세션은 `docs.github.com`을 열 수 없어 원문을 확인하지 못했습니다. Owner가 제공한 내용은 다음과 같습니다.
  - GitHub Packages의 npm 레지스트리는 **공개 패키지도 인증을 요구합니다.**
  - 패키지를 한 번 **공개하면 다시 비공개로 되돌릴 수 없습니다.**
  - 공개 저장소에 비공개 패키지 접근을 주면 **포크로 노출될 수 있습니다.**
- 세 소비 저장소(finance-harness-fe, carelog-fe, react-product-foundation)는 모두 **공개**입니다. 따라서 "소비 저장소에 읽기 권한을 준다"는 것은 Owner 결정 전까지 계획이 아닙니다.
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
| GitHub Actions(소비 저장소) | 워크플로 `GITHUB_TOKEN`, `permissions: packages: read` | 설치 단계에서만 `NODE_AUTH_TOKEN` 주입, 사용자 설정 파일을 만드는 단계 필요 | [NOT_RUN] |
| Cloudflare 빌드 | 패키지 읽기 전용 토큰 | 암호화된 빌드 환경 변수 `NODE_AUTH_TOKEN`, 빌드 중 사용자 `.npmrc` 작성 | [NOT_RUN] |

- **게시 워크플로(`react-ui-publish.yml`)의 설정 파일:** `setup-node`의 `registry-url`이 어떤 파일을 쓰는지(사용자 수준인지) 이 세션에서 확인하지 않았습니다 [NOT_VERIFIED]. 게시 단계에서 인증이 실패하면 이 점부터 봅니다.
- **Cloudflare:** 빌드 머신이 Private 레지스트리에 접근하지 못하면 설치 단계에서 실패합니다. 빌드가 사용자 `.npmrc`를 어떻게 만드는지 확인하지 않았습니다 [NOT_RUN]. 첫 이관 PR에서 미리보기 빌드로 확인하세요.
- **pnpm 동작 [직접 확인, 리허설 12.2]:**
  1. 프로젝트 `.npmrc`의 `${NODE_AUTH_TOKEN}` 인증 줄은 무시됩니다(위 경고). 인증 헤더 없이 요청이 나갑니다.
  2. 토큰 변수가 없으면 `Failed to replace env in config: ${NODE_AUTH_TOKEN}` 경고가 나고, 인증 없는 요청이 레지스트리에서 401로 거부됩니다(리허설 a1).
  3. 리허설 첫 실행에서는 프로젝트 `.npmrc`가 그 줄 때문에 통째로 무효가 되어 공개 npm 레지스트리(404)로 요청했습니다. 이후 레이아웃을 바꿔 위 1·2의 동작을 확인했습니다.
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
- **워크플로와의 대조:** `react-ui-publish.yml`에는 삭제 단계가 없습니다. 같은 버전을 다시 게시하는 경로도 없습니다. 수정은 새 patch 버전을 `packages/react-ui/package.json`에 올린 뒤 같은 워크플로로 게시합니다. 같은 버전 재게시 거부는 npm 계열 공통 동작으로 보지만, GitHub Packages에서는 확인하지 않았습니다 [NOT_RUN].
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

게시는 아래가 모두 끝난 뒤의 마지막 단계입니다. 현재 상태를 칸 옆에 적었습니다.

- [x] 패키지 검증 게이트 통과: typecheck, test, `verify:consumer`, `verify:react-mismatch`, `verify:pack`, `verify:publish-rehearsal`, `verify:manifest` [직접 확인, 결과는 리포트 참조]
- [x] tarball 감사(2절) [직접 확인]
- [x] CHANGELOG 0.1.0 (기준 Foundation v1.0.0) 작성, 패키지에 포함 [직접 확인]
- [ ] 1절 공식 문서 원문 확인 — NOT_VERIFIED (이 세션에서 열 수 없음)
- [ ] 라이선스 명확화 문장 결정 (2절, 13절 3번) — Owner
- [ ] 패키지 가시성 Private 유지 확인 (잠금 (b)) — Owner 결정 B로 Private 유지 [결정 기록]
- [ ] `private: true` 제거 승인 (잠금 (a)) — Owner, 별도 PR
- [ ] 소비 경로 결정 (10절) — Owner
- [ ] `react-ui-publish` environment와 required reviewers 생성 — Owner (설정 변경, 이 작업에서 하지 않음) [NOT_RUN]
- [ ] main의 `React UI`·`Manifest integrity` CI 통과 — 머지 후 확인 [NOT_RUN]
- [ ] 게시 워크플로 dry run 성공 (private 해제 후에만 가능, 12절) [NOT_RUN]
- [ ] 소비 저장소 설치 인증 설정 (4·11절) — Owner 결정 후 [NOT_RUN]
- [ ] 첫 소비 제품의 Cloudflare 설치 인증 확인 (5절) [NOT_RUN]

## 10. 소비 경로 비교와 권장안

세 소비 저장소(finance-harness-fe, carelog-fe, react-product-foundation)는 모두 **공개**입니다. 패키지는 **Private 유지**가 결정입니다. 그래서 설치 경로를 정해야 합니다. 비용이 적은 것부터 적었습니다.

| 대안 | 방법 | 결과와 비용 | 판단 |
|---|---|---|---|
| **1. 제품 저장소 공개 유지, 신뢰 경로에서만 설치** | 개발자 로컬: 읽기 전용 PAT을 환경 변수로. GitHub Actions: 보호 브랜치 push와 같은 저장소 PR에서만, 환경 secret의 읽기 토큰으로. 제품 저장소에 패키지 접근 권한은 주지 않음. Cloudflare DEV 빌드: 암호화 빌드 변수 | 공개 PR의 CI는 패키지를 설치할 수 없습니다. 외부 기여자는 패키지를 쓰는 제품을 빌드할 수 없습니다. 신뢰하지 않는 브랜치의 미리보기 빌드에는 토큰을 주면 안 됩니다. `pull_request_target`은 쓰지 않습니다 | **현재 권장 (가장 비용이 적음).** 대신 패키지를 import하는 제품의 공개 PR 검증은 패키지 없이는 돌 수 없습니다 |
| **2. 제품 저장소를 비공개로 전환 후 패키지 읽기 권한** | Owner가 저장소 가시성을 Private으로 바꾼 뒤, 그 저장소에 패키지 읽기 권한을 줍니다. `packages: read`의 `GITHUB_TOKEN`으로 설치하므로 PAT이 필요 없습니다 | 공개 PR CI가 정상 동작합니다. 포크 노출 문제가 대부분 사라집니다. 비용: 비공개 저장소의 Actions 분 사용량, 공개 노출 상실 | 공개 PR 검증이 필요하면 이 경로. Owner 게이트 |
| 3. dist를 제품 저장소에 복사(vendoring) | 빌드 결과물을 제품 저장소에 커밋 | 코드가 공개됩니다. 보호 목표와 정면으로 충돌 | **기각** |
| (참고) git 의존성 | 비공개 저장소를 git 주소로 설치 | 여전히 토큰이 필요하고 얻는 것이 없음 | **기각** |

**이미 공개된 복사본:** 제품 저장소에는 UI 소스가 이미 복사돼 있습니다. 예: `finance-harness-fe` `src/components/ui/card.tsx`, `carelog-fe`의 같은 계열 복사본 [직접 확인, 오케스트레이터 수집, 2026-11-25]. 그러므로 이 컴포넌트들은 "비공개 보호"가 이미 달성되지 않았습니다. 보호가 의미 있는 것은 **새로 추가하는 공통 컴포넌트**뿐입니다.

**권장:** 현재는 **대안 1**을 택하되, 공개 PR에서 패키지 import 코드를 검증할 수 없다는 비용을 Owner가 받아들이는 것을 전제로 합니다. 공개 PR 검증이 꼭 필요해지면 **대안 2**로 바꿉니다. 대안 2로 가려면 제품 저장소 가시성 변경이 먼저입니다.

## 11. 소비 저장소별 절차 (Owner 결정 후에만, 모두 NOT_RUN)

공통 사실 [직접 확인, 오케스트레이터 수집, 2026-11-25; 이 세션은 원격 저장소를 다시 쓰지 않았습니다]:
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
4. `pnpm-workspace.yaml`의 `minimumReleaseAgeExclude`에 `'@ranikun-labs/react-ui@0.1.0'` 추가. 리허설에서 이 항목을 넣고 설치가 성공했습니다(12절 c).
5. 설치가 필요한 워크플로에 `packages: read`와, **설치 단계에만** `NODE_AUTH_TOKEN` 주입. 공개 PR 워크플로는 경로 결정에 따릅니다(대안 1이면 PR 워크플로에서 설치 단계 자체를 빼거나 신뢰 이벤트로 제한).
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
- `pr-verify.yml`에 `packages: read`는 옵트인한 경우에만 추가합니다.
- **이 저장소는 RPF를 바꾸지 않았습니다.** RPF 변경은 별도 PR로 나중에 합니다.

## 12. 게시 워크플로와 리허설 결과

### 12.1 `react-ui-publish.yml` (수동 실행 전용, 실행하지 않음 [NOT_RUN])

- 트리거: `workflow_dispatch`만 있습니다. PR·push로는 실행되지 않습니다.
- 입력 `dry_run` (기본 `true`): `true`면 `pnpm publish --dry-run`만 하고 업로드하지 않습니다. `false`면 실제 게시입니다.
- job 조건: `github.ref == 'refs/heads/main'`. `environment: react-ui-publish`(Owner가 만들고 required reviewers를 지정해야 함). 이 환경은 dry run에도 적용됩니다.
- 권한: job에 `contents: read`, `packages: write`. 토큰(`GITHUB_TOKEN`)은 **publish 단계에만** 주입합니다. 설치·검증 단계에는 주지 않습니다.
- 검증 단계: frozen 설치, typecheck, test, `verify:consumer`, `verify:react-mismatch`, `verify:pack`.
- 가드: `dry_run=false`인데 `private: true`이면 실패하고 "Owner 승인 후 private 해제 필요"를 출력합니다.
- 버전 중복 게시 확인은 워크플로에 없습니다. 레지스트리가 같은 버전 게시를 거부하는 것에 기댑니다 [NOT_RUN].
- 액션은 `react-ui.yml`과 같은 커밋 SHA로 고정했고, `persist-credentials: false`입니다.

**현재 private 상태에서 dry run 결과 [직접 확인, 이 저장소에서 `publish --dry-run` 실행]:**
```
$ pnpm --filter @ranikun-labs/react-ui publish --dry-run --no-git-checks   (NODE_AUTH_TOKEN 없음)
There are no new packages that should be published
exit code: 0
```

즉 `private: true`인 동안 `publish --dry-run`은 **거부되지 않고** 아무것도 게시하지 않은 채 exit 0으로 끝납니다. 따라서 dry run은 게시 가능성을 증명하지 않습니다. 실제 게시를 막는 것은 워크플로의 **Guard 단계**입니다. dry run이 실질적인 검사가 되려면 private 해제가 먼저 머지되어야 하는데, 그것 자체가 Owner 승인 사항입니다.

### 12.2 로컬 레지스트리 리허설 (`pnpm run verify:publish-rehearsal`, 실제 게시 없음)

구성: 127.0.0.1의 임시 레지스트리가 `@ranikun-labs/react-ui`만 제공하고 모든 요청에 `Authorization: Bearer`를 요구합니다. 임시 소비자는 `"@ranikun-labs/react-ui": "0.1.0"`을 정확히 고정합니다. 프로젝트 `.npmrc`에는 scope 레지스트리 줄만 두고, 토큰은 임시 사용자 설정(`NPM_CONFIG_USERCONFIG`)에 환경 변수 참조로만 둡니다(5절과 같은 구조). 토큰 값은 파일에 쓰지 않습니다. 설치는 비동기로 실행합니다. 같은 프로세스가 레지스트리를 서비스하므로 동기 실행이면 레지스트리가 응답하지 못합니다(리허설 작성 중 확인). 리허설 레지스트리는 패키지 manifest의 `private`을 빼고 제공합니다(실제 게시라면 레지스트리가 private 패키지를 거부하므로 그 상태를 흉내 낸 것입니다). 이 차이가 결과에 미치는 영향은 확인하지 않았습니다.

리허설 실행 결과 [직접 확인, `pnpm run verify:publish-rehearsal`, 로그 발췌 원문]:

```
[PASS] a. no/invalid token fails: a1 (unset) exit=1, registry requests from a1: 1 (none); a2 (wrong) exit=1, registry saw auth=wrong 1 time(s). a1 failure reason: //127.0.0.1:45021/:_authToken=[hidden] | @ranikun-labs:registry=http://127.0.0.1:45021/
[PASS] b. dummy token install succeeds, Authorization sent: with dummy token and exclusion: exit=0; authorized requests: /@ranikun-labs/react-ui, /@ranikun-labs/react-ui/-/react-ui-0.1.0.tgz. Without exclusion (run b): exit=0 (installed)
[PASS] c. minimumReleaseAge observed, exclusion installs: pnpm 11.15.1 did NOT block 0.1.0 without the exclusion (packument time = now; install exit 0). Exclusion entry '@ranikun-labs/react-ui@0.1.0' was not needed in this run. Exclusion run: exit 0.
[PASS] d. consumer typecheck/test/build/check:bundle/check:source: run typecheck: exit=0; run test: exit=0; run build: exit=0; run check:bundle: exit=0; run check:source: exit=0
[PASS] e. lockfile records tarball + integrity, no token in consumer dir: lock integrity (sha512-nG0mfG968LH5o...) recorded=true; tarball URL in lock=false (informational); token string found in: nothing (grep over consumer dir incl. node_modules, grep exit 1). Lock entry:   '@ranikun-labs/react-ui@0.1.0': |     resolution: {integrity: sha512-nG0mfG968LH5o75rnKBuG3J82QauiA3ZS3OTY4jqJWkbSAY3QllJ5Cl/1UhpnSnTDRGh1I9Mu97pfU4r/OYxkQ==} |     peerDependencies: |       '@types/react': ^19.2.0 |       react: ^19.2.0 |       react-dom: ^19.2.0
```

추가 관찰:

- a1 (토큰 변수 없음): 레지스트리가 `auth=none` 요청을 받아 401로 거부했습니다. 경고 `Failed to replace env in config: ${NODE_AUTH_TOKEN}`가 함께 나왔습니다.
- a2 (잘못된 토큰): 레지스트리가 `auth=wrong`을 받아 401로 거부했습니다.
- b·c: pnpm 11.15.1은 minimumReleaseAge로 **막지 않았습니다**(packument `time` = 지금). 그래서 예외 항목이 이 실행에서는 필요하지 않았습니다. 예외 항목 `'@ranikun-labs/react-ui@0.1.0'`은 방어용으로 문서에 남기되, 실제 필요성은 다른 시점·설정에서 다시 확인해야 합니다.
- d: 소비자 typecheck·test·build·check:bundle·check:source 모두 exit 0.
- e: lockfile에 integrity(`sha512-nG0mfG…`)가 기록되었습니다. 패키지 항목에는 tarball URL이 없습니다(pnpm은 표준 레이아웃 URL을 기록하지 않음, 관찰). 토큰 문자열은 소비자 디렉터리(`node_modules` 포함) 어디에도 없습니다.

리허설 레지스트리는 실제 GitHub Packages가 아닙니다. 따라서 **실제 인증 경로(GitHub Packages의 토큰 검사)는 확인하지 않았습니다** [NOT_RUN].


### 12.3 실행 환경별 상태

| 환경 | 상태 | 근거 |
|---|---|---|
| Claude Code 클라우드 세션(이 세션) | [직접 확인] 리허설 PASS (더미 토큰, 로컬 레지스트리) | 12.2. 실제 GitHub Packages 인증은 아님 |
| 개발자 로컬 | [NOT_RUN] | 읽기 전용 PAT으로 실제 설치 확인 안 함 |
| Codex | [NOT_RUN] | 이 세션에서 실행하지 않음 |
| GitHub Actions (소비 저장소·게시 워크플로) | [NOT_RUN] | 워크플로를 GitHub에서 실행하지 않음 |
| Cloudflare DEV 빌드 | [NOT_RUN] | 암호화 빌드 변수 미설정 |

## 13. Owner 결정과 Owner-only 작업

**결정 (Owner):**
1. 소비 경로: 10절 대안 1 또는 2 (대안 3과 git 의존성은 기각 권장).
2. 공개 저장소의 접근: "패키지 읽기 권한을 공개 저장소에 준다"는 것은 **보류**입니다. 1절 Owner 제공 사실(공개 패키지도 인증 필요, 공개 전환은 되돌릴 수 없음, 포크 노출 가능)을 검토한 뒤에만 결정합니다.
3. 포크 PR 정책: 포크 PR이 패키지를 읽을 수 있는지 정책을 정합니다. 포크 차단은 완료된 보안 검증이 아닙니다.
4. 라이선스 명확화 문장: 2절의 후보 문장을 넣을지, 문구는 어떻게 할지. 파일 자체는 지금 바꾸지 않습니다.
5. 패키지 가시성: 현재 결정은 Private 유지입니다. 바꾸는 것은 되돌릴 수 없으므로 별도 결정입니다.
6. `private: true` 제거 시점: 별도 PR, 별도 승인.

**Owner만 할 수 있는 작업 (이 작업에서 하지 않았습니다):**
- GitHub 환경 `react-ui-publish` 생성과 required reviewers 지정.
- 소비 저장소에 패키지 읽기 권한 부여 (대안 2 또는 결정된 범위).
- 읽기 전용 토큰 발급(로컬 개발자용, Cloudflare용). 게시용 토큰과 같은 것을 쓰지 않습니다.
- Cloudflare 프로젝트에 암호화 빌드 변수 `NODE_AUTH_TOKEN` 설정.
- `private: true` 제거 PR 승인과 머지.
- 워크플로 실행(dry run 먼저, 그다음 실제 게시). 태그 생성은 별도 승인입니다.

## 14. 판정

| 항목 | 판정 | 근거 (라벨) |
|---|---|---|
| 패키지 게시 준비 (기술) | **준비 완료, HOLD** (Owner 게이트 대기) | 검증 게이트 PASS [직접 검증]. 실제 GitHub Packages 게시·인증은 [NOT_RUN] |
| 실제 제품 소비 | **HOLD** (접근 경로 결정 대기) | 세 저장소 모두 공개, 접근 정책 미결정 [Owner 제공 사실 NOT_VERIFIED 포함]. 제품 CI·Cloudflare는 [NOT_RUN] |

라벨 뜻: **[공식 문서 (Owner 제공)]** 이 세션에서 원문을 열지 못함, 확인 필요. **[직접 검증 PASS]** 이 저장소와 리허설에서 실행해 통과. **[기존 보고]** 오케스트레이터가 수집. **[NOT_RUN]** 실행하지 않음.
