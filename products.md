# 제품별 적용 현황

이 문서는 제품마다 어느 Design Foundation 버전을 적용했는지, 그리고 알려진 제한을 기록합니다.
적용 버전을 바꾸면 이 표도 함께 갱신하세요.

- 표기: "미적용"은 해당 HEAD에서 v1.0.0을 적용한 흔적이 없다는 뜻입니다.
- 정본 버전: **v1.3.0** (`VERSION`). v1.0.0 원본에 v1.1 규칙 층 `docs/rules/`(정식 규칙 7개 파일)과 움직임 시간 토큰 3개(`motion.duration.*`)를 더하고, v1.2.0에서 흰 작업 바탕 토큰 `color.bg.work`와 장식 시트 토큰 `color.decor.sheet.*`를 더한 판이고, v1.3.0에서 Dev AI 브랜드 토큰(라이트·다크)을 더했습니다. 기존 토큰 값·이름은 v1.0.0과 같습니다.
- 소비 방식: 공통 React UI(`@ranikun-labs/react-ui`)는 GitHub Packages(비공개)에 게시되어 있고, 제품은 자기 `package.json` 의존으로 설치합니다. 토큰 차이 검사 도구는 이 저장소에 있습니다(`scripts/theme-equivalence.mjs --check`). Carelog dev는 이 비교를 PR 검사로 돌리고, Finance dev에는 아직 병합되지 않았습니다. 제품별 결과는 아래 "지금 상태"에 있습니다. carelog-fe에는 Finance 복사본 대비 Drift 시험이 있습니다. 공개 배포는 하지 않습니다. 자세한 내용은 `README.md` 11절과 `docs/12-capability-status.md` 5절을 보세요.
- 확인 시점: "지금 상태"의 저장소 기준 SHA는 2026-12-28에 읽기 전용 `git fetch origin` 뒤 다시 확인했습니다. 차이 수는 2026-12-26 측정값입니다. "적용 기록" 표는 그 이전 기록입니다. 마지막 확인은 2026-12-08(제품 2곳 재확인, 읽기 전용 `git fetch origin` 후 `origin/dev`의 `src/styles/globals.css` 머리 주석과 HEAD). 2026-11-24 기록은 아래에 남겨 둡니다.

## 지금 상태 (2026-12-28 확인, 차이 수는 2026-12-26 측정)

dev에 병합된 것과 운영에 나간 것은 다릅니다. 아래는 각 제품 `origin/dev` 기준입니다.

| 제품 | 확인한 dev 커밋 | 공통 UI (`@ranikun-labs/react-ui`) | 디자인 값 비교를 PR 검사로 연결 | 디자인 값 차이 |
|---|---|---|---|---|
| Carelog | `4adf002401d425239056a294062b11a2d7dfd360` | 0.4.0 | 연결됨. 필수 검사는 아님 | 2026-12-26 측정(`831ea44`): 새 차이 0건, 미결정 15건(라이트 6, 다크 9). 현재 dev는 재측정 NOT_RUN |
| Finance | `0a731f87f5fc60d13a14b795cf047e246e6358bc` | 0.1.0 | 아직 병합되지 않음 | 새 차이 0건, 미결정 11건(라이트 4, 다크 7) |
| Dev AI | oh-my-ai-fe `a29f0a9223e440efb8430e4fd2613ba88015cde8` | 의존 없음 | 없음 | 비교 대상 아님. 비교 도구가 Finance와 Carelog만 다룸. dev는 main과 갈라져 있음(dev 1, main 8). 브랜드 초록은 v1.3.0에 정식 등록됐고(Light·Dark 토큰), 제품 화면 적용은 제품 PR 전까지 없음 |

