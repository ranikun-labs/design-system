## Track L 결과: Service Design 및 UX Architecture (읽기 전용, 한국어)

**범위와 방법**
- 쓰기, 설치, 테스트 없이 웹 검색과 WebFetch만 사용했다. 시간은 약 20분 썼다.
- 확인 수준 표기: "원문 본문"은 페이지 전체를 읽은 경우다. "요약 경유"는 WebFetch가 소형 모델로 요약한 내용이라 인용 전 원문 대조가 필요하다. "검색 메타"는 검색 결과 제목·요약만 본 경우다.
- GOV.UK 콘텐츠·페어 라이팅 등 이전 Content 연구 범위는 반복하지 않았다.
- J·K·M·N 트랙과 겹치는 AI 제품 설계, 제품 전략, Function Map 내용은 다루지 않았다.

**핵심 답: 화면과 화면 뒤 서비스 동작은 어떻게 연결되는가**
- 실무 표준 도구는 Service Blueprint다. 고객 행동 레인 아래에 프론트스테이지(고객이 보는 화면과 사람), 백스테이지(고객이 보지 않는 처리), 내부 프로세스, 증거(화면·문서·알림 같은 접점 실체)를 둔다. 가시성 선(line of visibility)으로 보이는 것과 안 보이는 것을 나눈다. (L6, L7)
- 사용자 여정 맵(Journey Map)은 블루프린트의 한 레인(고객 행동 레인)에 해당한다. GDS는 "journey map is just one lane of the blueprint"라고 설명한다. (L9 및 검색 메타 L11)
- 화면 설계 도구(Figma 등)의 핸드오프 문서는 상태·엣지 케이스·간격·토큰·컴포넌트 매핑을 다룬다. 백엔드 처리, 운영자 작업, 정책, 알림, 실패 복구는 다루지 않는다. 이 빈칸을 블루프린트가 메운다는 점은 본 조사의 추론이다. 근거는 L16과 L6이다.
- 이 조사의 근거에서 확인되는 것은 다음과 같다. 블루프린트는 하나의 고객 여정 시나리오와 목표에 대응해야 하고, 한 서비스에 여러 블루프린트가 필요할 수 있다(L6). 정책과 규제는 바꿀 수 있는 범위를 보여 주는 요소로 들어간다(L6). 재검토는 워크숍을 통해 반복한다(L7).

### 1. 실무별 Workflow (입력 → 판단 기준 → 절차 → 산출물 → 검수 → 인계 → 반복)

**(A) Double Diamond (Design Council) — L1, L2**
- 입력: 문제 상황과 이해관계자 접근. 발견 단계에서 사람을 직접 만나 문제를 이해한다(L1).
- 판단 기준: 가정이 아니라 이해를 먼저 한다. 발견 결과로 문제 정의를 다시 틀 수 있다(L1).
- 절차: Discover(문제 이해) → Define(도전 과제 정의) → Develop(해결책 여러 개 생성, 다양한 사람과 공동 설계) → Deliver(소규모 테스트로 해결책 선별 및 개선). 비선형이며 앞 단계로 되돌아갈 수 있다(L1, L2).
- 산출물: 단계별로 문제 이해, 정의된 과제, 해결책 범위, 검증된 해결책(L1).
- 검수: 공식 원문에는 별도 검수 절차가 없다. Deliver 단계의 소규모 테스트가 검수 역할을 한다(L1).
- 인계: 공식 페이지에는 인계 방식이 없다.
- 반복: 공식 원칙은 "Iterate, iterate, iterate"이다. "no idea is ever 'finished'"라고 명시한다(L2).
- 한계: "2004년 원형"과 "2019 Framework" 연도 서술은 검색 요약에만 있다. 15주년 페이지는 404였다(L3, 접근 실패).

