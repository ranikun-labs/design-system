# Ranikun Labs Design System

Ranikun Labs 제품이 함께 쓰는 **디자인 계약의 정본 저장소**입니다.
현재 정본은 **Ranikun Labs Design Foundation v1.1.8**입니다(`VERSION`, 2026-12-08). v1.0.0(2026-11-24 Owner 확정)에 v1.1 규칙 층 `docs/rules/`와 움직임 시간 토큰 3개를 더한 판입니다.

- **정본 위치 결정:** 이 저장소를 Git 정본 위치로 정한 것은 Owner 결정입니다.
  - 근거: Owner 승인 2026-11-24
  - 원본에서 이 결정은 Owner 결정 항목으로 남아 있었습니다(`docs/10-followups.md` FD-4, `AI_START_HERE.md` §9).
- **원본 보존:** 아래 등록용 관리 파일을 뺀 모든 파일은 `ranikun-ds-v1.0.0.zip`의 원본 구조와 내용을 그대로 옮긴 것입니다. v1.1.0에서 바뀐 원본 파일(`AI_START_HERE.md`, `VERSION`, `CHANGELOG.md`, `docs/02`·`docs/04`, `tokens/foundation.tokens.json`·`tokens/README.md`, `preview/tokens.css`, `verification/` 일부)은 `CHANGELOG.md` v1.1.0에 적었습니다.
  - ZIP SHA-256: `fcc88ea2a468d6bf928bd433814a33283d552fb16a8cee1ee28b06c67f0b7850`
  - 원본 확인: `sha256sum -c MANIFEST.sha256 --quiet` (233개 파일: v1.0.0 원본 215개 + `docs/rules/` 12개(v1.1.0에서 11개, v1.1.8에서 `decoration.md` 1개 추가) + v1.1.3에서 넣은 1440 증거 3개 + 대비 예외 목록 `verification/contrast-exceptions.json` 1개 + 장식 승인 목록 `verification/decoration-assets.json`과 빈 상태 장식 허용 fixture `preview/screens/fin-home-empty-decor-light.html` 2개)
- **등록용 관리 파일 (원본 밖):** `README.md`, `products.md`, `LICENSE`, `THIRD_PARTY_NOTICES.md`, `licenses/`
- **종료 게이트 (별도 추적):** v1.0.0 원격 태그 푸시는 아직 HTTP 403으로 막혀 있습니다 [Owner 제공]. 이 게이트는 원본 검증과 분리해 따로 추적합니다.
- **구현 패키지 (원본 밖):** `packages/react-ui/`, 검증용 `fixtures/`·`scripts/`, CI `.github/workflows/`, workspace 설정 `package.json`·`pnpm-workspace.yaml`·`pnpm-lock.yaml`·`.gitignore`
  - 원본 215개 파일과 `MANIFEST.sha256` 검증 대상은 바뀌지 않습니다.

AI 세션은 작업 전에 **[`AI_START_HERE.md`](AI_START_HERE.md)를 먼저 읽으세요.**

## 정본 범위

| 영역 | 위치 | 비고 |
|---|---|---|
| 토큰 (v1.0.0 값 동결, v1.1.0 `motion.duration.*` 3개 추가) | `tokens/*.tokens.json`, `tokens/README.md` | DTCG Format 2025.10. 세부 형식은 규격 원문과 대조하지 않았습니다(`tokens/README.md` "형식 주의") |
| Foundation · Guidelines | `docs/02-foundation.md`, `docs/04-guidelines.md` | |
| Component · Interaction Spec | `docs/05-specs.md` | 아래 10개 컴포넌트는 아직 `docs/05`로 옮기지 않았습니다(FD-1): Badge, BottomSheet, Card, Choice, Field, InfoRow, ListItem, Navigation, Notice, StateViews. 지금은 비규범 참고 자료인 `reference/canvas-v1.1/`에만 있습니다 |
| Pattern | `docs/02-foundation.md` §8 (정보 배치 패턴), §10.5 (Composition Patterns) | |
| 대표 화면 · Preview | `preview/` (`ds.css`, `tokens.css`, `screens/`), `images/` | 규범 시안과 비규범 비교안의 구분은 `AI_START_HERE.md` §4를 따릅니다 |
| QA 체크리스트 · 검증 도구 | `docs/06-qa-checklist.md`, `verification/` | |
| AI 진입 문서 | `AI_START_HERE.md` | |
| v1.1 규칙 층 | `docs/rules/` (`README.md`가 읽는 순서·우선순위) | v1.1부터 승격된 공통 규칙을 둡니다. v1.1.0부터 `AI_START_HERE.md` §2·§3에 연결되고 `MANIFEST.sha256` 대상입니다. 같은 주제에서 `docs/04`·`docs/05`보다 우선합니다. 변경 기록은 `docs/rules/CHANGELOG.md` |

`AI_START_HERE.md`의 다음 절이 기준입니다.
- §2: 규범 문서와 이력 문서의 구분
- §3: 충돌 우선순위
- §4: 화면 구분