- **Carelog에서 적용된 곳:** 일정 화면에 고객이 한 명도 없을 때 나오는 안내가 공통 `StateView`를 씁니다. 카드 부품도 공통 `Card`를 씁니다. 일정 화면의 새 디자인은 적용되지 않았습니다.
- **Carelog main:** main `836e768f33b0b1992dce52852021168e5ee968dd`에는 공통 UI 의존도, 디자인 값 비교도 없습니다. main에 없으므로 운영 적용으로 보지 않습니다. 배포 기록과 배포된 화면은 확인하지 않았습니다(NOT_RUN).
- **Carelog의 PR 검사:** `design-tokens` 검사가 main과 dev로 가는 PR에서 돌고, 2026-12-26 측정 커밋(`831ea44`)에서 통과했습니다. 현재 dev(`4adf002`)에서의 통과 여부는 확인하지 않았습니다(NOT_RUN). dev의 필수 검사는 `verify`와 `e2e`라서 `design-tokens`가 실패해도 병합이 막히지 않습니다. 비교 기준은 이 저장소의 고정 커밋 `662623c4`이고, 비교 규칙·허용 목록·토큰은 `5e1f74c9`와 같습니다.
- **차이 수를 잰 방법:** 이 저장소 main `5e1f74c9`의 `scripts/theme-equivalence.mjs --check`로 두 제품의 `src/styles/globals.css` 선언값을 비교했습니다. 미결정 차이는 합쳐서 26건이며, 승인된 차이가 아니라 결정을 기다리는 차이입니다. 브라우저에서 실제 적용된 값은 비교하지 않았습니다(NOT_RUN).
- 제품이 쓰는 버전의 정본은 각 제품의 `package.json`입니다.
- **공통 React UI 게시 상태(`packages/react-ui`):** 0.3.0은 2026-12-22 private GitHub Packages에 게시되었습니다 [게시 run 50978969771, conclusion success, 원본 main `2492a59`. publish 단계 로그에 `+ @ranikun-labs/react-ui@0.3.0`. 레지스트리 재조회는 이 작업에서 NOT_RUN]. 0.3.0에 `StateView`가 들어 있습니다. 0.2.0은 2026-12-21 게시 [Owner 제공, 레지스트리 GET 200 기록, 게시 run ID 미기록]. 0.4.0은 2026-12-22 private GitHub Packages에 게시되었습니다 [게시 run 51093545063, conclusion success, 원본 main `6b8ce363`. publish 단계 로그에 `+ @ranikun-labs/react-ui@0.4.0`. 레지스트리 직접 조회는 NOT_RUN, 공개 범위는 UNKNOWN]. 다음 게시와 가시성 변경은 Owner Gate입니다.

## 적용 기록 (2026-12-09까지)

