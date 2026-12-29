# AI_START_HERE: Ranikun Labs Design Foundation v1.3.0

AI 세션이 이 묶음으로 화면을 만들거나 고치기 전에 **이 문서 하나만 먼저 읽어.** 여기 적힌 순서와 우선순위를 따르면 돼.

## 1. 버전 확인

- `VERSION` = `v1.3.0`(2026-12-29, 새 토큰 추가는 minor. v1.3.0은 Dev AI 브랜드 토큰 추가). 직전 판 v1.2.0(2026-12-28)의 기록도 `CHANGELOG.md`에 있어. 이전 판 v1.1.8(2026-12-08)의 기록은 `CHANGELOG.md`에 있어. Owner가 2026-12-08에 진행을 결정했어(2026-12-07 "v1.1.0 일괄" 결정 실행). v1.1.0은 v1.0.0에 **v1.1 규칙 층 `docs/rules/`(정식 규칙 7개)** 와 **움직임 시간 토큰 3개**(`motion.duration.*`)를 더한 판이야. 기존 토큰 값·이름은 v1.0.0과 같아.
- v1.0.0은 Owner가 2026-11-24에 확정했어(Fable Delta Review PASS. Sol Delta Review는 Owner 결정으로 생략).
- `MANIFEST.sha256`으로 파일을 확인해: `sha256sum -c MANIFEST.sha256 --quiet`. 불일치가 있으면 작업하지 말고 보고해.
- rc1(ZIP `4df91a3a…d24fe`)과 rc2(ZIP `63957ec4…5e61c1`)는 따로 보존돼 있어. 이전 버전 파일을 고치지 마.
- 게시본(Design System 캔버스, 버전 `1795520200-aa00`)은 v1.0.0을 적용한 판이야(`handoff/APPLY_RESULT_v1.0.0.md`). v1.1.0은 게시본에 아직 적용하지 않았어. 적용 전 판(v1.1)은 캔버스 버전 기록에 남아 있어. 캔버스와 이 묶음이 다르면 이 묶음(토큰 JSON·`docs/`)이 우선해.

## 2. 읽는 순서 (규범 문서)

| 순서 | 파일 | 무엇 |
|---|---|---|
| 1 | `tokens/*.tokens.json` + `tokens/README.md` | 값의 정본(DTCG 2025.10). **동결**(v1.1.0은 `motion.duration.*` 3개, v1.2.0은 `color.decor.sheet.*` 3개와 `color.bg.work` 1개 추가, v1.3.0은 `brand.devai.light|dark` 추가). 이후 추가분과 변경은 `CHANGELOG.md`에 있어. 바꾸려면 근거와 영향부터 Owner에게. 기준선 `verification/tokens-baseline.json` |
| 2 | `docs/02-foundation.md` | 계층, 해석 순서, 네이밍, 레이어, 스케일, 타이포 역할, §7 행동 강도(세 질문), §10 표현 강도(B·C) |
| 3 | `docs/rules/README.md` → `docs/rules/*.md` | **v1.1 정식 규칙 7개 파일(규칙 행 8개, `motion.md`에 2개 규칙):** 저장 결과와 다음 행동, 움직임(시간·감소 모드·화면 요소 전환·화면 이동, 업무 화면과 소개 화면 구분 §1.12, 패턴 고르기 §1.13), 반응형 레이아웃, UX 문구, 날짜 표기, 넓은 화면 두 칸 동작, 장식 그래픽과 화면 목적별 브랜드 표현 강도(`decoration.md`, 강도는 §1.3에서 먼저 정하고, 그 절의 "반드시 지킬 것"과 "전문적 판단"을 구분함. 장식은 빈 화면·온보딩·제품 소개·공개 안내·프로모션에만 허용). 각 문서의 "다음 단계 계획(비규범)" 절은 규칙이 아니야 |
| 4 | `docs/05-specs.md` | Button, Modal, Checkbox·Status Display·Select Chip, 기록 흐름(§3b), Guest 복귀(§3c), 초안 충돌(§4), Carelog 상태·시간(§5) |
| 5 | `docs/04-guidelines.md` | 문구·용어, 날짜·숫자, 반응형(권고), 리터럴 예외 |
| 6 | `docs/06-qa-checklist.md` | 44항목. 자동 판정과 사람 판정 구분 |
| 7 | `preview/ds.css`, `preview/tokens.css` | 미리보기 구현(수작업 매핑, FE 코드가 아님) |

