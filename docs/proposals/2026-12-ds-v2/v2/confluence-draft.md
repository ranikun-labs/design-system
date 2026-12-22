# Design System 통합 아키텍처 및 제품화 고도화 — 목표 구조 시안

> 상태: **시안(Draft)** · 확정 아님 · Git·Jira·Confluence에 아무것도 쓰지 않았다.
> 작업명: **Design System 통합 아키텍처 및 제품화 고도화.** V1을 폐기하거나 처음부터 다시 설계하는 작업이 아니다. 메이저 버전(V2 등)은 정하지 않는다.
> 이름 주의: Confluence 54427649의 "Dev AI Design v2"는 Dev AI 화면 작업이다. 이 문서의 작업과 이름을 섞지 않는다.
> 값 표기: **[실제]** 저장소에서 읽은 현행 값 · **[예시]** 이번 시안이 만든 값(확정 토큰 아님) · **[제안]** 승인 필요 · **[계산]** 이 세션 계산값.
> 짝 문서: `brand-art-direction.md`(제품별 Brand·Art Direction 상세) · `ds-v2.html`(시각 시안)

## 0. 결론 (30초)

- **해결할 문제**: 디자인 규칙(Foundation v1.1.8)과 토큰은 잘 만들어져 있는데, 제품 코드까지 이어지는 길이 끊겨 있다. 같은 Button이 저장소 4곳에 복사돼 서로 달라지고, 제품 CI는 어긋남을 못 잡는다.
- **원칙**: 하나의 공통 디자인 철학, 제품별 브랜드 정체성, 하나의 공통 UI 구현 체계, 독립적인 제품 경험.
- **제안**: 토큰 정본 → Semantic → Product Theme → Component Token → CSS/React UI 한 방향 흐름을 만들고, 제품은 복사하지 않고 `@ranikun-labs/react-ui`를 가져다 쓴다. 기존 브랜드 색(Dev AI 파랑, Finance 파랑, Carelog Teal)은 **바꾸지 않는다.**
- **품질 기준**: 최우선 레퍼런스는 Apple×Toss(철학·UI·UX·문구). 복제가 아니라 자체 디자인 언어를 유지한다.
- **지금 가능한 것**: 규범 문서·JSON 토큰·디자인 게이트(design-system 저장소 안)·Design Skill.
- **이번 시안이 한 것**: 목표 구조와 단계 계획을 그렸다. **구현·승인·제품 반영은 하지 않았다.**
- **Owner가 정할 것**: §14(7개). 가장 큰 것은 Dev AI 브랜드 정본과 대비 처리(D-3), 토큰 연결 방식(D-5).

## 1. 이번 보강에서 새로 확인한 사실 (읽기 전용)

| 사실 | 값·근거 |
|---|---|
| Dev AI 브랜드 색이 한 저장소에 둘 | 전역 `--primary #3182f6`(승인 상태 불명) / `.beta-landing --product-green #216247`(주석: "후보, 미승인") — `oh-my-ai-fe@dev:src/styles/globals.css`, `product-tokens.css` |
| Dev AI `#3182f6` 위 흰 글자 대비 | **3.71:1** [계산] — 4.5:1 미달, 3:1 충족. 사실로 유지 |
| Dev AI 입력 테두리 | oklch(0.9 0 0) on 흰색 ≈ 1.35:1 [계산] — 비텍스트 3:1 미달 |
| Dev AI Button/Card | Button h46·shadow-xs·disabled 50% / Card border+shadow-sm — `oh-my-ai-fe@dev:src/components/ui/*` (Foundation: 카드 테두리·그림자 없음) |
| Finance 실제 Primary | `#1d64d8`(Dark `#4f95ff`), 컨트롤 48, Comfortable — `finance-harness-fe@dev:src/styles/globals.css` |
| Finance 헤더 표기 | "Design Foundation v1.0.0" (정본은 v1.1.8) — 표기 Drift |
| Carelog 실제 Teal | `#007974`(Dark `#3cb7ab`, 글자 `#0b1220`), Compact, 컨트롤 44, 상태 레일 3px — `carelog-fe@dev:src/styles/globals.css` (Owner 확정 2026-12-09, RPL-468) |
| 이전 초안의 Carelog `#0b7a73` | **예시였고 실제 값이 아니다.** 이번 문서는 실제 `#007974`로 교체 |
| 세 제품 공통 | Pretendard Variable, 반경 card 16/control 10, 포커스 2px+offset 2px, 상태색은 브랜드와 독립 |
| react-ui 현황 | `@ranikun-labs/react-ui@0.1.0` = Card + `cn` — `design-system@dev:packages/react-ui` |
| Foundation 철학 | 차분한 기본(B)+핵심에만 강하게(C), 위계는 크기·굵기·명도, 브랜드색은 행동·선택에만, 카드 테두리·그림자 없음, 안내 섹션당 1개 — `design-system@dev:docs/02·04` |

