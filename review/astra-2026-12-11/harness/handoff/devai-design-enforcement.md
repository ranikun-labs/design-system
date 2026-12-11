# Dev AI Main 인계: 디자인 시스템 적용을 강제하지 못한 실행 실패

## 1. 결론과 목표
- 목표: Carelog 방향 와이어가 기존 토큰과 v0.4 자산을 쓰지 않은 실패가 다시 나지 않게, 적용을 실제로 확인하는 절차를 만든다.
- 현재 상태: `/design` Skill에는 "정본 HEAD 확인"과 "기존 토큰 우선" 지침이 이미 있다. 그런데 산출물에 그 지침이 적용됐는지 확인하는 장치(Hook·Guard·검사)는 없다.
- 이번 요청의 범위: 사례 정리와 제안 문안까지다. 신규 Hook·Guard·Skill은 만들지 않는다.

## 2. 사례
- 와이어 `Carelog Direction Pilot` 산출물이 기존 토큰과 v0.4 자산을 쓰지 않았다. Owner가 시각 품질을 반려했다.
- 실패 지점: 지침은 있었지만 산출물에 적용됐는지 확인하는 단계가 없었다.
- 지침 원문 (`skills/design/SKILL.md` origin/master):
  - L40: "작업 시작 시 (a) 제품 기준 브랜치와 (b) design-system의 최신 main/dev HEAD를 확인해 작업 기록에 전체 SHA로 남긴다."
  - L61: "새 토큰·규칙·패턴을 만들기 전에 design-system의 기존 토큰과 규칙을 읽고 … 같은 의미가 있으면 기존 것을 쓴다."
  - L64: "제작: 기존 토큰과 컴포넌트를 먼저 쓴다. 새 값을 만들면 규칙 위반 여부를 먼저 본다."
  - 모두 절차 문장이다. 확인 결과를 강제하는 검사는 없다.

