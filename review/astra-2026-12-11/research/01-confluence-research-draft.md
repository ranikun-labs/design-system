# Product Design Intelligence — AI 제품 기획·디자인 비평 및 공동 설계 전략

- 상태: DRAFT / PROPOSED (연구 초안, 발효 규범 아님)
- 기준일: 2026-12-10
- 배치 후보: [AI Native Design Engineering 발전 전략](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/42500098)의 하위 연구 문서. 게시 전 동일 목적 문서와 배치 권한 재확인.
- 대상: Finance, Carelog, Dev AI MCP / Design System / oh-my-ai
- 증거: 사용자 제공 앤트위키 4장, v0.4 HTML·캡처·검토 기록, 기존 연구, 실제 Skill·규칙 원문, 공개 연구.

## 1. 결론

기존 UI Design System → Product Design System → AI Native Design System의 발전 방향은 유지한다. 다음 병목은 토큰이나 CI의 부재가 아니라, 제품 목적에 따라 정보와 시각 표현을 설계하고 그 결과를 판단하는 전문성이다. 이를 Product Design Intelligence라고 부르되 신규 플랫폼이나 별도 저장소를 뜻하지 않는다.

**추천: 기존 Design Skill에 선택적 Critique 모드를 제안하고, Finance의 시장 탐색과 전문 AI 분석 두 대표 화면을 공동 설계 Pilot으로 사용한다.** 먼저 본 연구와 가설을 독립 전략 검토에 보내고, 승인 후 최소 Skill 변경과 제품 실증으로 이어간다. Carelog와 Dev AI에 같은 레이아웃을 복제하지 않는다.

기획을 Product Design 안에 포함하되 실제 제품 요구와 기능·API·데이터 계약은 제품 Main이 소유한다. Design System Main은 시안과 디자인 품질을 담당하고, 제품 Main은 실제 FE·BE와 서비스 검증을 담당한다. Owner는 핵심 제품 방향 및 승인 경계를 결정한다.

## 2. 문제를 발견한 과정

| 단계 | 확보한 것 | 한계 |
|---|---|---|
| Foundation | 토큰, React UI, 반응형, 접근성 규칙, 사례, QA·CI | 규범 준수가 상용 디자인 품질을 보장하지 않는다 |
| v0.1 | 세 제품 구조와 사용자 여정 | 기능 배치 수준 |
| v0.2 | 제품별 디자인 방향·대안 | 레퍼런스의 장점이 화면 간 경험으로 충분히 연결되지 않음 |
| v0.3 | 상세 상태·인터랙션·반응형 명세 | Writer 보고상 450개 렌더 조합은 오류 확인이지 미학·사용성 검증이 아님 |
| v0.4 | Clean Preview, Opus 대표 화면 7개, 독립 검수 기록 | 마감·정보 구조·AI 중심성 문제 및 레퍼런스 증거 부족 |

v0.4 첨부 독립 Reviewer의 정성 평가: Finance 시장 5→7, 기업 5.5→7.5; Carelog 일정 4→8, 고객 4.5→7, 로그인 4.5→7.5; Dev AI Landing 5.5→7.5, 연결 홈 4.5→7.5. 평균 4.8→7.4(소수 첫째 자리 반올림). 이 값은 해당 Reviewer의 비교 평가이지 표준화된 시장 품질 지표나 사용자 실험 결과가 아니다. 보고서의 필수 규범 BLOCKER·MAJOR 0도 검토 범위 내 판단이다. 기존 Design Gate는 Pilot HTML 전체를 검사하지 않는다. Dark·SVG 내부 대비·포커스 링은 미측정이다. Writer 기록은 Opus 5.5, Low 요청, 실제 effort UNKNOWN이다. 모델 변경의 인과 효과는 통제 실험으로 확인하지 않았다.

## 3. 제품 디자인의 네 계층 (진단 프레임, 신규 시스템 아님)