값 출처 전체 표는 `brand-art-direction.md` §1.

## 2. Apple×Toss 품질 기준 × Foundation 기존 철학 (제안, 계약 변경 아님)

Apple: 정제된 디테일, 타이포·위계, 여백·정렬, 일관 컴포넌트, 자연스러운 모션, 접근성, 콘텐츠 중심, 장식 최소.
Toss: 복잡한 기능을 쉽게, 명확한 다음 행동, 쉬운 한국어 UX Writing, 우선순위·점진적 공개, 직관적 금융·데이터 표현, 오류·로딩·빈 상태, 간결한 입력, 인지 부담 감소.
복제·브랜드 모방은 하지 않는다.

| 기준 | Foundation 현행 | 판정 | 보강 제안 |
|---|---|---|---|
| 디테일·여백·정렬 | 간격 스케일 4~48, 역할별 여백 표 | 유지 | — |
| 타이포·위계 | 9개 역할, 위계=크기·굵기·명도 | 유지 | 숫자 `tabular-nums` 규칙 추가 검토 |
| 일관 컴포넌트 | 컴포넌트는 Semantic·Brand·Density만 읽음 | 보강 | 구현이 제품마다 복사 → react-ui로 수렴 |
| 자연스러운 모션 | `motion.md` 120/200/280ms 상한 | 유지 | — |
| 접근성 | 4.5/3:1, 포커스 2px, 320px 리플로 | 유지 | 제품 CI에서 기계 검증(§9) |
| 콘텐츠 중심·장식 최소 | 장식 아이콘 금지, 카드 테두리·그림자 없음 | 유지 | Dev AI 카드와 불일치 정리 |
| 복잡한 기능을 쉽게·점진적 공개 | 행동 위계(Strong 0~1) | 보강 | 점진적 공개 패턴 문서 |
| 명확한 다음 행동 | 저장 결과·다음 행동 규칙(필수) | 유지 | — |
| 쉬운 한국어 UX Writing | `ux-writing.md` U1~U4 | 유지 | Dev AI 영어 용어(MCP 등) 처리 한 줄 |
| 직관적 금융·데이터 표현 | 숫자·날짜 표기 규칙 | 보강 | 표·차트 규칙, 차트 색 |
| 오류·로딩·빈 상태 | 저장 결과 규칙 중심 | 보강 | 공통 패턴(§8) |
| 간결한 입력 | 제품별 폼 | 보강 | 입력 구현 4종 수렴 |
| 인지 부담 감소 | 섹션당 안내 1, key-value 1 | 유지 | — |
| 데스크톱 고밀도(Finance) | Finance=Comfortable 고정, 터치 44 | **충돌** | 데스크톱 표 행만 예외 여부 → D-6 |
| 카드 스타일(Dev AI) | 테두리·그림자 없음 | **충돌** | Dev AI 현행이 border+shadow-sm → Theme 전환 때 정리 |

## 3. 레퍼런스 역할 분리

| 영역 | 기준 레퍼런스 | 쓰는 방식 | 쓰지 않는 방식 |
|---|---|---|---|
| 철학·UI·UX | Apple×Toss | 품질 기준(디테일·위계·여백·접근성) | 화면·색·브랜드 복제 |
| 타이포·여백·인터랙션 | Apple×Toss | 위계·리듬·반응 기준 | — |
| UX Writing | Toss 중심 | 쉬운 말, 결과+다음 행동 | 영어·내부 용어 노출 |
| 제품 기능·업무 구조·테이블·차트 | 분야 전문 서비스(Linear, Vercel, Raycast, TradingView, Koyfin, Attio 등) | **기능·정보 구조 참고만** | **시각 스타일 채택 안 함** |
| 구현 | shadcn/ui 기반 `@ranikun-labs/react-ui` | 소스 소유·게시·제품은 import | 제품별 복사 |

