# 짧은 인계 자료 (2026-12-11)

## A. Dev AI Main (Design System · RPL-146) 용
- 상태: Finance Direction Pilot **PARTIAL**로 종결. v0.5는 대표 디자인 후보(최종 승인 보류).
- 최종 시안: `01-design/index.html` (v0.5.1, sha256 be06aedd…f762). 검수 기준 원본은 `06-preserved/v05-original/` (49c4e6c1…5e5d).
- 다음 일
  1. Owner가 Carelog·Dev AI 경량 Pilot 착수를 승인하면, `05-next-pilots.md` 계획대로 **새 세션**에서 시작한다.
  2. Direction 모드 Skill 구현은 세 제품 결과 후 Fable 검토를 거친 다음 한다. 지금은 설계안(`02-direction-skill-v2.md`)만 있다.
- 지키는 것
  - 쓰기 금지: Skill 구현, Design System 규범·토큰·Gate 변경, Jira·Confluence 쓰기, git 커밋·푸시
  - 비용: 준비 Worker는 최대 2명. 도구 제한 유형을 기본으로 쓴다. 기존 근거를 재사용하고 바뀐 부분만 다시 조회한다.
- 열린 Owner 결정
  - Carelog·Dev AI 착수 조건 재정의(§B의 주의 참고)
  - 시연 데이터 고지 Pattern 적용 범위
- 남은 기존 항목
  - Carelog canonical 충돌(#2a6b65, #9fcfcb)
  - 폭 규칙 제안
  - 원격 브랜치 `claude/rpl-507-fail-probe`: Owner가 직접 삭제한다.

## B. Finance Main 용
- 디자인 쪽 요청이다. 제품 코드는 바꾸지 않았다.
1. **실제 데이터(RPL-298)**: DART 재이용 조건이 불명확하다. 3개 사 × 8분기 24행 중 완전한 행은 0개다. 근거는 `03-data/real-data-attempt-BLOCKED.md`다.
   - 조건이 확정될 때까지 디자인은 합성 데이터를 유지한다.
   - 시장 데이터는 RPL-293·301 범위다.
2. **근거 선택 기본값 확인(버그 단정 아님)**
   - 현재 FE: 기록 작성으로 넘길 때 includedEvidenceIds를 넘기지 않는다. 그래서 기본값이 사실 전부다(AskPage L202, decisionContext.ts L39, 기준 5a1b65b).
   - 문서: 명시 선택을 요구한다(ux-delta L57-58/107-109/174).
   - 요청: 결과 화면 → 작성 화면 → 저장까지 실제 선택·저장 계약이 무엇인지 정해 주세요. 기존 이슈가 있으면 재사용합니다.
3. **시안에서 나온 제품 결정 후보**(v0.5 Spec 패널 D1–D6)
   - 보조 열 목차·근거(P1)
   - 등락 색 관례
   - 체크리스트 위치
   - "예시" 라벨
   - 구조화 응답 계약(P7·P8)
4. **같은 조건 비교**: 현재 제품 fixture에 같은 합성 데이터를 넣을 수 있게 해 주면 비교를 다시 할 수 있다. 지금은 NOT_RUN이다.
