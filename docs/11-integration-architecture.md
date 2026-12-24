# 11. 통합 아키텍처 계약 (Design System v2, Phase 1)

> **상태: Owner 방향 승인(2026-12-17). 정본 발효·Token 확정·Validator/CI 변경 아님. 병합은 Owner Gate.**
> **예외: §1.3(제품별 설계 자유도)만 2026-12-23 Owner 승인으로 적용한다. 이 개정안이 main에 병합된 때부터다.** 나머지 절의 상태는 그대로다.
> 이 문서는 정본 규칙(`docs/01~10`, `docs/rules/*`, `tokens/*`, `verification/*`)을 바꾸지 않는다. 방향이 승인된 설계를 한 곳에 옮겨 적은 계약 요약이다.
> 승인 범위는 Phase 1~2까지다. Phase 3 이후는 자동 착수하지 않는다.
> 이 문서의 UNKNOWN·NOT_RUN은 원문 상태 그대로이며 PASS로 바꾸지 않았다(§10).
> 출처 표기: 설계 원문 = main의 `docs/proposals/2026-12-ds-v2/`(비규범 제안). 아래 `[출처]` 줄은 그 안의 파일·절이다.

## 0. 이 문서가 해결하는 문제

Foundation(규칙·토큰·게이트)은 있지만 철학에서 제품 코드까지 이어지는 길이 끊겨 있다.
같은 Button·Badge·EmptyState가 제품마다 따로 있고, 제품 CSS 변수를 사람이 복사한다.
이 문서는 그 길의 **계층, 의존 방향, 책임 경계, 개정 방식**을 한 곳에 정한다.
V1(Foundation v1.1.8)을 폐기하거나 메이저 버전을 정하지 않는다.

지금 가능한 일, 이번 변경, 아직 안 되는 일은 다음과 같다.

| 구분 | 내용 |
|---|---|
| 지금 가능 | 기존 Foundation 문서·토큰·DS 내부 게이트, 공통 Dialog(구현됨, `react-ui` 0.3.0부터 게시본에 포함) |
| 이번 변경 | 이 계약 문서 1개 추가(문서만) |
| 아직 안 됨 | Foundation C6·C12 개정, C9 가운데 제목 크기 말고 나머지, Dev AI 토큰(후보), 공통 Dialog의 제품 적용, 콘텐츠 검사, 제품 Theme 전환(미착수) |

## 1. L1~L6 계층과 의존 방향

[출처] `detail/detailed-design.md` §2.1, §2.2

| 계층 | 책임 | 정본 위치 | 제품 독립 여부 |
|---|---|---|---|
| L1 철학·품질 기준 | 왜, 무엇을 지키나 | `docs/02`, `docs/04` | 공통 |
| L2 Foundation | Primitive·Semantic·Mode·Density·접근성 규칙과 토큰 | `tokens/*.tokens.json`, `docs/02·04·05·06`, `docs/rules/*` | 공통(값 하나) |
| L3 Brand·Theme | 제품 정체성(색, 허용 위치, 제품에 고정된 Density)을 제품별 CSS 변수로. 분위기와 표현 방향은 제품이 정한다(§1.3) | `tokens/brand.<product>.<mode>.tokens.json` + Theme 계약([`themes/theme-contract.md`](../themes/theme-contract.md)) | 구조 공통, 값은 제품 |
| L4 공통 React UI | 접근성·상태·키보드가 보장된 컴포넌트 | `packages/react-ui` | 공통 |
| L5 Patterns | 컴포넌트 조합·화면 구조의 출발점. 제품 배치를 한 모양으로 처방하지 않는다(§1.3) | `docs/`, 조합 코드는 중복 근거가 생기면 react-ui | 출발점은 공통, 실제 배치와 업무 흐름은 제품 |
| L6 제품 FE·경험 | 업무 로직·제품 용어·라우팅, 화면 구성·정보의 양과 순서·공간 리듬·Navigation·Layout·사용자 흐름(§1.3) | 각 제품 저장소 | 제품 |

지원 체계(RPF, Design Skill, Validator, Design Gate/Review)는 L1~L5를 읽거나 가리키기만 하며 규범을 복사하지 않는다.

### 1.1 의존 방향

