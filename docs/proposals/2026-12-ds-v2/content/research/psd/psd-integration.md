# Product & Service Design 상위 체계 연구: 통합 제안 (Order 5)

- 성격: 연구·상위 설계 **제안** 문서. 구현, 정본 발효, 병합, 게시 아님. 정본 발효는 별도 Owner 승인 대상이다.
- 기준일: 2026-12-21. oh-my-ai origin/dev `194d5294`. 정본 blob은 §13 참조.
- 근거 표기: 트랙 ID(J 제품 기획, K 기능 구조, L 서비스 디자인, M AI 제품 설계, N Skill 매핑). 기존 문서는 저장소 상대경로로 인용한다.
- 확인 수준: **[확인]** 파일·원문을 직접 읽음 · **[요약]** 2차 자료나 검색 요약 · **[추정]** 추론 · **UNKNOWN** 확인 못 함 · **NOT_RUN** 실행하지 않음.
- 경로 정정: 요청서의 `content/design/content-design-system.md`와 `content/content-system.md`는 design-system 저장소의 `docs/proposals/2026-12-ds-v2/content/` 아래에 있다. 요청서의 "8개 영역·8개 구조"는 `content/design/content-design-system.md` §A·§B에 있고, `content-system.md` §3.4의 "11개 영역"과 별개다. F 로드맵은 F0~F8이다(F9는 외부 공개, 별도). T-1~T-6은 design-system worktree의 `docs/proposals/2026-12-ds-v2/content/design/content-design-system.md` §G2(티켓 요청 표, 생성 안 함, 342~347행)에 있다.

---

## 1. 결론 먼저

- **추천: (B) 기존 design-system 확장을 범위 한정으로.** 설계·경험·콘텐츠 행만 DS에 더하고, 제품 기획·전략은 제품 정본과 기존 `dev-main-flow`·`work-assignment`에 붙인다.
- 이유: 기존 `content-system.md` §3.3·§3.4(제안)와 CT6(방향 승인)이 "형식·기준은 DS, 내용·문구는 제품"이라는 같은 경계를 제시한다. 여기에 행을 더하는 쪽이 기존 정본과 충돌이 작다.
- 버리는 것: "Product & Service Design"이라는 새 상위 책임 층(A안). L1~L6과 §3.4 책임표와 겹친다.
- 버리는 것 2: 전 기능 블루프린트 작성과 템플릿의 표준화. 규모별로 선택 사항으로 둔다(§7).
- 상태: 이 문서는 제안이다. 템플릿 시범(P2)은 Owner 승인 뒤에만 한다. 새 Skill, Agent, Validator, Gate는 제안하지 않는다.

---

## 2. 전문가 역할별 업무 흐름

각 역할은 입력 → 판단 기준 → 절차 → 산출물 → 검수 → 인계 → 반복 순서로 쓴다. 근거는 트랙 ID와 DS 문서다.

### 2.1 제품 기획자
- 입력: 사용자 문제 가설, 고객 인터뷰 근거(최근 행동 3건 이상), 제품 목표(제품 정본 소유).
- 판단 기준: 해결할 문제가 구체 사례 1개로 설명되는가. 결과 지표가 비즈니스 지표와 분리되어 있는가. [J2, J5]
- 절차: 문제 정의 → 결과 목표 설정 → 해법 후보 → 가정 목록 → 위험한 가정부터 확인. 해법 개수를 미리 정하지 않는다. [J5]
- 산출물: 피치 5요소(문제, 기간 상한 appetite, 해법 스케치, 함정, 제외 범위). 고객 보도자료 3문장 이내. [J2, J4 — 축소 적용 제안]
- 검수: 문서 댓글로 구멍 찾기. 찬반 투표는 하지 않는다. [J2]
- 인계: 기능 구조표와 Feature Spec을 서비스 기획과 디자인에 넘긴다. [추정]
- 반복: 출시 후 학습 결과로 다음 가정을 다시 쓴다. [J5, 1차 근거 약함]

### 2.2 서비스 기획자
- 입력: 제품 기획의 핵심 사용자 여정, 정책 결정 사항, 기존 예외 케이스.
- 판단 기준: 시나리오 1개당 블루프린트 1개다. 고객 접점과 뒤편 처리를 나눈다. 정책·규제는 변경 가능 범위를 보여주는 요소로 넣는다. [L6]
- 절차: 범위 정하기 → 고객 행동 레인 → 접점과 뒤편 레인 → 실패·복구 경로 → 정책 연결. 가장 중요한 여정부터 하나씩 한다. [L7, L9]
- 산출물: Service Blueprint(§6.2), Feature Spec(§6.3). 예외는 비즈니스(정책 문서), UI(화면 정의), 시스템(개발 스펙)으로 기록 위치를 나눈다. [K TK13]
- 검수: 각 출시 단위가 사용자 활동을 처음부터 끝까지 완결하는지 확인한다. 정상 흐름을 먼저 쓰고 예외를 얹는다. [K TK14, K 2(a)]
- 인계: 화면 ID와 정책 ID를 디자인과 FE에 넘긴다. 블루프린트는 이해관계자에게 배포한다. [L7]
- 반복: 워크숍을 반복하며 고충실도로 올린다. 유지 비용이 든다. [L7, L10]

