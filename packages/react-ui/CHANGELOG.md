# Changelog

이 패키지의 버전은 Foundation 계약 버전(v1.0.0)과 다른 축입니다. 각 항목에 기준 Foundation 버전을 함께 적습니다.

## 0.4.0

- **기준 Foundation 버전:** v1.0.0
- **게시 여부와 날짜:** 이 파일에 적지 않습니다. 저장소의 `packages/react-ui/PUBLISHING.md`를 봅니다. 게시는 Owner 승인이 필요합니다.
- **목적:** 디자인 명세와 달랐던 컴포넌트 값 13건을 명세에 맞춥니다. export와 prop은 추가만 있고 삭제·이름 변경은 없습니다.

### 추가

- `Button` `variant`: `text-neutral`(글자 `text.secondary`), `danger-text`(글자 `status.danger.fg`). 화면의 "숨기기"·"취소 처리"처럼 낮은 강도로 두는 행동용입니다. 최종 확정은 확인 Dialog의 `destructive`로 합니다. 크기·여백은 `ghost`와 같습니다.
- `StatusNotice`·`StateView` `statusLabel?: string`: 스크린리더가 제목 앞에 읽는 상태 이름을 제품 i18n에서 넘깁니다. 넘기지 않으면 0.3.0과 같이 한국어(안내·완료·주의·오류)입니다. **다국어 제품은 꼭 넘겨야 합니다.** 빈 문자열이면 상태 이름을 읽지 않습니다. `StateView`는 `kind="error"`에서만 씁니다. 한국어 기본값은 앞으로 없앨 예정이며, 그때 CHANGELOG에 따로 알립니다.
- `Button` `primary`의 누른 모양: 누르는 동안 면이 `brand.deep`이 됩니다. 0.3.0에는 누른 모양이 없었습니다. `StateView`의 기본 행동(버튼·링크)과 `Dialog`의 확정 버튼(`destructive`가 아닐 때)도 같습니다.
  - 글자 대비는 Finance 라이트 7.55·다크 10.32, Carelog 라이트 7.43·다크 12.30입니다. 라이트는 더 진하게, 다크는 더 밝게 바뀝니다. 글자색·크기·높이는 그대로입니다.
  - 누르면 즉시 바뀌고, 떼면 `--motion-duration-short`에 걸쳐 돌아옵니다. 마우스·터치·Space에서 보이고 비활성·로딩 버튼은 바뀌지 않습니다.
  - `--color-brand-deep`을 Tailwind `@theme`에서 읽습니다. `subtle`의 글자색과 같은 조건이며 Finance·Carelog에는 이미 있습니다. 없으면 누른 색이 나타나지 않습니다.
  - `className`으로 `primary`의 면 색을 바꿔 쓰는 곳은 누를 때 `brand.deep`이 보입니다. `active:bg-*`를 함께 덮어씁니다.
- `StateView` `actionVariant?: 'primary' | 'subtle'`: 다음 행동의 강도. 기본값 `primary`라 기존 화면은 그대로입니다.

### 변경 (올리면 보이는 모습이 바뀝니다)