**(B) Service Blueprint — Shostack, NN/g, GDS, Local Government Association**
- 원류: Shostack의 1984년 HBR 글 "Designing Services That Deliver"(1984년 1월호)가 블루프린트를 가장 많이 인용되는 원전이다(L4 첫 단락만 확인, 나머지는 유료 벽). 1982년 EJM 글 "How to Design a Service"(vol.16 no.1, pp.49–63, DOI 10.1108/EUM0000000004799)는 서지만 확인했다. 1982년 글의 단계는 확인하지 못했다(L5 접근 실패, 검색 메타).
- 레인 구성 (NN/g 정의, L6 요약 경유):
  - 고객 행동(Customer actions): 고객이 목표를 이루려고 하는 단계, 선택, 활동. 리서치나 여정 맵에서 온다.
  - 프론트스테이지 행동(Frontstage actions): 고객이 보는 행동. 사람과 사람(직원 인사), 사람과 기계(앱·ATM).
  - 백스테이지 행동(Backstage actions): 프론트스테이지를 지원하는 보이지 않는 행동(재고 갱신, 상담 봇이 공장에 연락).
  - 프로세스(Processes): 직원이 서비스를 수행하기 위한 내부 단계(카드 검증, 가격 책정). 원문 레인명은 "Processes"다. L7에서는 "support processes"라고 부른다.
  - 증거(Evidence): 블루프린트 안의 누구나 접하는 실체(제품, 간판, 웹사이트, 이메일). 프론트와 백스테이지 양쪽에 걸칠 수 있다.
  - 선(Line): 상호작용선(line of interaction, 고객과 조직의 직접 접점), 가시성선(line of visibility, 고객이 볼 수 있는 것과 없는 것), 내부 상호작용선(line of internal interaction, 접점 직원과 지원 직원을 나눔).
- 선택 요소(NN/g): 화살표(의존성), 시간, 규제·정책, 직원 감정, 지표(L6).
- 입력: 고객 여정 맵(고객 행동 레인 입력), 페르소나, 공감 맵(L7).
- 판단 기준: 시나리오 하나당 블루프린트 하나. 비즈니스 목표와 연결된다. 부서 목표가 조직 목표와 맞지 않는 곳을 찾는다(L6).
- 절차(NN/g 5단계, L7 요약 경유, 입출력은 페이지에 명시되지 않아 추론 표기):
  1. 지원 확보: 부서 횡단 팀 구성 (산출: 팀과 이해관계자 지원)
  2. 목표 정의: 시나리오 하나와 해당 고객, 세분도, as-is 또는 to-be 여부 결정 (산출: 범위와 목표)
  3. 리서치 수집: 여정 맵에서 고객 행동을 가져오고, 직원 인터뷰·관찰·맥락 질문·다이어리 중 최소 2가지 내부 방법 사용 (산출: 기준선)
  4. 맵 작성: 2~4시간 워크숍에서 저충실도 블루프린트 작성 (산출: 고객 행동, 프론트·백스테이지, 프로세스, 증거 레인)
  5. 정제 배포: 두 번째 워크숍에서 시간, 화살표, 지표, 규제를 넣어 고충실도로 올림 (산출: 이해관계자에게 배포할 수 있는 블루프린트)
- 검수: NN/g는 공식 검수 체크리스트를 주지 않는다. "moment of truth"(고객이 품질을 판단하는 접점)를 짚으라고 한다(L6).
- 인계: "early and often" 공유(L7). 블루프린트를 고객과 이해관계자에게 배포한다(L7).
- 반복: "iterative process", 초안은 페르소나·공감 맵·여정 맵에서 시작해 지속적으로 다듬는다(L7).
- GDS 실무(L9, L10, 2021-03-17 Lina Nilsson 글 원문 요약):
  - 블루프린트는 "service steps, key transactions, channels and the service name"과 외부·내부 서비스 제공 전체를 보여 준다. 레인 구조는 명시하지 않는다.
  - 이점: 전체 그림 공유, 누가 무엇을 하는지 명확화, 연구 데이터로 열지도(heatmap) 생성, 중단·시작·계속 결정 지원.
  - 참여: 서비스를 만드는 사람들이 공동 작성한다. 직군·팀·조직을 넘어 참여한다.
  - 유지 비용이 든다. 복잡도와 팀 수에 따라 달라진다.
  - 사례로 "starting a business", "coming to the UK" 같은 다팀 서비스, NHS Digital의 정기 사용, 2020년 원격 워크숍 등이 언급된다(사례 세부는 없음).