| 제품 | 저장소 · 확인한 HEAD | 지원 조합 (`tokens/README.md`) | 적용 버전 | 계약 기준 SHA (`AI_START_HERE.md` §5) |
|---|---|---|---|---|
| Finance | finance-harness-fe dev `17d0076` (2026-12-08 재확인, origin/dev HEAD) | finance · light/dark · comfortable | 헤더 표기 v1.0.0(머리 주석 "Foundation v1.0.0 — Finance"). 토큰 값 적용은 미검증(NOT_RUN) | docs `855053fa…`, fe `db97f7f3…` (2026-11-24 기록) |
| Finance (2026-11-24 기록) | finance-harness-fe dev `fda50a6` (PR #52 병합) | 위와 같음 | v1.0.0 (2026-11-24 기록, 재확인 안 함) | 위와 같음 |
| Finance (임시 참조 구현) | finance-harness-fe dev `7dd9590` (PR #49 병합) | 위와 같음 | **v1.0.0** | 위와 같음 |
| Carelog (2026-12-09 당시) | carelog-fe dev `606d3be` (구현 기준, Carelog 세션 보고: render 측정 52회, 본문 글자 대비 FAIL 0. design-system에서 재실행하지 않음) | carelog · light/dark · compact (brand.carelog Teal, **Owner 확정 2026-12-09**) | Teal 적용 구현 기준. 확정 토큰 10개 값은 이 정본 `carelog-b`와 일치(2026-12-09 대조). 움직임 토큰 적용 여부는 NOT_RUN | canon `carelog-architecture` `4e777ac` `contracts/carelog-brand-color.md` (PR #14) |
| Carelog | carelog-fe dev `ba28587` (2026-12-08 재확인, origin/dev HEAD) | carelog · light/dark · compact (brand.carelog Teal) | 헤더 표기 v1.0.0(머리 주석 "Foundation v1.0.0 — Carelog"). 토큰 값 적용은 미검증(NOT_RUN) | `c4d67d49…` (2026-11-24 기록) |
| Carelog (2026-11-24 기록) | carelog-fe dev `963f173` (PR #37 병합) | 위와 같음 | v1.0.0 (2026-11-24 기록, 재확인 안 함) | `c4d67d49…` |
| Carelog | carelog-fe main `c4d67d49` (2026-11-24 기록) | 위와 같음 | **미적용** (2026-11-24 기준). 2026-12-08에는 main을 확인하지 않아 UNKNOWN | `c4d67d49…` |
| React 공통 | react-product-foundation main `0b821ea1` | 해당 없음 (Starter 정본. 이관 단계 표기는 옛 설명, 공통 React UI 정본은 이 저장소 `packages/react-ui`) | **미적용** (v1.0.0 표기 없음) | `0b821ea1…` |

- **2026-12-08 재확인(읽기 전용):** Finance `origin/dev` `17d0076`(2026-12-08 커밋), Carelog `origin/dev` `ba28587`(2026-12-08 커밋). 두 머리 주석 모두 "Foundation v1.0.0"이고 v1.1.x 표기는 없습니다. 2026-12-08에는 토큰 값 대조와 움직임 토큰(`motion.duration.*`) 적용 여부를 확인하지 않았습니다(NOT_RUN). 제품 저장소는 수정하지 않았습니다.
- **Carelog Teal 확정(2026-12-09, Owner):** 브랜드 Teal이 확정됐습니다. 근거는 canon `carelog-architecture` `4e777ac`의 `contracts/carelog-brand-color.md`(PR #14)이고, 구현 기준은 carelog-fe dev `606d3be`입니다. carelog-fe main은 근거로 쓰지 않습니다.
  - 사용 제약: 연한 Teal 면(`brand.subtle`) 위 글자는 `brand.deep`만 씁니다. `brand.strong` 글자를 `brand.subtle` 위에 올리는 것은 금지입니다(라이트 4.46:1).
  - 다크 기본 버튼은 배경 `#3cb7ab`(`brand.strong`)과 글자 `#0b1220`(`brand.on-strong`)만 씁니다.
  - design-system 검사는 이 조합의 토큰 대비 미달을 `verification/contrast-exceptions.json` 예외로 추적합니다. 제품이 금지 조합을 실제로 쓰지 않는지는 Carelog 렌더 실측이 담당합니다.
- **Carelog 확인 범위(2026-11-24):** dev `963f173`(PR #37 병합, 2026-11-24)의 `src/styles/globals.css` 머리 주석에 "Foundation v1.0.0 — Carelog (Light/Dark · Compact · brand.carelog Teal)"이 적혀 있는 것까지만 확인했습니다. 값 대조는 NOT_RUN입니다. main(`c4d67d49`)에는 아직 병합되지 않았습니다.
- **Finance 확인 범위:** `globals.css` 머리 주석에 "Foundation v1.0.0 — Finance (Light/Dark · Comfortable)"이 적혀 있는 것까지만 확인했습니다. 토큰 값 대조는 2026-12-08까지 NOT_RUN이었습니다(2026-12-26 결과는 위 "지금 상태").
- **Finance 이후 커밋:** dev는 `7dd9590` 뒤로 진행됐습니다(확인 시점 HEAD `fda50a6`, PR #52 병합).
  - `fda50a6`의 `globals.css` 머리 주석도 v1.0.0 Finance입니다(2026-11-24 기록). 2026-12-08 dev HEAD는 `17d0076`입니다.
  - `7dd9590..fda50a6` 사이 `src/styles`와 `src/components/ui`의 변경은 다음뿐입니다: 새 컴포넌트 3개(field-message, notice, text-field)와 그 시험 추가, `src/styles/contrast.test.ts` 수정.
  - carelog-fe lock이 고정한 7개 파일은 이 구간에서 바뀌지 않았습니다(`git diff --name-status` 기준).
  - 토큰 값 대조는 2026-12-08까지 NOT_RUN이었습니다.
- **Carelog Drift 시험(2026-11-24 기록):** carelog-fe dev `963f173`의 `src/components/ui/design-foundation-drift.test.ts`가 Finance `7dd9590` 대비 공통 UI 복사본 7개를 고정합니다. 이 정본의 토큰 값과는 비교하지 않습니다. CI 결과는 NOT_VERIFIED입니다(`README.md` 11절).
- **기준 SHA 차이:** finance-harness-fe의 계약 기준 SHA(`db97f7f`)와 적용 기준 커밋(`7dd9590`)이 다릅니다. 토큰 차이 검사는 이 SHA 차이를 확인하지 않습니다.

## 알려진 제한

### 공통
- **미검증 항목** (`AI_START_HERE.md` §10): 스크린리더, 실기기, 200% 확대, 색각
- **Figma·React:** 실제 Figma 이관은 아직 하지 않았습니다. 공통 React UI는 빌드해 0.4.0까지 게시했습니다(`docs/10-followups.md` §3, §4).
- **토큰 형식:** DTCG 2025.10 세부 형식은 규격 원문과 대조하지 않았습니다(`tokens/README.md` "형식 주의").
- **미통합 컴포넌트:** 캔버스 v1.1에만 있는 10개 컴포넌트를 아직 `docs/05`로 옮기지 않았습니다(FD-1).

### Finance
- **아직 만들지 않은 화면** (FN-6~FN-10):
  - 판단 기록 작성(흐름 5~7)
  - 학습 노트 상세·편집
  - 온보딩·로그인
  - Guest 복귀
  - 설정·숨김
- **비규범 데스크톱:** 데스크톱 참고 시안 `fin-journal-desktop-light`는 비규범입니다(FN-11, `AI_START_HERE.md` §4).
- **Decision Context:** 영속화는 Owner·BE·Privacy 결정을 기다립니다(RE-7).

### Carelog
- **우선순위 (v1.0.0 원본 기준):** 제품 Host와 DESIGN_SPRINT_FINAL_LOCK이 이 정본보다 우선합니다(`AI_START_HERE.md` §3).
  - LOCK 내용: 카드 12, 컨트롤 8, 웜 배경, 가로 1100 이상 2단
- **이후 변경 (carelog-fe 기록):** carelog-fe dev `963f173`의 `docs/design/carelog/README.md`에 따르면 Owner가 시각 계약 LOCK을 해제했습니다. 이 커밋은 Foundation v1.0.0(Teal, Compact)을 적용합니다.
  - 제품 의미 계약(시간 축, 상태 문법, 경계)은 해제되지 않았습니다.
  - LOCK 해제 승인 원문은 이 등록 세션에서 직접 보지 않았습니다(NOT_VERIFIED).
- **브랜드:** Carelog는 B(Teal)가 2026-12-09 Owner 확정으로 정해졌습니다. A(청색)는 비교안으로 남깁니다.
- **후보였던 기록 (v1.0.0 원본 기준, 현재 아님):** 원본은 Teal, Compact, 카드 16 / 컨트롤 10을 후보로 두고 별도 승인이 필요하다고 적습니다(`docs/02-foundation.md` §2, `docs/10-followups.md` §5·CM-3). Teal은 2026-12-09에 확정됐습니다(위 "Carelog Teal 확정"). 현재 적용 상태는 "지금 상태"를 보세요.
- **비규범 데스크톱:** 데스크톱 참고 시안 `care-customer-desktop-light`는 비규범입니다(FN-11, `AI_START_HERE.md` §4).

## v1.1 후보 (제품 검증 후 승격)

Finance F3 작업에서 나온 후보입니다 [Owner 제공]. 실제 제품에서 검증된 것만 공용 라이브러리로 올립니다. 제품 고유의 라우터, 업무 상태, API는 공용 라이브러리에 억지로 넣지 않습니다.

- focus ring 표시
- ConfirmDialog
- useLeaveGuard
- 화면 전환 동작

## Owner 결정이 남은 항목

- 없음. Registry와 `AI_START_HERE.md` 책임은 정리됐습니다(2026-11-24).