## 3. 기존 자산 대조표
| 자산 | 지금 하는 일 | 이번 실패를 막았을까 | 근거 |
|---|---|---|---|
| RPL-454 (토큰 Drift 검사) | 관련 PR을 찾지 못했다. 원격 `origin/dev` 문서는 "Drift 검사는 없습니다(계획)"라고 적는다 | 아니오 | `products.md` (origin/dev) L8. PR 검색 결과 없음 → UNKNOWN |
| RPL-444 (Design Skill) | PR #388 (feat, 닫힘), #391 (Finance 시범 계약, 닫힘), #406 (검수 보강, 닫힘). 모두 oh-my-ai | 아니오. 지침 문서만 추가 | `gh` 검색 결과 |
| RPL-507 (Design Gate) | PR #45 "디자인 게이트와 기준선 회귀 테스트를 모든 PR에서 자동 실행" (design-system, 닫힘) | 아니오. 게이트는 design-system 자체 산출물을 검사한다. 제품 FE 산출물 대상은 확인하지 못함 | `.github/workflows/design-gate.yml` (origin/dev), PR #45 |
| 기존 Hook (oh-my-ai `hooks/`, `scripts/*-hook.mjs`) | 디자인 관련 Hook 없음 (grep 확인) | 아니오 | oh-my-ai origin/master |
| knowledge-resolve | 현재 유효한 정본 문서를 고른다 (PR #322, RPL-319). `skills/design` §1이 쓰라고 권장 | 아니오. 권장일 뿐 호출 강제 없음 | `scripts/lib/knowledge-resolve.mjs` (origin/master) |
| AI_START_HERE | 제품 LOCK과 충돌 우선순위를 적는다 | 아니오. 읽기 문서 | `AI_START_HERE.md` (origin/dev) L29–36 |
| 제품 적용 계약 (`products.md`) | Carelog 적용 현황 표 | 아니오. 현황 표이고 적용 강제가 없다 | `products.md` (origin/dev) L18–25 |

- 판정 근거: 이 실패는 "지침 있음, 강제 없음"이다. 기존 자산 중 적용 여부를 판정하는 것은 없다.

## 4. 제안 6개 (추천 1개씩)
1. 진입 시 승인 버전·SHA·제품 계약 확인
   - 판정: 기존 연결로 충분. `knowledge-resolve`와 `skills/design` §1을 디자인 작업 진입 단계에 연결한다.
   - 추천: `knowledge-resolve` 결과를 작업 기록에 남기는 것을 필수 항목으로 적는다. 버리는 것: 별도 신규 Hook.
2. 원격·제품 승인·로컬 버전 차이 검출
   - 판정: 신규 필요. 현재 Drift 검사가 없다(RPL-454 미완료 또는 미확인).
   - 추천: RPL-454 범위를 먼저 확인하고, 그 검사의 대상에 제품 적용 기록을 포함한다. 숨은 비용: 검사 유지보수가 추가된다.
3. 제작 중 토큰·컴포넌트 사용 확인
   - 판정: 신규 필요. 제작 중 확인 장치가 없다.
   - 추천: 산출물 파일에서 토큰 참조 비율을 세는 검사를 둔다. 숨은 비용: 기존 토큰 이름 변경 때 검사도 같이 바꿔야 한다.
4. 산출물의 토큰 누락·하드코딩 검출
   - 판정: 기존 연결로 충분 (조건부). design-system `verification/check.py`와 `literal-values.md`가 하드코딩 값을 검사한다. 조건: 검사 대상 경로에 제품 산출물을 넣을 수 있는지 확인해야 한다(UNKNOWN).
   - 추천: 기존 검사기의 대상 경로를 넓힌다. 새 검사기는 만들지 않는다.
5. 실제 렌더 적용 확인
   - 판정: 신규 필요. 현재 Carelog 렌더 측정은 Carelog 세션 보고에만 있고 게이트에 들어 있지 않다(`products.md` L18, NOT_RUN).
   - 추천: 렌더 측정 결과를 적용 근거 파일로 남기고 PR 검수 대상으로 올린다.
6. 적용 근거 없는 고품질 시안의 준수 PASS 방지
   - 판정: 신규 필요. `skills/design` §4는 근거가 없으면 UNKNOWN이라고만 쓴다. 자동으로 막는 장치가 없다.
   - 추천: 검수 출력에 근거 파일 경로가 없으면 PASS를 허용하지 않는 규칙을 검수 형식에 넣는다. 숨은 비용: 검수 시간 증가.

## 5. 경계
- 저해상도 와이어(회색조, 구조 비교용)는 제품 시각 개선안으로 제시하지 않는다. 와이어 파일 자체가 "고품질 시안 아님"이라고 적고 있다.
- 고품질 시안과 FE 구현에만 적용 여부를 검증한다.
- 최신 dev 토큰을 모든 제품에 자동 적용하지 않는다. 제품별 승인이 먼저다.

## 6. 실패 Fixture 후보
- 경로: `<local>`
- sha256: `ca2c0c8f862218c4e17ba85074a57e53c76c5e525cacb40b05459f365bb9936e`
- 확인: 파일에 Teal `#007974`가 하드코딩되어 있다(hex 값 43건). 토큰 참조는 0건이다.

## 7. 정합화 후보 (불일치)
- `AI_START_HERE.md` (origin/dev) L32: "Carelog DESIGN_SPRINT_FINAL_LOCK(카드 12, 컨트롤 8 …)"
- 같은 값을 다른 곳은 16·10으로 적는다.
  - `docs/02-foundation.md` (origin/dev) L29: "반경 16/10 적용 승인" (Owner 2026-11-24)
  - `docs/08-change-inventory.md` (origin/dev) L124: "카드 16 / 컨트롤 10 유지로 검수"
- "v0.4" 표기는 origin/dev의 해당 문서에서 찾지 못했다(UNKNOWN). `product-design-v0.4-captures.zip`은 로컬 scratchpad에만 있다.
- 다음 행동: Owner가 12·8(LOCK)과 16·10(승인) 중 무엇이 현재 값인지 정한다. 정하기 전에는 문서를 고치지 않는다.

## 8. 역할 경계
- Design System Main은 런타임(Hook·Guard·Skill)을 바꾸지 않는다.
- 신규 Hook·Guard·Skill 구현은 Dev AI Main이 기존 승인 절차로 따로 받는다.
- 이 문안은 전송하지 않았다. 전송은 Main이 한다.

## 9. 미확인 (NOT_RUN / UNKNOWN)
- RPL-454 관련 PR: 찾지 못함 (UNKNOWN).
- 제품 FE 산출물이 검사기 대상인지: UNKNOWN.
- Carelog 실제 렌더 재실행: NOT_RUN (재실행하지 않고 보고된 값만 인용).