| 계층 | 질문 | 현재 가설 | 증명 방법 |
|---|---|---|---|
| L4 Product Concept | 왜 이 제품을 쓰는가? | Finance의 전문 금융 AI 가치가 재무 화면 뒤로 밀린다 | 첫인상·핵심 과업·기획 계약 비교 |
| L3 Experience & IA | 무엇을 어떤 순서로 발견하고 행동하는가? | 시장·기업·분석·기록이 분절되어 보인다 | 클릭 가능한 사용자 여정, 선택 상태, 뒤로 가기·후속 질문 |
| L2 Art Direction & Visual Language | 무엇이 먼저 보이며 제품의 성격을 어떻게 표현하는가? | 균일한 카드, 약한 위계, 데이터 밀도와 브랜드 표현의 부족 | 동일 viewport, 실제 레퍼런스와 Clean Preview 비교 |
| L1 Foundation & Components | 어떻게 일관되고 안전하게 구현하는가? | 기반은 확보했으나 일부 규범의 전문 화면 적용 범위 검토 필요 | 현행 정본, 실제 검사 범위, 제품 계약과 비교 |

L1→L4는 성숙도 순위가 아니다. 상위 제품 목표가 하위 표현과 구현을 결정하고, 실제 구현 결과가 제품 판단으로 되돌아온다. 모델을 바꾸기 전에 L4/L3의 문제인지 L2의 제작 문제인지 분리한다.

## 4. 실제 화면에서 발견한 차이

### 4.1 Finance 시장 탐색 — 직접 관찰

| 현재 v0.4 | 앤트위키 실제 캡처 |
|---|---|
| ![Finance 모바일](figures/finance-market-375-vp.png) | ![앤트위키 산업·테마](figures/antwiki-market.webp) |

앤트위키 캡처에는 산업 20개·테마 271개라는 요약과 산업 선택→테마 선택 탐색 경로, 기간 선택, 산업 그룹 내부의 다수 테마 타일이 보인다. 크고 작은 타일의 타이포그래피가 다르고 등락률과 방향이 함께 표현된다. 화면에 보이는 값은 캡처 당시 표시값일 뿐 현재 시세 또는 원천 데이터의 정확성 검증이 아니다. 면적의 정확한 산식은 이미지로 확인할 수 없다.

우리 시안은 산업 중심의 평면 트리맵, 강도 목록, 사분면, 맥락 패널을 제공한다. 기존 squarify 기반 구현을 재사용할 수 있다. 그러나 데이터 계층과 탐색 깊이가 다르다. **Nested Treemap은 새 그림 스타일이 아니라 계층 구조의 시각화**다. 산업·테마·종목 분류, 중복 소속, 집계 방식과 원천 데이터 계약이 먼저 필요하다. 테마가 중복 소속이면 합산과 면적 중복을 어떻게 처리할지도 결정해야 한다.

현행 v0.4 코드에 대한 이전 정적 조사에서는 예시 산업 비중 합 94%를 전체에 정규화하는 구조, 0% 기준 상승·하락 집계와 ±0.5% 중립색 기준의 차이, 생성된 예시 스파크라인을 확인했다. 첨부 Reviewer도 중립 정의 불일치를 지적한다. 이는 탐색 시안의 의미 오류 위험이지 실제 운영 금융 데이터 사고의 근거는 아니다. 실데이터와 동일한 것처럼 표시하지 않는다.

### 4.2 화면마다 다른 목적과 시각적 중심

| 앤트위키 홈 | 캘린더 | 챌린지 |
|---|---|---|
| ![홈](figures/antwiki-home.webp) | ![캘린더](figures/antwiki-calendar.png) | ![챌린지](figures/antwiki-challenge.png) |

홈은 어두운 시장 카드와 현재 상황, 캘린더는 실적 하이라이트와 날짜, 챌린지는 가격 숫자와 참여 입력이 시각적 중심이다. 같은 브랜드 안에서 화면 목적에 따라 구성·크기·정보 강도가 달라진다. 반대로 홈 보상 팝업과 고정 내비게이션이 콘텐츠를 덮는 문제는 그대로 가져오지 않는다. 보상·종가 예측 챌린지는 Finance의 현재 목표에서 제외한다. 화면을 보고 인지한 인상은 정성 관찰이며 실제 사용자의 선호·성과는 미측정이다.

### 4.3 쓰론과 Finance의 AI 경험

![Finance 기업 분석 v0.4](figures/finance-company-1440.png)

기존 [쓰론 연구](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/48496642)는 전문 분석 관점, 분기 차트, 원문 링크, 후속 분석 등을 기술한다. 그러나 reference-vs-v03.md는 쓰론 원본 화면을 확보하지 못했다고 명시한다. 이번에도 로그인 후 원본은 확보하지 못했다. 따라서 쓰론과의 픽셀·타이포·여백 비교는 UNKNOWN이다. 기능 및 제품 방향만 비교한다.

