# Design System V2 Epic — 최종 Create Preview (2026-12-16, 읽기 전용)

> Jira·Confluence·Git 쓰기 없음. Create 호출 없음.
> 근거: harness-foundation-docs `origin/main` f61a948 (fetch 후 확인), RPL createmeta 실측(Epic 10007·Task 10010), accountId 조회, RPL 중복 JQL, oh-my-ai skills/jira-ticket 44eb9497.

## 0. 결론
- 생성 대상: Epic 1건 + Task 1건. 기존 8건은 **링크만**. Parent·상태 변경 없음.
- Epic과 Task는 적용 조항이 다르다.
  - Epic: Taxonomy §8.0/§8.1 Target Create. 생성 요청 ID(CreateRequestId)·ActivationRef·생성 전 대장(pending Intent)·Origin 등록이 필요하다. **현재 없음 → 생성 불가(BLOCKED)**.
  - Task: 발효된 §8.3. Owner의 명확한 등록 요청 + 요청 ID(Jira 필드 `customfield_10144`) + Create 1회 + 재조회. Epic 키가 있어야 부모를 넣을 수 있으니 Epic 다음 순서다.
- 우선순위 P1은 저장할 필드가 createmeta에 없다. Labels 필드도 Epic·Task 모두 없다.

## 1. 유효 Governance (main 직접 확인)
| 문서 | 상태 | 근거 |
|---|---|---|
| Portfolio Governance **v1.4** | 2026-12-14T15:31:30+09:00 발효 (`effective_from`) | frontmatter·제목줄 88행. 발효 기록 merge 980529d4는 origin/main 조상임을 확인 |
| v1.4 §3.8 업무 계층 | 유효 | Epic → Story/Feature/Task/Bug/Research(계층 0, 서로 Parent 금지) → Sub-task |
| v1.4 §11.1 → Taxonomy §8.3 일반 Task 생성 | **EFFECTIVE** (2026-12-14T15:31:30+09:00, RPL-208) | taxonomy 213·290행 |
| Taxonomy §8.0~8.2 | 유효 | Task(10010) 이외 유형의 신규 Target Create(Epic 포함)에 적용 |
- 이전 PREVIEW의 "v1.3 유효 / §8.3 NOT_EFFECTIVE" 전제는 철회한다. 로컬 작업 브랜치가 오래된 것이었다.
- Activation PR #101·발효 기록 PR #102 번호는 이번에 문서 본문으로는 확인하지 못했다(merge SHA만 확인).

### Legacy vs Target Create (문서·실측 근거만)
- createmeta 실측: Epic·Task 모두 **Target 필드 10108/10109 required, 10110 선택**. Legacy 10042/10043/10044는 **노출 안 됨**.
- 따라서 실제로 보낼 수 있는 경로는 Target Create뿐이다. Legacy 필드를 보낼 수 없다.
- 유형별 CreateAuthority 전환 기록(Taxonomy §8.2 Create 전환 Manifest의 `ActiveCreateAuthority`)이 Epic에 대해 `target`으로 승인됐는지는 **미확인(UNKNOWN)**. Epic Create 전 확인 필요.

### Drift (정본 ↔ oh-my-ai jira-ticket Skill)
| 항목 | 정본(main) | Skill |
|---|---|---|
| 기본 경로 | Task는 §8.3 발효. Epic·Task createmeta는 Target 전용 | "Legacy Create remains the default" (244행), Target은 "preparation only" |
| Task 절차 | §8.3: Activation·외부 Origin 원장 불요, 요청 ID + 재조회 | Target 모드는 원장 persist(`jira.origin_persist_required`) 요구 (259행) |
- Skill을 그대로 따르면 Legacy 필드가 없어 Create가 실패하거나, Task에 불필요한 원장을 요구한다. Skill 갱신 티켓 후보.