레퍼런스는 영감이 아니라 "무엇을 어디서 참고하나"를 고정하는 표다. 서비스 이름 목록은 예시이며, 실제 참고 시 기능·정보 구조만 문서에 근거와 함께 남긴다.

## 4. 목표 구조 — 6계층 + 지원체계

```
 1 철학            Apple×Toss 품질 기준 + Foundation 철학 (왜)
 2 Foundation      토큰 정본(DTCG JSON): palette·space·radius·motion·density
 3 Brand·Theme     Product Brand Identity + Theme 변수(devai / finance / carelog)
 4 공통 React UI   @ranikun-labs/react-ui (shadcn 소스 소유)
 5 공통 Patterns   로딩·오류·빈 상태, 폼, 목록·상세 등
 6 제품 FE·경험    Dev AI · Finance · Carelog (업무 로직·화면)
 지원체계: RPF(제품 템플릿) · Design Skill · Design Validator · Design QA·CI
```

원칙: **하나의 공통 디자인 철학, 제품별 브랜드 정체성, 하나의 공통 UI 구현 체계, 독립적인 제품 경험.**
이전 초안은 "UI Patterns" 5계층·제품 FE 6계층이었고, 이번에 "철학/Foundation/Brand·Theme"으로 앞 계층을 나눠 6계층으로 다시 맞췄다. 계층 이름 변경은 제안이다.

### 실행·검증 분리
| 역할 | 하는 일 | 하지 않는 일 |
|---|---|---|
| Skill | 작성 규칙·체크리스트 안내 | 코드 강제 |
| React UI | 컴포넌트 구현·접근성·상태·키보드 | 제품 색·업무 결정 |
| Product Theme | 제품별 변수 값 매핑 | 컴포넌트 구조 변경 |
| Validator·CI | 객관 검증(토큰 drift·접근성·컴포넌트 계약) | 미적 판단 |
| Visual Review(사람) | 인상·톤·밀도 확인 | 반복 규칙 검사 |

## 5. 제품별 Brand Identity · Art Direction 요약 (상세는 `brand-art-direction.md`)

| 항목 | Dev AI | Finance | Carelog |
|---|---|---|---|
| 목적·사용자 | AI에 개발 도구 연결하는 개발자 | 투자 판단 검토·기록·복기 개인 | 일정·방문·기록을 반복 처리하는 치료사 |
| 핵심 가치 | 전문적이지만 부담 없는 AI 개발 도구 | 데이터가 많아도 판단이 쉬운 화면 | 빠르고 틀리지 않는 반복 |
| 브랜드 색 [실제] | `#3182f6`(후보 초록 `#216247` 별도) | `#1d64d8` / dark `#4f95ff` | `#007974` / dark `#3cb7ab` |
| 밀도 | Comfortable [제안] | Comfortable 고정 | Compact |
| 컨트롤 높이 [실제] | 46 | 48 | 44 |
| 가장 큰 열린 문제 | 흰 글자 3.71:1, 브랜드 정본 | 데스크톱 고밀도 vs Comfortable 고정 | 호환 별칭 정리 |
| 지양 | 딱딱한 개발자 UI | 장식, 복잡한 색 | 느린 탐색 |

Dev AI `#3182f6` 대비 옵션(확정 아님): A 현행 유지+큰 글씨 규칙 / B 어두운 글자 5.04:1 / C 한 단계 진한 파랑(예시 `#2b72dd` 4.61:1, 브랜드 값 변경) / D 후보 초록 승인(7.23:1, 브랜드 교체). 상세와 추천은 brand-art-direction §2.5.

## 6. 책임 분리 — 공통 패키지 vs 제품 FE

| 공통 패키지(react-ui) 책임 | 제품 FE 책임 |
|---|---|
| 컴포넌트 구현, 접근성(역할·이름·상태) | 업무 로직·데이터 흐름 |
| Variant / Size | 제품 경험·화면 구성 |
| 상태: default·hover·focus-visible·disabled·loading·error | 도메인 컴포넌트(예: 일정 행, 판단 기록 카드) |
| 키보드 동작·Focus 관리 | Theme 설정(`data-product`, 변수 값 파일) |
| 토큰 연결(Component Token → CSS 변수) | 제품 용어·문구 |
| Theme 적용 방식 제공 | 제품 라우팅·네비게이션 |
| 테스트(컴포넌트 계약·접근성) | 제품 E2E |

