# @ranikun-labs/react-ui

Ranikun Labs 제품이 함께 쓰는 **React UI 구현체**입니다. Design Foundation v1.0.0의 디자인 계약을 코드로 옮긴 것이고, 계약 정본은 이 저장소 루트(`tokens/`, `docs/`)입니다.

- **현재 게시 버전 0.4.0 (private GitHub Packages 게시됨, 2026-12-22, 게시 run 51093545063). 0.4.0 변경: 디자인 명세와 달랐던 값 13건 수정.** `Card`, `Button`, `Input`, `Badge`, `StatusNotice`, `Dialog`, `StateView`, `cn`과 `theme-bridge.css`가 들어 있습니다. 제품별로 쓰는 버전은 [`products.md`](../../products.md)에 있습니다.
- `StateView`(로딩·빈 화면·오류 Pattern, 같은 앱 링크 행동 포함)는 0.3.0에 들어 있습니다. 다음 게시(버전 올림)와 가시성 변경은 Owner Gate입니다. 자세한 내용은 `CHANGELOG.md`.
- **이 폴더의 소스는 게시된 0.4.0과 같은 버전입니다.** 0.4.0에서 바뀌는 모습은 `CHANGELOG.md`에 있습니다.
- 페이지 안 짧은 알림은 `StatusNotice`, 영역 전체를 대신하는 상태 화면은 `StateView`를 씁니다.
- **게시 상태:** 0.4.0은 2026-12-22 게시되었습니다 [게시 run 51093545063, 원본 main `6b8ce363`, conclusion success]. 0.1.0은 2026-11-30 run 46340720045에서 게시되었습니다. 0.3.0은 2026-12-22 게시되었고, 게시 직후 존재는 같은 run의 사후 검사로 확인됐습니다 [게시 run 50978969771, conclusion success]. 현재 가시성만 Packages API 403이라 확인하지 못했습니다(UNKNOWN). 0.2.0은 2026-12-21 게시되었습니다 [Owner 제공, 레지스트리 GET 200 기록, 게시 run ID 미기록]. 다음 게시(버전 올림)와 가시성 변경은 Owner Gate입니다. 게시 준비 사항은 [`PUBLISHING.md`](PUBLISHING.md)에 있습니다.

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

**ESM 전용입니다.** `exports`에 `require` 조건이 없고 최상위 `main`·`types`도 없습니다. TypeScript `moduleResolution`은 `bundler` 또는 `nodenext`여야 합니다. 두 제품은 모두 `bundler`라 그대로 쓸 수 있습니다. `node10` 해석이나 CommonJS `require`로는 쓸 수 없습니다.

### 2. CSS 한 줄 추가 (Tailwind v4)

Tailwind v4는 소스 파일을 스캔해 클래스를 생성합니다. `node_modules` 안의 패키지는 자동 스캔 대상이 아니므로, 전역 CSS에 한 줄을 추가해 패키지 결과물을 스캔 대상에 넣습니다.