- GOV.UK 서비스 매뉴얼 "Map a user's whole problem"(L9, 원문 페이지 요약 경유):
  - 입력: 가장 중요한 사용자 여정을 하나씩 선택한다.
  - 절차: (1) 관련 기관과 이해관계자 확인 및 사전 접촉, (2) 여정을 함께 매핑(정부 관점은 서비스 랜드스케이프, 즉 블루프린트 형태. 온·오프라인 접점, 백엔드 프로세스와 담당자, 사용자가 제출하는 증거 포함. 사용자 관점은 경험 맵으로 어디서 막히는지 표시), (3) 바꿀 것 식별(막다른 길, 비슷한 거래 사이의 불명확한 선택, 중복 콘텐츠, 온·오프라인 단절), 쉬운 개선부터 실행, (4) 큰 변화는 서비스 커뮤니티로 지속 관리.
  - 산출물: 서비스 랜드스케이프, 경험 맵, 개선된 여정 맵(이상적 여정, 완성도 낮아도 됨), 백로그.
  - 인계: 개선된 여정 맵을 커뮤니티 백로그의 기반으로 쓴다.
- 중요: GOV.UK 블루프린트 전용 페이지(/service-manual/design/service-blueprints)는 404였다(L12, 접근 실패). 블루프린트 상세 레인 규칙은 GOV.UK 원문으로 확인하지 못했다. 위 GDS 내용은 블로그 요약이다.

**(C) User Journey Mapping — NN/g Journey Mapping 101 (L8, 요약 경유)**
- 구성 5요소: 행위자(Actor, 맵당 한 명 권장), 시나리오와 기대, 여정 단계(Phases), 행동·사고·감정, 기회(Opportunities, 소유자와 성공 지표 포함).
- 감정은 단계 위로 이어지는 한 줄로 그린다.
- 입력 근거: 행동은 실제 리서치 데이터로. 예상 시나리오는 가정으로 표시. 사고는 사용자 인용문. 감정은 리서치에서 온 것이며 에이전트 행동에서 추론하지 않는다. AI 에이전트가 포함된 여정은 로그와 관찰로 본다.
- 한계: 시간에 걸쳐 전개되거나, 순서가 있거나, 여러 채널에 걸친 시나리오에 맞다. AI 생성 산출물은 출발점이지 리서치와 팀 합의를 대체하지 못한다.
- 검수: 가설 맵(stakeholder 지식과 기존 리서치로 작성)을 먼저 만들고 토론으로 검증한다.
- 반복: 공식 원문은 맵을 시간이 지나며 수정하는 방법을 구체적으로 다루지 않는다.

**(D) Information Architecture — NN/g 카드 소팅·트리 테스트 (L13, L14, L15, 요약 경유)**
- 카드 소팅(발견용): 사용자 멘탈 모델을 찾는 탐색 방법이다.
  - 카드 30~50장(피로 회피).
  - 정성 연구 최소 15명, 정량 통계 30~50명(요약 경유 수치, 원문 대조 필요).
  - 개방형(open)을 가장 많이 권장. 폐쇄형(closed)은 검증용, 혼합형(hybrid)은 미리 준 카테고리가 결과를 편향시켜 비권장.
  - 분석: 유사도 행렬, standardization grid, dendrogram.
  - 한계: 맥락(이미지, 링크, 정보 단서) 없음. 한 단계 분류만 나온다. 50장 넘으면 "기타"에 몰린다. 카테고리 이름은 최종 라벨이 아니다.
- 트리 테스트(검증용): 제안된 탐색 계층이 찾을 수 있는지 평가한다.
  - 시점: 카드 소팅 후, 콘텐츠와 레이아웃 작업 전. 디자인 없이 구조만 빠르게 반복 가능.
  - 절차: 트리 정의(최하위 항목까지 행 단위) → 도구에 입력(Treejack, UserZoom) → 과업과 정답 정의 → 테스트 → 데이터 확인.
  - 지표: 성공률, 직접성(directness, 헤매지 않고 바로 간 비율), 과업 시간, 다른 선택 항목(다중 소속 필요성 판단).
  - 정성(소수 인원 중재 테스트) 대 정량(표본 큼).
  - 한계: 정답은 최하위 항목만 가능. 비중재 테스트는 맥락 소실, 사전 중재 파일럿 권장. 여러 트리 비교 시 피험자 간 설계. 과업 문장에 라벨 용어를 그대로 쓰지 말 것. 메가 메뉴 같은 시각 경험은 측정 안 됨.