## 2. 필드 매핑 (논리값 → 저장값)
| 논리값 (Owner 추천) | 필드 ID | Epic | Task | 저장값 |
|---|---|---|---|---|
| Product platform-foundation | customfield_10108 (required) | 가능 | 가능 | `{"id":"10026"}` |
| Component frontend | customfield_10109 (required) | 가능 | 가능 | `{"id":"10029"}` |
| Concern architecture·contract | customfield_10110 (선택, 0~3) | 가능 | 가능 | `[{"id":"10044"},{"id":"10045"}]` |
| 담당자 박성환 | customfield_10045 (required) | 가능 | 가능 | `[{"accountId":"712020:2c56c563-d9bc-4d80-922f-0758d25fc7d4"}]` |
| 시작일 2026-12-16 | customfield_10015 | required | 선택 | `"2026-12-16"` |
| 기한 2027-01-31 | duedate (선택) | 가능 | 가능 | `"2027-01-31"` |
| 우선순위 P1 | priority | **불가(필드 없음)** | **불가** | — 설명에 기록만 |
| Primary Repository design-system | 전용 필드 없음 | 설명 | 설명 | 설명 본문 |
| 영향 제품 Dev AI·Finance·Carelog | Product는 단일값 | 설명 | 설명 | 설명 본문 (대표 아님) |
| Labels design-system | 필드 없음 | **불가** | **불가** | — |
| 요청 ID | customfield_10144 | **필드 없음** | 가능 | Task만 |
| Parent | parent | 필드 없음(Epic 최상위) | 가능 | Task: `{"key":"<새 Epic 키>"}` |
- 보고자(reporter, required): 생성 계정 기본값. 별도 지정 안 함.
- 담당자 표준 필드(assignee)는 createmeta 목록에 없다. 커스텀 10045만 쓴다.

## 3. 중복 검색
JQL: `project = RPL AND (summary ~ "디자인 시스템" OR summary ~ "Design System" OR summary ~ "디자인" OR text ~ "화면 품질" OR text ~ "V2 Epic")` → 41건.
- 같은 목표의 Epic: **0건**.
- 같은 판정 업무의 Task: **0건**.
- 관련(중복 아님):
  - RPL-253 스토리 "디자인 규칙 v1.1 두 제품 적용·정본 승격" (할 일): 제품 적용 Phase와 인접
  - RPL-505 Owner 승인 없는 검사 코드 병합 방지 (할 일): Gate 보강과 인접
  - RPL-503·494·486 디자인 Skill 사례 색인·평가 형식 (완료)
  - RPL-146 Finance FE 리디자인 기능 (할 일)
- 판단: 신규 생성 타당. RPL-253·505는 링크 후보로만 표기(이번 링크 범위 밖, Owner 선택).

## 4. Epic Preview
- 프로젝트 RPL(10001) / 유형 에픽(10007)
- 요약: `[Design System] 규칙 준수 검사를 넘어 실제 제품 화면 품질을 만들고 검수하는 기반으로 확장한다 (V2)`
- 필드: 10108=10026, 10109=10029, 10110=[10044,10045], 10045=[박성환], 10015=2026-12-16, duedate=2027-01-31
- 설명:
```
## 문제
현재 Design System은 규칙·토큰 준수만 판정한다. Dev AI 화면 점검에서 나온 문제는
(1) 규칙 미적용 (2) 공통 규범 부재 (3) 제품 Art Direction (4) 토큰·공통 UI 연결 부재
(5) 제품 화면 시각 검수 방법 부재로 나뉜다.

## 목표
신규 플랫폼·저장소 없이 기존 검사(check.py·shoot.js)·react-ui·디자인 Skill을 제품 화면까지 넓힌다.

## 범위 밖
제품 기능·화면 구현(각 제품 Epic 소유, Dev AI는 RPL-519), 제품 Art Direction 공통화,
신규 도구 도입, react-ui 재게시, 기존 이슈 Parent·상태 변경.

## 기본 정보
Primary Repository: ranikun-labs/design-system
대표 Product: platform-foundation / 영향 제품: Dev AI, Finance, Carelog (대표 아님)
우선순위 후보: P1 (Jira 필드 없음, 기록만)

## 관련 (링크만)
RPL-519 Dev AI FE 구현 · RPL-444 디자인 Skill · RPL-165 Carelog react-ui · RPL-507 디자인 게이트 CI(완료)
RPL-148 정본 저장소 · RPL-291 비활성 토큰 · RPL-266 반응형 레이아웃 · RPL-454 토큰 차이 검사
```
- AC:
  - [ ] Dev AI 화면 평가로 공통 규범 후보별 "공통화 / 제품 유지 / 보류"와 근거가 기록됨
  - [ ] 공통화 판정 규범 Diff가 Owner 승인으로 design-system에 병합됨
  - [ ] 제품 1곳 이상에서 토큰 차이 검사(RPL-454)와 화면 품질 검수 결과가 실제로 기록됨
  - [ ] 하위 이슈가 모두 완료되거나 사유를 남기고 닫힘