이력·근거 문서(규범 아님): `docs/01`(분석·후보 비교), `docs/03`(OKLCH 변환), `docs/07`(레퍼런스 추적), `docs/08`(변경 이력), `docs/09`(재사용 검증), `handoff/`, `reference/canvas-v1.1/`.

참고(비규범): `docs/cases/` 사례 색인(`docs/cases/README.md`). 사례는 규범이 아니며 규범 우선순위는 §3을 그대로 따른다.

제안(비규범): `docs/proposals/`는 설계 제안과 시안, 측정 기록이야. main에 있어도 발효된 규칙이 아니니 값이나 규칙의 근거로 쓰지 마. 정본과 다르면 정본이 이겨. 승인 범위는 각 폴더 `README.md`에서 확인해.

참고(비규범): 이전 시안과 비교 기록은 `docs/proposals/2026-12-ds-v2/index.html`의 자산 목록에서 찾는다. 상태가 approved여도 제품 반영 승인은 아니다.

## 3. 충돌 우선순위

1. **제품 기능 계약 정본**(아래 §5 SHA). 디자인 문서와 다르면 계약이 이겨. 차이는 보고만 해.
2. **제품 Host와 기존 LOCK.** Finance Tablet Portrait 상단 내비, Carelog DESIGN_SPRINT_FINAL_LOCK(카드 16, 컨트롤 10, 웜 배경, 가로 1100 이상 2단). 반경은 원래 LOCK 12/8에서 2026-11-24 Owner 승인으로 16/10이 됐어(`docs/02-foundation.md` §2 3번 행, `docs/10-followups.md` CM-3).
3. 토큰 파일(값)
4. `docs/02` > `docs/rules/` > `docs/05` > `docs/04` > `docs/06`. `docs/rules/`는 같은 주제에서 `docs/04`·`docs/05`보다만 우선해(자세한 것은 `docs/rules/README.md`)
5. v1.0.0 규범 화면(§4)
6. 이전 비교안, 참고 시안, 캔버스 v1.1 문서(`reference/canvas-v1.1/`. v1.1 규칙 층 `docs/rules/`와 다른 것)

## 4. 화면 구분

| 구분 | 파일 (`preview/screens/`) | 쓰는 법 |
|---|---|---|
| **v1.0.0 규범 시안** | `fin-start-*`, `fin-result-d-*`(사실 4개 이상이면 `fin-result-d6q-light` 패턴), `fin-journal-d-*`, `fin-journal-d-empty-*`, `care-list-*`, `care-customer-d-*`, `care-event-*` | 새 화면의 기준 |
| 이전 비교안 | `fin-result-{light,dark}`, `care-customer-{light,dark}`, `care-customer-carelogA-light`, `preview/candidates/*`, `fin-result-d6-light` | 비교용. 따라 만들지 마 |
| **비규범 데스크톱 참고** | `fin-journal-desktop-light`, `care-customer-desktop-light` | rc1 규칙 이전 구성. 따라 만들지 마 |
| 후속 제작 대상 (없음) | 판단 기록 작성, 학습 노트 상세·편집, 온보딩, 로그인·Guest 복귀, 설정, 숨긴 기록 | `docs/10-followups.md` |

화면 안의 `.anno`("검수 메모")는 시안 주석이야. **제품 UI로 구현하지 마.**

## 5. 제품 계약 정본 (기준 SHA)