### 2.3 마케터
- 입력: 제품 가치 가설, 고객 세그먼트, 가입·전환 목표(제품 정본).
- 판단 기준: 메시지가 제품 정본의 가치와 일치하는가. 근거 없는 수치를 쓰지 않는다. [J6 주의, M 원칙]
- 절차: 메시지 전략 초안 → 제품 정본과 대조 → 법적 고지 분리 → 채널별 문구 요청을 UX Writer에 넘긴다. [추정, DS A3·A4]
- 산출물: 메시지 전략 1장, 채널 문구 요청 목록. 마케팅 정본은 없다. [DS A4: "마케팅은 F(정본 없음)"]
- 검수: 제품 정본과 문구가 충돌하지 않는지 확인한다. 법적 문구는 제품 법무가 본다. [DS §3.3]
- 인계: 문구 요청을 UX Writer에 넘긴다. 근거 목록은 제품 저장소에 둔다. [추정]
- 반복: 실험 결과로 메시지를 갱신한다. 측정 기준은 제품 정본 소유다. [UNKNOWN: 마케팅 측정 정본]

### 2.4 브랜드 디자이너
- 입력: 제품 Voice 값(제품 소유), 시각 토큰(Theme), 제품 성격 메모.
- 판단 기준: 브랜드 값은 제품 것이고, 공통 규칙은 구조만 정한다. 외부 브랜드 문구를 복제하지 않는다. [DS content-system §4, L1]
- 절차: Voice 값 정하기 → Theme·Token 연결 → 타이포 역할 지정 → 샘플 화면으로 확인.
- 산출물: 제품 Voice 값 표, Theme 값(`tokens/*.tokens.json`). [DS §3.2 L3]
- 검수: 공통 컴포넌트에 제품 문자열이 들어가지 않는지 확인한다. [DS §3.2 L4 규칙]
- 인계: 토큰 이름과 역할을 Product Designer와 FE에 넘긴다.
- 반복: 제품 1곳 적용 뒤 값을 조정한다. [DS F7]

### 2.5 UX Writer
- 입력: 화면 목적, 상태(로딩·오류·빈·성공), 글자 상한, 용어집(제품 소유).
- 판단 기준: 말투(해요체), 짧게, 다음 행동 하나. 내부 사정은 숨긴다. 상태별 틀을 먼저 확인한다. [DS ux-writing.md §1~§2, §4 정본]
- 절차: 패턴 확인 → 상한 확인(정본 375 기준) → 초안 → 폭별 줄바꿈 확인 → 금지어 검사 → 용어 확인. [DS content-design-system §D1]
- 산출물: 키 단위 문구 표(ko/en), 상태별 문구, 예외 목록(허용 목록, CT2).
- 검수: 자동 검사(금지어 grep, 상한, 키 일치)와 사람 검수를 분리한다. 자동 검사는 확인 가능한 것만 판정한다. [DS §12, ranikun-gap §12]
- 인계: 키와 값을 FE에 넘긴다. 번역은 키 기준으로 한다. [DS §10]
- 반복: 측정(폭별 줄 수)으로 상한을 조정한다. 정본 값 변경은 Owner Gate다.

### 2.6 Product Designer
- 입력: 기능 구조표, 서비스 블루프린트의 접점 행, 기존 패턴 목록.
- 판단 기준: 패턴 계약을 따르는가. 상태(로딩·오류·빈)와 폭별 배치가 정의되었는가. [DS C1, L5]
- 절차: 흐름(User Flow) → 저해상도 스케치(브레드보드 수준) → 상태 변형 → 접근성 확인 → 핸드오프. 와이어프레임을 과하게 구체화하지 않는다. [J1, L16 주의]
- 산출물: 화면 ID가 붙은 와이어와 상태 표, 핸드오프 체크리스트(L16 항목, 의무 아님).
- 검수: 상태·엣지 케이스·폭 3종 확인. 접근 이름과 포커스 순서 확인. [DS §9]
- 인계: Dev Mode 등 공유 링크와 "구현 준비" 표시를 FE에 넘긴다. 이후 변경은 댓글로 기록한다. [L16]
- 반복: 실제 화면 관찰 뒤 개선. 관찰 기준은 제품 정본이다. [DS D1 제작 모드]

### 2.7 FE 엔지니어
- 입력: 화면 명세, 문구 키, 토큰 매핑, 상태 정의, 정책 ID.
- 판단 기준: 라우트는 `src/constants/routes.ts`에 한다(제품 가드). 컴포넌트에 경로 문자열을 하드코딩하지 않는다. [finance-harness-fe/CLAUDE.md]
- 절차: 명세 확인 → 구현 제약 피드백 → 구현 → 키 일치 테스트 → 폭별 렌더 확인.
- 산출물: 구현, 테스트, 측정 결과. 측정 결과는 DS 측정 도구의 입력으로도 쓴다. [DS F4]
- 검수: 키 일치 테스트, 폭 3종 렌더(고립·잘림 0), 접근성 점검. 실제 글꼴 측정은 NOT_RUN 가능성이 있다. [DS §12]
- 인계: 개발 착수는 `dev-main-flow`로 한다. 구현 결과는 F1 보고 형식을 따른다. [oh-my-ai origin/dev skills/dev-main-flow/SKILL.md]
- 반복: 출시 뒤 측정과 장애에서 예외를 정책에 추가한다. [K 2(d), 1차 근거 약함]

---

## 3. 상위 책임 매핑 표