- 화살표는 L1에서 L6으로 한 방향이다.
- 하위가 상위를 읽는 것은 허용한다. 상위가 하위(특정 제품)를 아는 것은 금지한다.
- L2는 제품 이름을 정본 규범에 두지 않는다.
- 계층 간 자동 의존성 그래프 도구, 제품별 포크, 계층별 저장소는 만들지 않는다.

### 1.2 소비 계약 (공통 React UI)

[출처] `detail/detailed-design.md` §8.1

- 컴포넌트는 Semantic·Brand·Density 토큰만 읽는다. `palette.*`를 직접 쓰지 않는다.
- 공통 React UI(L4)에는 **제품 이름·제품 문구·업무 로직을 넣지 않는다.** `if (product === ...)` 형태의 분기를 금지한다.
- 제품 차이는 L3 Theme(`<html data-product data-mode data-density>`)와 props·슬롯으로만 전달한다.
- 컴포넌트가 쓰는 Foundation 유틸리티·CSS 변수의 정의 주체는 Theme CSS(생성물)이며, react-ui는 필요한 변수 목록을 선언한다.
- 한 컴포넌트를 react-ui와 제품이 동시에 정본으로 갖지 않는다(중복 소유 금지).
- 경계 시험: "다른 제품이 이 이름·값을 바꿔도 내 화면이 안 깨지는가?" 아니면 공통에 넣지 않는다.

### 1.3 제품별 설계 자유도 (Owner 승인 2026-12-23)

제품은 색뿐 아니라 정보 밀도, 공간 리듬, 화면 구성, Navigation, Layout, 사용자 흐름까지 정한다. L1~L6 계층은 그대로다.

| 구분 | 대상 | 바꾸려면 |
|---|---|---|
| 공통이 정하는 것 | 접근성, 상태의 의미, 토큰 이름과 값, 컴포넌트 구조와 동작, 안전 계약(§2.3), 행동 강도(`docs/02-foundation.md` §7)와 Key 규칙(같은 문서 §10.1), 지원 밀도 조합(같은 문서 §2), `docs/rules/`의 필수 규칙 전부(저장 결과와 중복 저장 방지, 움직임과 불러오는 화면, 폭, 두 칸 동작, 문구, 날짜, 장식) | Design System Owner 승인과 정본 개정 |
| 공통이 출발점만 주는 것 | 화면 유형별 배치(`docs/02-foundation.md` §10.5) | 제품이 아래 이유를 적고 바꾼다. Design System 승인은 필요 없다 |
| 제품이 정하는 것 | 한 화면에 둘 정보의 양과 순서, 묶음 사이의 리듬(간격 스케일 안에서), 화면 구성, 메뉴 수·이름·묶는 기준, 면의 수와 나누는 방식, 사용자 흐름, 분위기, 움직임의 방향(어느 화면에 무엇을 쓸지. 시간 상한과 조건은 `docs/rules/motion.md`) | 제품 Owner 결정. 이미 정한 제품 계약(메뉴, 화면 틀, 문구)은 그 계약의 승인 절차를 먼저 거친다 |

- **공통 규칙은 제품 배치를 한 모양으로 처방하지 않는다.** 화면 유형 표는 출발점이다.
- 출발점과 다르게 놓을 때 적는 이유는 네 가지다: 사용자가 하려는 일, 고른 배치, 버린 대안, 375 폭에서의 재배치. 화면 README나 승인된 제품 문서에 적는다.
- **다른 제품과 다르게 보인다는 것만으로는 이유가 아니다.** 사용자 일에서 나온 이유가 있으면 다른 제품과 같은 배치여도 된다.
- **여기서 "정보 밀도"는 한 화면에 둘 정보의 양과 순서다. Density 토큰이 아니다.** 제품에 고정된 지원 조합(`docs/02-foundation.md` §2)을 늘리거나 바꾸지 않는다.
- **사용자 흐름의 자유는 화면의 순서와 이동을 정하는 것이다.** 저장 결과 표시, 재시도, 중복 저장 방지 규칙(`docs/rules/save-outcome-and-next-action.md`)을 바꾸는 뜻이 아니다.
- 이 자유로 새 토큰·계층·패키지를 만들지 않으며, 공통 컴포넌트에 제품 분기를 넣지 않는다(§1.2).