| 대상 | 0.3.0 | 0.4.0 |
|---|---|---|
| Button md, StateView 행동 글자 | Finance 15/24, Carelog 14/21 | Finance 16/24, Carelog 15/22 (굵기 600 유지). 버튼 폭이 조금 넓어집니다 |
| Button 높이, StateView 행동 높이 | 고정 높이. 긴 라벨이나 확대한 글자가 버튼 밖으로 넘침 | 최소 높이. 한 줄 라벨은 같은 높이이고, 줄이 늘면 버튼이 커집니다 |
| Input 글자 | Finance 15/24, Carelog 14/21 | 두 제품 모두 16/24 고정(iOS 입력 확대 방지). 높이·좌우 여백은 그대로 |
| 비활성 Button 글자(배경 있는 variant) | `text.disabled`. 면 위 대비 라이트 2.56, 다크 2.88 | `text.tertiary`. 라이트 4.93, 다크 5.21. 면은 `surface.control` 그대로 |
| 비활성 `ghost`·`text-neutral`·`danger-text` | `surface.control` 면 + `text.disabled` 글자 | 면 없음, 글자는 `text.disabled` 그대로. 카드 위 대비 라이트 3.04, 다크 3.61 |
| 비활성 Input | 전체를 50% 투명하게 흐림 | `surface.control` 면 + `text.tertiary` 글자, 투명도 없음. 안내 글자도 같은 색 |
| Input 라벨 간격 / 초점 테두리 간격 | 6px / 1px | 8px / 2px |
| Button `secondary` 면 | `--secondary` | `surface.control`. 공식 Theme CSS(`themes/`)에서는 색이 바뀝니다. 현재 Finance·Carelog의 `--secondary`는 이미 control 색이라 그대로입니다 |
| Dialog 면 | `surface.card` | `surface.overlay`. 라이트는 같은 색, 다크는 `#1a1d21` → `#22262b`(overlay 변수를 정의한 Theme) |
| 채운 Button hover | 불투명도 90%·80% | 밝기 90%. 글자 대비가 4.08~4.38까지 내려가던 조합이 모두 4.5 이상이 됩니다(최저 4.95) |
| Button `loading` | 폭이 24px 넓어짐, 스피너 16px | 폭 고정, 라벨은 계속 보임, 스피너 12px. 움직임 줄이기 설정에서 회전 멈춤 |
| StateView 제목-설명 간격 | 6px | 8px |
| CardHeader 제목-설명 간격 | 6px 고정 | `--layout-item-gap`을 읽고, 없으면 6px |
| CardHeader·CardContent·CardFooter 여백 | 20px 고정 | `--layout-card-padding`을 읽고, 없으면 20px |

넓은 화면(폭 640px 이상) Dialog에서 긴 확정 라벨이 취소 버튼을 창 밖으로 밀던 것을 고쳤습니다. 버튼이 둘이면 각각 절반까지, 하나면 창 폭까지만 넓어지고 라벨은 줄이 늘어납니다.

**짧은 라벨이 꺾일 때:** 좁은 가로 배치에서 긴 버튼 옆의 짧은 라벨이 두 줄로 꺾이면, 호출부에서 그 버튼에 `className="shrink-0"`을 줍니다.

Dialog 안 마지막 입력의 초점 테두리 아래쪽이 잘리던 것도 고쳤습니다(Dialog 높이는 그대로).

**높이를 className으로 줄이던 코드:** 이제 최소 높이라 `h-8`만으로는 작아지지 않습니다. `min-h-8`처럼 최소 높이를 덮어씁니다.

**로딩 중 클릭:** 0.3.0까지는 로딩 중 Button을 누르면 클릭이 뒤로 지나가 뒤의 카드·링크·삭제 버튼이나 바깥 클릭으로 닫는 창이 대신 반응했습니다. 이제 버튼이 클릭을 받아 거기서 끝냅니다.

- 마우스·터치와 Enter·Space 모두 부모의 `onClick`을 부르지 않고, form 제출과 링크 이동도 일어나지 않습니다.
- **로딩 중 클릭은 상위 요소의 클릭 집계에도 잡히지 않습니다.** 집계가 필요하면 캡처 단계(`onClickCapture`)에서 받습니다.
- **`document`에 건 클릭 리스너에도 전달되지 않습니다.** 바깥 클릭을 듣는 메뉴는 로딩 중 버튼을 눌러도 닫히지 않습니다. 필요하면 캡처 단계나 `pointerdown`으로 듣습니다.
- 마우스·터치로 누르면 버튼에 초점이 갑니다(0.3.0까지는 가지 않았습니다).
- 키보드로 갈 수 있는 것과 `aria-busy`, `aria-disabled`는 그대로이고, 커서를 올려도 모양이 바뀌지 않습니다.
- 부모가 `onKeyDown`으로 Enter·Space를 직접 처리하면 그 키 입력은 계속 전달됩니다.

**비활성 글자색:** 저장 중 잠긴 값처럼 확인해야 하는 글자를 읽을 수 있게 기존 `text.tertiary`를 씁니다. 새 토큰은 없고 토큰 값도 그대로입니다. 선택 칩은 계속 `text.disabled`입니다. 배경 없는 버튼 세 가지(`ghost`·`text-neutral`·`danger-text`)도 예외로 `text.disabled`를 쓰고 회색 면을 없앴습니다. 회색 면이 있으면 누를 수 있는 중립 버튼처럼 보입니다. 대비가 4.5보다 낮으므로 이유를 옆에 글로 적습니다. 로딩 중 버튼은 비활성이 아니므로 원래 색을 유지합니다.