| 상위 책임 | 붙는 기존 자산 (경로·ID) | 상태 | 분류 |
|---|---|---|---|
| Product Strategy | oh-my-ai `research`(L1), `dev-main-flow` Objective 게이트(L3), 제품 정본(finance `service-policy/finance-product-policy.md` §2 제품 목적). 후보: oh-my-ai `strategy`(origin/dev, 목표·제약 아래 전략 대안 비교와 추천 1개) [(b) 후보] — 중복 위험: `research`와 같은 조사 입력을 써서 둘 중 하나만 기본으로 정한다 | 공백(DS 밖). 제품 정본 소유 | (b)+(e) |
| Product Planning | `work-assignment`(L8), 제품 FE 계층(`content-system.md` §3.2 L6). 기능 구조 템플릿 없음. 후보: oh-my-ai `spec-to-implementation`(origin/dev, 명시 선택 시 요구사항·수용 기준·Owner 결정 흐름, `disable-model-invocation: true`) [(b) 후보] — 중복 위험: §6.3 Feature Spec과 목적이 같고 `dev-main-flow` 절차와 겹치므로 대형 기능에만 쓴다 | 부분 공백 | (b)+(e) |
| Service Design | `content-design-system.md` §A2 콘텐츠 계획(화면 위계). 블루프린트 절차 없음 | 공백 | (b) |
| AI Product Design | `senior`(L2), `dev-main-flow` F4 게이트(L3), `content-system.md` §11.10 데이터 의미 5상태 [신규 제안·초안]. AI 제어권 기준 없음 | 공백(기준) | (b)+(e) |
| Experience Design | `content-system.md` §7 슬롯·배치 계약, `responsive-content-layout.md`(반응형 계약), `content-design-system.md` §C1 패턴 규칙표, L5 Patterns | 부분 존재 | (b)+(e) |
| Brand·Marketing·Content Design | `content-system.md` §4 Brand Voice [정본 후보], `ux-writing.md` U1~U4 [정본], §A3 메시지 전략. 마케팅 정본 없음 | 부분 공백(마케팅) | (a)(UX 카피) + (e)(마케팅 정본) |
| Visual Design | `tokens/*.tokens.json`, Theme `type-*` 토큰, §A5 실행 방식 M, `responsive/measure.js` | 존재 | (c) |
| Design Engineering | `packages/react-ui`(L4, 구성 범위 UNKNOWN), Token·Theme, L4 props 규칙 | 존재 | (a)+(c) |
| Design Quality | `content-design-system.md` §D2 검수 판정 형식, §A8 검수 리포트, `content-system.md` §12 3층 검증, CT5 경고 모드, `senior` 심각도 | 존재. 결정적 검사기는 신규 모듈 필요 | (a)+(c) |

- 요청서 용어 정정: "Content Design Framework"는 저장소에서 찾지 못했다(grep 0건). 가장 가까운 것은 `content-system.md`와 `content-design-system.md`다.
- "Product Profile"의 정식 위치는 없다(트랙 L19와 같은 결론). 가장 가까운 이름은 `content-design-system.md` B1의 "Product Content Profile"(제품 소유, 제품 저장소 docs와 i18n)이다. [확인]
- "Theme", "Token", "react-ui", "Design Skill"은 각각 `tokens/`, `packages/react-ui`, oh-my-ai `skills/design`(origin/dev blob d16596c)에 있다. [확인]
- L1~L6 정의: `content-system.md` §3.2 [확인]. CT1~CT6: `content-system.md` §16 [확인].

---

## 4. 통합 구조 대안 비교

| 안 | 장점 | 숨은 비용·위험 | 판정 |
|---|---|---|---|
| (A) "Product & Service Design"을 상위 논리 책임으로 신설 | 기획부터 FE까지 한 지도로 보인다 | L1~L6, §3.4 11개 영역, §A·§B 8개 영역·구조와 상위 층이 겹친다. 제품 전략·기획은 제품 정본 소유인데 DS가 떠안게 된다(경계 위반 위험). 유지 주체가 둘이 된다. | 버림 |
| (B) 기존 DS 확장, 범위 한정 | §3.4 책임표에 행을 더하고, 템플릿은 참조만 둔다. 기존 정본 행을 더하는 수준이라 충돌은 작다. | DS 문서량이 늘어난다. 기획 행은 DS 밖이라 링크로만 연결된다. 블루프린트의 증거 레인과 `content-system.md` §7 슬롯이 겹치므로 링크로 묶어야 한다. | **추천** |
| (C) 현상 유지 | 추가 문서가 없다 | 블루프린트와 기능 구조 공백이 계속된다. 기획 결과가 Skill 밖에 남는다. | 보류(기본 경로) |

- 추천 (B). 나라면 (B)를 기획 행 없이 설계·경험·콘텐츠 행만으로 시작한다. 이유: 소유 경계(`content-system.md` §3.3)를 깨지 않고 기존 표에 행이 늘어나는 정도로 끝난다.
- 버리는 것: 단일 상위 이름의 명확성. 제품 기획을 DS 체계 안에 두는 편의.
- 숨은 비용: 템플릿 원본이 DS와 제품 저장소 두 곳에 걸린다. 원칙은 CT6과 같이 "형식은 DS, 내용은 제품"으로 고정해야 한다.
- 중복 위험: 블루프린트 행 ID와 화면 ID, 정책 ID가 세 문서에 중복되면 추적이 깨진다. 한 곳에 원본 ID를 두고 나머지는 참조한다.

---

## 5. 공통 체계 vs 제품 정본 경계

| 구분 | 공통(DS·Skill) | 제품 정본 |
|---|---|---|
| 방법·템플릿 | 형식, 필드 목록, 검수 절차, 측정 도구 | 실제 작성 내용 |
| 글 규칙 | 말투 구조, 상태 틀, 금지어 기준 [DS ux-writing 정본] | 실제 문구, 용어집 내용(CT6) |
| 전략·목표 | 목표 기록 형식 | 제품 목표, 우선순위, BM, 가격 |
| 기능 | 기능 ID 형식, 명세 구조 | 기능 목록, 범위 결정 |
| 정책·법적 문구 | 예외 기록 위치 원칙 [K TK13] | 정책 문서, 법적 고지(법무 확인: `content-system.md` §3.3 법적 문구 행, `content-design-system.md` O15) |
| 브랜드·화면 | Voice 구조, 슬롯·배치 계약 | Voice 값, 화면 실물, 콘텐츠 |
| AI 기능 | 확인 항목 체크리스트 후보 | AI 동작 정책, 평가 데이터, 모델 선택 |