- 검수: 트리 테스트 결과가 검수 근거다(여러 버전 비교 시 피험자 간 설계).
- 인계: 확정된 트리를 와이어프레임과 콘텐츠 작업에 넘긴다(L13: 레이아웃·콘텐츠 작업 전에 구조를 고정하는 용도).
- 반복: 트리 테스트를 반복하면서 구조를 다듬는다(L13: "rapidly test and iterate").
- 참고(검색 메타, L17): Rosenfeld·Morville·Arango 4판은 organization, labeling, navigation, search, metadata를 다룬다. 질문의 "네 가지" 틀은 이전 판 기준이다. 본문 원문은 확인하지 못했다.

**(E) User Flow 및 Wireframe/Prototype 충실도 — 확인 부족**
- User Flow: 본 조사에서 1차 원문을 확보하지 못했다. 판단 기준, 절차, 산출물 구성은 UNKNOWN이다.
- Wireframe·Prototype 충실도: NN/g 원문을 찾지 못했다(검색 결과에 없음). 2차 자료(Adobe, Miro, Infragistics 등)에서만 확인했다.
  - 저충실도는 초기 단계에 적합하고 비용이 낮다. 사용자가 상상력을 많이 써야 해서 테스트 결과가 제한될 수 있다(Adobe, 2차).
  - 고충실도를 너무 일찍 쓰면 아이디어를 죽이고 작은 문제에 집중시킬 위험이 있다는 주장이 있다(학술 논문 인용, 원문 미확인).
  - 충실도 라벨 자체가 중요하지 않고 과업 수행 가능 여부가 중요하다는 반론도 있다(Infragistics, 2차).

**(F) 역할 간 협업과 Handoff (디자인→개발, 디자인 QA) — L16, 벤더 자료 요약 경유 + 검색 메타**
- 입력: 디자인 파일, 상태 정보, 컴포넌트와 토큰 매핑.
- 디자이너 사전 준비(L16, Figma 벤더 글):
  - 상태와 엣지 케이스(고아 단어, 잘림, 저해상도 이미지, 빈 프로필, 사용자 글자 크기 변경). 실제 콘텐츠 사용. 여러 언어와 길이를 위한 변수 모드 사용.
  - 브레이크포인트별 레이아웃, 필수 항목과 선택 항목 구분, 비율 잠금, 최소·최대 크기.
  - 간격과 측정의 고정 여부 표시. 링크인지 버튼인지, 목적지 URL, 자산 출처(CMS).
  - 디자인 시스템 스타일·변수·컴포넌트 사용. 분리된 컴포넌트는 이유 설명(Code Connect 같은 코드 매핑).
  - 레이어 이름 명확화, 내보내기 설정 사전 지정.
- 판단 기준: 공유 이해(shared understanding)가 목표다. 한 번의 인계 순간이 목표가 아니다(L16).
- 절차(L16): (1) 와이어프레임과 엔지니어링 관점으로 무엇을 만들지 합의, (2) 구현 제약과 디자인 사고를 맞춤, (3) 디자인 시스템과 매핑으로 공통 언어 확보, (4) 파일 정리, 주석, "Ready for dev" 표시, Dev Mode 링크 공유.
- 산출물: Dev Mode 링크, "Ready for dev" 상태, 주석, 컴포넌트 매핑.
- 검수: 공식 QA 단계는 명시되지 않는다. 인계 전 디자이너가 Dev Mode에서 개발자가 볼 화면을 최종 점검한다. 접근성은 초기에 확인한다(L16).
- 인계 이후 변경: 댓글과 Dev Mode 상태 알림으로 변경을 표시한다. 비동기 댓글 스레드로 편차를 논의한다. 디자이너가 질문에 응답한다(L16).
- 반복: 검색 메타 수준의 체크리스트(Eleken, Infinum 등)는 구현 전 점검과 QA 전 점검용이다. 실제 실행과 함께 돌리라고 권한다. 효과를 측정한 통제 연구는 찾지 못했다. 근거는 벤더 문서, 블로그, 실무 리뷰 수준이다(검색 메타 L18).
- 한계: 블루프린트처럼 백엔드 처리, 정책, 알림 레인이 없다. 개발자 QA의 구체 절차(예: 디자인 QA 기준, 불일치 심각도 분류)는 1차 자료에서 확인하지 못했다.

