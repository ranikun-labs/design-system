# @ranikun-labs/react-ui

Ranikun Labs 제품이 함께 쓰는 **React UI 구현체**입니다. Design Foundation v1.0.0의 디자인 계약을 코드로 옮긴 것이고, 계약 정본은 이 저장소 루트(`tokens/`, `docs/`)입니다.

- **상태: S1 (최소 구축).** `Card`와 `cn` 두 가지만 들어 있습니다.
- **아직 게시하지 않았습니다.** `private: true`이고, 실제 publish는 별도 승인이 필요합니다. 게시 준비 사항은 [`PUBLISHING.md`](PUBLISHING.md)에 있습니다.

## 이 패키지가 하는 일과 하지 않는 일

| 한다 | 하지 않는다 |
|---|---|
| Foundation 계약을 따르는 React 컴포넌트를 제공합니다 | 전역 reset이나 `:root` 토큰을 정의하지 않습니다 |
| CSS 변수(`--color-card`, `--radius-card` 등)를 **참조만** 합니다 | 제품의 Brand·Density·Theme(Light/Dark) 값을 정하지 않습니다 |
| Tailwind 클래스 탐지를 위한 `source.css` 한 줄을 제공합니다 | 제품의 전역 CSS를 덮어쓰지 않습니다 |
| 기존 shadcn 구조(`data-slot`, `cn`, `ComponentProps`)를 그대로 씁니다 | 외부 라이브러리를 감싸는 추상화 계층을 만들지 않습니다 |

Brand·Density·Theme은 제품이 소유합니다. 같은 `Card`가 Finance에서는 Comfortable·파랑으로, Carelog에서는 Compact·Teal로 보이는 이유가 이것입니다.

## 소비하는 법

### 1. 설치

```bash
pnpm add @ranikun-labs/react-ui
```

`react`와 `react-dom`은 peerDependency(`^19.2.0`)입니다. 제품이 이미 가진 React를 그대로 씁니다. 패키지는 React를 번들에 넣지 않습니다.

### 2. CSS 한 줄 추가 (Tailwind v4)

Tailwind v4는 소스를 스캔해 클래스를 생성합니다. `node_modules` 안의 패키지는 기본 스캔 대상이 아니므로, 전역 CSS에 한 줄을 추가해야 패키지가 쓰는 클래스가 생성됩니다.

```css
@import 'tailwindcss';
@import '@ranikun-labs/react-ui/source.css'; /* 이 한 줄 */
```

`source.css`는 `@source "./dist";` 하나뿐입니다. 스타일도, 토큰 정의도 들어 있지 않습니다.

### 3. 토큰은 제품이 정의

패키지가 쓰는 CSS 변수는 제품의 `globals.css`에 있어야 합니다. 현재 기준 구현은 `finance-harness-fe`의 `src/styles/globals.css`입니다.

- 반경: `--radius-badge`, `--radius-control`, `--radius-inset`, `--radius-card`, `--radius-sheet`
- 색: `--color-card`, `--color-card-foreground`, `--color-inset`, `--color-text-secondary`
- 타이포 역할: `@utility type-content-title`, `@utility type-supporting`

### 4. 사용

```tsx
import { Card, CardContent, CardHeader, CardTitle, cn } from '@ranikun-labs/react-ui';
```

## `cn`: tailwind-merge 확장

`cn`은 shadcn과 같은 `twMerge(clsx(...))`이지만, **Foundation 토큰 클래스를 등록한** tailwind-merge를 씁니다. 등록하지 않으면 tailwind-merge가 `rounded-card`를 모르는 클래스로 보고, 호출부의 `className` 덮어쓰기가 무시됩니다.

- **반경 그룹:** `rounded-badge|control|inset|card|sheet`가 서로, 그리고 기본 반경(`rounded-none`, `rounded-xl` …)과 충돌 해소됩니다.
- **타이포 역할 그룹:** `type-*` 9개를 한 그룹으로 묶습니다. 뒤에 온 역할이 이깁니다. 역할은 앞선 `text-sm`·`leading-5`·`font-bold`·`tracking-tight`를 지웁니다. 역할 **뒤에** 온 `font-semibold` 같은 보정은 남습니다.

```ts
cn('rounded-card', 'rounded-inset');            // 'rounded-inset'
cn('type-content-title', 'type-supporting');    // 'type-supporting'
cn('type-body', 'font-semibold');               // 'type-body font-semibold'
```