현재 기업 분석의 주요 시각 영역은 KPI·실적·동종 비교이며 Lens/사실·해석·미확인은 보조 영역으로 보인다. AI를 데이터 대시보드에 붙이는 접근보다, 사용자의 질문에 답하는 분석 흐름 안에 필요한 차트·근거를 삽입하는 접근을 대표 경험으로 제안한다. 데이터만 읽고 싶은 사용자를 위한 재무 상세 경로는 유지할 수 있다. 쓰론 자체의 정확한 현행 화면 구성을 단정하지 않는다.

### 4.4 Carelog와 Dev AI — 제품 목적의 차별화

![Carelog 일정 v0.4](figures/carelog-schedule-1440.png)

Carelog는 일정의 시간·이름·지연 상태와 선택 상세의 관계가 명확해졌다. 사용자 과업은 차트 감상이 아니라 오늘의 업무 처리다. 고객·일정·기록 연결, 빠른 행동, 안전한 저장이 중심이다. 브랜드 Teal·Compact, 기존 권한 및 Host 계약은 보존한다.

![Dev AI Landing v0.4](figures/devai-landing-1440.png)

Dev AI의 기술적 연결 설명은 개선됐으나 사용 사례와 실제 첫 성공이 더 중요한 핵심 경험이다. 기술 문서와 제품 소개를 구분한다. 지원 클라이언트·연결 상태·첫 실제 호출을 사실대로 보여주고, 지원되지 않는 기능은 약속하지 않는다. 외부 개발자 SaaS의 실제 화면 비교는 이번 근거에 없음.

## 5. 전문 연구에서 가져올 기준

