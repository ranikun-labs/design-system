# Design Critique — 기존 Skill 확장 및 Jira 후보

상태: DRAFT / PROPOSED · 실행 승인 아님 · 2026-12-10

## 1. 결정

추천: 기존 `oh-my-ai/skills/design/`의 선택적 Critique 모드. 별도 Skill·Router·Hook·검증 플랫폼을 만들지 않는다. 기존 Production/Review와 Research/Senior를 재사용한다. `Product Design Intelligence`는 개념명이며 실행 시스템이 아니다.

현재 Design Skill blob `aa3f68b18f705248230bde78c6feaaa6a3a6cc32`에서 두 모드와 선택적 references, 외부 design 플러그인 및 사례 정본 조회 계약을 확인했다.

## 2. 기존 흐름과 제안

| 모드 | 진입 | 산출물 | 경계 |
|---|---|---|---|
| Critique (후보) | /design critique, 제품 품질 격차/공동 설계 요청 | 관찰·근본원인·대안·와이어프레임·Owner 결정 | 읽기/설계 후보; 구현 권한 없음 |
| Production (기존) | 승인된 방향의 UI·카피·그래픽·모션 제작 | 실제 시안·관찰·개선 | 기존 권한 및 제품 계약 |
| Review (기존) | 디자인 규범 준수 검수 | 증거·규범 등급·판정 | 정성적 취향과 필수 위반 구분, 독립 검수 별도 |

일반 /design 호출은 기존 의도 선택 유지. 신규 제품/핵심 사용자 여정/주요 리디자인/경쟁 제품과의 품질 격차에서 Critique를 선택. 단순 문구 수정, 토큰 적용, 정해진 UI 구현에는 강제하지 않음. `/design critique`의 실제 라우팅은 아직 존재하지 않으므로 배포 전에는 일반 명시 프롬프트로 의도를 전달한다.

## 3. 변경 후보 (구현하지 않음)

```text
skills/design/SKILL.md                   # 기존 2모드 보존 + 선택 진입점
skills/design/references/product-critique.md # on-demand 전문 판단 절차 후보
```

기존 metadata/routing contract, 작업 시점 Design System HEAD 확인, 제품 Docs 우선, case-index 동적 조회, 종료 시 사례 후보 판단, 정본 승격 및 쓰기 금지 경계를 그대로 유지한다. 기존 파일명 및 규칙을 복사하지 않는다. 구현 전 기존 reference와의 중복, 실제 dev/main 기본 브랜치, PR/Writer custody, 현재 Foundation 정책을 재조회한다. 단순 2파일 예상이지만 실제 변경 파일 수는 조사 후 결정한다.

## 4. Critique reference 설계 (명세 후보)

### 입력
- 사용자/제품 목적·현재 요구·기존 계약·중심 과업.
- 실제 제품/시안 캡처·viewport·상태·HEAD, 레퍼런스 출처와 관찰 범위.
- 평가할 품질 문제, Owner 선호, 제약, 기대하는 산출물.

없거나 접근 불가한 근거는 UNKNOWN. 원본이 없다는 이유로 관찰을 만들어내지 않는다. 직접 자료/외부 보고/추론/가설 구분. 비밀·개인정보·내부 자료는 권한 없는 외부 도구에 보내지 않는다.

### 절차
1. Observe: 현재 화면을 실제로 관찰. 기능과 시각 판단 분리. 목적이 비슷한 레퍼런스에서 비교 근거 추출.
2. Diagnose: L4 제품 개념, L3 경험·IA, L2 Art Direction, L1 Foundation으로 증상/원인 후보 분류. 근본 원인은 검증 가능한 가설로 표현.
3. Research: 결정에 필요한 연구·가이드만 기존 Research로 조사. 원문·범위·한계 명시. 기존 근거 재사용.
4. Explore: 현상 유지 포함 의미 있는 대안 2~3개(복잡도 비례). 기능·인지·접근성·비용·제품 일관성 Trade-off, 추천 1개.
5. Visualize: 같은 과업과 viewport 기준 Before/After 와이어프레임. 데이터·기능 가정 명시. 구현 명세와 제품 화면 표시 분리.
6. Co-design: Owner가 선택할 소수 결정만 모아 표현. 제품 Main의 계약 확인 필요 부분 분리. 방향 미확정 시 구현 시작하지 않음.
7. Validate plan: 실제 Production에서 어떤 화면과 과업을 확인해야 하는지 명시. 승인 후 기존 제작·검수 경로로 이어감. Critique 자체를 독립 Review로 보지 않는다.

