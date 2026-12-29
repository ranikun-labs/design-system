# Theme CSS 계약 (Phase 2) — 설명 문서, 정본은 `tokens/*.json`

상태: **방향 승인만**(Owner 2026-12-17 D4·D2). Token 확정·Foundation 발효 아님. 병합은 Owner Gate. 이 문서는 값을 정하지 않고, JSON에서 CSS를 만드는 규칙만 설명한다. 설계 원문: main의 `docs/proposals/2026-12-ds-v2/detail/detailed-design.md` §7.

## 1. 계층과 생성 (§7.1)

- 해석 순서: `foundation → semantic.<mode> → brand.<product>.<mode> → density.<density>` (`docs/02-foundation.md` §2). 겹치는 토큰 이름은 생성 FAIL.
- 생성기: `scripts/theme-gen.mjs`(의존성 0). 쓰기 주체는 생성기 하나. 생성물을 손으로 고치지 않는다.
- 이름: 점을 하이픈으로(`color.text.secondary` → `--color-text-secondary`, `docs/02-foundation.md` §3). `typography.*` 는 `--typography-<role>-font-size|font-weight|line-height|letter-spacing|font-family` 로 풀어 쓴다. `palette.*`·`shadow.overlay-light|dark` 는 컴포넌트가 직접 읽지 않으므로 내보내지 않는다.
- 선택자: `[data-product="<p>"][data-mode="<m>"]` 한 블록(밀도는 제품 고정이라 같은 블록). 제품 앱의 선택자 전환(`:root`/`.dark` → 속성)은 Phase 6 결정이며 이번 범위 밖.
- 색 값은 hex, 알파는 `rgb(r g b / a)`. 줄 높이는 토큰 그대로 글자 크기 대비 비율(예 1.364).
- 생성물: `themes/theme.<product>.<mode>.css` 6개(finance·carelog·devai × light·dark). `node scripts/theme-gen.mjs --all` 로 쓰고 `--all --check` 로 JSON과 일치를 확인한다.
- Dev AI: 정식 생성 대상(Light·Dark, §5).

## 2. shadcn 매핑 (§7.2)

| shadcn 변수 | Foundation 토큰 |
|---|---|
| `--background` | `color.bg.page` |
| `--foreground` | `color.text.strong` |
| `--card` / `--popover` | `color.surface.card` / `color.surface.overlay` |
| `--primary` / `--primary-foreground` | `color.brand.strong` / `color.brand.on-strong` |
| `--ring` | `color.focus` |
| `--secondary` · `--muted` · `--accent` | `color.surface.inset` |
| `--muted-foreground` | `color.text.secondary` |
| `--border` / `--input` | `color.line.divider` / `color.line.control` |
| `--destructive` | `color.status.danger.solid` |
| `--radius` | `radius.card` |
| `--card-foreground` `--popover-foreground` `--secondary-foreground` `--accent-foreground` | `color.text.strong` |
| `--destructive-foreground` | `color.status.danger.on-solid` |

마지막 두 줄은 §7.2 표에 없고 shadcn이 요구해 생성기가 최소 매핑으로 추가한 것(제품 현행 값과 같은 쪽으로 고름). Owner 검토 대상. 표에 없는 의미(`brand.deep`·`subtle`, `text.tertiary`, `status.*`, `size.*`)는 Foundation 이름 그대로 내보내고 별칭을 만들지 않는다.

## 3. 누락·미지원 처리 (§7.3) — 모두 비 0 종료

1. `brand.<product>.<mode>` 5토큰(`strong·deep·subtle·on-strong·focus`) 중 하나라도 없으면 FAIL.
2. 대비: `on-strong` on `strong` 4.5:1, `focus` 3.0:1(`bg.page`·`bg.work`·`surface.card`·`brand.subtle` 위, `verification/check.py` 비텍스트 기준과 같음). 미달 FAIL.
3. 지원 조합(`docs/02-foundation.md` §2) 밖 요청 FAIL: Finance Compact, Carelog Comfortable, Dev AI Compact, 알 수 없는 제품, `--candidate` 인자(폐지).
4. 런타임 폴백 없음.
   - 지금 있는 동작: 위 1~3 에서 생성기(`scripts/theme-gen.mjs`)가 오류 메시지와 함께 비 0 종료하고 출력 파일을 쓰지 않는다.
   - 앞으로의 계약(아직 연결 안 됨, NOT_RUN): 제품 앱 빌드가 이 생성기 실패 또는 `--all --check` 불일치에서 실패하도록 연결한다. 제품 빌드 연결은 이번 범위에 없다.