| 근거 | 적용 제안 | 적용 한계 |
|---|---|---|
| Shneiderman (1996), [The Eyes Have It](https://drum.lib.umd.edu/items/155a868e-fb83-4115-9899-9187ea8c0498) | 전체 조망→필터→필요한 상세, 선택 맥락 유지 | 하나의 고정 화면 순서를 모든 과업에 강제하지 않는다 |
| Heer & Bostock (2010), [Crowdsourcing Graphical Perception](https://idl.uw.edu/papers/crowdsourcing-graphical-perception) | 위치·길이·면적의 비교 특성 고려. 트리맵은 구조/규모 조망, 정확한 순위는 표/막대 보조 | 모든 금융 차트의 성능을 입증한 연구가 아님 |
| Tuch et al. (2012), [Visual complexity and prototypicality](https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/) | 첫인상·시각 복잡성·익숙한 구조를 점검 | 50ms 실험의 미적 판단이 장기 사용성이나 최적 밀도를 뜻하지 않는다 |
| Amershi et al. (2019), [Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/) | AI 기능 범위, 기대치, 근거·오류·사용자 수정 및 통제 | 금융 분석의 사실성·법적 요건은 별도 검증 |
| W3C [WCAG 2.2](https://www.w3.org/TR/wcag/) | 색 이외의 상태 단서, 대비, 키보드, Reflow 등 기존 접근성 유지 | 실제 적용 범위와 예외를 정본 및 실제 화면에서 검증 |

선행 연구에서 제시된 Johnson & Shneiderman(1991) Treemap, Cleveland & McGill의 graphical perception, Lindgaard(2006), Apple HIG Charts/Typography, NN/g Visual Design Principles는 추가 참고 목록이다. 이번 초안에서는 위 5개 공개 원문/기관 서지·초록 페이지를 재조회했다. 전체 논문 본문 재검토 또는 실험 재현을 주장하지 않는다.

## 6. Finance 대표 공동 설계안

[제품 결정 필요] 시장 탐색과 전문 AI 분석을 MVP 범위에서 어디까지 실제 지원할지 확정해야 한다. Owner가 선호한 방향은 쓰론형 전문 분석이 중심이고 앤트위키형 시장 탐색과 판단 기록이 결합되는 구조다. 기존 제품 계약 변경 승인과 동일하지 않다.

### 6.1 시장 탐색 Before / After (와이어프레임)

```text
BEFORE (v0.4의 개념 요약)       AFTER (탐색 제안)
┌──────────────────────────┐   ┌──────────────────────────┐
│ 시장 탐색 · KPI 띠        │   │ 시장 요약 · 기준시각      │
├─────────┬────────┬───────┤   │ 상승/하락/보합 · 핵심 이슈│
│ 산업 RS │ 평면 지도│ 요약  │   ├──────────────────────────┤
│ 목록    ├────────┤       │   │ 산업 > 테마 · 기간 선택   │
│         │ 사분면  │       │   │ ┌반도체────────┐┌금융───┐ │
│         │        │       │   │ │HBM│DRAM│장비 ││은행│보험│ │
└─────────┴────────┴───────┘   │ └──────────────┘└───────┘ │
                               │ 선택 테마 · 관련 기업     │
                               │ 강도 순위 / 사분면 전환   │
                               │ [선택 산업·기업 분석]     │
                               └──────────────────────────┘
```

데스크톱: 지도와 상세 탐색 패널을 연결. 모바일: 지도 중심, 선택 후 관련 기업으로 이동 또는 하단 상세. 모든 차트를 첫 viewport에 넣지 않는다. 색·면적·기간의 의미를 명시하고, 작은 타일의 상세 정보는 키보드·터치로 접근 가능해야 한다. 사분면 정의·시세 원천·라이선스·테마 분류는 RPL-293/301에서 결정한다.

### 6.2 전문 AI 분석 Before / After

```text
BEFORE                        AFTER (대표 사용자 경험 제안)
┌──────────────────────────┐  ┌──────────────────────────┐
│ 기업 분석                 │  │ 기업 · 공시 기준일        │
│ KPI | KPI | KPI | KPI    │  │ 질문 / Lens 선택          │
│ 실적 차트 | 동종 비교      │  ├──────────────────────────┤
│ 공시     | AI Lens        │  │ 핵심 분석 · 확인된 사실    │
│ [판단 기록]               │  │ 주장에 연결된 차트 / 표    │
└──────────────────────────┘  │ 근거 원문 · 해석 · 미확인   │
                              │ 후속 질문 / 다른 관점       │
                              │ [내 판단 기록]             │
                              └──────────────────────────┘
```

[기존 계약 유지] 투자 결정을 대신하지 않는다. 확인된 재무 값, 결정적 계산 결과, AI 해석, 확인되지 않은 정보를 분리한다. DART 실제 데이터와 AI 모델 연결(RPL-300)의 진행 상태를 확인하고 기존 판단 기록 기능을 재사용한다. 금융 데이터는 단위·기준기간·출처·결측 상태를 보존하고 미확인을 0으로 표현하지 않는다.

### 6.3 설계 대안 및 선택

| 대안 | 장점 | 비용/위험 |
|---|---|---|
| A. v0.4 유지 + 마감 수정 | 빠른 구현, 기존 계약 변경 작음 | AI 금융 제품 정체성과 계층 탐색 차이는 남음 |
| B. AI 중심 분석 + 계층 탐색, 대표 2화면 | 핵심 경험에 집중, 기존 기반 재사용 | 데이터·IA 계약의 일부 재검토 필요 |
| C. 경쟁 제품 전 기능 재현 | 시각/기능 영역 확대 | 데이터·라이선스·일정·제품 범위 폭증, 차별성 약화 |

추천 B. 기능 폭증 없이 제품 경험을 검증할 수 있다. 기존 v0.4는 비교 기준으로 보존한다. 실제 데이터 계약을 아직 정할 수 없으면 예시 데이터를 명시한 설계만 진행하고 기능 구현은 차단한다.

## 7. Carelog와 Dev AI의 전환 예시

```text
Carelog                    Dev AI MCP
오늘 일정                   제품 가치 / 실제 사용 사례
  ↓ 지연·우선 처리           ↓ 신청 / 초대 확인
선택 고객·일정 상세          계정 / 권한 동의
  ↓ 기록 작성·확인           ↓ 클라이언트별 연결
AI 초안(보조)               등록 ≠ 실제 호출 성공
  ↓ 사용자 저장·검증          ↓ 첫 실제 사용 / 복구
업무 완료·다음 일정           연결 관리
```

Carelog: 이름 검색·발생 시각·AI 진입점은 제품 Main의 계약 결정이다. 의료·고객 정보, Workspace 격리 및 기존 권한은 유지. Dev AI: RPL-464 가입·초대와 RPL-282 OAuth 인가를 분리하고 RPL-448 실측으로 로그인 방식 확인. 실제 지원되는 클라이언트만 표시. 서버 기동 대기·만료·권한 해제·오류를 고려한다. 위 흐름은 설계 제안이며 신규 기능 승인이나 API 계약이 아니다.

## 8. 규범은 어디까지 바꿀 것인가

실제 design-system/dev QA 정본 blob `adb0abb6f64220e09d2c2916d4763ffe4fce2930`, responsive 정본 blob `6e9dd2a6bffac1e6b370398e66f1acc5c2e76053` 대조.

| 규칙 | 현재 의미 | 판단 |
|---|---|---|
| H2/K1 | key-value 스타일 1개 이하, Key 영역 1~2. 모든 KPI 개수 자체를 금지한다는 뜻은 아님 | 실제 복수 KPI의 의미·위계를 검토하고 필요한 범위만 예외/보완 제안 |
| C1 | 브랜드색 사용 위치 제한 | 장식·브랜드와 데이터 의미색을 구분. 충돌을 입증하면 보완 제안 |
| D1 | 장식 아이콘·카드 테두리·그림자 제한, 선택 상태 예외 | 기능적 그룹·차트·탐색 단서의 의미를 검토. 자동 FAIL을 임의 우회하지 않음 |
| D3 | 지정 화면 외 장식 금지, 화면 README 예외 불가 | 유지. 정보 시각화와 장식은 구분 |
| R1 | 제품 Host 값 유지, Carelog 가용 1100 LOCK | 유지. 80 레일 포함 실제 viewport 1180과 혼동 금지 |
| R2/R3/R4 | 가운데 정렬, 랜딩 1024/읽기 열 720, 상세 읽기 폭 720 | Landing/Auth/App 목적별 넓은 화면 후보 비교. 기존 정식 규칙 변경은 별도 승인 |
| T2 | 기존 컴포넌트·패턴 사용, 신규는 보강 후보 | 새 차트나 패턴을 금지하는 의미로 확대하지 않음 |

화면 유형별 표현 선택: Landing=가치·브랜드·제품 미리보기, Auth=신뢰·집중, Operational=빠른 업무, Analytical=정확한 비교, Exploratory=정보 탐색, AI Experience=질문·분석·근거·통제. 모든 유형에 각각 새로운 규범을 만들지 않는다. 단순 2D/SVG 우선, 고급 3D·영상 보류. 27/32인치 물리 크기 대신 CSS viewport·OS 배율·브라우저 확대 실측. 대표 375/1440/1920/2560/3840 및 제품별 경계 검토, 실제 기능에 필요한 항목만 선택한다.

## 9. 공동 설계 Skill 후보

```text
Observe → Diagnose → (필요시 Research) → Explore → Visualize
                          ↑                        ↓
                   증거 추가 ← Owner Co-design / 방향 결정
                                                   ↓
                            Production → 실제 관찰 / Review
                                                   ↓
                       제품 구현 → 실제 과업 검증 → 사례 후보
```

기존 Design Skill의 Production/Review 유지, Critique는 주요 기획·리디자인·품질 격차를 분석할 때 선택적 진입점으로 제안한다. Research는 근거 조사, Senior는 위험과 계약, Critique는 제품 및 전문 디자인 판단을 통합한다. 이미 존재하는 외부 플러그인은 가용할 때만 사용. 자동 승인, 추가 강제 Gate, 새 Workflow 엔진은 만들지 않는다. 세부 Skill 설계 및 Jira는 별첨 02.

## 10. Pilot 성공 기준 및 검토 방식

| 검증 질문 | 근거 / 성공 기준 |
|---|---|
| 제품 가치가 명확한가 | 같은 예시 데이터·폭에서 기존/개선 Clean Preview를 비교. 사용자가 제품 목적과 주요 행동을 설명할 수 있는지 관찰 |
| 시장에서 기업 분석까지 연결되는가 | 산업→테마→기업→분석 진입, 선택·복귀·필터·빈 상태 시나리오 시연 |
| 데이터 의미가 보존되는가 | 합계·분류·기간·단위·색상·결측·출처를 명시하고 표와 차트의 값 일치 확인 |
| AI 분석이 중심 경험인가 | 질문→핵심 답변→근거 차트→후속 질문→판단 기록. 사실/해석/미확인 구분 |
| 가독성과 접근성 | 작은 라벨·키보드·초점·대비·확대·반응형 확인. 중요한 정보를 색상만으로 구분하지 않음 |
| 기존 방식보다 유용한가 | 같은 과업에서 Critique 전후 시안을 비교하고 Owner와 독립 평가의 근거 기록. 단순 점수/렌더 PASS로 성공 단정하지 않음 |

과업 시간·오류·사용자 만족은 실제 참가자가 있을 때만 측정. Owner가 한 명 평가한 결과는 사용자 전체를 대표하지 않는다. 변경 없는 기존 증거는 재사용하되 다른 HEAD의 변경 영향은 Delta 검증한다. 사용자 평가나 실제 데이터 계약 미확정은 NOT_RUN/OPEN으로 기록한다.

## 11. 로드맵·책임과 중단 조건

1. 현재: 연구·Skill 설계·Jira 후보·전략 Review 프롬프트 (본 초안).
2. Owner: 연구 문서 게시 승인 여부 및 Fable/Astra 검토 1회 결정. 비판적 대안과 근거 부족을 우선 확인.
3. Dev AI Main: 동일 목적 Jira 재확인, 최소 Skill 변경과 기존 Production/Review 회귀 확인 (별도 승인).
4. Design System Main: Finance 대표 2화면 Critique Pilot. 사용자 공동 설계 이후 Production. Carelog/Dev AI 전면 재제작 금지.
5. 제품 Main: 기능·데이터·보안 계약 확정 및 실제 FE/BE 구현. 기존 dev 자율 병합 및 별도 Owner Gate 유지.
6. 실제 제품 결과: 필요한 공통 지식만 Design System 사례/Pattern 후보로 축적. 정식 규범 승격 별도 승인.

Confluence는 연구와 사람이 읽는 방향, Git은 승인된 계약 및 산출물, Jira는 업무·완료 조건이다. 동일 문서 중복 복사 및 새로운 플랫폼 구축을 피한다. 쓰론 원본, 실제 DEV 및 Runtime 미검증은 다음 승인 범위 내에서만 확보한다.

## 12. Research record

- 기존 내부 연구: [전략](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/42500098), [앤트위키](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/48857089), [쓰론](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/48496642), [토스](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/49577991), [그래픽](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/49741825), [Dev AI UX](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/50331651). 앞선 조회 결과를 재사용; 이번에는 해당 Confluence 전부 재조회하지 않음.
- Skill source (2026-12-10 직접 조회, blob): adaptive-goal-closure `5a38ca10f1348a98abe20f6680863412e6ddc092`, design `aa3f68b18f705248230bde78c6feaaa6a3a6cc32`, research `531e597351c3d4ef64e5043542fa39a3cd7ee494`, senior `36711ac9bda0e7f14d263a899f998daaddf789ce`. Research delegation/procedure도 조회.
- v0.4 HTML SHA256: Finance `45cd1248da4d31339344f4f5a65da7ad3132cef87f0393cc5d975b4fddc70475`, Carelog `024d4ed8c4cab2e377dd9f9b1d91dfb5e03bd5ff7f01113091060d3a5fc0a478`, Dev AI `607a5d5e5aa001490fc55e2eba4f87205332f98cd9853abb459982c0fb1ab3d6`. 첨부 Reviewer의 접두와 일치. 이번 실행에서 재계산함.
- 기존 리뷰와 캡처를 재사용. 새 브라우저 렌더, 실제 사용자 실험, 독립 전략 리뷰, 쓰론 로그인 후 화면, 실제 시장 데이터, 모델 비교 실험 NOT_RUN.
- 공개 연구: §5 링크 5개 재조회. 외부 연구 본문 전체/실험 재현 NOT_RUN.
- 연구 실행: 현재 세션 직접 분석·정리, Adaptive/Research 원문 수동 적용(MANUAL_READ_APPLY). Native Worker dispatch/모델 실효 검증/독립 Review NOT_RUN. 원격 쓰기 없음. 제공 캡처는 비공개 검토 자료로만 보존하고 외부 재게시 전 권리·민감정보 검토 필요.