## 2. 책임 경계: Visual / Content / Interaction

[출처] `content/content-system.md` §3.1~3.3

같은 저장소 안에서 문서·검사 구획만 나눈다. 새 저장소·패키지·Hook·플랫폼은 만들지 않는다.

| 축 | 다루는 것 | 책임 계층 |
|---|---|---|
| Visual | 색·타이포·간격·반경·모션·컴포넌트 모양 | L2·L3·L4 |
| Content | 글의 목소리·용어·정보 순서·슬롯 역할·길이 정책·상태 문구·번역 계약 | L2(규칙 형식), L5(문구 틀 구조), L6(실제 문구) |
| Interaction | 포커스·키보드·상태 전환·모션 | **L4(컴포넌트 동작), L5(화면 흐름 구조), L6(제품 화면 연결)** |

**Interaction은 L4·L5·L6의 책임이다. 별도의 Interaction System, 패키지, Registry, 플랫폼을 신설하지 않는다.**

### 2.1 소유권

| 대상 | 소유 |
|---|---|
| 말투·틀·금지어·날짜·길이 정책의 **형식과 기준** | Design System(공통) |
| 제품 용어집 **내용**, 화면 문구, 번역 리소스 | 각 제품 저장소(제품 소유) |
| 공통 컴포넌트의 기본 접근 이름·상태 라벨 | 제품이 props로 주입 |
| 법적 문구(개인정보·약관·동의) | 제품 정본(디자인이 바꾸지 않음) |

문자열은 **형식=DS, 내용=제품**이다.

### 2.2 의미 소유와 표현 소유

- **의미 소유**: 인증·OAuth·동의의 의미(무엇을 허용하는가, 허용·미허용 범위, 보안 경고, 필수 동의)는 Identity/OAuth 및 해당 도메인이 소유한다.
- **표현 소유**: 그 의미를 화면에 나타내는 방식(문구 틀·슬롯·길이·배치)은 Product와 Design System 계약이 소유한다.
- 이 문서는 실제 인증·OAuth 계약을 바꾸지 않는다.

### 2.3 필수 정보 삭제 금지

- 필수 보안·권한·동의·오류 정보는 **삭제하지도 말줄임하지도 않는다.**
- 요청 앱 이름뿐 아니라 허용 범위, 미허용 범위, 보안 경고, 필수 동의 슬롯도 전체 표시한다.
- 글자 수는 경고 기준이고, 판정은 실제 렌더 결과로 한다. 길이 상한을 넘었다고 필수 정보를 빼지 않는다.

## 3. Content System 결정 CT1~CT6 (Owner 방향 승인)

[출처] `owner-decisions.md` §2, `content/content-system.md` §16

CT1~CT6은 Content 결정이며, Foundation 개정 후보 C4·C6·C9·C12와 ID가 다르다.

| ID | 승인된 방향 | 비고 |
|---|---|---|
| CT1 | 규범은 기존 `docs/rules/`를 확장한다. 새 `docs/content/` 폴더는 만들지 않는다 | 실제 규칙 개정은 별도 PR |
| CT2 | 금지어 variant는 Dev AI 개발자 연결 안내 영역에 한정한다 | 일반 화면은 금지 유지 |
| CT3 | 합니다체는 법적 고지에 한정해 허용한다 | |
| CT4 | 번역 키 전환은 V0.1 이후 점진적으로, 신규·수정 화면부터 | V0.1 범위 불변 |
| CT5 | 신규 콘텐츠 검사는 경고 모드로 시작한다 | 차단 승격은 별도 Owner 승인. 기존 필수 Gate는 낮추지 않음 |
| CT6 | 제품 용어집 내용은 각 제품이 소유하고 DS는 템플릿만 제공한다 | |

## 4. Foundation 개정 방식 (D3)

[출처] `detail/detailed-design.md` §6.3