- **중립(`secondary`) 버튼은 활성과 비활성의 면이 같아** 글자 진하기만 다릅니다. 왜 누를 수 없는지 옆에 글로 적습니다(`docs/02-foundation.md` §7).
- 비활성 Input은 값과 안내 글자의 색이 같으므로 라벨을 항상 보입니다.
- 제품의 `--color-text-tertiary`(또는 `--text-tertiary`)와 control 변수를 읽습니다. Finance·Carelog에는 이미 있습니다.

보이지 않는 변경: Button sm은 보이는 높이(36px)를 그대로 두고 **눌리는 높이만 44px**로 넓혔습니다(위아래 4px씩 투명 확장).

- 좌우로는 넓히지 않으므로 옆 버튼과 겹치지 않습니다.
- 세로로는 작은 버튼끼리 **8px 이상**, 다른 눌리는 요소와는 **4px 이상** 띄웁니다(줄바꿈된 버튼 묶음 포함). 더 좁으면 문서 순서와 관계없이 작은 버튼이 눌립니다. 작은 버튼끼리 겹친 곳만 문서에서 뒤에 있는 버튼이 눌립니다. 디자인 명세의 행동 사이 간격도 8입니다(`docs/02-foundation.md` §5 "주·보조 행동 사이", `docs/05-specs.md` §2 짝 버튼).
- 버튼에 `overflow-hidden`이나 `static`을 주면 확장이 동작하지 않습니다. `overflow`가 잘리는 부모 가장자리에 붙이면 잘린 만큼 눌리지 않습니다.

### 제품이 정의할 변수

**버전만 올리면 명세 값이 다 적용되지는 않습니다.** 두 제품의 `src/styles/globals.css`(origin/dev, Finance `0a731f8`, Carelog `26765da`)에 아래 변수가 없는 곳은 대체값으로 보입니다. 값은 `themes/theme.<제품>.<모드>.css` 기준입니다.

| 변수 | Finance 값 | Carelog 값 | 지금 제품에 있는가 | 정의하지 않으면 |
|---|---|---|---|---|
| `--layout-control-height` | 48px | 44px | 둘 다 없음 | 44px. Finance 버튼·입력이 48이 아니라 44로 보입니다 |
| `--size-control-small` | 36px | 36px(명세). 자체 계약을 유지하면 44px | 둘 다 없음 | 36px |
| `--layout-card-padding` | 20px | 16px | 둘 다 없음 | 20px. **Card는 0.3.0과 같습니다.** Carelog는 16이 아니라 20으로 보입니다 |
| `--layout-item-gap` | 8px | 8px | 둘 다 없음 | CardHeader 간격이 6px로 남습니다 |
| `--color-surface-overlay` | 라이트 `#ffffff`, 다크 `#22262b` | 라이트 `#ffffff`, 다크 `#22262b` | Carelog만 있음 | `--popover` → `--card`. Finance 다크 Dialog가 `#1a1d21`로 남습니다 |
| `--color-surface-control` | 라이트 `#e9ecef`, 다크 `#2a2f35` | 라이트 `#e9ecef`, 다크 `#2a2f35` | 이름은 `--control`로 둘 다 있고 값이 같음 | `--control`을 읽어 결과가 같습니다. 추가하지 않아도 됩니다 |
| `--size-touch-min` | 44px | 44px | 둘 다 없음 | 44px. 추가하지 않아도 됩니다 |

`--motion-duration-short`와 상태색 변수는 아래 0.3.0 표를 봅니다.

- **`--size-control-small`은 제품이 정합니다.** 명세의 보이는 높이는 36px이지만, Carelog에는 작은 버튼의 보이는 높이를 44px로 쓰는 자체 계약이 있습니다. 그 계약을 유지하려면 제품이 `--size-control-small: 44px`을 정의합니다. 이때 투명 확장은 생기지 않습니다. 아래 0.3.0 표의 Carelog 36px는 명세 값입니다.
- `text-neutral`은 제품 `@theme`의 `--color-text-secondary`가 있어야 하고, 투명 버튼(`ghost`·`text-neutral`·`danger-text`)의 hover는 `--color-accent`가 있어야 보입니다. Finance·Carelog에는 이미 있습니다.
- `danger-text`는 `--color-status-danger-fg`가 없으면 `--destructive`를 씁니다. 제품의 `--destructive`가 카드 면 위에서 글자 대비 4.5 이상인지 확인합니다.

