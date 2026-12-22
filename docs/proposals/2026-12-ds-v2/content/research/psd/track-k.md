Track K 최종 보고 (Product Planning·Function Architecture, 읽기 전용, 쓰기·설치 없음)

## 0. 범위와 확인 한계
- 방법: 공개 웹 검색 6회, 원문 fetch 시도 6회. 원문 전체를 읽은 자료는 1건(brunch 화면정의서)뿐이다.
- Patton 원문 슬라이드(Northwestern PDF, SlideShare)는 텍스트가 추출되지 않았다. Agile Alliance 페이지는 본문이 비어 있었다. TOGAF 페이지는 OAuth 로그인으로 리다이렉트되어 접근 실패(UNKNOWN)다.
- 따라서 Patton 용어(backbone, walking skeleton, release slicing)는 2차 자료 기준이다. 정확한 문구는 O'Reilly 책 원문 확인이 필요하다.
- 기존 K 번호(K1…)와 섞이지 않도록 ID는 TK로 시작한다.

## 1. 자료 목록 (ID, 서지/URL, 확인 수준, 한계)

TK1. Jeff Patton, *User Story Mapping* (O'Reilly, 2014). 원 글 "The New User Story Backlog is a Map"(2008).
- URL: https://www.oreilly.com/library/view/user-story-mapping/9781491904893/ch16.html (검색 결과에 노출, 본문 fetch 안 함)
- 확인 수준: 원문 접근 실패. 2차 요약(검색 스니펫, 실무 가이드)으로만 확인.
- 한계: 표현 원문 미확인. 아래 내용은 2차 기준이다.

TK2. Patton 발표 자료 (Northwestern 과목 자료, 94쪽 추정)
- URL: https://courses.cs.northwestern.edu/394/slides/spr12/Patton%20Building%20Better%20Products%20Using.pdf
- 확인 수준: 접근 성공, 텍스트 추출 실패(압축 바이너리). 실질 내용 확인 불가 = UNKNOWN.

TK3. Patton 발표 자료 (SlideShare)
- URL: https://www.slideshare.net/slideshow/patton-building-better-products-usingpdf/255428625
- 확인 수준: 접근 실패(오류 페이지). UNKNOWN.

TK4. Agile Alliance 스토리 매핑 페이지
- URL: https://www.agilealliance.org/?p=5003329
- 확인 수준: 접근 성공, 본문 비어 있음. UNKNOWN.

TK5. Walking skeleton (Alistair Cockburn 개념, 2차 블로그·위키 모음)
- 대표 URL: https://www.mattblodgett.com/2020/09/start-with-walking-skeleton.html , https://c2wiki.gothdyke.mom/WalkingSkeleton.html
- 확인 수준: 검색 스니펫 요약(2차). Cockburn 공식 사이트 원문은 확인 못 함.
- 내용(2차): "가장 얇은 end-to-end 동작 버전". 주요 아키텍처 구성요소를 연결하되 최종 아키텍처일 필요는 없다. Crystal Clear의 짝 개념은 dancing skeleton(아키텍처 실험)이다.
- 한계: 기원 설명이 자료마다 다르다(90년대 명명, 2008년 웹 게시, Ralph Hodgson 협업 등). 날짜·귀속은 UNKNOWN으로 둔다.

TK6. Bizzdesign, "Capabilities vs business functions"
- URL: https://bizzdesign.com/blog/capabilities-vs-business-functions-same-difference
- 확인 수준: 원문 본문 fetch 성공(요약 추출 기준, 전체 읽기는 아님). 부분 확인.
- 내용: 기능은 지식·기술로 묶은 활동 집합이고, 조직 부서와 자주 겹친다. 역량은 "할 수 있는 능력"이라 실제로 쓰지 않은 역량도 포함될 수 있다. 저자는 상세한 capability map과 같은 상세도의 business function map을 둘 다 유지하지 말라고 권고한다. 상위 2~3계층은 capability, 하위 상세는 function으로 쓰라고 한다.
- 한계: 같은 회사 Lankhorst 2025 글과 권고가 반대다(기사 간 불일치, 아래 4절 참고). 명명 규칙은 없다.

TK7. TOGAF Business Capabilities
- URL: https://pubs.opengroup.org/togaf-standard/business-architecture/business-capabilities.html
- 확인 수준: 접근 실패(SSO 리다이렉트). 검색 스니펫 기준으로만 확인.
- 내용(스니펫): TOGAF는 Business Architecture의 4대 핵심 요소로 capability map, value stream map, information map, organization map을 든다.
- 한계: 원문 정의 문장은 UNKNOWN.

TK8. Capability map 일반 개요 (Wikipedia "Business capability model", Lucidchart, Creately, ClickUp 등)
- 확인 수준: 검색 스니펫 기준. 원문 fetch 안 함.
- 내용(스니펫): 조직이 "무엇을 할 수 있는가"를 조직 구조와 시스템 구성과 무관하게 계층으로 표현한다. L1은 Finance 같은 도메인, L2는 하위 능력. 이름은 "Finance"처럼 기능명 대신 구체적 능력으로 쓰라는 조언도 있다.
- 한계: 상업 블로그 중심. 표준 양식 아님.

TK9. Bizzdesign(Lankhorst) 2025 글, "capability map is not functional decomposition"
- URL: 검색 결과에 표시된 bizzdesign 블로그 계열(정확한 URL은 UNKNOWN)
- 확인 수준: 검색 스니펫만. 원문 미확인.
- 내용(스니펫): 상세 capability map과 상세 function map을 둘 다 만들지 말라고 한다. TK6과 같은 방향이다.
- 한계: 스니펫 기반.

TK10. 화면정의서 양식 (brunch @planbasic/26)
- URL: https://brunch.co.kr/@planbasic/26
- 확인 수준: 원문 fetch 성공(요약 추출). 부분 확인.
- 내용: 구성은 표지, 히스토리, 메뉴 구조도, 본문이다. 본문 항목은 (1) 화면 경로·이름(대괄호 경로, 이용자 관점 이름), (2) 화면 ID(디바이스 → FE/BE → 영문 화면명 → 순번, 예: M-FE-GL-01), (3) 레이아웃(흑백 와이어), (4) 설명(데이터 호출, 디자이너·퍼블리셔·개발자 필요 사항). 작성자·작성일·버전은 도입부에 1회만 쓴다. 기능정의서·정책정의서는 히스토리 다음 슬라이드에 넣기도 한다.
- 한계: 저자 1인 블로그. 컴포넌트·이벤트·메시지 항목은 이 글에 없어 공식 항목인지 확인 불가.

TK11. 기능정의서·화면정의서·스토리보드 관계 (검색 결과 종합, wikidocs 442062, 위시켓 매거진 2169, brunch 등)
- 확인 수준: 검색 스니펫 요약. 원문 미확인(일부).
- 내용: 요구사항 정의서 항목 → IA → SB → 개발·테스트 기준으로 이어진다. 요구사항마다 고유 ID를 붙여 추적한다. 스토리보드는 화면별 구성요소·동작·정책을 적는다. 정해진 표준 양식은 없다.
- 한계: 정식 표준 아님. 공공 SI 판매 템플릿(문서번호, 개정 이력, 검토·승인란, CR, 화면 ID, 공통 레이아웃, 상태(포커스·필수·로딩), 메시지 코드, 반응형 기준)은 상품 설명이라 일반 기준으로 쓸 수 없다.

TK12. Feature spec·PRD의 edge case 및 error state 작성법 (productschool, prodpad, Helix feature-spec 템플릿, Scaler PRD 템플릿, Gherkin 활용 가이드 등)
- 확인 수준: 검색 스니펫 기준. 원문 전체 미확인.
- 내용(스니펫): 에러·거절 상태가 PRD에서 가장 많이 빠진다. 기능별로 edge case와 실패 처리(예: 잘못된 파일 형식 차단과 구체적 메시지)를 기록한다. 복잡한 경로·권한·예외가 있을 때 Given/When/Then을 쓰고, 해피 패스와 오류 블록을 나눈다. 모호한 표현(빠르게)은 측정 가능한 기준(p95 < 500ms)으로 바꾼다.
- 한계: 벤더·커뮤니티 블로그. 표준 아님.

TK13. 예외처리 정책 분류 (brunch @ededd69d0795454/9)
- URL: https://brunch.co.kr/@ededd69d0795454/9
- 확인 수준: 원문 fetch 성공(요약 추출). 부분 확인.
- 내용: 예외를 세 종류로 나누고 기록 위치를 다르게 둔다.
  - 비즈니스 예외(정산 음수, 외부 재고 0 응답 등): PRD의 핵심 규칙 섹션에 기재. PM이 결정.
  - UI/UX 예외(결과 없음 문구, 비밀번호 조건 미충족): 디자인(SB) 컴포넌트 옆에 에러 케이스 화면과 문구를 함께 그린다.
  - 시스템·기술 예외(네트워크 실패, 500): PRD에는 원칙만(예: 공통 안내 후 재시도 유도). 세부(타임아웃, 재시도 횟수)는 개발 스펙·개발자 결정.
- 한계: 필드 목록·정형 양식 없음. 예시 표는 원문에 없다. 저자 1인 블로그.

TK14. 정상·예외 흐름 작성 (wikidocs 371269, brunch @bangjini/59, yozm 1438)
- 확인 수준: 검색 스니펫 요약. 원문 미확인.
- 내용(스니펫): 정상 흐름을 먼저 쓰고 예외를 얹는다. 예외는 정상 흐름에서 벗어난 상황이고, 제한 사항은 별도 개념이다. 정상·예외·제한을 표로 나눈다. 실패 이유를 구분하고, 뒤로 가기·취소·백그라운드 전환·재실행 같은 상태 변화도 흐름에 담는다.
- 한계: 실무 블로그.

## 2. 실무별 추출 (입력, 판단 기준, 절차, 산출물, 검수, 인계, 반복 개선)

(a) User Story Mapping (TK1, TK2~4 대부분 UNKNOWN, 2차 자료 기준)
- 입력: 사용자 목표와 사용자 활동 목록. 보통 사용자 여정 순서로 본다.
- 절차(2차): 상단 행에 활동(backbone)을 시간 순서로 놓는다. 활동 아래에 세부 작업(story)을 수직으로 쌓는다. 첫 출시 슬라이스는 각 활동에서 최소 하나씩 골라 end-to-end로 연결한다(walking skeleton). 이후 수평 띠(release slice)로 출시 순서를 나눈다.
- 산출물: 2차원 보드. 열 = 활동, 행 = 출시 슬라이스 또는 우선순위. 카드 = 사용자 스토리.
- 판단 기준: "가장 작은 end-to-end 가치 전달"과 "다음 슬라이스의 학습 가치".
- 검수: 각 출시 슬라이스가 사용자 활동을 끝까지 완결하는지 확인.
- 인계: 상위 활동이 Function Map 또는 기능 명세의 상위 ID가 된다.
- 반복 개선: 출시 후 학습 결과로 다음 슬라이스를 재편성한다. 이 부분은 2차 자료 기준 실무 관행이다.
- 근거: TK1(2차), TK5(2차). Now/Next/Later 명명은 실무 변형으로 Patton 원문 인용이 아니다.

(b) Capability Map / Function Map (TK6, TK7, TK8, TK9)
- 입력: 조직의 전략 능력, 현재 업무 활동, 부서·기능 구조.
- 판단 기준: Capability는 잠재 능력(쓰지 않아도 존재할 수 있음), Function은 현재 수행 활동. 상위 계층은 capability, 하위는 function으로 나눈다(TK6 권고).
- 산출물: 계층 트리. L1 도메인 → L2 능력(TK8). 두 맵을 같은 상세도로 중복 유지하지 않는다(TK6, TK9).
- 검수: 상위 능력이 조직·시스템과 독립적인지, 중복 없이 한 능력이 한 곳에 놓이는지(TK8, 일반 원칙).
- 인계: 능력 → 서비스·시스템 구성 연결은 EA 단계 산출물이다. 본 조사로는 확인 불가.
- 반복 개선: 기업 아키텍처 방법론 문서 주기 갱신. 확인 불가.

(c) 화면정의서 / 기능정의서 / 스토리보드 (TK10, TK11)
- 입력: 요구사항 정의서 항목(ID 포함).
- 판단 기준: 화면별 구성요소, 동작, 정책을 기록한다. 이용자 관점 이름을 쓴다(TK10).
- 절차: 요구사항 → IA(메뉴 구조도) → 화면 정의(SB) → 개발·테스트 기준(TK11).
- 산출물(TK10 기준): 표지, 히스토리, 메뉴 구조도, 본문(경로·이름, 화면 ID, 레이아웃, 설명). 작성자·작성일·버전은 1회만 기록.
- 검수: 요구사항 ID와 화면 ID의 추적(TK11). 검수 체크리스트는 확인 불가.
- 인계: 디자이너·퍼블리셔·개발자에게 설명 항목으로 전달(TK10).
- 반복 개선: 개정 이력(TK11 판매 템플릿 기준). 실무 기준은 확인 불가.

(d) Feature Spec / PRD의 정상·예외 흐름 (TK12, TK13, TK14)
- 입력: 사용자 스토리, 정책 결정 사항, 기존 에러 케이스.
- 판단 기준: 예외를 기록 위치로 나눈다(비즈니스 → PRD 규칙, UI → 화면 정의, 기술 → 개발 스펙, TK13).
- 절차: 정상 흐름을 먼저 쓴다 → 예외 조건과 복구 경로를 추가한다 → 제한 사항을 따로 적는다(TK14).
- 산출물: 시나리오 목록(해피 패스 / 실패 / 엣지). 측정 가능한 수용 기준(TK12).
- 검수: 정상·예외 시나리오를 모두 검증(TK14). 실패 이유별 구분.
- 인계: Gherkin 등 테스트 시나리오로 옮긴다(TK12). 기술 예외 세부는 개발자와 합의(TK13).
- 반복 개선: 출시 후 장애·버그에서 나온 예외를 정책에 추가하는 방식(일반 원칙, 1차 근거 없음).

## 3. 템플릿 필드 후보 (근거 ID 포함, 모두 후보이며 표준 아님)

(1) Function Map 최소 필드 후보
- 기능 ID (TK11: 요구사항 ID 추적 관행)
- 상위 능력 또는 도메인 (TK6, TK8)
- 기능명(이용자 관점 명명) (TK10)
- 사용자 활동 연결 (TK1)
- 제품·출시 슬라이스 (TK1, TK5)
- 상태(후보·확정·보류) (일반 원칙, 근거 약함)
- 소유 조직 또는 담당 (근거 확인 불가)

(2) Feature Spec 최소 필드 후보
- 기능 ID, 사용자 스토리 (TK1, TK11)
- 목적·성공 기준(측정 가능) (TK12)
- 정상 흐름 (TK14)
- 예외·실패 흐름: 조건, 기대 응답, 바뀌면 안 되는 상태 (TK12, TK13)
- 정책 규칙 (비즈니스 예외는 PRD 핵심 규칙, TK13)
- 화면 ID 연결 (TK10)
- 시스템 예외 원칙 (세부는 개발 스펙, TK13)
- 수용 기준 (Given/When/Then, TK12)

(3) 정책 및 예외 흐름 표 최소 필드 후보
- 예외 ID, 발생 조건 (TK14, TK13)
- 예외 유형: 비즈니스 / UI / 시스템 (TK13)
- 사용자 보이는 결과 (UI 문구 위치, TK13)
- 복구 경로 (TK14)
- 기록 위치 (PRD, 화면 정의, 개발 스펙) (TK13)
- 결정자 (PM, 개발자) (TK13)
- 검증 시나리오 ID (TK12)

(4) 정상·예외 흐름 표 (TK14): 정상 / 예외 / 제한 구분 열.

## 4. 작업 규모별 필요와 생략 (Lean 후보, 근거 한계 명시)

- 신규 제품: Capability Map(상위 2~3계층만, TK6), User Story Map(출시 슬라이스 1차, TK1), Feature Spec 주요 기능만, 정책·예외 표 전부.
  - 생략 가능: 전체 Function Map(중복 위험, TK6·TK9 충돌), 상세 EA 맵.
- 주요 기능: User Story Map 해당 활동만, Feature Spec, 예외 표.
  - 생략 가능: 조직 맵, 전 제품 Capability Map 갱신.
- 작은 기능: 기능 ID 1개와 정상·예외 표 1개. 화면 정의는 기존 화면 정의 보완으로 처리(TK10).
  - 생략 가능: 맵 작성, 별도 명세 문서.
- 카피 수정·버그 수정: 기존 명세 ID 참조와 예외 시나리오 추가만 필요. 새 맵 불필요(일반 원칙, 1차 근거 없음).

## 5. AI 보조 가능 vs 사람 결정

- AI 보조 가능(초안·검수 보조): 요구사항 → 기능 ID 초안, 정상·예외 시나리오 목록 초안, 모호한 수용 기준의 측정 가능 표현 제안, 예외 유형 분류 초안, 화면 ID 명명 규칙 적용, 누락 점검(예외 체크리스트).
- 사람 결정 필수: 제품 전략과 능력 우선순위, MVP·출시 범위 선택, 비즈니스 예외 정책(정산·법적 리스크, TK13), 실패 시 사용자 경험 기준, 기능의 소유 조직, 능력 계층의 최종 명칭, 출시 슬라이스 우선순위(학습 가치 판단).
- 근거 밖(판단 보류): AI 보조의 실제 성과, 자동 생성 명세의 품질 수치. 근거 없음.

## 6. 과설계 위험 (근거와 함께)

- 전체 Function Map과 상세 Capability Map을 모두 유지하면 중복이 생긴다(TK6, TK9 권고 충돌 포함). 상위 계층만 capability로 쓰는 것이 안전하다.
- Function Map을 표준 산출물로 가정하면 안 된다. TK6·TK8 기준으로 capability와 function은 같은 명칭으로 쓰이지 않는다. 기능 목록 자체는 많은 조직이 쓰지만 이름과 깊이가 다르다.
- Walking skeleton, now/next/later 같은 명명은 2차 자료 기준이다. 전 제품 적용 전 원문 확인이 필요하다(TK1 접근 실패).
- 화면정의서의 컴포넌트·이벤트·메시지 항목은 TK10에 없어서 공식 항목으로 확정할 수 없다. 템플릿에 넣기 전 근거 확인이 필요하다.
- 기능 ID 추적, 수용 기준, 예외 표를 작은 기능에도 모두 요구하면 과설계다. 규모별 생략 규칙이 필요하다.
- 한국 공공 SI 판매 템플릿(TK11)은 상품 설명이므로 일반 기준으로 쓰지 않는다.

## 7. 미확인·UNKNOWN 목록
- Patton 원문 문구(backbone, walking skeleton, release slicing, MVP 정의): TK1~TK4 접근 실패. 2차 자료만 있다.
- TOGAF capability 원문 정의: TK7 접근 실패.
- Lankhorst 2025 원문: 스니펫만 확인, URL 미확정.
- Function Map이라는 명칭의 학술·표준 정의: 검색으로 확인 못 함. 특정 조직·문화권에서 쓰는 근거는 찾지 못했다. 한국 기획 실무에서는 "기능 정의서·기능 명세"가 쓰이지만 "Function Map"으로 쓰는지는 UNKNOWN.
- Information Architecture와의 관계: 검색으로 확인 못 함.
- 실제 PM 업무 세부(Discovery, JTBD): Track J 영역이므로 이번 범위 밖.

## 8. 원문 확인 필요 항목 (Main 전달)
1. O'Reilly 책 원문(TK1) 확보 후 walking skeleton, release slicing 용어 확정.
2. TOGAF 원문(TK7)은 로그인 없는 접근 경로로 재시도 필요.
3. Function Map 명칭 근거는 Track N 또는 별도 검색 필요.

Main 판단 필요: 위 후보 필드와 규모별 생략 규칙은 제안 수준이다. 채택 여부와 Lean 기준은 Main 또는 architect가 결정한다.