- 개정 대상은 C4·C6·C9·C12 네 건의 문구뿐이다. 토큰 값은 바꾸지 않는다.
- **C4(브랜드 면), C6(상태 아이콘), C9(랜딩 큰 글자 예외)는 각각 별도 개정 PR, 독립 검수, Owner Gate를 거친다.** 한 건의 승인이 다른 건을 승인하지 않는다. C9 가운데 제목 크기는 2026-12-24 Owner 지시로 `docs/02` §5에 반영되고 main 병합 때 확정된다.
- 이 문서는 정본 규칙을 바꾸지 않는다. 승인 전 후보는 Foundation 준수 또는 제품 적용 승인으로 읽지 않는다.
- C4·C6·C9 중 게이트 데이터(`verification/*`)를 건드리는 변경은 게이트 변경이므로 독립 검수를 끝까지 반복한다.
- 신규 범용 Registry·Hook·검사 엔진은 만들지 않는다.

### 4.1 C12 후보 등록 (지원 조합)

C12는 **후보 등록만** 한다. `docs/02-foundation.md:23`의 "지원 조합 4개 제한"은 그대로다.

| mode | product | density | 상태 |
|---|---|---|---|
| light | Dev AI | comfortable | **후보(미승인)**. 정본 지원 조합 아님 |

- Phase 2에서는 후보 상태로 Brand Token·조합을 검증한다.
- Phase 5(Pilot)에서 D2(Dev AI 후보 팔레트)와 **같은 변경 단위**로 발효 여부를 Owner가 결정한다.
- 발효 시에만 `docs/02-foundation.md:23`의 4개 제한, `docs/10-followups.md`의 FG-1, 관련 검사·조합 목록을 함께 갱신한다. 그 전에는 갱신하지 않는다.

## 5. Token·Theme 연결 방향 (D4)

[출처] `detail/detailed-design.md` §7, §13.3

- 작은 CSS 생성 스크립트로 Foundation·Brand Token에서 Theme CSS를 만든다. 수작업 복사와 Drift를 줄이는 것이 목적이다.
- Style Dictionary, Component Token, 별도 플랫폼은 도입하지 않는다(필요가 입증되기 전까지).
- 기존 tokens-baseline과 필수 CI Gate는 보존한다.
- 상세 계약은 [`themes/theme-contract.md`](../themes/theme-contract.md)에 둔다. 이 문서는 내용을 복제하지 않는다.
- 제품 Theme의 실제 전환과 화면 적용은 Phase 6 이후이며 이번 승인 범위 밖이다. Finance·Carelog 기존 적용값은 보존한다.

## 6. Dev AI 후보 팔레트 (D2)

- Dev AI의 Forest Green 계열 팔레트와 Art Direction은 **미승인 후보**다.
- 공통 Foundation 규칙과 공통 React UI(L4)에 결합하지 않는다. 제품 Brand Token으로만 검증한다.
- 정본 병합은 Phase 5(Pilot) 이후 Owner 승인으로만 한다. Dev AI V0.1 범위는 바뀌지 않는다.
- Finance·Carelog 브랜드 색은 재선정하지 않는다. Carelog Status Rail 현행 계약은 유지한다(D5).

## 7. Dialog 순서 (D6)

- 공통 React UI의 **Dialog 컴포넌트 설계·개발(Phase 3)은 Dev AI 전역 파랑 정리에 종속되지 않는다.**
- **Dev AI 제품의 실제 Dialog 적용만** Phase 5의 전역 파랑 정리와 검증이 끝난 뒤로 제한한다.
- Dev AI V0.1 출시 범위는 바꾸지 않는다.
- Phase 3 이후는 자동 착수하지 않는다.

## 8. 품질 기준

- Apple 수준의 시각 완성도, Toss 수준의 접근성과 문구 명료성을 품질 목표로 삼는다.
- 외부 브랜드의 색·문구·화면을 **복제하지 않는다.** 전문 서비스는 기능·정보 구조 참고에 한정한다.
- 브랜드 이름은 정식 결정 전까지 "Dev AI"로 쓴다.

## 9. 승인 경계 요약