### Migration (제품이 올릴 때 할 일)

- **설치:** 아래 0.3.0의 업그레이드 절차를 `0.4.0` 정확 버전으로 따릅니다. 0.3.0을 건너뛴 제품은 0.3.0 Migration도 함께 확인합니다.
- **설치 버전을 고정해 검사하는 제품:** 패키지 버전만 올리면 제품 자체 검사가 실패할 수 있습니다. `package.json`·lockfile과 같은 변경에서 다음을 함께 고칩니다.
  1. 버전 잠금 파일(예: `design-foundation.lock.json`)의 `packageVersion`을 새 버전으로 바꿉니다.
  2. 패키지를 다시 내보내는 파일(예: `card.tsx`) 첫 줄의 출처 버전을 같은 값으로 고칩니다.
  3. 그 파일의 해시를 다시 계산해 잠금 파일의 `localSha256`에 반영합니다.
- **Card의 클래스 이름을 검사하는 제품 테스트:** `CardHeader`·`CardContent`·`CardFooter`에 `p-5`나 `gap-1.5`가 있는지 직접 검사하면 0.4.0에서 실패합니다(제품 한 곳에서 테스트 1개 안의 검사 3줄). 위 표의 여백·간격 변경 때문이며, 0.1.0~0.3.0의 Card 코드는 서로 같아 어느 버전에서 올려도 같습니다. 새 클래스 이름으로 바꿔 적지 말고, 사용자에게 보이는 결과(글자, 화면 비교)나 역할(role)로 검사합니다.
- **`:root`와 다크 블록의 변수 이름이 같은지 검사하는 제품:** 모드와 무관한 `--layout-control-height`, `--layout-card-padding`, `--layout-item-gap`, `--size-control-small`, `--motion-duration-short`는 그 검사의 구조 토큰 허용 목록에 넣습니다. 상태색(`--color-status-*`)과 면 색(`--color-surface-*`)은 모드마다 값이 다르므로 허용 목록에 넣지 말고 다크 블록에도 정의합니다.
- **확인할 화면:** 글자가 긴 버튼의 줄바꿈(320px 폭), 세로로 가까이 놓인 작은 버튼, 다크 모드 Dialog, 입력 폼 세로 길이.
- **되돌리는 법:** `package.json`과 lockfile을 이전 정확 버전으로 되돌립니다. `text-neutral`·`danger-text`·`actionVariant`를 쓴 코드와, 위에서 고친 잠금 파일·출처 버전·해시·허용 목록도 함께 되돌립니다. 새로 추가한 `--layout-card-padding`·`--layout-item-gap`은 0.3.0이 읽지 않으므로 남겨도 영향이 없습니다.

### 이번에 넣지 않은 것

명세에 값이 없거나 제품 결정이 필요한 항목입니다: `primary`가 아닌 버튼의 눌림(pressed) 색, 텍스트 버튼의 글자색·좌우 여백, md 좌우 여백, 아이콘 자리, 입력 좌우 여백, Dialog 3택과 버튼 최소 폭, 저장 충돌 상태색.

## 0.3.0 (private 게시 2026-12-22)

- **상태:** 2026-12-22 private GitHub Packages에 게시되었습니다 [게시 run 50978969771, 원본 main `2492a59`, Actions 실행 결과 success]. 다음 게시(버전 올림)와 가시성 변경은 Owner Gate입니다.

### 추가