규칙
- 패키지는 **제품 이름·비즈니스 로직에 의존하지 않는다**(`if (product === 'carelog')` 금지). 제품 차이는 변수 값으로만 표현한다.
- **Card 재사용**: 이미 게시된 0.1.0 Card를 세 제품이 같은 방식으로 쓰게 하는 것이 첫 단계다(Finance·Carelog dev는 소비 중, Dev AI는 아직 아님).
- Button·Input·Dialog·Select·Tabs·Badge·Table은 **실제 중복 근거(저장소별 사본·차이표)가 있을 때 하나씩** 확장한다. **일괄 도입 금지.**
- Radix는 Dialog·Select 등 상호작용 컴포넌트가 실제로 필요해질 때 판단한다(Button·Badge·Input 불필요).

## 7. 토큰 연결

**흐름(제안)**: Foundation → Semantic → Product Theme → Component Token → CSS / React UI

현행 문제 [실제]
1. JSON→CSS 변환이 없다. 세 제품이 `globals.css`에 값을 **손으로 복사**한다. Carelog는 파일 안에 `[FOUNDATION]`/`[CARELOG]` 구획과 "Finance origin/dev 7dd9590과 값이 같아야 한다"는 주석으로 사람이 Drift를 감시한다.
2. 제품마다 파일 구성이 다르다(Dev AI는 oklch 중립색, Finance는 셸 CSS 혼합, Carelog는 호환 별칭 포함).
3. 버전 표기가 어긋난다(제품 헤더 "v1.0.0" vs 정본 v1.1.8).
4. 제품 CI에는 값 비교가 없다(RPL-454).

| 대안 | 내용 | 장점 | 비용·위험 | 시각 회귀 위험 |
|---|---|---|---|---|
| A. 수작업 + Drift 검사 | 지금 구조 유지. 정본에서 기대값 맵(JSON)을 읽어 제품 `globals.css` 변수와 비교하는 작은 스크립트를 CI에 둠 | 변경 가장 작음, 화면 변화 0, RPL-454와 직결 | 복사 작업은 남음. 검사 유지 필요 | **없음**(값을 바꾸지 않음) |
| B. 작은 JSON→CSS 스크립트 | design-system에 ~100줄 스크립트. 정본 JSON에서 토큰 CSS(`tokens.generated.css`)를 만들어 제품이 import | 복사 제거, 버전 자동 표기 | 제품 CSS 구조(Dev AI oklch, Carelog 별칭) 흡수 설계 필요 | 중간: 출력이 현행과 다르면 조용한 화면 변화 |
| C. Style Dictionary 등 도구 | 표준 도구로 다중 출력 | 확장성 | 새 의존성·학습·설정, DTCG 2025.10 지원 확인 필요(NOT_VERIFIED) | 중간~큼 |

추천 1개: **A.** 이유: 지금 가장 아픈 곳은 "어긋나도 아무도 모른다"이지 "복사가 번거롭다"가 아니다. A는 값을 건드리지 않아 시각 회귀가 없고, 기대값 맵 로직은 나중에 B의 생성기 입력으로 그대로 쓰인다. 버리는 것: 복사 작업 즉시 제거. **C는 필요성(반복 Drift 3회 이상, 다중 플랫폼 출력 필요)이 입증되기 전에는 비추천.**
**버전 표기**: 제품 `globals.css` 헤더 버전을 정본 VERSION과 비교하는 검사 1줄을 A에 포함한다(제안).

## 8. 공통 Patterns 후보

| 패턴 | 공통으로 둘 것 | 제품 업무 흐름(공통 아님) | 비고 |
|---|---|---|---|
| 로그인·가입 | 필드·오류·비밀번호 규칙 표시 | 인증 방식·가입 심사·정책 | 세 제품 모두 존재 |
| 설정 | 목록형 항목 행, 토글 | 항목 내용·권한 | |
| 목록·상세 | 행 구조, 선택 상태, 2-pane 전환 규칙 | 행 내용(일정·판단 기록) | 데스크톱 2단 vs 모바일 단일 화면 |
| 검색·필터 | 필터 칩·빈 결과 | 필터 기준·검색 대상 | |
| 폼 | 필드·라벨·오류·간결한 입력 | 필드 구성·검증 규칙 | 입력 구현 4종 수렴 대상 |
| Dialog·확인 | 결과를 말하는 문구 구조, 포커스 트랩 | 확인 대상·업무 영향 | Finance에 confirm-dialog 사본 |
| 로딩·오류·빈 상태 | 문구 구조(무슨 일→왜→다음 행동), 레이아웃 | 서비스별 원인·복구 행동 | EmptyState 3중 복사. **우선 후보** |
| 알림 | 떠 있는 알림 규칙(Foundation 정식) | 알림 내용 | |
| 데이터 테이블 | 헤더 고정·정렬·숫자 정렬 규칙 | 열 구성·업무 해석 | Finance 데스크톱 중심 |
| 차트·지표 | 색 규칙·접근성(표 대체)·기준일 위치 | 지표 정의·해석 | 차트 색 규칙은 Foundation에 아직 없음 |
| 반응형 | 구간 권고(0~767 / 768~1099 / 1100+) | 제품 Host가 우선 | |