- 링크 8건: 유형 `Relates`(이름·ID는 listJiraIssueLinkTypes로 생성 전 확인. 본 조사에서 확인된 유형은 Blocks 10000뿐)
- 생성 권한·조항: Taxonomy §8.0(Owner가 대상·필드·유형·적용 시점 명시 승인) + §8.1(Intent → IssueKey 연결 → 재조회 → Origin `create_ready`). v1.4 §11.1 일반 Task 예외는 Epic에 적용되지 않음.
- 필요한 승인 식별자:
  - `preview_id`: SHA-256(정규화 Contract + Create Metadata 스냅샷), Skill §D 형식 `{"status":"approved","preview_id":"<sha256>"}`
  - CreateRequestId: **필요** (예: `DS-V2-EPIC-CREATE-20261216-01`)
  - ActivationRef: **필요** (Owner 승인 기록 참조, EffectiveFrom/To)
  - 생성 전 pending Intent 대장: **필요**. 예: design-system `governance/jira-audit/*.json` 패턴(RPL-165 선례)
  - Epic에는 요청 ID 필드(10144)가 없으므로 대장으로만 대조

## 5. Task Preview (첫 하위 1건)
- 프로젝트 RPL / 유형 작업(10010) / parent: 새 Epic 키
- 요약: `[Design System] Dev AI B안 화면을 평가해 공통 규범으로 올릴 것과 제품에 둘 것을 판정한다`
- 필드: 10108=10026, 10109=10029, 10110=[10044,10045], 10045=[박성환], 10015=2026-12-16, duedate=2027-01-31, 10144=`DS-V2-TASK-JUDGE-20261216-01`
- 설명:
```
## 목적
Dev AI 화면에서 나온 공통 규범 후보 4건을 실제 화면으로 평가해 공통화 여부를 정한다.
이 작업은 판정만 한다. 화면 구현·병합은 RPL-519 Writer가 맡는다.

## 후보
Display/Hero 타입 역할, 준비 중·출시 예정 기능 노출 패턴,
문서형 페이지 목차·허브 패턴, 공통↔제품 Art Direction 경계

## 범위 밖
RPL-519 구현 범위 변경, 규범 병합, 신규 도구, 기존 이슈 Parent·상태 변경

Primary Repository: ranikun-labs/design-system / 영향 제품: Dev AI (대표 아님)
관련: RPL-519, RPL-266, RPL-444
```
- AC:
  - [ ] 후보 4건 각각 "공통화 / 제품 유지 / 보류" 판정과 근거(375·1440 캡처, 외부 평가 기록)
  - [ ] RPL-519에 구현 변경을 추가하지 않음(필요하면 519 담당에 요청만)
  - [ ] 공통화 판정 건의 규범 Diff 초안(병합 아님)
  - [ ] 독립 검수 1회(문서·advisory 등급)
- 링크: Relates → RPL-519, RPL-266, RPL-444
- 생성 권한·조항: Taxonomy §8.3 (v1.4 §11.1). 근거 = Owner의 명확한 등록 요청. 이번 READ-ONLY 지시가 우선하므로 지금은 생성 안 함.
- 필요한 식별자: `preview_id`(위와 같은 형식), 요청 ID(10144에 원자 기록). ActivationRef·외부 원장은 §8.3상 **불필요**.