- `@tailwindcss/vite`는 번들의 모듈 그래프에서도 클래스를 찾기 때문에, Vite **빌드**에서는 이 한 줄 없이도 패키지 클래스가 생기는 경우가 있습니다(PR #4 독립 검수에서 확인).
- 그래도 이 한 줄을 넣으세요. PostCSS·CLI 같은 Vite 밖의 빌드에서 클래스 생성을 보장하는 것은 이 한 줄이고, 효과는 `check-source.mjs`가 Vite 없이 검증합니다(아래 "검증"). Vite 개발 서버에서의 동작은 확인하지 않았습니다(NOT_RUN).

```css
@import 'tailwindcss';
@import '@ranikun-labs/react-ui/source.css'; /* 이 한 줄 */
```

`source.css`는 `@source "./dist/*.js";` 하나뿐입니다. 스타일도, 토큰 정의도 들어 있지 않습니다. `.js`만 스캔하므로 `index.d.ts` 주석에 나오는 클래스 이름은 생성되지 않습니다.

### 3. 토큰은 제품이 정의

패키지가 쓰는 CSS 변수는 제품의 `globals.css`에 있어야 합니다. 현재 기준 구현은 `finance-harness-fe`의 `src/styles/globals.css`입니다.

- 반경: `--radius-badge`, `--radius-control`, `--radius-inset`, `--radius-card`, `--radius-sheet`
- 색: `--color-card`, `--color-card-foreground`, `--color-inset`, `--color-text-secondary`
- 타이포 역할: `@utility type-content-title`, `@utility type-supporting`
- 카드 여백(선택, 0.4.0부터): `--layout-card-padding`(없으면 20px), 카드 제목-설명 간격 `--layout-item-gap`(없으면 6px)
- 전체 변수와 대체값은 `CHANGELOG.md`의 0.3.0·0.4.0 표를 봅니다.

### 4. 사용

```tsx
import { Card, CardContent, CardHeader, CardTitle, cn } from '@ranikun-labs/react-ui';
```

- **다국어 화면은 `statusLabel`을 꼭 넘깁니다.** `StatusNotice`와 오류 `StateView`는 제목 앞에 스크린리더용 상태 이름을 붙이는데, **기본값이 한국어**(안내·완료·주의·오류)입니다. 넘기지 않으면 영어 화면에서 "오류: The lookup failed"로 읽힙니다. 한국어 기본값은 앞으로 없앨 예정입니다.

  ```tsx
  <StateView kind="error" title={t('lookup.failed')} statusLabel={t('status.error')} />
  <StatusNotice tone="success" title={t('saved')} statusLabel={t('status.done')} />
  ```

  뒤에 `: `가 붙으므로 기호 없이 넘깁니다. 제목이 상태를 이미 말하면 `statusLabel=""`로 뺄 수 있습니다.
- 작은 버튼(`size="sm"`)은 보이는 높이 36px보다 위아래 4px씩 넓게 눌립니다. 세로로 작은 버튼끼리는 8px 이상(명세의 행동 사이 간격, `docs/02-foundation.md` §5), 다른 눌리는 요소와는 4px 이상 띄웁니다. 더 좁으면 문서 순서와 관계없이 작은 버튼이 눌립니다. 작은 버튼끼리 겹친 곳만 뒤 버튼이 눌립니다.
- 좁은 가로 배치에서 짧은 라벨이 꺾이면 호출부에서 그 버튼에 `className="shrink-0"`을 줍니다.

## `cn`: tailwind-merge 확장

`cn`은 shadcn과 같은 `twMerge(clsx(...))`이지만, **Foundation 토큰 클래스를 등록한** tailwind-merge를 씁니다. 등록하지 않으면 tailwind-merge가 `rounded-card`를 모르는 클래스로 보고, 호출부의 `className` 덮어쓰기가 무시됩니다.

- **반경 그룹:** `rounded-badge|control|inset|card|sheet`가 서로, 그리고 기본 반경(`rounded-none`, `rounded-xl` …)과 충돌 해소됩니다.
- **타이포 역할 그룹:** `type-*` 9개는 서로 대체합니다(뒤에 온 역할이 이김). 역할은 앞선 `text-sm`·`leading-5`·`font-bold`를 지웁니다.
  - `letter-spacing`을 정의하는 역할은 `page-title`, `section-title`, `key-value` 3개뿐입니다(두 제품 `globals.css` 동일). 이 3개만 앞선 `tracking-*`을 지웁니다. 나머지 6개는 자간을 정하지 않으므로 앞선 `tracking-*`을 남깁니다.
  - 역할 **뒤에** 온 `font-semibold`·`tracking-*` 같은 보정은 남습니다. 색(`text-*`)과 글꼴(`font-sans`)은 역할이 지우지 않습니다.
  - variant가 다르면 서로 지우지 않습니다(`type-body md:type-meta`).

```ts
cn('rounded-card', 'rounded-inset');            // 'rounded-inset'
cn('type-content-title', 'type-supporting');    // 'type-supporting'
cn('type-body', 'font-semibold');               // 'type-body font-semibold'
cn('tracking-tight', 'type-body');              // 'tracking-tight type-body'
cn('tracking-tight', 'type-page-title');        // 'type-page-title'
```

목록은 `src/lib/cn.ts`의 `FOUNDATION_RADII`, `FOUNDATION_TYPE_ROLES`(= `FOUNDATION_TRACKED_TYPE_ROLES` + `FOUNDATION_UNTRACKED_TYPE_ROLES`)에 있고 모두 export합니다. 제품의 `globals.css`와 같게 유지해야 합니다.

> 제품이 `type-*`라는 이름을 쓰는 이유도 같은 문제입니다. `text-*`로 두면 tailwind-merge가 색으로 취급해 `text-foreground`와 서로 지웁니다(`globals.css` 주석).

## 포함 내용 (0.1.0 Card·cn 출처. 0.2.0 추가분은 CHANGELOG 참조)

| 대상 | 출처 |
|---|---|
| `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | `finance-harness-fe@2ae32e3:src/components/ui/card.tsx` 본문 그대로. `cn` import 경로만 바꿨습니다. 0.4.0부터 Header·Content·Footer 여백은 `--layout-card-padding`(없으면 20px)을 읽습니다 |
| `cn` | 두 제품의 `src/lib/utils.ts`와 같은 구현에 Foundation 토큰 등록을 더했습니다 |

- 확인: Finance `2ae32e3`와 Carelog `9c3a028`의 `card.tsx`는 출처 주석 1줄을 빼면 본문이 **같습니다**.
- `card.test.tsx`도 두 제품이 같고, 그 시험을 그대로 가져왔습니다(시각·동작 회귀 가드).

**아직 넣지 않은 것:** `section-header`, `info-row`, `select-chip`, `error-state`, `text-field`, `field-message`, `notice`. 실제 제품 적용에서 필요성이 확인될 때만 추가합니다.

**`class-variance-authority`는 의존성에 없습니다.** `Button`·`Badge`도 CVA 없이 구현되어 있습니다.

## 번들 크기 (tree shaking)

esbuild로 직접 측정했습니다(react·clsx·tailwind-merge는 external).

| import | 결과 |
|---|---|
| `cn`만 | Card 계열 6개 모두 빠짐(`data-slot` 0건) |
| `Card`만 | `Card`만 남고 `CardHeader`~`CardFooter`는 빠짐 |

- 컴포넌트 단위로 빠집니다. `sideEffects`가 CSS만 표시하기 때문입니다.
- 토큰 목록(`FOUNDATION_RADII`, `FOUNDATION_*_TYPE_ROLES`)은 **`cn`을 쓰면 항상 포함됩니다.** 모듈 최상위의 `extendTailwindMerge`가 이 목록을 쓰고, 모든 컴포넌트가 `cn`을 쓰기 때문입니다.

## 패키지 이름

- **확정: `@ranikun-labs/react-ui`** (Owner 확정, 2026-11-25).
- 근거: GitHub Packages(npm)는 패키지 scope가 저장소 소유자(조직) 이름이어야 합니다. 소유자가 `ranikun-labs`이므로 개념명 `@ranikun/ui`는 쓸 수 없습니다.
- 확인 출처: GitHub 공식 문서 "Working with the npm registry"(`docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry`)를 메인 Orchestrator 세션이 확인했습니다. **이 Writer 세션은 원문을 직접 열지 못했습니다**(네트워크에서 `docs.github.com` 미해석). 자세한 내용은 [`PUBLISHING.md`](PUBLISHING.md).

## 실제 설치 버전 (2026-11-25, `pnpm-lock.yaml` 기준)

제품(`finance-harness-fe@2ae32e3`, `carelog-fe@9c3a028`)의 lockfile과 같은 버전으로 맞췄습니다.

| 구분 | 버전 |
|---|---|
| Node / pnpm | 22.23.5 / 11.15.1 |
| react, react-dom | 19.2.8 (peer `^19.2.0`) |
| typescript | 6.0.3 |
| tailwind-merge, clsx | 3.6.0, 2.1.1 |
| tsup (esbuild) | 8.5.1 (0.27.7) |
| vitest, jsdom | 4.1.10, 29.1.1 |
| @testing-library/react, /jest-dom | 16.3.2, 7.0.0 |
| @types/react, /react-dom | 19.2.17, 19.2.3 |
| 소비 fixture: tailwindcss, @tailwindcss/vite, vite, @vitejs/plugin-react | 4.3.3, 4.3.3, 8.1.5, 6.0.4 |
| 소비 fixture: @types/node | 22.20.1 |

`tsup`은 제품에 없는 빌드 도구라 제품과 대조할 기준이 없습니다.

- `react-ui-consumer-react-next` fixture만 React·react-dom **19.3.1**을 씁니다(불일치 회귀 시험용). 그래서 workspace 전체의 `pnpm why react`는 19.2.8과 19.3.1 두 버전을 보여 줍니다. 각 프로젝트 안에서는 한 벌입니다.
- 패키지의 선언은 범위입니다: `clsx ^2.1.1`, `tailwind-merge ^3.6.0`, peer `react`·`react-dom`·`@types/react` `^19.2.0`(`@types/react`는 선택). 제품이 같은 범위를 쓰므로 중복 설치 없이 제품 쪽 버전으로 모입니다. 위 표는 이 저장소 lockfile이 실제로 고른 버전입니다.

## 개발과 검증

```bash
pnpm build                    # tsup: ESM + d.ts
pnpm typecheck
pnpm test                     # 단위 시험(vitest)
pnpm verify:consumer          # workspace 소비자: 타입검사·시험·빌드·번들 검사·source.css 검사
pnpm verify:react-mismatch    # 앱 React ≠ 패키지 devDependency React일 때 한 벌인지
pnpm verify:bundle-check      # 번들 React 복사본 세기 시험(음성 시험 포함) + 소비자 번들 검사
pnpm verify:pack              # pnpm pack tarball을 저장소 밖 프로젝트에 설치해 검증
node scripts/react-ui-computed-style.mjs   # 빌드 뒤 Chromium 실제 적용값 검사(전역 playwright 필요, CI에는 없음)
node scripts/react-ui-loading-click.mjs     # 빌드 뒤 로딩 중 클릭이 다른 요소를 실행하지 않는지 검사(조건은 위와 같음)
pnpm verify:manifest          # v1.0.0 원본 무결성(sha256sum -c MANIFEST.sha256)
```

같은 단계가 CI에서 돕니다(아래 "CI").

- `prepack`이 `tsup`을 실행합니다. 빌드를 잊고 pack·publish해도 `dist/`가 비지 않습니다.
- `tsconfig.json`의 `ignoreDeprecations: "6.0"`은 tsup의 d.ts 작업이 `baseUrl`을 주입하는데 TypeScript 6이 이를 deprecated로 막기 때문입니다(TS5101). tsup이 고치면 지웁니다.
- pnpm 11은 의존성 빌드 스크립트를 기본 차단합니다. 루트 `pnpm-workspace.yaml`의 `allowBuilds`에 `esbuild`(tsup의 번들러)를 열어 뒀습니다.

### 소비자 fixture

| 위치 | 앱 React | 하는 일 |
|---|---|---|
| `fixtures/react-ui-consumer/` | 19.2.8 (제품과 같음) | 실제 앱처럼 설치·렌더·SSR·빌드하고 번들을 검사합니다. pack 검증도 이 소스를 씁니다 |
| `fixtures/react-ui-consumer-react-next/` | 19.3.1 (일부러 다름) | 패키지가 **자기 devDependency React가 아니라 앱 React**를 쓰는지 확인하는 회귀 시험입니다 |

fixture는 패키지 폴더 밖(`fixtures/`)에 있습니다. 패키지 폴더 안에 두면 fixture가 패키지의 devDependency(`tsup` 등)까지 해석해, 의존성 선언 누락을 가릴 수 있기 때문입니다.

### React 한 벌 보장 (근본 원인과 대책)

- **원인.** workspace에서 패키지를 링크로 설치하면, 패키지의 `import 'react/jsx-runtime'`이 패키지 **자기 위치**(`packages/react-ui/node_modules`, 즉 devDependency의 React)에서 해석됩니다.
  - 버전이 같으면 pnpm store의 같은 경로로 모여 우연히 한 벌이 됩니다.
  - 버전이 다르면 React가 두 벌 번들되고, 패키지 쪽 Hook이 `Invalid hook call`로 실패합니다(앱 19.3.1로 재현).
- **대책.** 소비 fixture가 패키지를 pnpm `dependenciesMeta.injected`로 설치합니다. 버전이 다르면 pnpm이 패키지 복사본을 만들고 peer(`react`)를 **소비자의 React**로 연결합니다. 이 점(peer 해석)은 게시본 설치와 같습니다.
  - 버전이 같으면 pnpm 기본값(`dedupeInjectedDeps`)에 따라 복사본 없이 링크를 씁니다. 그래서 `react-ui-consumer`(19.2.8)는 링크 경로를 검사하고, injected 복사본 경로는 `react-ui-consumer-react-next`(19.3.1)가 검사합니다.
  - 루트 `syncInjectedDepsAfterScripts: [build]`는 **pnpm으로 `build` 스크립트를 실행할 때만**(`pnpm build`, `pnpm --filter @ranikun-labs/react-ui build`) 복사본을 다시 맞춥니다. `tsup`을 직접 실행하거나 watch 모드로 돌리면 복사본이 낡은 채로 남습니다.
  - 버전 숫자 맞추기, 전역 overrides, Vite `resolve.dedupe` 같은 강제 dedupe는 쓰지 않았습니다. 원인을 가리기 때문입니다.
- **검증.**
  - ① 패키지 위치와 앱 위치에서 resolve한 `react`·`react-dom`·`react/jsx-runtime` 실경로 비교
  - ② 패키지 쪽 React로 호출한 `useContext`가 앱 Context 값을 읽는지
  - ③ `renderToString` SSR(동작 확인용. 중복 검출 시험은 아님)
  - ④ 빌드 번들의 모듈 목록에서 `react`·`react-dom`이 각각 한 벌인지, 패키지 `dist`에 React 구현이 없는지(`fixtures/react-ui-consumer/scripts/check-bundle.mjs`). 복사본은 버전이 아니라 번들 모듈 id가 가리키는 패키지 루트 경로로 셉니다. 같은 버전이라도 경로가 다르면 두 벌로 셉니다(`react-copies.mjs`). 실제 빌드 검증은 Vite 8·pnpm·기본 resolve 설정 기준입니다. npm·yarn·Rollup 기반 Vite의 id 형태는 합성 id 시험(`react-copies.test.mjs`)으로만 확인했습니다(`pnpm verify:bundle-check`).
  - ⑤ `source.css`의 효과(`fixtures/react-ui-consumer/scripts/check-source.mjs`): Tailwind CLI로 자동 소스 탐지를 끈 채(`source(none)`) CSS를 컴파일합니다. `source.css`를 import하면 패키지 클래스 8개가 모두 생성되고, import하지 않으면 0개여야 합니다(음성 대조). `index.d.ts` 주석에만 있는 클래스(`rounded-none` 등)는 생성되지 않아야 합니다. `@source`를 `./dist`로 넓히거나 지우면 실패하는 것을 확인했습니다.
  - Vite 빌드 CSS로 클래스 생성을 확인하지 않는 이유: `@tailwindcss/vite`가 모듈 그래프에서도 클래스를 찾아, `source.css` 없이도 통과하기 때문입니다.
  - `react-ui-consumer-react-next`에서 injected를 지우면 ①②가 실패하는 것을 확인했습니다. 이 fixture는 "앱 React와 패키지 devDependency React가 서로 다르다"는 전제도 시험하므로, 두 버전이 우연히 같아져도 조용히 무력해지지 않습니다.

### pack 검증 (게시본과 같은 설치 경로)

`pnpm verify:pack`(`scripts/verify-pack.mjs`)이 다음을 자동으로 합니다.

1. `pnpm pack`으로 tarball을 만듭니다.
2. OS 임시 폴더(저장소 밖)에 React 버전별 빈 소비 프로젝트를 만들고, `fixtures/react-ui-consumer`의 소스·시험·검사 스크립트를 복사합니다. tarball은 `file:`로 설치합니다.
3. 타입검사·시험·빌드·번들 검사·`source.css` 검사를 실행합니다.

- 기본 React 버전은 19.2.8과 19.3.1입니다(`VERIFY_PACK_REACT=…`로 변경). `VERIFY_PACK_KEEP=1`이면 임시 폴더를 남깁니다.
- 임시 프로젝트에는 lockfile이 없어 전이 의존성은 실행 시점의 최신으로 설치됩니다. 직접 의존성은 정확한 버전으로 고정합니다.

### CI

| 워크플로 | 언제 | 무엇 |
|---|---|---|
| `.github/workflows/manifest-integrity.yml` | 모든 PR, main push (경로 필터 없음) | `sha256sum -c MANIFEST.sha256` |
| `.github/workflows/react-ui.yml` | `packages/**`, `fixtures/**`, `scripts/**`, 루트 `package.json`·`pnpm-lock.yaml`·`pnpm-workspace.yaml`, 워크플로 자신이 바뀔 때 | 고정 lockfile 설치 → typecheck → test → `verify:consumer` → `verify:bundle-check` → `verify:react-mismatch` → `verify:pack` |

react-product-foundation의 PR 검증 패턴을 따릅니다. 외부 Action은 커밋 SHA로 고정(태그는 주석), `permissions: contents: read`, `persist-credentials: false`, secret·배포·publish 없음, `pull_request_target` 미사용, `concurrency` 취소, `timeout-minutes`.