주의: **모바일 카드 통일을 일괄 강요하지 않는다**(Carelog는 Compact 목록, Finance는 Comfortable 카드). **데스크톱 고밀도 화면(Finance 표·차트, Carelog 2단)도 같은 패턴 체계에서 다룬다.** 패턴화는 중복 근거가 있는 것부터 한다.

## 9. Skill / React UI / Theme / Validator·CI / Visual Review 책임 구분

| 영역 | 책임 | 증거 방식 |
|---|---|---|
| Skill(oh-my-ai Design, RPL-444) | 작성 규칙·체크리스트 안내, 새 계약(Theme·react-ui) 반영 | 문서 |
| React UI | 구현·접근성·상태 | 컴포넌트 테스트 |
| Theme | 변수 값 매핑 | 매핑표 |
| Validator·CI | **객관 검증**: ① 토큰 drift ② 접근성(대비·포커스) ③ 컴포넌트 계약 | 자동 |
| Visual Review | 인상·밀도·톤 | 사람 + 스크린샷 |

원칙: 객관 검증을 먼저 자동화하고, **미적 판단은 CI 강제 대상이 아니다.** **새 Hook·Gate·플랫폼을 만들지 않는다.** 기존 `design-system` 게이트 스크립트(`verification/check.py` 등, RPL-507)와 `shoot.js`를 제품 렌더에 확장하는 쪽이 새 도구보다 싸다.

### RPL-454가 막힌 이유와 제품 CI 연결안
- 확인된 사실: 제품 대상 토큰 Drift 검사기는 어느 저장소에서도 찾지 못했다. design-system README는 "정본 대비 Drift 검사: 없음(계획)"이다. 기존 대조(`check.py`)는 정본 자기 회귀이지 제품 비교가 아니다. (DIAG.md 조사 근거)
- 구조적 선행 조건 부족: 제품 `globals.css`를 정본 값과 비교하려면 ① 정본→제품 변수 매핑 계약(semantic↔shadcn 이름)과 ② 기대값 맵이 필요한데 둘 다 없다. 이것이 **차단 원인의 근거 있는 추정**이다.
- Jira 본문의 실제 차단 사유: **UNKNOWN**(읽지 않음). 확인 방법: RPL-454 코멘트·링크 읽기(`getJiraIssue`, 읽기 전용).
- 제품 CI 연결안(제안): ① 정본에서 기대값 맵(JSON) 생성 → ② 제품 CI에 `design:drift` 스텝 1개(변수 이름·값·헤더 버전 비교) → ③ 접근성은 기존 대비 테스트(Carelog `contrast.test.ts` 형태)를 세 제품에 맞춤. 시각 스냅샷 비교는 이번 범위가 아니다(선택).

## 10. 필수 · 선택 · 하지 않을 것 + 단계 로드맵

| 구분 | 항목 |
|---|---|
| **필수 구현** | Phase 0 정리 · 토큰 연결 계약(Theme 매핑표) · Drift 검사(A안) · react-ui Button(근거표 있는 것부터) · Carelog→Finance 소비 전환 · Dev AI 브랜드 정본·대비 결정 |
| **선택적 개선** | Badge·Input 추가 · 로딩·오류·빈 상태 공통 패턴 · Radix(Dialog 필요 시) · 접근성 CI · 시각 스냅샷 · 다크 테마 전 토큰 · 차트 색 규칙 · Finance 데스크톱 표 밀도 |
| **과설계(하지 않을 것)** | shadcn 전체 일괄 설치 · Style Dictionary 등 신규 도구(필요성 입증 전) · 새 Hook·Gate·플랫폼 · 미적 판단의 CI 강제 · 제품별 예외 컴포넌트 복사 · Dev AI V0.1(RPL-519) 범위 확대·지연 · 모바일 카드 일괄 통일 · 브랜드 색 교체 |