변경 이력은 `CHANGELOG.md`에 있습니다.

## 책임 분리

아래 표는 내부 업무 기록의 "책임 분리" 표(2026-11-24 Owner 지시로 갱신된 판)에서 가져왔습니다. 원본 ZIP에는 없는 정보입니다.

| 저장소 | 책임 |
|---|---|
| **design-system** (이 저장소) | 토큰 값과 의미, 컴포넌트 규범, 디자인 QA, 버전 이력, `AI_START_HERE.md`(디자인 계약 정본), 공통 React UI 구현체(`packages/react-ui`) |
| react-product-foundation | React 개발 표준과 Starter Template. 폐기하거나 이 저장소로 흡수하지 않습니다(Owner 직접 지시, 2026-11-25 S1 승인) |
| oh-my-ai | 개발 작업 흐름, Skill, Runtime Adapter, 검증 증거 연결 |
| ai-instructions | 개인 정책과 AI 지시문. 디자인 계약은 이 저장소의 `AI_START_HERE.md`를 링크로만 참조합니다(복제 금지) |
| 제품 (finance-harness-fe, carelog-fe 등) | 제품 요구, 업무 의미, 화면 동작. 이 정본은 소비만 합니다 |

- **시안을 공개하는 기준(Owner 결정 2026-12-23):** 제품 저장소의 공개 여부만으로 정하지 않고 시안의 내용으로 판단합니다. 제안·미출시·실험 상태를 분명히 표시하고, 합성 데이터만 씁니다. 실제 고객 정보, Secret, 내부 계약, 미공개 사업 전략, 보안상 민감한 정보는 넣지 않습니다. 미출시 기능의 공개가 제품 전략에 영향을 주면 Owner가 따로 결정합니다. 내부 업무 번호와 내부 문서 번호는 적지 않고 판단 이유와 공개 PR을 적습니다.
- 이 저장소는 제품 화면을 갖지 않습니다. 인증, API Client, 상태 관리, 도메인 로직, 인프라 설정도 소유하지 않습니다.
- 디자인 계약 정본은 복제하지 말고 링크로 참조하세요.
- 공통 React UI는 `packages/react-ui`에 있습니다(0.3.0은 2026-12-22 private GitHub Packages 게시 완료 [게시 run 50978969771, 원본 main `2492a59`]: `Card`, `Button`, `Input`, `Badge`, `StatusNotice`, `Dialog`, `StateView`, `cn`. 0.2.0(2026-12-21)과 0.1.0(2026-11-30)도 게시됨, 현재 가시성 UNKNOWN). 0.4.0도 2026-12-22에 게시되었고 [게시 run 51093545063, 원본 main `6b8ce363`], 현재 main 소스와 같은 버전입니다. 레지스트리를 따로 조회하지는 않았고, 공개 범위도 확인하지 못했습니다. 자세한 내용은 [`packages/react-ui/README.md`](packages/react-ui/README.md).
- 차이 기록: v1.0.0 원본 `AI_START_HERE.md` §5는 react-product-foundation을 "React 공통 컴포넌트(이관 단계)"로 적고 있습니다. 2026-11-25 Owner 지시로 공통 React UI 구현은 이 저장소의 `packages/react-ui`가 맡고, react-product-foundation은 개발 표준·Starter Template을 맡습니다. 원본은 고치지 않았습니다.
- 제품 기능 계약은 각 제품의 정본이 우선합니다(`AI_START_HERE.md` §3).

## 소비 방식 (현재)

- **임시 방식:** 제품이 이 정본의 토큰 값을 자기 코드에 수작업으로 옮겨 씁니다. `@ranikun-labs/react-ui` 패키지도 설치해 씁니다. Carelog dev는 0.4.0, Finance dev는 0.1.0입니다(2026-12-26 확인).
- **임시 참조 구현:** `finance-harness-fe` dev `7dd95900e0ec1d549d90d915b8026d01d1469f55`
  - finance-harness-fe PR #49의 병합 커밋입니다(2026-11-24).
  - 이 커밋은 임시 참조 구현으로 쓰입니다. 근거: Owner의 정본 등록 지시(2026-11-24), carelog-fe dev `963f173`의 `docs/design/carelog/README.md` "interim reference implementation is the Finance FE at `origin/dev` `7dd9590`".
  - `src/styles/globals.css` 머리 주석에 "Ranikun Labs Design Foundation v1.0.0 — Finance (Light/Dark · Comfortable)"이 적혀 있습니다.
  - 이 저장소의 토큰 값과 하나씩 대조하지는 않았습니다(NOT_RUN).