## 4. 버전 표기 (§7.4)

생성물 첫 줄: `foundation: v<VERSION> · theme: <product>@<sha8>`. `<VERSION>` 은 저장소 `VERSION`, `<sha8>` 은 입력 4파일(이름+내용)의 sha256 앞 8자. 시각·경로가 들어가지 않아 같은 입력이면 같은 결과다. react-ui SemVer와는 별개 축이다.

## 5. Dev AI 브랜드 (정식 등록, v1.3.0)

- 브랜드 5토큰: `tokens/brand.devai.light.tokens.json`(strong·deep `#216247`, subtle `#e7ece3`, on-strong `#ffffff`), `tokens/brand.devai.dark.tokens.json`(strong·deep `#8fd3ac`, subtle `#1c2b23`, on-strong `#0b130f`). Dev AI 브랜드 초록을 v1.3.0에 정식 등록(라이트 #216247, 다크 #8fd3ac, 다크 옅은 면 #1c2b23). main 병합으로 확정된다. 대비 값은 `verification/contrast-matrix.md`.
- 생성: `node scripts/theme-gen.mjs --product devai --mode light|dark` → `themes/theme.devai.<mode>.css`. `--all --check`에 포함된다.
- 대비(게이트 계산): on-strong 4.5:1 이상, focus 3:1 이상(page·work·card·brand.subtle 위). 실제 값은 `verification/contrast-matrix.md`.
- 제품 화면 적용은 제품별 PR이다. 이 등록은 제품 화면이 이미 쓴다는 뜻이 아니다.
- 정식 등록 전 후보 경로(`pilots/devai-candidate/`)는 삭제했다. 값의 원본은 `tokens/`다.

## 부록. 동등성 결과 (Finance·Carelog 현행 vs 생성물)

재현: `node scripts/theme-equivalence.mjs <finance-repo> <carelog-repo>` (각 저장소의 `origin/dev:src/styles/globals.css` 를 `git show` 로 읽기만 함).
새 차이 확인: `--check` 를 붙이면 `scripts/theme-equivalence.allow.json` 에 적힌 값과 정확히 같지 않은 차이, 최소 비교 수 미달, 해석 실패에서 종료 코드 1이다. 글자 굵기·자간도 비교하고 대응을 못 찾은 변수를 모두 출력한다. 목록의 `미결정` 은 승인이 아니다. CI 에는 연결하지 않았다. 아래 표는 옵션 없이 잰 기준 시점의 기록이다.
기준: Finance `8dd9d01444326858b50c3d220e0a06c557a1359a`, Carelog `7bd2bac8149f3875b2e45e79ec7e56ec5fcdc2c7`, design-system main `feadbaea`.

**읽는 법.** 제품은 Foundation 이름을 그대로 쓰지 않는다(`--page`, `--brand-deep`, `--primary`, Tailwind `--color-*` 별칭). 그래서 두 방식으로 쟀다.
- A: 같은 이름 변수끼리 비교(요청한 접두사 `--color/space/radius/size/font/typography/layout/motion/shadow-` + shadcn 별칭 이름).
- B: 이름이 다른 변수는 `scripts/theme-equivalence.mjs` 의 매핑표(제품 이름 → Foundation 대응)로 비교. 매핑은 이름 의미와 제품 CSS 주석에 근거한 작성자 판단이다.
제품의 `var()` 는 해석해서, 줄 높이는 `글자 크기 × 비율` 을 반올림한 px 로 비교했다. Tailwind `--color-x` 별칭은 짧은 이름과 같은 값이면 일치로 센다.

| 조합 | A 일치 | A 이름 충돌 | B 일치 | B 불일치 | 제품에만 있음(접두사 안) | 제품에만 있음(접두사 밖) |
|---|---|---|---|---|---|---|
| Finance Light | 33 | 3 | 58 | 4 | 5 | 5 |
| Finance Dark | 30 | 6 | 55 | 7 | 5 | 5 |
| Carelog Light | 31 | 5 | 85 | 4 | 22 | 18 |
| Carelog Dark | 28 | 8 | 82 | 7 | 22 | 18 |

A와 B는 합산하지 않는다. 같은 변수가 양쪽에 셀 수 있다(예: Tailwind `--color-muted` 는 B, `--muted` 는 A 이고 같은 원인). **Carelog `--space-4`·`--space-8` 은 A 이름 충돌로 센다.** B 는 같은 변수를 번호 의미(`--space-4`=16px ↔ 정본 `--space-16`)로 따로 맞춰 본 것이며 A 충돌을 지우지 않는다.

A·B 일치에는 브랜드 5토큰(`--primary`·`--primary-foreground`·`--brand-deep`·`--brand-subtle`·`--ring`), 중립 면·글자·선, 상태색 12개, 반경, 터치 최소·컨트롤 높이, 움직임 시간, Carelog 타입 18개(크기·줄 높이)가 포함된다. **불일치 변수는 아래 7개 원인으로 묶인다.** 토큰 값은 바꾸지 않았고 아래는 Owner 결정 사항이다.

| # | 원인 | 제품 현행 | 생성물(§7.2 표) | 영향 |
|---|---|---|---|---|
| 1 | `--secondary`·`--muted`(·`--color-` 별칭) | `surface.control`(Light `#e9ecef`, Dark `#2a2f35`) | `surface.inset`(Light `#f2f4f6`, Dark `#22262b`) | 양 제품 Light·Dark. 제품 CSS 주석은 "inset=page와 동색 금지"라 의도적 |
| 2 | `--muted-foreground` | `text.tertiary` | `text.secondary` | 양 제품 Light·Dark |
| 3 | `--destructive` (Dark만) | `status.danger.fg` `#ff8a95` | `status.danger.solid` `#ff7a87` | Light는 값이 같다 |
| 4 | `--popover` (Dark만) | 카드색 `#1a1d21` | `surface.overlay` `#22262b` | Light는 같다 |
| 5 | `--scrim` (Dark만) | `rgb(15 17 20 / 0.52)` | `semantic.dark` `rgb(0 0 0 / 0.64)` | 제품이 Light 값을 Dark에 재사용 |
| 6 | `--font-sans` | `'Pretendard Variable', ui-sans-serif, system-ui, -apple-system, sans-serif` | `font.family.sans` 5단 스택 | 양 제품. 한글 폴백 순서가 다르다 |
| 7 | Carelog `--space-N` | 번호 이름: `--space-4`=16px, `--space-8`=32px | 눈금 이름: `--space-4`=4px, `--space-8`=8px | **이름 충돌, 값 다름.** 같은 이름의 Theme CSS를 그대로 import 하면 Carelog 간격이 조용히 바뀐다. |

제품에만 있는 변수(정본에 대응 없음): 양 제품 `--brand-border`, `--default-transition-duration`, Tailwind 반경 파생 `--radius-sm|md|lg|xl`. Finance 추가 `--decor-sheet-*`(3, 정본 `color.decor.sheet.*` 대응 이름이 달라 접두사 밖). Carelog 추가: 호환 별칭(`--bg-*`, `--text-primary`, `--border-*`, `--accent-primary*`, `--status-neutral-foreground`), 상태 레일(`--status-rail-*`, `--warning-rail`, `--rail-neutral`), `--motion-enter|exit-duration`·`--motion-travel`, `--shadow-default`, `--radius-pane`. 상세 목록은 스크립트 출력으로 재현한다.
정본에만 있는 변수: 생성물 149개 중 제품이 대응 변수를 갖지 않는 것 77~80개(대부분 `typography.*` 파생과 `layout.*`, Finance는 타입 변수 전체 없음).

**한계.**
- 해시·변수 값 일치는 "정본 JSON에서 만든 파일이 제품 CSS 선언과 같다"는 뜻이다. **화면 적용값(computed value) 일치가 아니다.** 브라우저 computed value 확인은 NOT_RUN(Pilot 몫).
- 제품 `globals.css` 한 파일만 읽었다. 컴포넌트 CSS·인라인 값·Tailwind 빌드 결과는 보지 않았다.
- 매핑표(B)는 작성자 판단이라 독립 검수 대상이다. A만 인정하면 위 표의 A 열이 전부다.
- 제품 전환(import 교체)은 하지 않았다. Phase 6 이후이며 위 7개 원인의 결정 뒤에 한다.