## 6. 생성 후 재조회·중복 방지
- 순서: Epic Intent 기록 → Epic Create 1회 → 키 재조회(사이트·프로젝트·유형·10108/10109/10110 값) → Origin `create_ready` 기록 → Task Create 1회 → 재조회(10144 값 포함) → 링크 생성 → 링크 재조회.
- 응답 유실·불명확: `possibly_applied / not_verified`로 보류. 검색 0건만으로 재생성 금지. 요청 ID·요약으로 먼저 대조.
- 같은 요청 재시도에도 같은 요청 ID 사용.
- Epic 재조회 불일치·Origin 등록 실패: `create_quarantined`, 성공 보고 안 함(§8.1).

## 7. 기존 이슈 (링크만, before → after)
| 이슈 | 현재 Parent | 변경 |
|---|---|---|
| RPL-148 기능 / 할 일 | 없음 | Parent·상태 변경 없음. Epic과 Relates 링크만 |
| RPL-291 작업 / 할 일 | 없음 | 링크만 (Parent 변경 제외) |
| RPL-266 작업 / 할 일 | 없음 | 링크만 (Parent 변경 제외) |
| RPL-454 작업 / 할 일 | 없음 | 링크만 |
| RPL-507 작업 / 완료 | 없음 | 링크만 |
| RPL-444 작업 / 할 일 | RPL-112 | 링크만 |
| RPL-165 작업 / 할 일 | RPL-46 | 링크만 |
| RPL-519 작업 / 할 일 | RPL-422 | 링크만 |

## 8. 이전 조사 유지 사항
- AC 겹침: RPL-519가 Dev AI 화면 구현 소유(시각 품질 AC는 없음), RPL-444가 디자인 Skill 소유, RPL-454는 토큰 값만(시각 비교 범위 밖).
- RPL-454 구현: 제품 대상 차이 검사기 미발견. main의 `verification/token-compare.md`는 DS 내부 DTCG↔tokens.css 대조.
- RPL-148 AC: 6개 "확인 필요", 완료 제안 안 함.
- react-ui: 과거 게시 성공(2026-11-30 run 46340720045) / 현재 레지스트리 UNKNOWN(403).
- Confluence 42500098 §11 끝 3줄 추가 Diff 초안 유지(Epic 키 확정 후, 별도 승인).

## 9. 생성 전 Owner가 채울 것
1. Epic: §8.0 명시 승인(대상·필드·유형·시점) → ActivationRef
2. Epic: CreateRequestId 확정 + pending Intent 대장 위치 확정
3. Epic 유형 CreateAuthority=target 전환 기록 확인 (UNKNOWN)
4. Epic·Task 각 Preview의 `preview_id` 승인
5. 링크 유형 Relates의 실제 이름·ID 확인
6. P1을 설명 기록으로 대체하는 것에 동의

---

## 10. Epic 생성 가능 여부 (2026-12-16 추가 확인)

**결론: BLOCKED (생성할 수 없음).** Epic 유형을 새 필드 체계로 생성해도 된다는 활성화 기록이 문서에 없고, 기존 필드 체계로 생성하는 경로도 Jira에서 사라졌다.

### 10.1 Epic 유형 Target Create 활성화 상태
- 문서: Taxonomy(main f61a948) §8.1 "G3 Create 활성화 전제"와 §8.2 "Issue Type별 Create 전환"이 아래를 요구한다.
  1. Owner가 승인한 유형별 Create Cutover (`CutoverApprovalRef`)
  2. `ActivationRef / EffectiveFrom / EffectiveTo` 기간 이력
  3. 실제 Field/Option·Required/Default 검증
  4. 승인된 Writer
  5. 영속적인 Create Intent/Origin Manifest 저장소
  6. 그 저장소를 읽는 Reader/Board/Automation 경로 검증
  7. 승인된 1~2건 시험 Create와 재조회
  8. Rollback 경로 검증
- Epic 유형에 대한 위 기록(Create 전환 Manifest, `ActiveCreateAuthority=target`): harness-foundation-docs main 전체 검색에서 **미발견**.
- Projection 문서(2026-10-21) 59행: Origin Registry 영속성·Reader·Legacy required/default·Rollback 증거는 "G3로 넘김"(미완료).
- v1.4 §11.1·§8.3의 간소화는 **Task(10010)만** 대상이다. Epic은 해당 없음.
- 판정: Epic 유형 Target Create는 **문서상 활성화 안 됨**.

