# 게시 준비 (아직 게시하지 않음)

`@ranikun-labs/react-ui`를 GitHub Packages(Private)로 게시하고, 제품이 설치해 쓰기까지 필요한 것을 정리합니다.

- **현재 상태:** 게시하지 않았습니다. `package.json`은 `private: true`입니다.
- **승인 경계:** 아래는 모두 별도 Owner 승인이 필요합니다. 이 문서 작성 시점(2026-11-25)의 승인 범위에 들어 있지 않습니다.
  - `private: true` 제거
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

- 포함 파일: `dist/index.js`, `dist/index.d.ts`, `dist/index.js.map`, `source.css`, `LICENSE`, `README.md`, `package.json`
- `prepack`이 `tsup`으로 빌드하므로, `dist/`가 비어 있는 상태로 게시되지 않습니다.
- ESM 전용입니다. 소비자 TypeScript `moduleResolution`은 `bundler` 또는 `nodenext`여야 합니다.
- sourcemap(`index.js.map`)에 원본 소스가 들어갑니다. 비밀값은 없습니다(검사함). Private 패키지라 유지하지만, 공개 범위를 넓힐 때는 다시 판단하세요.
- 같은 tarball을 저장소 밖 프로젝트에 설치해 검증하는 `pnpm verify:pack`이 CI에서 돕니다. React 19.2.8과 19.3.1 두 경우를 봅니다.

## 3. 게시 권한

| 주체 | 필요한 것 | 비고 |
|---|---|---|
| 게시를 실행하는 사람 | `ranikun-labs/design-system` 쓰기 권한, 패키지 쓰기 권한이 있는 토큰 | 개인 토큰은 로컬에서만 쓰고 저장소에 넣지 않습니다 |
| GitHub Actions에서 게시 | 워크플로 `permissions: packages: write`, `contents: read`. 인증은 `GITHUB_TOKEN` | [메인 확인] `GITHUB_TOKEN`으로 같은 저장소에 연결된 패키지 게시 가능. 게시 워크플로는 아직 없습니다 [NOT_RUN] |

- 게시 워크플로를 만든다면 지금의 검증 워크플로(`.github/workflows/react-ui.yml`)와 **분리**하세요. 검증 워크플로는 `contents: read`만 가지며 secret을 쓰지 않습니다.
- 게시 트리거는 사람이 승인하는 방식(수동 실행 또는 보호된 환경의 승인)을 권장합니다. PR이나 push가 자동으로 게시하지 않게 합니다.
- 태그 생성은 별도 승인 대상입니다. 태그로 게시를 트리거하려면 누가 태그를 만들 수 있는지와 그 권한도 함께 정하세요.

## 4. 소비 저장소의 읽기 권한

Private 패키지는 설치할 때도 권한이 필요합니다.

- 패키지 설정에서 **소비 저장소에 읽기 권한**을 줍니다. 대상은 `finance-harness-fe`, `carelog-fe`, `react-product-foundation`, 그 밖에 쓸 저장소입니다.
- 각 소비 저장소의 GitHub Actions는 그 권한이 있으면 자기 `GITHUB_TOKEN`(`packages: read`)으로 설치할 수 있습니다 [메인 확인]. 실제 동작은 [NOT_RUN]입니다.
- 권한을 받지 않은 저장소에서는 설치가 401/404로 실패합니다. 정상 동작입니다.

## 5. 설치 인증 (로컬·CI·Cloudflare)

모든 환경이 같은 방식을 씁니다. scope 레지스트리 지정과 토큰은 환경 변수로 넣습니다.

```
# 소비 저장소의 .npmrc (커밋함 — 토큰 값은 들어가지 않음)
@ranikun-labs:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

| 환경 | 토큰 | 넣는 곳 |
|---|---|---|
| 개발자 로컬 | 패키지 읽기 권한만 있는 개인 토큰 | 셸 환경 변수 `NODE_AUTH_TOKEN`. 파일에 쓰지 않습니다 |
| GitHub Actions(소비 저장소) | 워크플로 `GITHUB_TOKEN`, `permissions: packages: read` | `env: NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}` (설치 단계에만) |
| Cloudflare 빌드 | 패키지 읽기 전용 토큰 | Cloudflare 프로젝트의 **암호화된** 빌드 환경 변수 `NODE_AUTH_TOKEN` |

- **Cloudflare:** 빌드 머신이 Private 레지스트리에 접근하지 못하면 설치 단계에서 실패합니다. 이 경로는 아직 확인하지 않았습니다 [NOT_RUN]. 첫 이관 PR에서 미리보기 빌드로 확인하세요.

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

- [ ] 1절 공식 문서 원문을 직접 확인
- [ ] `private: true` 제거와 게시를 Owner가 승인
- [ ] 버전 번호와 CHANGELOG(기준 Foundation 버전 포함)
- [ ] main의 `React UI`·`Manifest integrity` CI 통과
- [ ] `pnpm verify:pack` 통과
- [ ] 소비 저장소 읽기 권한 설정(4절)
- [ ] 게시 워크플로 또는 수동 게시 절차와 권한(3절)
- [ ] 첫 소비 제품의 Cloudflare 설치 인증 확인(5절)