- `StateView`(타입 `StateViewProps`, `StateViewAction`, `StateViewLinkAction`, `StateViewLinkRenderProps`): 로딩·빈 화면·오류를 "현재 상태 + 설명 + 다음 행동 1개" 한 형식으로 보여주는 Pattern 후보. `kind`, `title`은 필수이고 문구는 제품이 넘깁니다. 행동은 `action`(항상 primary 1개)과 `secondaryAction`(ghost)이며 loading에서는 그리지 않습니다. loading은 `role="status"`·`aria-live="polite"`(`aria-busy`는 쓰지 않으며, 필요하면 제품의 내용 컨테이너에 둡니다), error는 `role="alert"`(포커스를 옮기지 않음)이며 스피너는 reduced motion에서 멈춥니다.
- `StateView` 행동이 **같은 앱의 링크**도 될 수 있습니다: `{ label, href: '/경로' }`. 기본은 `<a href>`이고, 제품 라우터 링크를 쓰려면 `render={(props) => <Link {...props} to={props.href} />}`로 넘깁니다. `render`는 `href`, `className`, `children`, `data-slot`을 받으며 aria-label·data-*는 제품이 render 안에서 붙입니다. 패키지는 라우터에 의존하지 않습니다.
  - `href`는 `/`로 시작하는 같은 앱 경로만 허용합니다(쿼리·해시 허용). `//`, 역슬래시, 공백·제어·비가시 문자, 스킴(`javascript:`, `https:` 등), 빈 문자열, 문자열이 아닌 값은 거부합니다.
  - 유효하지 않은 행동(href도 onClick도 올바르지 않은 경우 포함)은 그리지 않고 `console.error`로 필드 이름만 알립니다. 실제 출력은 `action 에 href 또는 onClick이 없어 …`(`secondaryAction`도 같은 형식), href 오류는 `action.href 가 같은 앱 경로(/ 로 시작)가 아니어서 …`(`secondaryAction.href`)입니다. 값은 출력하지 않으며 화면은 throw로 깨지지 않습니다.
  - 타입 수준에서는 `onClick`과 `href` 동시 사용, 외부 URL을 거부합니다. `//`로 시작하는 값은 `/${string}` 타입을 통과하므로 런타임에서만 거부됩니다.
  - target, 새 탭, download, 외부 링크 옵션은 없습니다.
- 링크는 Button md와 같은 높이·패딩·글자·focus-visible 스타일을 씁니다(내부 공유 클래스 `buttonClassName`, 공개 API 아님).

### 변경

- `Button`, `Input`, `Badge`, `StatusNotice`, `StateView`의 Theme CSS 변수 참조에 **대체값**을 추가했습니다. 제품 Theme이 변수를 정의하면 결과는 0.2.0과 같습니다(대체값은 변수가 없을 때만 쓰입니다).
  - `--layout-control-height` → 대체 `44px`, `--size-control-small` → 대체 `36px`, `--motion-duration-short` → 대체 `120ms`
  - `--color-status-*-fg/bg` → 대체는 제품 기존 변수(`--destructive`, `--color-danger-bg`, `--color-success-bg` 등). 근사치이며 Theme이 정의하면 쓰이지 않습니다.
- `packages/react-ui/src`의 Tailwind 클래스 문자열은 그대로 `dist`에 들어가 제품 Tailwind v4 스캔(`source.css`)에 잡힙니다(빌드 결과에서 확인).

### Migration (제품이 올릴 때 할 일)

- **대체값이 실제로 바꾸는 것 (검수 실측, 변수 미정의 상태, Tailwind 4.3.3, Chrome):**
  - Button md: Finance 24px → 44px, Carelog 21px → 44px. 제품 기준 높이는 Finance 48px, Carelog 44px이다.
  - Button sm: Finance 20px → 36px, Carelog 19px → 36px.
  - Input: Finance 26px → 44px, Carelog 23px → 44px.
  - Badge·StatusNotice: 배경이 투명하고 글자색은 상속되던 상태에서, 상태색(`--color-status-*`의 대체 변수)이 적용된다.
  - 즉 변수를 정의하지 않으면 Button·Input은 현재보다 커지고, Badge·StatusNotice 색이 나타난다. "Finance 48px 대비 4px 작다"는 제품 기준 높이 48px과 대체값 44px을 비교한 값일 뿐, 0.2.0 대비 축소를 뜻하지 않는다.
- **정의해야 할 변수** (대체값 없이 쓰면 제품 기준 값이 보장되지 않습니다):

| 변수 | Carelog 값 | Finance 값 | 현재 제품 상태(origin/dev, 읽기 확인) |
|---|---|---|---|
| `--layout-control-height` | 44px | 48px | 이름 없음. 두 제품 모두 `:root`에 `--control-h`(Carelog 44px, Finance 48px)를 정의 |
| `--size-control-small` | 36px | 36px | 두 제품 모두 없음 |
| `--motion-duration-short` | 120ms | 120ms | Finance에만 있음, Carelog에는 없음 |
| `--color-status-danger-fg` | `#c42336`(light) | `#c42336`(light) | 두 제품 모두 없음 → 대체 `--destructive` |
| `--color-status-{danger,info,success,warning,neutral}-{fg,bg}` | theme 파일 값 | theme 파일 값 | 두 제품 모두 `status-*` 이름 없음(`--color-danger-bg` 등 다른 이름). 대체값 사용 |