| Phase | 이름 | 완료 기준(안) |
|---|---|---|
| 0 | 정리 | 사본 차이표·Jira 매핑·Owner 결정. 코드 변경 없음 |
| 1 | 토큰 연결 + Drift | 기대값 맵 + 제품 CI Drift 스텝, 현행 값과 출력 동일(회귀 0) |
| 2 | Theme 계약 | semantic↔shadcn 매핑표 + 제품 3개 Theme 파일 시안 |
| 3 | react-ui 확장 | Button 먼저, 이후 근거 있는 컴포넌트. 상태·접근성 테스트 |
| 4 | 제품 점진 전환 | Carelog → Finance → Dev AI(V0.1 이후). 사본 0 |
| 5 | Patterns·CI 확장 | 로딩·오류·빈 상태 패턴, 접근성 CI |

**Dev AI는 V0.1(RPL-519) 완료 전 편입하지 않는다.** V0.1 범위를 넓히거나 지연시키는 작업은 이 계획에 넣지 않았다.

## 11. V1 vs 목표 비교

상태: DONE / PARTIAL / NOT_STARTED / UNKNOWN(확인 못함)

| 계층 | V1 현재 | 목표 | 담당 Jira |
|---|---|---|---|
| 1 철학 | DONE — Foundation v1.1.8 | Apple×Toss 기준을 보강 문서로 연결 | RPL-148 |
| 2 Foundation | PARTIAL — JSON 수작업, 제품 복사, 버전 표기 어긋남 | 기대값 맵 + Drift 검사 | 신규 + RPL-454 |
| 3 Brand·Theme | NOT_STARTED — 매핑 계약 없음 | `[data-product]` 변수 계약, 브랜드 정본 결정 | 신규, RPL-165 |
| 4 공통 React UI | PARTIAL — 0.1.0 Card+cn | Button 등 근거 있는 것만 소유 | 신규 + RPL-165 |
| 5 공통 Patterns | NOT_STARTED | 로딩·오류·빈 상태부터 | 신규 |
| 6 제품 FE | PARTIAL — Finance·Carelog dev만 소비 | 사본 0 | RPL-165, 신규, RPL-519 이후 |
| 지원: RPF | UNKNOWN | 세 제품 공통 출발점 | Phase 0 확인 |
| 지원: Design Skill | DONE | 새 계약 반영 | RPL-444 |
| 지원: QA·CI 게이트 | PARTIAL — DS 저장소 안만(RPL-507 완료) | 제품 CI 연결 | 신규 |
| 지원: QA·CI Drift | NOT_STARTED — RPL-454 BLOCKED | 제품 Drift 검사 | RPL-454 |

## 12. Jira 재사용 매핑 + 티켓 요청 표 (생성 아님)

### 기존 티켓 재사용
| 티켓 | 이번 작업에서의 역할 | 조치 |
|---|---|---|
| RPL-148 | 정본(DS 독립 저장소·Foundation). **코드는 완료인데 Jira는 '할 일'**(이전 조사) | 정본 유지, 상태 정리 요청(권한자) |
| RPL-165 | Carelog 공통 React UI 소비 | Phase 4 첫 소비자로 연결 |
| RPL-444 | Design Skill | 새 계약 반영 시 갱신 |
| RPL-454 | Drift 검사(BLOCKED) | 범위를 §9 연결안으로 재정의 요청, 차단 사유 확인 |
| RPL-507 | 디자인 게이트 PR CI(완료) | 기준선, 링크만 |
| RPL-519 | Dev AI V0.1 | **범위 확장 금지**, 링크만 |