- 근거: `content-system.md` §3.3 "형식과 기준은 design-system, 제품 이름·기능·법적 문구는 제품"[제안], CT6[방향 승인]. 두 곳이 같은 경계를 제시한다. 규범으로 확정된 것은 아니다.

---

## 6. 최소 템플릿 후보 3개

**보편 표준이 아니다.** 아래 3종은 이 조직 안에서 쓰는 후보 형식이다. "Function Map"이라는 명칭의 학술·표준 정의는 확인하지 못했다(K §7, UNKNOWN). 표준이라고 가정하지 않는다. 아래 "(필수)"는 템플릿을 쓸 때의 필수 필드라는 뜻이며, 명세 작성을 강제하는 표시가 아니다.

### 6.1 Function Map (기능 구조표, 후보)
근거: K TK6·TK8(상위 2~3 계층만 capability로 쓰고, 상세 capability map과 function map을 동시에 유지하지 않는다), K TK10·TK11.
- 기능 ID (필수) — 요구사항 추적 기준 [K TK11]
- 상위 도메인 (필수) — 제품 정본의 도메인 이름 [K TK8]
- 기능명, 이용자 관점 명칭 (필수) [K TK10]
- 사용자 활동 연결 (필수) — 서비스 블루프린트 행 ID [K TK1 — 2차]
- 출시 단위 (선택) [K TK5 — 2차]
- 상태: 후보·확정·보류 (선택) [일반 원칙, 근거 약함]
- 담당 조직 (선택) [UNKNOWN]
- 하지 않음: 상세 Function Map과 Capability Map 이중 유지 [K TK6·TK9]

### 6.2 Service Blueprint (서비스 블루프린트, 후보)
근거: L6(레인·선 정의), L7(5단계 절차), L9·L10(GDS 실무). 본 연구의 레인 이름은 "프로세스"로 통일한다(제안. L6은 "Processes", L7은 "support processes").
- 헤더: 시나리오 ID (필수), 행위자 (필수), 고객 목표 (필수), 시작·종료 조건 (필수), 범위 as-is/to-be (필수), 버전·날짜 (필수) [L7]
- 참여 팀, 근거 리서치 ID (선택) [L7]
- 행 단위(단계별):
  - 단계 ID (필수), 고객 행동 (필수) [L6]
  - 접점 채널, 화면 ID (필수) — 증거 레인과 연결 [L6, 제안]
  - 프론트 처리 주체(사람·기계) (필수) [L6]
  - 백스테이지 처리, 담당 팀 (필수) [L6, L7]
  - 정책 ID, 규제 참조 (선택) [L6]
  - 실패·복구 경로 (필수) [제안. L6에는 없음]
  - 알림 발송 조건 (선택) [제안, L16 연결]
  - 지표, 시간 (선택) [L6]
  - 모멘트 오브 트루스 표시 (선택) [L6]
- 선: 상호작용선, 가시성선, 내부 상호작용선 [L6]
- 워크숍 기록: 일자, 참여자, 충실도 (선택) [L7]

### 6.3 Feature Spec (기능 명세, 후보)
근거: K TK12·TK13·TK14, J §3(Problem·Outcome·No-gos).
- 기능 ID (필수), 사용자 스토리 (필수) [K TK1, TK11]
- 목적과 측정 가능한 성공 기준 (필수) [K TK12]
- 정상 흐름 (필수) [K TK14]
- 예외·실패 흐름: 조건, 기대 응답, 바뀌면 안 되는 상태 (필수) [K TK12, TK13]
- 정책 규칙 (필수, 비즈니스 예외) [K TK13]
- 화면 ID 연결 (필수) [K TK10]
- 시스템 예외 원칙 (선택, 세부는 개발 스펙) [K TK13]
- 수용 기준: Given·When·Then (선택, 복잡한 경로에만) [K TK12]
- 제외 범위(No-gos) (선택) [J2]
- 우선순위 근거 (선택). RICE 점수는 근거가 있는 항목만. 점수 숫자를 임의로 채우지 않는다. [J6, 주관성 주의]

---

## 7. 규모별 Lean Workflow

**모든 산출물은 선택 사항이다. 새 승인 단계나 Gate는 없다.** 기존 `dev-main-flow` 절차(착수·F1 보고)에 연결한다. 생략 규칙은 시범 뒤 확정하며, 확정 뒤에도 모든 산출물은 선택 사항이다.

| 규모 | 필요할 수 있는 산출물 (선택) | 생략 가능 | 근거 |
|---|---|---|---|
| 신규 제품 | 기능 구조표(상위 2~3계층), 출시 단위별 블루프린트, 주요 기능 Feature Spec, 정책·예외 표 | 전체 기능 구조표의 상세 계층, 조직 맵 | K §4, L §5. 후보 `spec-to-implementation`(대형 기능만, §8 중복 위험) |
| 주요 기능 | 해당 시나리오 블루프린트(백스테이지 중심), Feature Spec, 예외 표 | 조직 맵, 전 제품 구조표 갱신 | K §4, L §5. 후보 `spec-to-implementation`(§8 중복 위험) |
| 신규 화면 | User Flow, 와이어, 핸드오프 체크리스트. 블루프린트는 해당 시나리오에 행만 추가 | 새 블루프린트 | L §5 |
| 작은 기능 | 기능 ID 1개, 정상·예외 표 1개 | 맵 작성, 별도 명세 문서 | K §4 |
| 문구 수정 | 기존 키와 문구 검수 | 블루프린트, 구조 검사 | L §5(추론) |
| 버그 수정 | 실패·복구 행 확인, 예외 시나리오 추가 | 전체 블루프린트 | L §5(추론), K §4 |