### 2. 자료 목록 (ID, 서지·URL, 확인 수준, 한계)

| ID | 자료 | 확인 수준 | 한계 |
|---|---|---|---|
| L1 | Design Council, The Double Diamond, https://www.designcouncil.org.uk/our-work/the-double-diamond/ | 원문(요약 경유) | 연도 서술 없음 |
| L2 | Design Council, Framework for Innovation, https://www.designcouncil.org.uk/resources/framework-for-innovation/ | 주요 본문 원문(요약 경유) | 역할 정의 없음 |
| L3 | Design Council, Double Diamond 15 years, https://www.designcouncil.org.uk/double-diamond-15-years/ | 접근 실패(404) | 2004 원형 연도 미확인 |
| L4 | G. Lynn Shostack, "Designing Services That Deliver", HBR 1984년 1월호, https://www.hbr.org/1984/01/designing-services-that-deliver | 첫 단락만(유료 벽) | 블루프린트 레인과 단계 미확인 |
| L5 | G. Lynn Shostack, "How to Design a Service", EJM 16(1):49–63, DOI 10.1108/EUM0000000004799, https://www.emerald.com/insight/content/doi/10.1108/EUM0000000004799/full/html | 서지 확인(검색 메타), 본문 미확인 | 1982년 단계 UNKNOWN |
| L6 | NN/g, Service Blueprints: Definition, https://www.nngroup.com/articles/service-blueprints-definition/ | 원문 전체(요약 경유) | 단계 절차 없음 |
| L7 | NN/g, 5 Steps to Service Blueprinting, https://www.nngroup.com/articles/5-steps-service-blueprinting/ | 원문(요약 경유, 입출력은 추론) | 입출력 명시 없음 |
| L8 | NN/g, Journey Mapping 101, https://www.nngroup.com/articles/journey-mapping-101/ | 원문(요약 경유) | 수정 방법 없음 |
| L9 | GOV.UK Service Manual, Map a user's whole problem, https://www.gov.uk/service-manual/design/map-a-users-whole-problem | 원문(요약 경유) | 블루프린트 상세 규칙 없음 |
| L10 | GDS Services blog, "5 benefits of making blueprints…" (2021-03-17), https://services.blog.gov.uk/2021/03/17/5-benefits-of-making-blueprints-when-you-build-or-improve-a-service | 원문(요약 경유) | 레인 구조 미기술, 블로그 |
| L11 | GDS Design Notes, "why we use user journey maps in government" (2016), https://designnotes.blog.gov.uk/2016/03/30/why-we-use-user-journey-maps-in-government/ | 검색 메타 | 본문 미확인 |
| L12 | GOV.UK 블루프린트 전용 페이지 | 접근 실패(404) | 공식 블루프린트 규칙 UNKNOWN |
| L13 | NN/g, Tree Testing, https://nngroup.com/articles/tree-testing/ | 원문(요약 경유) | 정량 표본 수치 없음 |
| L14 | NN/g, Card Sorting Definition, https://www.nngroup.com/articles/card-sorting-definition/ | 원문(요약 경유) | 수치는 요약 경유 |
| L15 | NN/g, Card Sorting vs Tree Testing, https://nngroup.com/articles/card-sorting-tree-testing-differences | 검색 메타 | 본문 미확인 |
| L16 | Figma, The Designer's Handbook for Developer Handoff, https://www.figma.com/blog/the-designers-handbook-for-developer-handoff/ | 원문(요약 경유, 벤더) | Figma 도구 중심, 효과 검증 없음 |
| L17 | Rosenfeld·Morville·Arango, Information Architecture 4판, https://www.oreilly.com/library/view/information-architecture-4th/9781491913529/ | 검색 메타 | 본문 미확인 |
| L18 | Eleken, Design handoff checklist 등 체크리스트 블로그 | 검색 메타 | 실무 의견 수준 |
| L19 | NN/g 프로토타입 충실도 글 | 미발견 | UNKNOWN |