### 반환 형식 (린 F1)
결론 → 실제 화면 비교 → 근본 원인/증거/불확실성 → 대안·추천 → Before/After → 결정 필요 → 검증 기준. 선택적 연구 record와 기존 사례 후보. 발견사항은 `[기존 계약] / [필수 구현] / [시니어 제안] / [제품 결정 필요] / [향후 seam] / [과설계]` 구분. 정성적 개선과 실제 규범 위반을 혼동하지 않는다.

### 호출 예시 (등록 후 사용 예정)
```
/design critique /research /f1
우리 제품과 첨부한 실제 레퍼런스를 비교해.
시니어 Product Designer 관점에서 제품 기획·정보 구조·시각적 위계·데이터 시각화를 진단하고 근거와 대안, Before/After 와이어프레임을 제시해.
바로 제작하지 말고 나와 방향부터 정리해.
```

## 5. Jira 후보 — 실제 생성 없음

**제목:** [Dev AI] AI와 함께 제품 기획·디자인을 비평하고 대안을 발전시키는 설계 역량을 보강한다

Primary Repository: `ranikun-labs/oh-my-ai`.

기존 조회(직전 단계)에서 RPL-444 할 일, RPL-486·494·503·507 완료, RPL-293·300 할 일 확인. RPL-444 관련 #388/#391 병합 확인. 이 실행에서 Jira 최신 상태 재조회하지 않았으며, 기존 RPL-444 AC가 이번 목적을 포괄하면 재사용하고 아니면 후속 1건 제안. RPL-444의 상태 정합화는 별도 확인. 신규 Jira 번호를 가정하지 않는다.

**문제:** 기존 제작·규범 검수 흐름은 기능적 산출물의 품질을 확보하지만, 제품 목적과 경험의 방향 자체가 미확정일 때 Owner와 함께 전문적으로 비평하고 대안을 발전시키는 진입점이 없다. v0.1~v0.4 제작 경험에서 반복 제작만으로 정보 구조·제품 정체성의 문제를 해결하기 어려웠다.

**범위:** 기존 Design Skill의 선택적 Critique 모드(또는 동일 목적의 최소 절차), on-demand reference, Research/Senior 연계, 기존 Production/Review 회귀 검증. Finance 대표 시장 탐색·전문 분석 Pilot의 입력/출력 및 실제 활용 근거.

**AC 후보:**
1. 기존 통합 Design Skill과 중복 없는 단일 진입점. 비평/제작/규범 검수의 역할 구분 및 라우팅 확인.
2. 단순 UI 변경이나 코드 리뷰에 Critique 강제되지 않음. 기존 Production/Review 회귀 테스트/실제 호출 검증.
3. 실제 지원 Runtime에서 `/design critique` 또는 승인된 동등 호출의 effective routing 확인. 소스 존재만으로 PASS 금지. 해당 Runtime 미지원이면 범위별 NOT_RUN/대체 방법 및 별도 승인.
4. 동일 자료를 사용한 Finance Pilot에서 관찰 근거, 가설, 대안·Trade-off, Before/After, Owner 결정, 검증 기준을 실제 생성. 제품 계약 변경은 별도 승인.
5. 규범 준수·정성적 품질·실제 사용자 테스트를 구분. 없는 근거, 민감정보, 자동 승인 및 무단 쓰기 방지.
6. Owner가 공동 설계 결과를 검토하고 기존 방식 대비 유용성 확인. 미실행 AC를 Done 처리하지 않음.

**관련:** RPL-444·486·494·503. 제품 업무 RPL-293·300·301은 구현에서 재사용. 연구 초안 01의 향후 Confluence 링크는 게시·재조회 후 연결한다.

**제외:** 신규 Skill 다수, 신규 플랫폼/Hook/자동 Gate, 전역 모델 정책 변경, Design System 규범 일괄 완화, 실제 제품 FE/BE 구현, 신규 3D·영상, 기존 티켓 상태 임의 변경.

**권한:** Jira Create 전 발효된 Foundation Governance, 타입/필수 필드/허용 권한 및 중복 확인. 실제 작성과 PR/검수/병합은 별도 승인. 한 Issue/Repo/Branch=Writer 1명. 이 초안은 실행 위임이 아니다.

## 6. /senior Preflight

- READY: 기존 연구를 바탕으로 설계 초안 및 전략 검토 준비.
- OWNER_GATE: Critique 실제 구현, Jira 등록/수정, Confluence 게시, 제품 기능 계약, 상위 모델 실제 호출.
- BLOCKED/NOT_RUN: 독립 전략 Reviewer 실행, Native Runtime 확인, 실제 Pilot, 실데이터 및 사용자 검증.
- 제거한 과설계: 신규 플러그인·워크플로·체크리스트 엔진·다수 Skill. 기존 Design Skill에 필요한 최소 지식만 추가한다.