- 과설계 경고: 모든 기능에 블루프린트를 만들지 않는다(L6은 시나리오별 원칙, L9는 중요 여정부터). 카드 소팅과 트리 테스트는 구조가 바뀔 때만 쓴다(L13).

---

## 8. Skill 재사용·확장 전략

전제: 신규 Skill, Agent, Validator, Gate는 만들지 않는다.

| 역량 | 분류 | 근거 | 판단 |
|---|---|---|---|
| Product Context·Content Planning | (a) | `content-system.md` §3.4, `content-design-system.md` §A1·A2 | 기존 문서로 충분 |
| String & Localization | (a) | `content-system.md` §10, 키 일치 테스트 | 기존 테스트 확장만 |
| Design Quality 일부 | (a) | `senior`, `content-design-system.md` §D2 | 기존 Skill로 충분 |
| 개발 착수 배정 | (a) | `work-assignment`, `dev-main-flow` | 기존 절차 |
| 정식 개발 보고 | (a) | `f1` | 일반 설계 답에는 강제하지 않음 |
| Product Strategy·Planning | (b)+(e) | `research`(L1), `strategy`(origin/dev, 후보), `senior` 제품 계획 검토 체크리스트 [추가 제안] | 기획 참조 절차 확장. 중복 위험: `research`와 `strategy`는 같은 조사·비교 입력을 쓴다. 하나를 기본으로 정하고 나머지는 참조로 둔다. 전략 결정은 사람 |
| Feature Spec | (b) | `spec-to-implementation`(origin/dev, 후보), §6.3 | 중복 위험: 같은 필드를 두 곳에 두지 않는다. §6.3 템플릿이 원본이고 Skill은 참조만 한다 |
| 정본 소재 확인 | (a) | `knowledge-resolve`(origin/dev, 정본·유효 문서 판단) | 정본 위치 확인에 쓴다. DS 정본 정합 판단은 Owner 결정(§14) |
| Service Design | (b) | `content-design-system.md` §A2, L §4 블루프린트 필드 | 참조 자료로 추가 |
| AI Product Design | (b)+(e) | `senior`, `dev-main-flow` F4. AI 제어권 기준은 외부 조사 필요 | 기준은 Owner와 사용자 검증 |
| Experience Design | (b)+(e) | `content-system.md` §7·§8, `content-design-system.md` §C1 | 사용자 검증 필요 |
| UX Copywriting | (b)+(c) | `ux-writing.md` 정본, 금지어 결정적 검사 후보 | 문서는 (b), 검사기는 (c)(Owner 승인 후) |
| Visual·Responsive 측정 | (c) | `responsive/measure.js` 확장 | 공통 모듈 후보 |
| Design Engineering | (a)+(c) | `packages/react-ui`, `tokens/` | 기존 자산 재사용 |
| 제품 기획 검토 독립 Skill | (d) | 관찰된 근거 없음 | **후보, Owner 결정** |
| 마케팅 정본, 법적 고지, 제품 목표 | (e) | `content-design-system.md` §A4, `content-system.md` §3.3 법적 문구 행(법무 확인). CT3은 말투 근거로만 참조 | 사람 결정 |

- (d)는 후보로만 둔다. 공개 PRD Skill(N2, N3 등)은 참고만 하고 복사하지 않는다(N 트랙 §5 판정과 같음). 라이선스 확인 UNKNOWN.

---

## 9. AI 제품 설계 반영 (M 트랙)

**Shared AI 및 제품 기술 계약 변경은 제안하지 않는다.** 아래는 콘텐츠와 UI 쪽에서 참조할 후보다.

### 9.1 체크리스트 후보 (M §(1), 근거 ID 표기)
- 기능이 할 수 있는 것과 없는 것을 화면에 보여주는가 (M1).
- 불확실성 표시가 어떤 결정을 바꾸는지 정의했는가. 결정을 바꾸지 않으면 숨긴다 (M5, M15).
- 수치형 확률은 사용자 조사 없이 넣지 않는다 (M5).
- 틀렸을 때 무시, 수정, 되돌리기, 사람에게 넘기기 경로가 있는가 (M1, M6).
- 비가역·외부 영향 행동 전에 확인 단계가 있는가 (M7, M10, M11).
- 확인 요청에 행동, 이유, 대상, 응답 방법, 시한, 요청자가 있는가 (M10).
- 응답이 없을 때 대기와 자동 중단 정책이 있는가 (M10).
- 민감 정보(비밀번호, 카드 등)를 채팅이나 승인 응답으로 받지 않는가 (M10, M13 요약).
- 사용자 피드백이 무엇을 바꾸는지, 언제 반영되는지 알려주는가 (M4).
- 설명을 추가했을 때 정확도가 올랐는지, 수락률만 올랐는지 측정하는가 (M15, M16).
- 사람 감독이 있어도 안전하다고 가정하지 않는다 (M7, M10 공식 문서 경고).