- **Drift 검사 현황:**
  - **이 정본 대비 토큰 차이 검사: Carelog는 PR 검사로 연결됨, Finance는 아직 병합되지 않음.** 토큰 차이 검사 도구는 이 저장소에 있습니다(`scripts/theme-equivalence.mjs --check`). Carelog의 검사는 필수가 아니라서 실패해도 병합이 막히지 않습니다. 2026-12-26 Finance dev `0a731f8`은 새 차이 0건에 미결정 11건, Carelog dev `831ea44`는 새 차이 0건에 미결정 15건입니다. 브라우저에서 실제 적용된 값은 비교하지 않습니다(NOT_RUN). 관련 후속 항목은 `docs/10-followups.md` FD-4, RE-2입니다.
  - **제품 간 복사본 Drift 시험: carelog-fe에만 있음(2026-11-24 읽기 전용 확인).** carelog-fe dev `963f173`에는 Finance FE 복사본을 지키는 시험이 있습니다.
    - 시험 파일: `src/components/ui/design-foundation-drift.test.ts`
    - 기준 파일: 저장소 루트의 `design-foundation.lock.json`. 상류는 finance-harness-fe `origin/dev` `7dd9590`, foundationVersion `1.0.0`입니다.
    - 범위: `src/components/ui`의 공통 UI 컴포넌트 7개입니다. 5개(card, section-header, info-row, select-chip, error-state)는 본문이 상류와 같아야 합니다(verbatim). 2개(button, badge)는 로컬 패치 목록과 함께 고정합니다(derived).
    - 이 시험은 Finance 복사본과 비교합니다. 이 정본의 토큰 값이나 `globals.css`의 토큰 값은 비교하지 않습니다.
    - CI 실행 결과는 이 등록 세션에서 확인하지 않았습니다(NOT_VERIFIED).
- **공개 배포는 하지 않습니다.** `@ranikun-labs/react-ui`는 비공개 GitHub Packages에만 게시합니다. 공개 전환과 다음 게시(버전 올림)는 Owner Gate입니다.

제품별 적용 버전과 알려진 제한은 [`products.md`](products.md)에 적습니다.

## 게시본(캔버스) 링크

- 원본 문서 4곳에 Claude 캔버스(Design System 게시본) 링크가 있었습니다. 공개 전환을 위해 현재 파일에서는 이 링크를 "비공개 정본 참조"로 대체했습니다(#57). 이전 값은 Git 이력에 남아 있습니다.
  - `handoff/APPLY_RESULT_v1.0.0.md:5`
  - `handoff/archive/SOL_REVIEW_before-rc1.md:89`
  - `prompts/sonnet-apply.md:7`
  - `verification/canvas-apply/HAIKU_CANVAS_CHECK_v1.0.0.md:4`
- **공유 범위:** 원본 기록(`handoff/archive/SOL_REVIEW_before-rc1.md:117`)에는 이 캔버스가 "링크가 있는 사람 누구나 읽기 가능"으로 표시됐다고 적혀 있습니다. 2026-11-24 등록 세션의 첫 조회에서도 "shared with anyone with the link"였습니다.
- 이후 Owner가 공유 범위를 변경했습니다. 2026-11-24 등록 세션에서 다시 조회한 결과는 **private**(소유자 전용)입니다. 이는 캔버스의 열람 범위(가시성)에 관한 기록입니다.
- 저작권 정책은 가시성과 별개입니다. 공유 범위가 private이든 public이든 권리 범위는 [`LICENSE`](LICENSE)(All rights reserved)가 정합니다. 가시성을 바꿔도 사용·복제·수정·배포·상업적 이용 권리가 생기지 않습니다.
- 앞으로 공유 범위를 넓히려면 Owner 승인이 필요합니다.

## 규칙 작성 원칙 (AI·기여자)

- 규칙이 부딪히면 먼저 쓰임이 다른지 확인합니다. 다르면 기본/상세(변형)로 확장합니다. 예외는 한 곳에서만 필요할 때의 최후 수단입니다. (Owner 결정 2026-12-03. 적용 예: `docs/rules/date-display.md`)

## 검증 도구 실행 시 주의

- `verification/run-gate.sh`, `verification/fault-inject.sh`는 원본에 포함된 스크립트입니다.
- 정본 등록 세션에서는 실행하지 않았습니다(NOT_RUN).
- 실행하려면 내용을 확인한 뒤 각자 환경에서 하세요.

## 라이선스

- **자체 자산:** 이 저장소의 Ranikun Labs 자체 디자인 자산은 **Ranikun Labs의 저작물이며 모든 권리를 보유합니다(All rights reserved)**. 저장소를 공개해도 **사용·복제·수정·배포·상업적 이용 권리를 부여하지 않습니다.** GitHub 이용약관이 허용하는 열람과 fork는 그 약관 범위로만 허용됩니다. 자세한 내용은 [`LICENSE`](LICENSE)에 있습니다.
- **서드파티 자산:** 각 자산의 공식 라이선스를 따릅니다. 예: `preview/PretendardVariable.woff2`는 SIL Open Font License 1.1입니다. 목록과 고지는 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)에 있습니다.
- **알려진 한계:** 기존 PNG 캡처 이미지(예: `images/`)의 출처 검증은 미완료입니다. 이 저장소의 시안에서 만든 캡처로 보이나 확인하지 않았습니다.
- 원본 묶음 자체에는 라이선스 파일이 없습니다. 위 고지 파일은 원본 밖에 추가했습니다.
