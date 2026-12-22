# Changelog

이 패키지의 버전은 Foundation 계약 버전(v1.0.0)과 다른 축입니다. 각 항목에 기준 Foundation 버전을 함께 적습니다.

## 0.3.0 (게시 후보, 미게시)

- **상태:** 후보입니다. `package.json` 버전은 0.3.0이지만 게시(태그·publish·가시성)는 아직 하지 않았고 별도 Owner Gate입니다.

### 추가

- `StateView`(타입 `StateViewProps`, `StateViewAction`, `StateViewLinkAction`, `StateViewLinkRenderProps`): 로딩·빈 화면·오류를 "현재 상태 + 설명 + 다음 행동 1개" 한 형식으로 보여주는 Pattern 후보. `kind`, `title`은 필수이고 문구는 제품이 넘깁니다. 행동은 `action`(항상 primary 1개)과 `secondaryAction`(ghost)이며 loading에서는 그리지 않습니다. loading은 `role="status"`·`aria-live="polite"`(`aria-busy`는 쓰지 않으며, 필요하면 제품의 내용 컨테이너에 둡니다), error는 `role="alert"`(포커스를 옮기지 않음)이며 스피너는 reduced motion에서 멈춥니다.
- `StateView` 행동이 **같은 앱의 링크**도 될 수 있습니다: `{ label, href: '/경로' }`. 기본은 `<a href>`이고, 제품 라우터 링크를 쓰려면 `render={(props) => <Link to={props.href} {...}>…</Link>}`로 넘깁니다. `render`는 `href`, `className`, `children`, `data-slot`을 받으며 aria-label·data-*는 제품이 render 안에서 붙입니다. 패키지는 라우터에 의존하지 않습니다.
  - `href`는 `/`로 시작하는 같은 앱 경로만 허용합니다(쿼리·해시 허용). `//`, 역슬래시, 공백·제어·비가시 문자, 스킴(`javascript:`, `https:` 등), 빈 문자열, 문자열이 아닌 값은 거부합니다.
  - 거부된 행동은 그리지 않고 `console.error`로 필드 이름(`action.href`, `secondaryAction.href`)만 알립니다. 값은 출력하지 않으며 화면은 throw로 깨지지 않습니다.
  - 타입 수준에서는 `onClick`과 `href` 동시 사용, 외부 URL을 거부합니다. `//`로 시작하는 값은 `/${string}` 타입에 들어가므로 타입이 아니라 런타임 검사가 막습니다.
  - target, 새 탭, download, 외부 링크 옵션은 없습니다.
- 링크는 Button md와 같은 높이·패딩·글자·focus-visible 스타일을 씁니다(내부 공유 클래스 `buttonClassName`, 공개 API 아님).

### 변경

- `Button`, `Input`, `Badge`, `StatusNotice`, `StateView`의 Theme CSS 변수 참조에 **대체값**을 추가했습니다. 제품 Theme이 변수를 정의하면 결과는 0.2.0과 같습니다(대체값은 변수가 없을 때만 쓰입니다).
  - `--layout-control-height` → 대체 `44px`, `--size-control-small` → 대체 `36px`, `--motion-duration-short` → 대체 `120ms`
  - `--color-status-*-fg/bg` → 대체는 제품 기존 변수(`--destructive`, `--color-danger-bg`, `--color-success-bg` 등). 근사치이며 Theme이 정의하면 쓰이지 않습니다.
- `packages/react-ui/src`의 Tailwind 클래스 문자열은 그대로 `dist`에 들어가 제품 Tailwind v4 스캔(`source.css`)에 잡힙니다(빌드 결과에서 확인).

### Migration (제품이 올릴 때 할 일)

- **제품이 정의해야 할 변수** (대체값 없이 쓰면 제품 기준 값이 보장되지 않습니다):

| 변수 | Carelog 값 | Finance 값 | 현재 제품 상태(origin/dev, 읽기 확인) |
|---|---|---|---|
| `--layout-control-height` | 44px | 48px | 두 제품 모두 없음 → 대체 44px 적용. **Finance는 4px 작게 보입니다** |
| `--size-control-small` | 36px | 36px | 두 제품 모두 없음 |
| `--motion-duration-short` | 120ms | 120ms | Finance에만 있음, Carelog에는 없음 |
| `--color-status-danger-fg` | `#c42336`(light) | `#c42336`(light) | 두 제품 모두 없음 → 대체 `--destructive` |
| `--color-status-{danger,info,success,warning,neutral}-{fg,bg}` | theme 파일 값 | theme 파일 값 | 두 제품 모두 `status-*` 이름 없음(`--color-danger-bg` 등 다른 이름). 대체값 사용 |