목록은 `src/lib/cn.ts`의 `FOUNDATION_RADII`와 `FOUNDATION_TYPE_ROLES`에 있고, 둘 다 export합니다. 제품의 `globals.css`와 같게 유지해야 합니다.

> 제품이 `type-*`라는 이름을 쓰는 이유도 같은 문제입니다. `text-*`로 두면 tailwind-merge가 색으로 취급해 `text-foreground`와 서로 지웁니다(`globals.css` 주석).

## 포함 내용 (S1)

| 대상 | 출처 |
|---|---|
| `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | `finance-harness-fe@2ae32e3:src/components/ui/card.tsx` 본문 그대로. `cn` import 경로만 바꿨습니다 |
| `cn` | 두 제품의 `src/lib/utils.ts`와 같은 구현에 Foundation 토큰 등록을 더했습니다 |

- 확인: Finance `2ae32e3`와 Carelog `9c3a028`의 `card.tsx`는 출처 주석 1줄을 빼면 본문이 **같습니다**.
- `card.test.tsx`도 두 제품이 같고, 그 시험을 그대로 가져왔습니다(시각·동작 회귀 가드).

**이번에 넣지 않은 것:** `section-header`, `info-row`, `select-chip`, `error-state`, `text-field`, `field-message`, `notice`. `Button`과 `Badge`는 제품별 수정본이 있어 동일 컴포넌트로 취급하지 않습니다.

## 패키지 이름

- 후보: **`@ranikun-labs/react-ui`** (Owner 확인, 2026-11-25). 최종 확정은 게시 승인 때입니다.
- 근거: GitHub Packages(npm)는 scope가 저장소 소유자 이름과 같아야 합니다. 소유자가 `ranikun-labs`이므로 개념명 `@ranikun/ui`는 그대로 쓸 수 없습니다.
- **검증 상태: NOT_VERIFIED.** 이 세션에서 GitHub 공식 문서 원문을 열지 못했습니다(네트워크 차단). 게시 승인 전에 원문으로 확인해야 합니다. 자세한 내용은 `PUBLISHING.md`를 보세요.

## 실제 설치 버전 (2026-11-25, `pnpm-lock.yaml` 기준)

제품(`finance-harness-fe@2ae32e3`, `carelog-fe@9c3a028`)의 lockfile과 같은 버전으로 맞췄습니다.

| 구분 | 버전 |
|---|---|
| Node / pnpm | 22.23.5 / 11.15.1 |
| react, react-dom | 19.2.8 (peer `^19.2.0`) |
| typescript | 6.0.3 |
| tailwind-merge, clsx, class-variance-authority | 3.6.0, 2.1.1, 0.7.1 |
| tsup (esbuild) | 8.5.1 (0.27.7) |
| vitest, jsdom | 4.1.10, 29.1.1 |
| @testing-library/react, /jest-dom | 16.3.2, 7.0.0 |
| @types/react, /react-dom | 19.2.17, 19.2.3 |
| 소비 fixture: tailwindcss, @tailwindcss/vite, vite, @vitejs/plugin-react | 4.3.3, 4.3.3, 8.1.5, 6.0.4 |

`tsup`은 제품에 없는 빌드 도구라 제품과 대조할 기준이 없습니다.

## 개발

```bash
pnpm --filter @ranikun-labs/react-ui build      # tsup: ESM + d.ts
pnpm --filter @ranikun-labs/react-ui typecheck
pnpm --filter @ranikun-labs/react-ui test       # vitest
pnpm verify:consumer                            # 최소 소비 프로젝트 빌드
```

- 소비 실증은 `fixtures/consumer/`에 있습니다. Vite + Tailwind v4로 실제 설치·렌더·빌드를 확인합니다.
- `tsconfig.json`의 `ignoreDeprecations: "6.0"`은 tsup의 d.ts 작업이 `baseUrl`을 주입하는데 TypeScript 6이 이를 deprecated로 막기 때문입니다(TS5101). tsup이 고치면 지웁니다.
- pnpm 11은 의존성 빌드 스크립트를 기본 차단합니다. 루트 `pnpm-workspace.yaml`의 `allowBuilds`에 `esbuild`(tsup의 번들러)를 열어 뒀습니다.