### 9.2 승인·대기·실패 상태 패턴과 콘텐츠·UI 접점
| 상태 | UI·콘텐츠 패턴 후보 | 만나는 기존 자산 | 상태 |
|---|---|---|---|
| 승인 대기 | 무엇을 하려는지, 왜, 대상, 승인·거절, 시한, 요청자. 응답은 단순하게 | `content-system.md` §11.10 데이터 의미 5상태 [신규 제안·초안], L5 상태 틀 | 제안만 |
| 자동 중단 | 시한 경과 사실과 다시 시작 방법 | L5 상태 틀, `ux-writing.md` 상태 행 | 제안만 |
| 중복 응답 | 최초 응답만 반영된다는 점을 요청 화면에 명시 | M11 근거, 문구 규칙 | 제안만 |
| 민감 입력 우회 | 채팅 대신 직접 입력 화면으로 넘긴다 | `content-system.md` §9 접근성 | 근거 낮음(M13 요약) |
| 실패 | 무엇이 안 됐는지, 필요한 입력, 대안 다음 행동 1개, 재시도 시점 | `ux-writing.md` §2 저장 실패 행 원문: "[무엇을] 하지 못했어요. + (사용자가 고칠 수 있으면) 고칠 것 1개" | 정본 기준과 대조 필요 |
| 제어권 반환 | 사람이 이어받을 때 맥락을 함께 준다 | 블루프린트 실패·복구 행 | 제안만 |
| 진행·취소 | **UNKNOWN 유지.** 취소 방식, 진행률, 백그라운드 취소의 공식 근거 없음 | — | 추가 조사 필요 |

- 주의: 승인 대기 상태를 `ux-writing.md` 정본 상태에 넣는 것은 정본 변경이다. Owner Gate를 거친다.

---

## 10. 적용 예시 2개

두 예시 모두 **가상 값**만 쓴다. 제품 전략, 기능 목록, 법적 문구는 바꾸지 않는다.

### 10.1 Finance: AI 사용량 한도 소진 안내

정본 메타데이터: `product_policy_status: draft`, `legal_review_status: required` (`finance-product-policy.md`, `finance-ai-usage-and-quota-policy.md`). 아래 "기존 계약"은 초안 상태다.

| 단계 | 구분 | 내용 |
|---|---|---|
| 사용자 문제 | 제안 | 한도에 도달했을 때 무엇을 할 수 있는지 알기 어렵다(가상 문제) |
| 제품 가치 | 기존 계약 (draft, legal_review required) | 구조화된 분석 경험 중심. Starter·Trial은 유료 가치를 확인하는 제한 권한 (`finance-harness-docs/service-policy/finance-product-policy.md` §2.1) |
| 기능 구조 | 기존 계약 (draft, legal_review required) | Usage 단위와 Plan별 구조 (`finance-ai-usage-and-quota-policy.md` §2, §4). **본문 세부는 이번에 읽지 않음(UNKNOWN)** |
| 서비스 정책 | 기존 계약 (draft, legal_review required) | 차감·복구(§3), 소진과 사용자 행동(§5), 운영 보정·이의제기(§6). 값은 정본 원문을 따르며 이 문서는 값을 정하지 않는다 |
| User Flow | 제안 | 진입 → 현재 사용량 확인 → 소진 안내 → 다음 행동 1개 → 복귀 |
| 콘텐츠·UI | 제안 | 무엇이 안 됐는지 + 다음 행동 1개. 요금과 법적 문구는 변경하지 않고 법무 확인 대상으로 둔다 (`content-design-system.md` §F F8, O15) |
| 기술 설계 인계 | 기존 계약 (draft, legal_review required) | 차감·복구 계약은 Finance 정본과 기술 문서 소유. 이 문서는 변경 제안이 없다 |
| 검증 기준 | 제안 | 3폭 렌더에서 고립·잘림 0. 법적 문구 diff 0. 정본 값과 문서 값 대조 |

### 10.2 Carelog: 치료 진행 단계 전환과 이력
| 단계 | 구분 | 내용 |
|---|---|---|
| 사용자 문제 | 제안 | 치료사가 단계 변경 이유와 이력을 한눈에 보기 어렵다(가상 문제) |
| 제품 가치 | 기존 계약 | 1차 MVP의 진행 단계 Lifecycle 관리와 이력 자동 저장 (`carelog-be/CLAUDE.md` MVP 범위) |
| 기능 구조 | 기존 계약 | 상담·치료 일지 `relation_entries`·`entry_templates`, 관계 상태 활성·종결 (`carelog-be/CLAUDE.md` §3, §4) |
| 서비스 정책 | 기존 계약 | 일지 수정·삭제는 작성자 본인만, 논리 삭제. 치료사별 접근 제한(RBAC). CUSTOMER를 Identity Principal로 해석하지 않는다 (`carelog-be/CLAUDE.md`). 상태 전환 규칙은 `carelog-architecture/contracts/customer-event-lifecycle.md`(헤딩만 확인, 세부 UNKNOWN) |
| User Flow | 제안 | 환자 상세 → 단계 전환 요청 → 확인 → 결과와 이력 행 → 실패 시 원인 1개와 재시도 |
| 콘텐츠·UI | 제안 | 단계명은 제품 용어집 값(CT6). 확인 문구에서 되돌릴 수 있는지는 UNKNOWN |
| 기술 설계 인계 | 기존 계약 | 상태 전환 API와 이벤트는 Carelog 계약 소유. Spring Events 이력은 기존 구조. 이 문서는 변경을 제안하지 않는다 |
| 검증 기준 | 제안 | 권한별(본인·타 치료사) 접근 테스트, 전환 1건당 이력 1건 생성 [추정], 개인정보 필드는 가상값만 사용 |

> 상세 적용 예시(Finance·Carelog 대표 기능 각 1개의 전체 흐름): [`application-examples.md`](./application-examples.md). 제안 문서이며 정본 발효가 아니다.

---

## 11. 단계별 로드맵