### 10.2 Legacy Epic 생성 경로가 남아 있는가
- 문서상: 남아 있다. Taxonomy §6.3·§8.2는 "미검증이면 신규 Create는 Legacy 계약"이라고 한다.
- Jira 실측: **없다.** Epic createmeta에 Legacy 필드 10042/10043/10044가 노출되지 않는다. Target 10108/10109는 required다.
- 실제 상황: 2026-12 생성 Epic(RPL-473·462·422·410·364·354·294·277·230·207)은 모두 Target Product 값으로 저장돼 있다. 그런데 이 생성들에 대한 유형 활성화 기록은 찾지 못했다.
- 판정: **문서 ↔ Jira 설정 Drift.** 문서상 승인된 Legacy 경로는 Jira에서 실행할 수 없다. Target 경로는 실행은 되지만 문서상 승인이 없다. 어느 쪽도 지금 근거가 완전하지 않다.
- 기존 Epic 10건의 출처(Origin) 판정은 이번 범위 밖이다. 이 판정을 위한 별도 티켓을 제안한다.

### 10.3 CreateRequestId·Intent·Origin 기록의 실제 지원 위치
| 기록 | 지원 위치 | 상태 |
|---|---|---|
| 요청 ID (Task) | Jira `customfield_10144` "Create Request ID" | Task createmeta에 있음 |
| 요청 ID (Epic) | Jira 필드 없음 | 대장에만 기록 가능 |
| Intent/Origin 대장 (선례) | design-system `governance/jira-audit/carelog-react-ui-create-20261130.json` | 커밋 7e094f6 / 브랜치 `audit/jira-carelog-react-ui-20261130`에만 있음. **main에 없음** |
| 대장 코드 | oh-my-ai `scripts/lib/jira-ticket-g3-file-ledger.mjs`, `jira-ticket-g3-ledger-recovery.mjs` (+ 테스트) | 코드는 있음. 운영 저장 경로와 승인은 미확인 |
| 정본이 정한 영속 저장소 | Taxonomy §8.1 2행: "영속 저장소·권한·조회 경로·장애 복구 구현은 미확정 운영 사항" | **미확정** |
- §8.0 경량 경로는 "버전 관리된 단일 CSV/JSON 대장"을 허용한다. 하지만 어느 저장소의 어느 경로인지 정한 문서는 없다.

### 10.4 필드 ID vs 옵션 ID 정리
| 이름 | 종류 | ID |
|---|---|---|
| 담당자 (커스텀) | **필드 ID** | `customfield_10045` |
| Concern "contract" | **옵션 ID** (필드 `customfield_10110` 안의 값) | `10045` |
| Concern "architecture" | 옵션 ID | `10044` |
| Product "platform-foundation" | 옵션 ID (필드 `customfield_10108`) | `10026` |
| Component "frontend" | 옵션 ID (필드 `customfield_10109`) | `10029` |
| Legacy 커스텀 Labels | 필드 ID (현재 createmeta 미노출) | `customfield_10044` |
- 숫자 10045·10044가 필드와 옵션에 우연히 겹친다. 이름 공간이 달라서 충돌하지 않는다.
- 저장값 표기: `customfield_10110: [{"id":"10044"},{"id":"10045"}]`, `customfield_10045: [{"accountId":"712020:2c56c563-d9bc-4d80-922f-0758d25fc7d4"}]`.
- Relates 링크 유형: **id `10003`**, name `Relates`, inward/outward 모두 "relates to". (Blocks 10000, Cloners 10001, Duplicate 10002)

## 11. ActivationRef 초안 (승인 아님)

> 이 문안은 초안이다. 작성만으로 Epic 유형 활성화나 Create가 승인되지 않는다.
> `<빈 값>` 표시는 Owner 또는 Jira Admin이 채워야 한다.