- **0.1.0 → 0.3.0:** 0.1.0은 Card만 있으므로 StateView·Button 변경과 무관합니다. 버전 핀만 `0.3.0`으로 바꾸고, 위 변수를 제품 Theme에 정의한 뒤 시각 회귀를 확인합니다. Card 본문은 0.1.0과 같습니다.
- **0.2.0 → 0.3.0:** 0.2.0 사용처는 Button·Input 높이가 대체값으로 바뀌는지 확인합니다. 제품 Theme이 `--layout-control-height`를 정의하면 0.2.0과 같습니다. 정의하지 않으면 Finance는 48px이 44px로 줄어듭니다.
- **theme-bridge.css를 쓰지 않는 제품:** `--color-*`와 `type-*` 유틸리티를 제품 `@theme`/`@utility`에서 직접 정의해야 합니다. 현재 두 제품은 `type-page-title` ~ `type-meta`, `type-label` 등 `@utility`를 자체로 정의합니다(Carelog는 추가로 `summary-clamp`, `agenda-row-stack`). `bg-primary`, `text-foreground`, `rounded-control`, `bg-control`, `text-text-disabled`, `border-text-secondary`, `bg-brand-subtle`, `text-brand-deep` 등은 제품 `@theme inline`에 해당 토큰이 있어야 합니다. 빠지면 해당 클래스는 아무 스타일도 내지 않습니다(대체값으로 막을 수 없는 유틸 누락).
- **되돌리는 법:** 제품 `package.json`의 `@ranikun-labs/react-ui`를 `0.2.0`(또는 `0.1.0`) 정확 버전으로 되돌립니다. 이 패키지는 0.2.0 이전 버전을 레지스트리에서 지우지 않으므로 핀 복귀로 되돌릴 수 있습니다(게시 후 레지스트리 조작은 하지 않습니다).

## 0.2.0 (private 게시 2026-12-21)

- **기준 Foundation 버전:** v1.0.0
- **상태:** 2026-12-21 private GitHub Packages에 게시되었습니다 [Owner 제공, 레지스트리 GET 200 기록, 게시 run ID 미기록]. 0.1.0은 2026-11-30 run 46340720045에서 게시되었습니다.

### 추가

- 새 컴포넌트: `Button`, `Input`, `Badge`, `StatusNotice`, `Dialog` (타입 `ButtonProps`, `InputProps`, `BadgeProps`, `StatusNoticeProps`). 색·반경은 Theme CSS 변수만 참조합니다. `Dialog`는 Finance의 의존성 없는 native `<dialog>` 구현을 옮긴 것입니다. Dialog API: `cancelLabel`은 필수 prop이며 취소 버튼 문구를 제품이 직접 넘깁니다(0.1.0에는 Dialog가 없었으므로 0.1.0 대비 breaking 변경은 없습니다).
- 새 export `@ranikun-labs/react-ui/theme-bridge.css`: 제품 Theme의 CSS 변수를 Tailwind v4 토큰으로 잇는 CSS(`source.css`와 별도로 import).

### 변경

- `LICENSE` 문구 정리: "내부 전용"을 "All rights reserved, 공개해도 권리 미부여"로 바꾸고 연도를 제거했습니다(tarball에 포함되는 파일).
- **Dialog 중첩은 지원 패턴이 아닙니다.** 그래도 열리면 Esc 한 번에 가장 위 Dialog만 닫히고, 스크롤 잠금은 마지막 Dialog가 닫힐 때 풀리며, 포커스는 각 Dialog를 연 트리거로 돌아갑니다.
- **ESM 전용입니다.** `exports`에 `require` 조건이 없습니다(0.1.0과 같음, 명시 유지).

### 변경 없음 (Git 이력 대조, 0.1.0 게시 커밋 `0fbe171` 기준)

- `cn`, `FOUNDATION_*` export, `source.css`의 `@source` 경로, 의존성 목록(`class-variance-authority`는 처음부터 없음)은 0.1.0과 같습니다.

## 0.1.0 (2026-11-30 게시)

- **기준 Foundation 버전:** v1.0.0 (`tokens/`, `docs/` 동결본)
- **상태:** run 46340720045에서 게시되었습니다. 현재 패키지 존재·가시성은 Packages API 403으로 확인하지 못했습니다(UNKNOWN). 게시 절차는 [`PUBLISHING.md`](PUBLISHING.md)에 있습니다.

### 포함

- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` (Finance `card.tsx` 본문과 같음)
- `cn`: Foundation 토큰 클래스(`rounded-*`, `type-*`)를 등록한 tailwind-merge 래퍼
- `source.css`: Tailwind v4 소스 탐지용 `@source` 한 줄 (스타일·토큰 정의 없음)
- 내보내는 상수: `FOUNDATION_RADII`, `FOUNDATION_TYPE_ROLES`, `FOUNDATION_TRACKED_TYPE_ROLES`, `FOUNDATION_UNTRACKED_TYPE_ROLES`

### 검증 게이트 (이 버전 기준)

- `pnpm run typecheck`, `pnpm run test`: 통과
- `pnpm run verify:consumer`: workspace 소비자의 타입검사·시험·빌드·번들 검사(React 한 벌)·`source.css` 검사
- `pnpm run verify:react-mismatch`: 앱 React와 패키지 devDependency React가 다른 경우의 회귀 시험
- `pnpm run verify:pack`: tarball 내용 목록 확인 후, 저장소 밖 소비자에 설치해 React 19.2.8·19.3.1로 검증
- `pnpm run verify:publish-rehearsal`: 로컬 레지스트리(127.0.0.1)에 게시한 것처럼 설치 인증·lockfile·최소 공개 기간을 확인
- `pnpm run verify:manifest`: v1.0.0 원본 무결성

### 알려진 제한

- ESM 전용입니다. `moduleResolution`은 `bundler` 또는 `nodenext`여야 합니다.
- Vite 개발 서버에서 `source.css` 효과는 확인하지 않았습니다.
- 게시 전 실제 GitHub Packages 설치는 아직 확인하지 않았습니다(로컬 레지스트리 리허설만 했습니다).