### 3. 사실 차이와 불일치 (Discrepancy)
1. Framework for Innovation 원칙 수: 2차 요약은 "3개 원칙"이라고 했으나, 공식 페이지(L2)는 4개를 명시한다. 명칭은 "Put people first", "Communicate visually and inclusively", "Collaborate and co-create", "Iterate, iterate, iterate"다. 공식 원문을 기준으로 한다.
2. "Key roles": 2차 요약은 역할이 추가되었다고 했으나 공식 페이지(L2)는 역할을 정의하지 않는다. 문화 요소(Leadership, Engagement)만 말한다.
3. 블루프린트 레인 이름: NN/g 정의(L6)는 "Processes", NN/g 5단계(L7)는 "support processes"라고 쓴다. 요청서의 "지원 프로세스"는 후자다. 템플릿에서 이름을 하나로 정해야 한다.
4. 블루프린트 원류 연도: 여러 2차 자료는 1984 HBR을 원류로 쓴다. 1982 EJM 글은 "How to Design a Service"로 별도 존재하며 블루프린트 절차를 담는지 미확인이다.
5. GDS는 블로그(L10)에서 레인을 언급하지 않고, 다른 GDS 노트(L11)에서는 여정 맵이 블루프린트의 한 레인이라고 쓴다. 둘은 충돌이 아니라 서로 다른 설명이다.
6. IA 4판 구성요소: 질문의 "네 가지"는 이전 판 틀이다. 4판은 metadata를 포함한 다섯 요소로 설명된다(L17, 검색 메타).

### 4. 제안: Service Blueprint·User Flow 최소 템플릿 필드 후보 (근거 ID 표기, 제안 여부 명시)

**Service Blueprint 최소 필드 (근거: L6, L7, L9, L10)**
- 헤더(근거: L7 5단계): 시나리오 ID, 행위자(actor), 고객 목표, 시작·종료 트리거, 범위(as-is 또는 to-be), 비즈니스 목표, 버전·날짜, 참여 팀, 근거 리서치 ID.
- 레인(L6): 고객 행동 / 프론트스테이지 / 백스테이지 / 프로세스 / 증거(접점 실체). 레인 이름은 "프로세스"로 통일하는 것을 제안한다(제안).
- 선(L6): 상호작용선, 가시성선, 내부 상호작용선.
- 단계별 필드:
  - 단계 ID, 고객 행동, 접점(채널), 화면·증거 ID (L6 증거 레인, 제안: User Flow와 연결).
  - 프론트 처리 주체(사람 또는 기계), 백스테이지 처리, 담당 팀(L6, L7).
  - 정책 ID와 규제 참조(L6 선택 요소: 규제·정책).
  - 실패·예외 경로와 복구 경로 (제안: L6에는 없음. 서비스 장애와 복구 설계 목적으로 추가하는 필드).
  - 알림(이메일, 푸시) 발송 조건 (제안: L16의 상태·알림 개념과 연결).
  - 지표(L6 선택 요소, L9 "heatmap"은 L10), 시간(L6 선택 요소).
  - 모멘트 오브 트루스 표시(L6).
- 워크숍 기록: 워크숍 일자, 참여자, 저충실도·고충실도 구분(L7).

**User Flow 최소 필드 (근거: 원문 미확보, 제안 수준)**
- 시나리오 ID, 진입 조건, 종료 조건.
- 화면 노드 ID, 사용자 액션, 전환 조건, 분기(정상·실패·권한 없음).
- 각 노드의 콘텐츠·UI 참조와 블루프린트 행 ID 연결(제안).
- 근거: L9의 "dead ends", "step-by-step navigation" 언급을 체크 항목으로 활용 가능(L9). 상세 근거는 UNKNOWN.

### 5. 작업 규모별 필요와 생략 (제안, 근거 표기)
- 신규 제품: 여정 맵 + 블루프린트(시나리오별) + 카드 소팅과 트리 테스트 + 와이어프레임 + 핸드오프. 근거: L6, L9, L13.
- 주요 기능: 시나리오 블루프린트(레인 축약, 백스테이지 중심) + User Flow + 트리 테스트(IA 변경 시). 근거: L6, L13.
- 신규 화면: User Flow + 와이어프레임 + 핸드오프 체크리스트(L16). 블루프린트는 해당 시나리오가 이미 있으면 행만 추가.
- 작은 기능: 정책 표와 짧은 흐름만. 블루프린트 생략. 근거: L6의 "시나리오별" 원칙.
- 카피 수정: 블루프린트와 IA 생략. 문구 검수만. (근거: 본 조사 범위 밖, 추론)
- 버그 수정: 실패·복구 행만 확인. 전체 블루프린트 생략. (추론)