- **`--layout-control-height` 연결 방법 (제안):** 제품 `globals.css`의 `:root`에 `--layout-control-height: var(--control-h);` 한 줄을 추가한다. 두 제품 모두 `:root`에 `--control-h`를 이미 정의하므로 제품 값(Carelog 44px, Finance 48px)이 그대로 유지된다. 이 방법은 제품 globals.css에서 `--control-h` 존재를 직접 확인한 뒤에만 쓴다(확인 시점: origin/dev).
- **0.1.0 → 0.3.0:** 0.1.0은 Card만 있으므로 StateView·Button 변경과 무관합니다. 아래 업그레이드 절차를 따르고, 위 변수를 제품 Theme에 정의한 뒤 시각 회귀를 확인합니다. Card 본문은 0.1.0과 같습니다.
- **0.2.0 → 0.3.0:** 0.2.0 사용처는 Button·Input 높이와 Badge·StatusNotice 색이 대체값으로 바뀌는지 확인합니다. 위 표의 변수를 모두 정의하면(`--layout-control-height`(위 연결 방법), `--size-control-small`, `--motion-duration-short`, 상태색 변수 포함) 0.2.0과 같습니다. 정의하지 않으면 위 실측 차이가 나타납니다.
- **업그레이드 절차 (버전 올림 공통):**
  1. 제품 `package.json`의 `@ranikun-labs/react-ui`를 `0.3.0` 정확 버전으로 고정한다(`^` 없음).
  2. `pnpm-workspace.yaml`의 `minimumReleaseAgeExclude` 목록에 `- '@ranikun-labs/react-ui@0.3.0'`을 추가하고, 이전 버전 항목은 필요 없으면 뺀다.
  3. `pnpm install`로 lockfile을 갱신하고, lockfile diff에 `@ranikun-labs/react-ui@0.3.0` integrity가 들어갔는지 확인한다.
  4. 위 변수 정의 후 시각 회귀(Button·Input 높이, Badge·StatusNotice 색)를 확인한다.
- **theme-bridge.css를 쓰지 않는 제품:** `--color-*`와 `type-*` 유틸리티를 제품 `@theme`/`@utility`에서 직접 정의해야 합니다. 현재 두 제품은 `type-page-title` ~ `type-meta`, `type-label` 등 `@utility`를 자체로 정의합니다(Carelog는 추가로 `summary-clamp`, `agenda-row-stack`). `bg-primary`, `text-foreground`, `rounded-control`, `bg-control`, `text-text-disabled`, `border-text-secondary`, `bg-brand-subtle`, `text-brand-deep` 등은 제품 `@theme inline`에 해당 토큰이 있어야 합니다. 빠지면 해당 클래스는 아무 스타일도 내지 않습니다(대체값으로 막을 수 없는 유틸 누락).
- **되돌리는 법:** 핀·lockfile·새 export(`StateView` 등)를 쓴 제품 코드를 함께 되돌립니다. 즉 제품 `package.json`을 `0.2.0`(또는 `0.1.0`) 정확 버전으로 낮추고 lockfile을 다시 만들며, `StateView`를 import한 코드는 제거하거나 0.2.0 이전 구성으로 되돌립니다. `pnpm-workspace.yaml`의 `minimumReleaseAgeExclude` 항목도 함께 되돌립니다. 레지스트리 보존: 이 저장소 정책은 게시된 버전을 삭제하지 않는 것입니다. 0.3.0은 게시 run 50978969771의 사후 검사에서 존재와 integrity가 확인됐습니다. 이 정정 작업에서 레지스트리를 다시 조회하지는 않았습니다(NOT_RUN).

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
- **상태:** run 46340720045에서 게시되었고, 게시 직후 존재는 같은 run의 사후 검사로 확인됐습니다. 현재 가시성만 Packages API 403으로 확인하지 못했습니다(UNKNOWN). 게시 절차는 [`PUBLISHING.md`](PUBLISHING.md)에 있습니다.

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