### 신규 필요 후보 — 티켓 요청 표 (Jira 생성 권한 없음 → 오더 전달용)
| # | 제목(안) | 목적(한 줄) | 연결 | 비고 |
|---|---|---|---|---|
| N1 | Design System 통합 아키텍처 및 제품화 고도화 (Epic) | 이 문서의 상위 묶음 | RPL-148 하위/relates | 이전 조사에서 Epic 생성 경로가 막혀 있었음(PREVIEW.md) → 오더가 생성 |
| N2 | 제품 토큰 Drift 검사 연결(기대값 맵+CI 스텝) | 어긋남을 PR에서 잡는다 | RPL-454 재정의 | A안 |
| N3 | semantic↔shadcn Theme 매핑 계약 | `--primary`·`--ring` 출처 고정 | RPL-148 | 문서+표 |
| N4 | react-ui Button 확장(사본 4곳 차이표 근거) | 사본 제거의 첫 컴포넌트 | RPL-165 | 상태 값 D-4 |
| N5 | Finance react-ui 소비 전환 | Finance 사본 0 | N4 이후 | |
| N6 | Dev AI 브랜드 정본·대비 처리 결정 | 파랑/초록, 3.71:1 | RPL-519와 분리 | **Owner 결정 티켓, V0.1 범위 밖** |
| N7 | 공통 Patterns: 로딩·오류·빈 상태 | EmptyState 3중 복사 정리 | | 선택 |
| N8 | Foundation 보강 제안: Apple×Toss 기준·데스크톱 표 밀도·차트 색 | 문서 보강 | RPL-148 | 계약 변경은 Owner 승인 후 |

## 13. Confluence 구성 (쓰기 아님)

- **상위 페이지**: 목표·요약·링크만(이 문서 §0, §4, §10 요약). 상세를 담지 않는다.
- **하위 페이지**: §2 대조, §5·brand-art-direction, §7 토큰, §8 패턴, §12 티켓.
- **기존 페이지 보강 우선**(새 페이지 남발 금지): 51347457(철학) · 36470785(Epic 구조) · 53641259(Finance 컴포넌트 매핑) · 54427649(Dev AI Design v2 — 이름 구분 문구만 추가).
- 이 세션은 위 페이지를 **읽지 않았다**(UNKNOWN: 현재 내용·중복 여부). 확인 방법: 각 페이지 읽기 전용 조회 후 중복 절 표시.
- **PNG·HTML 첨부 가능 여부 UNKNOWN.** 확인 방법: ① 대상 페이지 편집 화면에서 PNG 1장 첨부 테스트(사람) ② Atlassian MCP `discover`로 첨부·Artifacts 작업 존재 확인(읽기). HTML은 Atlassian Artifacts 업로드를 쓸지 사용자에게 묻는 규칙이 있다 → 승인 후에만.

## 14. Owner 결정 항목 (각 추천 1개, 7개)

| ID | 결정 | 추천 |
|---|---|---|
| D-1 | 작업명 "Design System 통합 아키텍처 및 제품화 고도화" 확정 + Jira 구조(RPL-148 하위 Epic 1개 신규, 나머지 기존 연결) | 승인 |
| D-2 | Phase 0 착수(코드 변경 없음)와 적용 순서 Carelog→Finance→Dev AI(V0.1 이후) | 승인 |
| D-3 | Dev AI 브랜드 정본(현행 파랑 vs 후보 초록)과 `#3182f6` 대비 처리 | A 임시 유지 → 브랜드 정본 먼저 결정 |
| D-4 | Button 상태 통일값(focus ring, disabled opacity, 높이) | Foundation 값(2px+2px, 높이는 제품 density) 기준 근거표 작성 후 결정 |
| D-5 | 토큰 연결 방식 | A(수작업+Drift). C 도구는 필요성 입증 전 보류 |
| D-6 | Finance 데스크톱 고밀도: 포인터 전용 표 행 예외 허용 여부 | 표 행만 예외 검토(컨트롤·터치는 현행 유지) |
| D-7 | Apple×Toss 보강 문서(§2 보강 항목)를 Foundation 변경 제안으로 올릴지 | 문서 제안만, 토큰·계약 변경은 별도 승인 |

## 15. 한계·UNKNOWN·NOT_RUN

- 실제 값은 `origin/dev`를 git show로 읽었다. 제품 앱 실행·현행 화면 렌더 비교: **NOT_RUN**.
- Jira 본문(RPL-454 차단 사유·RPL-468 등), Confluence 4개 페이지 현재 내용: **UNKNOWN**(읽지 않음).
- react-product-foundation 현재 상태: **UNKNOWN**. DTCG 2025.10 Resolver·Style Dictionary 지원 범위: **NOT_VERIFIED**.
- 시안의 모든 [예시]·[제안]은 확정이 아니며 독립 검수를 받지 않았다.
- Jira·Confluence·Git 쓰기, 배포: **하지 않았다.**