| 단계 | 내용 | 진입 조건 |
|---|---|---|
| P0 (완료) | 이 연구 문서. scratchpad에만 있고 저장소에 반영하지 않았다 | 없음. Main 검토 |
| P1 문서 확장 | `content-system.md` §3.4에 Service·Experience·Content 행 추가 제안. 기획 행은 링크만. 템플릿 3종의 형식 초안 | Owner가 추천 (B)를 승인하고, 신규 결정을 CT 목록에 등록 |
| P2 템플릿 시범 | Carelog 기능 1개에 Feature Spec과 Service Blueprint 작성, 소요 시간 기록 | P1 승인, 대상 제품 Owner 지정 |
| P3 실행형 모듈 (Owner 승인 후에만) | `measure.js` 입력 일반화(DS F4), 경고 모드 카피 검사(DS F5). `content-design-system.md` §G2 T-3·T-5와 같은 작업이므로 새 티켓을 만들지 않고 기존 T-3·T-5 범위에 흡수한다 | P2 결과, 오탐률 기록, CT5 결정 |

- 제외 대상: Finance 적용은 법무 게이트(DS F8, O15) 때문에 P2 뒤로 미룬다. [추정]
- 독립 Skill(d 후보)은 P3 이후에도 보류한다.

---

## 12. 과설계·중복·미검증 목록

### 12.1 과설계와 중복 위험
- 상위 책임 층 신설(A안). L1~L6과 §3.4와 중복. [§4]
- 전 기능 블루프린트. 시나리오 원칙과 충돌. [L6, L9]
- 전체 Function Map과 상세 Capability Map 동시 유지. TK6과 TK9 권고가 같은 방향이다. [K §6]
- 18개 가이드라인을 체크리스트로 적용. 원저자가 체크리스트가 아니라고 명시. [M1]
- PAIR 6챕터 워크시트 전부 수행. 필요한 챕터만 고른다. [M3]
- HAX Workbook의 티셔츠 사이징과 우선순위 매트릭스. 소규모 기능에 과하다. [M2]
- Shape Up 전체 의식(6주 사이클, 쿨다운, 베팅 테이블). 소규모 팀에는 appetite와 피치 5요소만 축소 적용한다. [J §5]
- 인터뷰 단계 중복. 기존 Content 연구의 Torres 인터뷰와 겹친다. [J §5 — 중복 제거 필요]
- 원칙 수 불일치(8개와 20개). 원칙 세트를 고정하면 과설계다. [J F]
- Function Map을 표준 산출물로 가정하는 것. [K §6]

### 12.2 미검증·접근 실패 (트랙 합본)
- SVPG 본문(vision, strategy, principles): 홈 티저만 확인 (J10). UNKNOWN.
- Empowered Ch.64: 403 (J10). UNKNOWN.
- Lenny PRD 본문: 유료 장벽 (J9). UNKNOWN.
- JTBD Job Story 형식: 책 소개만 확인 (J7). UNKNOWN.
- Torres 책 본문: 2차 요약만 (J5).
- 공개 회사의 실제 Product Brief·PRD 양식: 원문 확보 실패 (J). UNKNOWN.
- Patton 원문(walking skeleton, release slicing): 접근 실패, 2차 자료만 (K TK1~TK5).
- TOGAF capability 원문: SSO 리다이렉트로 실패 (K TK7). UNKNOWN.
- Function Map 명칭 근거: 확인 못함 (K §7). UNKNOWN.
- Lankhorst 2025 원문: 스니펫만 (K TK9).
- Shostack 1984 HBR 본문: 유료 벽 (L4). 1982 EJM 단계: UNKNOWN (L5).
- GOV.UK 블루프린트 전용 페이지: 404 (L12). 상세 레인 규칙 UNKNOWN.
- Design Council 15주년 페이지: 404 (L3).
- NN/g 프로토타입 충실도 글: 미발견 (L19). UNKNOWN.
- User Flow 1차 자료: 미확보 (L §8). UNKNOWN.
- Figma 핸드오프 QA 효과: 통제 연구 미발견 (L §8). UNKNOWN.
- Amershi 논문 원문: 접근 실패. 49명·20제품 수치는 검색 요약에만 있고 블로그에서 확인되지 않았다 (M1). UNKNOWN.
- Google "Be accountable for errors" 패턴: 패턴 페이지와 챕터 페이지가 불일치 (M6). UNKNOWN.
- Google 워크시트 PDF와 2판 패턴 카드: 미확인 (M3~M5).
- HAX Workbook 열 구조: 미확인 (M2).
- Copilot Studio 도구별 승인: 출시 상태 UNKNOWN. 목표 2026년 9월은 검색 요약 (M12).
- ChatGPT agent 제공 상태: 자료 간 상충 (M13). UNKNOWN.
- Buçinca 표본 수: arXiv 초록 199명, 기사 200명 불일치 (M16).
- Claude Code 권한 평가 순서와 백그라운드 취소: 1차 근거 없음 (M7, M8). UNKNOWN.
- Anthropic 평가 글의 pass@k: fetch 결과에서 미확인 (M18).
- Track N의 작업 트리 Skill 판본이 origin/dev와 달랐음. §13에서 정정. (N 트랙 Main 정정 블록)
- design-system 기준 SHA는 `9dfbd1baa046132739e10763dbde44f580e7c294`다(독립 Delta 재검수 PASS 검수 HEAD). 이전 값 `176b6823…`은 최초 CHANGES_REQUIRED 검수 HEAD였고 현재 기준이 아니다.
- 정정: design-system `origin/main`(`1fb284d`)에도 `docs/rules/ux-writing.md`가 있다(blob `5a1de27`). dev와의 차이는 머리말 1줄과 비규범 §7(CT1~CT6)뿐이다(별도 검수 확인). 따라서 "정본이 main에 없다"는 전제는 성립하지 않는다. `content-design-system.md` §H N6의 같은 전제도 정정 대상이다.