| 저장소 | SHA | 쓰는 곳 |
|---|---|---|
| finance-harness-docs | `855053fa9c1782a9f557f734a0a11918e5a9320b` | Finance UX 계약(용어 "판단 기록"·"학습 노트", CTA "판단 기록 남기기"·"학습 노트로 남기기", Decision Context, Guest 복귀) |
| finance-harness-fe | `db97f7f370276c036c8f3eea57c1b6a73bb12006` | 현재 Finance UI 문자열·DTO(Decision Context 필드 없음) |
| carelog-fe | `c4d67d4986fb0fabcf2014e73753b19f4ce0334d` | Carelog LOCK, CustomerEvent 시간 의미 |
| react-product-foundation | `0b821ea1a19ebe43218e074622551cf529e7f99d` | React 제품 시작 틀(Starter). 지금은 UI를 복사해 두고 `@ranikun-labs/react-ui`에 의존하지 않아. 공통 React UI의 정본은 이 저장소의 `packages/react-ui`야(§6a) |

계약 내용은 독립 검수자(Fable·Sol)의 인용을 기준으로 반영했고, Fable Delta Review가 위 세 저장소(docs·fe·carelog-fe)와 대조해 일치를 확인했어. carelog-fe는 Architect 세션도 직접 대조했어. 구현 전에는 원문을 다시 확인하고, 이후 커밋과의 차이(Drift)를 구분해.

## 6. 새 화면을 만드는 절차

1. 제품 계약 정본에서 그 화면의 기능·용어·상태를 확인해. 그다음 `docs/rules/`에서 같은 주제의 정식 규칙(저장 결과, 움직임, 반응형, 문구, 날짜, 두 칸)을 확인해.
2. `docs/02` §10.5에서 화면 유형을 골라: 목록 / 기록 상세 / 입력 / 결과 / 업무 상세 / 업무 처리 / 설정. 표의 배치는 출발점이야. 제품 프로필(있으면)과 승인된 제품 계약을 먼저 봐. 프로필이 없으면 지어내지 말고 표의 배치에서 시작하고, 모르는 것은 `UNKNOWN`으로 적어 제품 담당에게 물어. 다르게 놓을 이유를 적으면 바꿀 수 있어(바꿀 수 없는 것은 §10.5와 `docs/11` §1.3). 이 조정은 5번의 새 패턴으로 보지 않아.
3. Key 영역을 1~2개 정해(§10.1). 나머지는 차분하게(B) 둬.
4. 주 행동의 강도를 세 질문으로 정해(§7). Strong은 0~1개이고, 이유를 화면 README에 한 줄로 적어.
5. **기존 토큰·컴포넌트·패턴만 써.** 새 색·글자 크기·간격·컴포넌트는 만들지 마(24보다 큰 제목은 `docs/02` §5 "더 큰 제목"으로 판단).
6. Light·Dark, 320·375·393을 렌더해 확인해.
7. `bash verification/run-gate.sh`를 실행하고 exit 0을 확인해.
8. 독립 검수를 받아.

## 6a. 공통 UI와 Theme 사용

화면을 코드로 만들 때 UI를 새로 만들거나 복사하기 전에 아래를 먼저 확인해.