### 6. AI 보조와 사람 결정
- AI 보조(근거: L8, L7 반복 원칙):
  - 리서치 메모와 로그에서 고객 행동 초안, 블루프린트 초안, 경험 맵 초안 생성.
  - 트리 테스트와 카드 소팅 데이터의 1차 집계. 단, L14는 도구가 집계해도 중재 세션이 이유를 이해하는 데 필요하다고 한다.
  - 핸드오프 체크리스트 점검 보조(L16, L18).
  - 단, L8은 AI 산출물을 출발점으로만 쓰고 리서치와 팀 합의를 대체하지 못한다고 한다.
- 사람 결정(근거: L6, L9):
  - 블루프린트 범위와 시나리오 선택, 비즈니스 목표 설정, 정책과 규제의 변경 가능 범위 판단(L6).
  - 가시성선 위치(무엇을 고객에게 보여 줄지).
  - 실패·복구 정책과 알림 정책 확정(제안 필드의 책임자).
  - 핸드오프 수용과 "Ready for dev" 판정(L16).
  - 이해관계자 간 목표 충돌 조정(L9, L10).

### 7. 과설계 위험 (근거와 추론 구분)
- 모든 기능에 블루프린트를 만드는 것. 근거: L6은 시나리오별 블루프린트를 말하고, L9는 가장 중요한 여정부터 하나씩 하라고 한다.
- 레인을 모두 채우는 것. 근거: L6 선택 요소는 시간, 지표, 감정 등을 선택 사항으로 본다.
- 유지 비용. 근거: L10은 블루프린트 유지에 시간과 노력이 든다고 한다.
- 작은 변경에 카드 소팅과 트리 테스트를 붙이는 것. 근거: L13은 구조가 바뀔 때 쓰는 방법이다.
- Double Diamond를 소규모 카피 수정에 적용하는 것. 근거: L1, L2는 문제 규모와 무관하게 원칙을 설명하지만 규모별 적용은 말하지 않는다(추론).
- 핸드오프 체크리스트를 의무화하는 것. 근거: L16, L18은 실무 의견이고 효과 측정 연구는 없다(추론).

### 8. 확인되지 않은 항목 (UNKNOWN) 및 접근 실패
- Shostack 1984 HBR 본문(유료 벽, L4): 레인 구성 세부와 shoeshine 예시 원문 미확인.
- Shostack 1982 EJM 글(L5): 블루프린트 단계 미확인.
- GOV.UK 블루프린트 전용 페이지(L12): 404.
- Design Council 15주년 페이지(L3): 404. 2004 원형 연도 미확인.
- NN/g 프로토타입 충실도 글(L19): 미발견.
- User Flow 1차 자료: 미확보.
- Figma 핸드오프 QA 효과 측정: 통제 연구 미발견.
- Rosenfeld IA 4판 본문(L17): 검색 메타만.

### 9. 기존 체계와의 연결 메모 (Main 참고, 추론)
- 블루프린트의 증거 레인과 프론트스테이지 행은 Ranikun Design System의 UX 문구와 Responsive Text 설계(이전 Content 연구)와 연결될 수 있다. 근거: L16 (잘림, 고아 단어, 변수 모드 점검).
- 블루프린트의 정책·규제 행은 제품별 정책 정본(Finance 법적 문구 등)을 참조만 하고 복제하지 않는 방식이 맞다는 추론이 가능하다. 근거: L6의 "policy/regulation" 요소. 단, 설계 결정은 Main이 판단할 사항이다.
- 제품별 정본 경계, 공통 템플릿 구조는 이 보고의 범위 밖이다.

### 10. 권고 밖의 판단 (Main에 위임)
- 템플릿을 채택할지, 어느 레인을 필수로 할지, 도구(Figma 등)를 어디에 둘지는 Main이 아키텍트 또는 분석가에게 배정해 결정한다. 이 보고는 채택 판정을 하지 않는다.

### 사용 제약 확인
- 쓰기와 설치는 하지 않았다. 외부 조회는 공개 자료 검색과 페이지 조회만 했다.
- 외부 질의에 내부 정보를 넣지 않았다.