---

## 13. Research·Senior Skill 정본 확인 기록

| Skill | origin/dev blob (이번 확인) | 이번 연구 적용 | 비고 |
|---|---|---|---|
| research | `53d80e8` (`git rev-parse origin/dev:skills/research/SKILL.md`) | MANUAL_READ_APPLY 부분: frontmatter와 summary만 읽음. 본문 적용 NOT_RUN | 트랙 수집은 하위 Agent가 수행. Native Skill 호출 증거 없음 |
| senior | `36711ac` | frontmatter와 summary만 읽음. Preflight·Review 판정은 이 Writer가 실행하지 않음 | 요청서의 "Preflight: senior 1회 완료"는 위임자 기재다. 이 Writer의 실행 증거가 아님. UNKNOWN |
| dev-main-flow | `74fca42` | frontmatter 읽음. F1 필수 문구 확인 | 본문 절차 적용 NOT_RUN |
| design | `d16596c` | frontmatter, routing, references 목록 확인. `ux-writing.md` 본문 적용 NOT_RUN | Track N의 "UNKNOWN(L11)"은 작업 트리 기준 착오. origin/dev에 있음 |

- Track N 작업 트리(세션 작업 브랜치)의 research·senior·dev-main-flow 사본은 origin/dev와 blob이 다른 구버전이다. 이 문서는 그 사본을 근거로 쓰지 않는다.
- 판정: 정본 SHA 확인은 이 세션에서 실행했다(CONFIRMED). 본문 적용 여부는 MANUAL_READ_APPLY 부분 또는 NOT_RUN이다. Native Skill 호출 증거는 없다.

---

## 14. Owner 결정 후보 (각 1줄, 추천 1개)

1. 기획·전략 역량을 DS에 둘지 — **추천: 제품 정본과 기존 Skill에 두고 DS는 설계·경험·콘텐츠만.**
2. 상위 이름 "Product & Service Design"을 채택할지 — **추천: 채택하지 않고 `content-system.md` §3.4 행 추가로 대체.**
3. Function Map을 표준 명칭으로 쓸지 — **추천: "기능 구조표"라는 후보 명칭으로만 쓴다.**
4. 블루프린트 레인 이름 — **추천: "프로세스"로 통일.**
5. Lean 규모표(§7)를 채택할지 — **추천: 채택하고 생략 규칙은 P2 뒤에 확정. 확정 뒤에도 모든 산출물은 선택 사항이다.**
6. 승인 대기·자동 중단 상태를 DS 상태 틀에 추가할지 — **추천: 제품 1곳에서 시범한 뒤 승격(기존 O4 방식).**
7. 시범 제품 — **추천: Carelog 기능 1개(Finance는 법무 게이트 뒤).**
8. 제품 기획 검토 독립 Skill(d 후보) — **추천: 보류. P3 이후 재검토.**
9. 기존 Skill 참조 확장(b)을 지금 시작할지 — **추천: 템플릿 참조 문서만 먼저, Skill 본문은 나중.**
10. 진행·취소 패턴 추가 조사 — **추천: 별도 조사 티켓으로 분리(UNKNOWN 유지).**
11. 마케팅 정본 부재(DS A4)를 어디서 정할지 — **추천: 제품 정본에서 정하고 DS는 형식만.**

- 결정 후보 합계: 11개.
- 중복 대조(§G2 T-1~T-6, 생성 안 함, 아래 Jira 표와 비교): Jira 표 1행(§3.4 행 추가)은 §G2 T-1~T-6 어디에도 없다. 신규로 본다. 2행(AI 상태 시범)은 §G2 T-4(제품 1곳 측정)와 목적이 달라 중복이 아니다. 3행(진행·취소 조사)과 4행(Function Map 명칭)은 §G2에 없다. §G2 T-6(외부 입력 템플릿)과 본 문서의 내부 템플릿 3종은 범위가 다르다. 외부 공개 용도와 섞지 않는다. P3는 §G2 T-3·T-5와 중복이므로 흡수한다(§11).

### Jira 제안 (생성하지 않음, 티켓 요청 표)
| 제목(목적 중심) | 범위 | 기존 이슈 확인 | 추천 우선순위 |
|---|---|---|---|
| 콘텐츠 체계 책임표에 설계·경험 행을 추가해 소유 경계를 명확히 함 | `content-system.md` §3.4 행 추가와 링크 | UNKNOWN(이번에 조회 안 함) | P1 |
| AI 승인·대기·실패 상태의 UI·문구 패턴을 제품 1곳에서 시범 | 제품 1기능, 측정 | UNKNOWN | P2 |
| 진행·취소 패턴의 공식 근거 조사 | UNKNOWN 해소 | UNKNOWN | P2 |
| Function Map 명칭과 근거 조사 | §6.1 명칭 확정 | UNKNOWN | P3 |

---

## 15. 검증 · NOT_RUN

- 이번 연구에서 실행한 것: 트랙 입력 5개 읽기, design-system 저장소의 grep과 헤딩 확인, oh-my-ai origin/dev blob 확인(`git rev-parse`, `git show`), 금융·케어로그 문서의 헤딩 확인.
- NOT_RUN: 저장소 파일 수정, git 커밋·push·PR, 측정 도구 실행(`measure.js`), 결정적 검사기 실행, 실제 글꼴 렌더 측정, 제품 테스트.
- NOT_RUN: 원문 전체 대조. 트랙 J·L·M 자료는 요약 경유다.
- 이 문서는 PASS 판정을 하지 않는다. 검수 판정은 독립 검수에 맡긴다.