```yaml
ActivationRef: <빈 값: 예 RPL-EPIC-TARGET-CREATE-ACT-20261216-01>
Scope:
  site: ranikunlabs.atlassian.net
  cloudId: 4d35e8b0-e0be-450b-97b0-6ad156f7f936
  project: RPL (10001)
  issueType: 에픽 (TypeId 10007)
  mode: single_supervised   # 소량·단일 Writer·직렬, Taxonomy §8.0
  maxCreates: 1             # 이번 Design System V2 Epic 1건만
EffectiveFrom: <빈 값: Owner 승인 시각, KST ISO8601>
EffectiveTo: <빈 값: 예 Epic 1건 생성·검증 완료 시 또는 2026-12-31>
GovernanceBasis:
  portfolio: docs/governance/portfolio-work-management-governance.md v1.4 (effective 2026-12-14T15:31:30+09:00)
  taxonomy: docs/governance/jira-field-taxonomy.md §8.0, §8.1, §8.2 (Task용 §8.3은 미적용)
  repoRef: ranikun-labs/harness-foundation-docs@f61a948
CreateMetadataSnapshot:   # 2026-12-16 실측
  required: [summary, issuetype, project, reporter, customfield_10015, customfield_10045, customfield_10108, customfield_10109]
  optional: [description, duedate, customfield_10110, issuelinks, ...]
  legacyFieldsExposed: false   # 10042/10043/10044 미노출
  verifiedBy: <빈 값: Jira Admin 확인자>
TargetValues:
  customfield_10108: {id: "10026", value: platform-foundation}
  customfield_10109: {id: "10029", value: frontend}
  customfield_10110: [{id: "10044", value: architecture}, {id: "10045", value: contract}]
  customfield_10045: [{accountId: "712020:2c56c563-d9bc-4d80-922f-0758d25fc7d4"}]   # 박성환
  customfield_10015: "2026-12-16"
  duedate: "2027-01-31"
RepresentativeOwnerApproval: <빈 값: Cross-product Epic 대표 Product=platform-foundation 승인 참조, Taxonomy §2.1>
ApprovedWriter: <빈 값: 생성 세션/계정>
CreateRequestId: <빈 값: 예 DS-V2-EPIC-CREATE-20261216-01>
IntentLedger:
  path: <빈 값: 저장소·경로 미확정. 후보 design-system governance/jira-audit/ds-v2-epic-create-20261216.json>
  pendingRecordedBeforeCreate: required
OriginRegistration:
  fields: {Origin: target_create, Phase: create_ready, ReadAuthority: target, WriteAuthority: target, LegacySnapshotRef: not_applicable}
  location: <빈 값: IntentLedger와 같은 파일 또는 별도 경로>
CutoverApprovalRef: <빈 값: Epic 유형 Create 전환 Owner 승인>
ActiveCreateAuthority: <빈 값: target 전환 승인 전에는 legacy>
VerifiedCreateRef: <빈 값: 생성 후 재조회 결과>
ReaderReadinessRef: <빈 값: Board·JQL·Automation이 target 값을 읽는지 확인>
RollbackRef: <빈 값: 실패 시 create_quarantined 처리와 미래 Create 정지 방법>
PreviewApproval: {status: approved, preview_id: <빈 값: SHA-256>}
Revocation: <빈 값: 철회 방법·권한자>
NonGoals: Jira Admin 설정 변경, 기존 Epic Origin 소급 판정, 기존 이슈 Parent·상태 변경
```

## 12. 생성 전에 필요한 승인 기록 목록
1. Epic 유형 Create 전환 Owner 승인 (`CutoverApprovalRef`) — 없음
2. ActivationRef 확정과 기간 (`EffectiveFrom/To`) — 초안만
3. Jira Admin의 createmeta 확인 (Legacy 미노출, Target required 상태) — AI 실측만, Admin 확인 없음
4. Intent/Origin 대장의 저장소·경로 결정 — 미확정
5. Reader/Board/Automation 준비 확인과 Rollback 방법 — 없음
6. Epic 대표 Product(platform-foundation) Owner 승인 — 추천만
7. Epic Preview의 `preview_id` 승인 — 없음
8. 문서 ↔ Jira Drift(Legacy 경로 소실, 무기록 Target Epic 10건) 처리 방침 — 티켓 제안 단계
- Task는 위 1~5와 무관하게 §8.3으로 가능하다. 다만 Epic 키가 있어야 부모를 넣을 수 있다. Epic 없이 먼저 만들면 부모 없는 Task가 되므로 권하지 않는다.