- **공통 React UI:** 이 저장소의 `packages/react-ui`이고, 패키지 이름은 `@ranikun-labs/react-ui`야(GitHub Packages 비공개, ESM 전용).
- **들어 있는 것:** `Card` 계열, `Button`, `Input`, `Badge`, `StatusNotice`, `Dialog`, `StateView`, `cn`, `FOUNDATION_*` 상수, `theme-bridge.css`.
- **필수 prop:** `Input`은 `label`, `Dialog`는 `cancelLabel`이 필수야. 정확한 목록은 `packages/react-ui/src/index.ts`와 `packages/react-ui/README.md`가 정본이야.
- **설치와 인증:** `packages/react-ui/README.md`(소비하는 법)와 `packages/react-ui/PUBLISHING.md` §5를 따라. 여기에 복사하지 않아.
- **Theme:** `themes/theme.{finance,carelog}.{light,dark}.css`야. `scripts/theme-gen.mjs`가 토큰에서 생성하니 손으로 고치지 마. 선택자는 `[data-product][data-mode]`이고 규칙은 `themes/theme-contract.md`에 있어.
- **Tailwind v4:** `packages/react-ui/theme-bridge.css`가 Theme 변수를 Tailwind 토큰 클래스로 이어 줘.
- **Dev AI 브랜드 색은 정식이야:** `tokens/brand.devai.light|dark.tokens.json`(v1.3.0, Owner 승인). 제품 화면에 아직 적용되지 않았어. 적용은 제품 PR 뒤에만 말해.
- **제품이 이미 쓰는지:** 각 제품의 `package.json`이 정본이니 거기서 먼저 확인해. 2026-12-26에 본 제품 `origin/dev`에서는 Carelog가 react-ui 0.4.0, Finance가 0.1.0을 쓰고 Dev AI는 쓰지 않아. 게시 상태와 확인한 커밋은 `products.md`에 있어.
- **작업 방법:** 외부 사용자용 AI 디자인 Skill은 **입출력 계약 초안 · 실행 경로 없음 · 공개·활성화 보류** 상태야. 내부용 디자인 Skill은 `ranikun-labs/oh-my-ai` dev의 `skills/design/`에 있어(2026-12-22 확인). Skill은 "어떻게 일할지"이고, 무엇이 맞는지는 이 저장소의 문서·토큰이 정본이야.
- 공통 UI에 없는 요소가 필요하면 §7 기준으로 올려. 제품 안에 복사본을 새로 만들지 마.

## 7. 새 요소를 공통에 올리는 기준

- 기존 요소로 표현할 수 없다는 이유를 적고, 화면 안 인라인 보정으로 먼저 해결해. 이 보정은 `verification/literal-exceptions.json`의 `known_debt`에 기록돼.
- **두 제품 이상에서 같은 역할·동작이 확인되면** 보강 후보로 올려.
- 독립 검수 → Owner 승인 → 토큰·`ds.css`·명세·QA를 함께 갱신해.
- 토큰 이름 변경은 major 변경이야.

## 8. 검증 실행

```
bash verification/run-gate.sh        # check.py·qa_static.py·interaction-test.js만 실행(시안·preview 검사). react-ui는 .github/workflows/react-ui.yml이 따로 검증. exit 0만 PASS
bash verification/fault-inject.sh    # 게이트가 실패를 잡는지 확인(임시 복사본에서)
```

- 결과는 `verification/out/*.json`, `verification/gate-summary.md`에 남아.
- 결과 종류: PASS / FAIL / ERROR / NOT_RUN / MISSING. 필수 항목이 하나라도 PASS가 아니면 전체 FAIL이야.
- 자동 판정이 안 되는 항목(시각 품질, Strong의 타당성, 문구의 자연스러움)은 사람 또는 독립 검수자가 판정해.

## 9. 승인 경계 (하지 마, Owner 결정)

- 토큰 값·이름 변경, Carelog LOCK 변경, CTA 문구를 "쓰기"로 바꾸기
- 서버 초안 영속 저장, 질문 원문 저장, Privacy, API·DB, Decision Context 영속화 구현
- "AI에게 물어보기" 계약 여부, 초안 교체 시점, 데스크톱 최종 제작 범위
- Git 정본 위치 결정, 게시본(캔버스) 교체, Figma·FE·BE 변경

## 10. 알려진 미검증

- 스크린리더, 실기기, 200% 확대, 색각
- 작성 화면 흐름(5~7단계), Guest 복귀 흐름
- 실제 Figma 이관
- 캔버스가 생성하는 tokens.css로의 렌더(이 묶음은 수작업 매핑으로 검증)