| 항목 | 상태 |
|---|---|
| 통합 아키텍처 방향(D1·D3·D4·D7) | 방향 승인. 문서·계약 수준 |
| CT1~CT6 | 방향 승인. 규칙 개정은 별도 PR |
| 제품별 설계 자유도(§1.3) | Owner 승인(2026-12-23). 제품의 현행 메뉴·화면 계약을 바꾸는 승인이 아님 |
| C4·C6·C9 | 각각 별도 PR·독립 검수·Owner Gate 필요. C9 가운데 제목 크기는 2026-12-24 Owner 지시로 `docs/02` §5에 반영되고 main 병합 때 확정 |
| C12 | 후보 등록만. 발효는 Phase 5에서 D2와 함께 결정 |
| D5 | Carelog Status Rail 현행 유지 |
| D6 | 공통 Dialog 개발과 Dev AI 적용 분리 |
| H1(하단 브랜드 밴드), H2(Hero 정보 패널·장식), H3(Hero 외 제목 크기·자간) | **보류.** Pilot 시안과 측정 후 결정. 승인 전에는 Foundation 준수로 쓰지 않음. H2 가운데 정보를 담은 브랜드 머리 면 하나는 2026-12-24 Owner 결정으로 `docs/rules/decoration.md` §1.2·§1.3이 정하고, 패널과 도형의 구성은 계속 보류. H3 가운데 제목 크기는 2026-12-24 Owner 지시로 `docs/02` §5 "더 큰 제목"이 정하고 main 병합 때 확정되며, 자간은 계속 보류 |
| H4(Dev AI 팔레트·Art Direction) | D2에 흡수. 별도 승인 없음 |
| Foundation 발효, Token 확정, Validator·CI 변경, 제품 적용·배포 | 이 문서 범위 밖. 별도 Owner 승인 |

## 10. 미확인 항목 (원문 상태 유지)

[출처] `detail/detailed-design.md` §17

| 항목 | 상태 |
|---|---|
| 제품 앱 실제 렌더(현행·후보), 대표 토큰의 최종 적용값 | NOT_RUN |
| `@ranikun-labs/react-ui` 게시본 실제 조회, 인증 설치, Smoke | NOT_RUN. 게시 자체는 확인됨(0.3.0 게시 run 50978969771, 0.4.0 게시 run 51093545063, 모두 2026-12-22 성공) |
| 랜딩 후보의 자동 검사, 390px, 200% 확대, Reflow, 비텍스트 대비, 스크린리더 | NOT_RUN(실행 전까지 유지) |
| Hero 장식 개수·높이 1/3 측정 | NOT_RUN |
| Dev AI 다크 모드 | 공식 미지원, 탐색용 시안. 대비 미검증 |
| 한쪽 테두리 출처(`docs/rules/decoration.md` §9) | UNKNOWN |
| `omai-bplus`와 `oh-my-ai-fe`의 관계(이름 변경 여부) | UNKNOWN. 접근 불가(HTTP 403), 추정하지 않음 |
| design-system 브랜치 보호·필수 체크, CODEOWNERS 부재 의미 | UNKNOWN |
| Tailwind v4 전 제품 사용 | UNKNOWN |
| 실제 한국어 폰트 줄바꿈·굵기(실기기) | UNKNOWN |
| 카드 중첩 자동 검사 존재 여부 | UNKNOWN |
| 이 문서 전체의 독립 검수 | #60 독립 검수 완료(MERGE_READY) |

## 11. 알려진 한계

- §1.3을 뺀 나머지는 설계 원문의 요약 계약이며 규범이 아직 아니다. §1.3은 2026-12-23 Owner 승인으로, 이 개정안이 main에 병합된 때부터 적용한다. 정본 규칙 개정은 §4의 별도 PR에서 이뤄진다. 그중 C4는 #59로 정본에 반영됐다. C9 가운데 제목 크기는 2026-12-24 Owner 지시로 `docs/02` §5에 반영되고 main 병합 때 확정된다. C6·C12는 아직 반영되지 않았고 Owner Gate가 남아 있다.
- `themes/theme-contract.md`는 #61로 병합됐다. 이 문서는 그 내용을 복제하지 않고 링크한다.
- `MANIFEST.sha256` 대상 문서가 아니므로 이 문서는 해시 보호를 받지 않는다. MANIFEST 편입 여부는 Owner Gate에서 정한다.
- `AI_START_HERE.md` §6, `docs/02-foundation.md` §10.5, `docs/04-guidelines.md` §4는 §1.3만 가리킨다. README에는 이 문서로 가는 링크가 없으며, 필요 여부는 별도 판단이다.
