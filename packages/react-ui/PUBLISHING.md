# 게시 인계 자료 (아직 게시하지 않음)

`@ranikun-labs/react-ui`를 GitHub Packages(Private)로 게시하는 데 필요한 것과, 제품이 소비하는 절차를 정리합니다.

- **현재 상태:** 게시하지 않았습니다. `package.json`은 `private: true`입니다.
- **승인 경계:** 실제 publish, 태그 생성, 레지스트리 설정 변경은 별도 Owner 승인이 필요합니다. S1 범위가 아닙니다.
- 아래 내용은 **실행하지 않았습니다.** 모두 NOT_RUN입니다.

## 1. 먼저 확인해야 할 것 (NOT_VERIFIED)

| 항목 | 확인 방법 | 현재 상태 |
|---|---|---|
| scope가 소유자 이름과 같아야 하는 제약 | GitHub Packages npm 레지스트리 공식 문서 원문 | **NOT_VERIFIED.** 이 세션에서 `docs.github.com`을 열지 못했습니다 |
| Private 패키지 설치에 필요한 토큰 종류와 권한 | 같은 문서 | NOT_VERIFIED |
| 조직의 패키지 생성·공개 범위 정책 | GitHub 조직 설정 | NOT_RUN |
| 조직 과금·용량 | GitHub 조직 설정 | NOT_RUN |

패키지 이름 `@ranikun-labs/react-ui`는 Owner 확인(2026-11-25)에 따른 후보입니다. 위 첫 줄을 원문으로 확인한 뒤 확정하세요.

## 2. 게시 전에 바꿔야 할 것

1. `package.json`에서 `"private": true`를 지웁니다.
2. 버전 정책을 정합니다. 지금은 `0.1.0`입니다. Foundation 버전(v1.0.0)과 패키지 버전은 다른 축이므로, 대응 규칙을 `CHANGELOG`에 적으세요.
3. 게시 설정은 이미 들어 있습니다.
   - `publishConfig.registry`: `https://npm.pkg.github.com`
   - `repository.url`과 `repository.directory`: 패키지를 저장소에 연결합니다.
   - `files`: `dist`, `source.css`, `LICENSE`만 포함합니다.
4. `dist/`는 `.gitignore` 대상이라 저장소에 없습니다. `prepack` 스크립트가 pack·publish 직전에 `tsup`으로 다시 빌드하므로 빈 패키지가 올라가지 않습니다.
5. 패키지는 ESM 전용입니다. 소비자의 TypeScript `moduleResolution`은 `bundler` 또는 `nodenext`여야 합니다.

## 3. 게시에 필요한 권한 (실행 전 확인)

- 게시하는 주체(사람 또는 CI)가 `ranikun-labs/design-system`에 **쓰기 권한**을 가져야 합니다.
- 토큰에 패키지 쓰기 권한이 필요합니다. GitHub Actions에서 게시한다면 워크플로에 `permissions: packages: write`와 `contents: read`를 줍니다.
- 이 세션은 태그 push 권한이 없습니다(이전에 HTTP 403으로 거부됨). 릴리스 태그를 쓰는 게시 흐름이라면 그 권한도 함께 확인해야 합니다.

## 4. 제품이 소비하는 절차 (Private 패키지)

Private 패키지는 설치할 때도 인증이 필요합니다. 각 제품 저장소와 각 CI에 아래가 있어야 합니다.

1. 제품 저장소의 `.npmrc`에 scope별 레지스트리를 지정합니다.
   ```
   @ranikun-labs:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
   ```
   토큰 값을 파일에 직접 적지 말고 환경 변수로 넘기세요.
2. 개발자 로컬과 CI에 패키지 읽기 권한이 있는 토큰을 환경 변수로 둡니다.
3. **Cloudflare 등 배포 환경에서도 같은 인증이 필요합니다.** 빌드 머신이 Private 레지스트리에 접근하지 못하면 설치 단계에서 실패합니다. 이 경로는 확인하지 않았습니다(NOT_RUN).
4. 제품의 전역 CSS에 한 줄을 추가합니다.
   ```css
   @import '@ranikun-labs/react-ui/source.css';
   ```
5. 제품의 기존 `src/components/ui/card.tsx`와 `cn`을 패키지 것으로 바꿉니다. 이 이관은 Fable F3 주요 Finding 해소 이후에 진행합니다.

## 5. 이관할 때 주의할 점

- **Carelog의 Drift 시험:** `carelog-fe`에는 Finance 복사본을 고정하는 `src/components/ui/design-foundation-drift.test.ts`와 `design-foundation.lock.json`이 있습니다. `card.tsx`를 패키지 import로 바꾸면 lock의 `verbatim` 항목이 깨집니다. 이관 PR에서 lock을 함께 갱신해야 합니다.
- **토큰 정의는 제품에 남깁니다.** 패키지는 CSS 변수를 참조만 합니다. 제품에서 `--radius-card` 같은 정의를 지우면 안 됩니다.
- **`cn`의 토큰 목록:** 제품 `globals.css`에 반경이나 `type-*` 역할을 추가하면 `src/lib/cn.ts`의 목록도 같이 늘려야 합니다. 지금은 사람이 맞춰야 하고, 자동 검사가 없습니다.
