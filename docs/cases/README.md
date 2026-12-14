# 사례 색인 (비규범 참고)

이 폴더는 제품 작업에서 나온 **비규범 사례**를 모아 둔 곳이다. 규범이 아니며, 사례를 근거로 규범을 바꾸지 않는다.
규범 우선순위는 `AI_START_HERE.md` §3을 그대로 따른다. 원본 규범과 제품 계약은 여기에 복사하지 않고 링크만 건다.

## 분류 6종

| 분류 | 뜻 | 이미 있는 위치 |
|---|---|---|
| Foundation | 규범으로 확정된 기준 | `docs/02-foundation.md`, `tokens/`, `docs/rules/`(필수), `docs/06-qa-checklist.md` |
| Exception | 기준은 두고 특정 화면·값만 예외로 둔 것 | 화면 README 근거, `verification/contrast-exceptions.json`, `verification/decoration-assets.json` |
| Candidate | 규범 승격 전 후보(근거 부족 또는 검증 전) | 규칙의 계획 절, `docs/10-followups.md`, `docs/drafts`(있을 때) |
| Product Contract | 제품 저장소가 정한 정본 계약 | 제품 저장소 정본 문서(링크만) |
| Use Case | 실제 적용·검증을 거친 사례 | 이 폴더 |
| Pattern | 여러 제품에서 재사용되는 확정 해결법 | `docs/patterns/`(첫 확정 시 생성, 현재 없음) |

## 사례 형식

각 사례 파일은 아래 필드를 순서대로 둔다.

- 상태·분류
- 제품·화면
- 사용자 문제
- 발견 근거
- 관련 규범
- 제품 계약(링크)
- 추천 해결과 검증 상태
- 버린 대안
- 적용 조건 / 제외 조건
- Before/After(링크 또는 NOT_RUN)
- 승격 조건
- Jira·Git HEAD·원본 링크

## 종결 시 공통화 판단

사례를 닫을 때 Main이 한 번 판단한다. 별도 검수 Agent는 쓰지 않는다. 작업 중에는 후보만 기록한다.

1. 기존 규범이나 Pattern으로 해결되는가? 해결되더라도 새 해결법이나 검증 근거가 재사용 가치가 있으면 기존 사례를 보강한다.
2. 같은 문제의 사례가 이미 있는가? 있으면 Jira 키와 문제 유형, 사용자 상황, 관련 규범을 비교해 붙인다. 티켓마다 새 사례를 만들지 않는다.
3. 제품 고유 문제인가? 그러면 제품 업무로 종결한다.
4. 필수 접근성 계약이 명백히 빠져 있는가? 단일 사례라도 공통 개선을 Owner에게 제안한다.
5. 재사용 가능한가?
   - 근거가 부족하면 Candidate로 둔다.
   - 실제 검증이 있으면 Use Case로 둔다.
   - Pattern 후보 조건(제품 독립적인 사용자 문제, 재현 가능한 해결, 적용·제외 조건, 실제 검증 근거)을 모두 충족하면 Pattern을 제안한다. 다른 제품에서 재현되면 신뢰도 근거가 되지만 필수는 아니다.
   - Pattern 제안은 규범 승격이 아니다. 승격은 Owner 승인이 필요하다.

## 색인

| 사례 | 분류 | 문제 유형 태그 | 제품 | 검증 상태 | Jira |
|---|---|---|---|---|---|
| [text-zoom-summary-clamp.md](text-zoom-summary-clamp.md) | Candidate | 글자 확대, 줄임(clamp), 정보 소실, WCAG 1.4.4 | Carelog | NOT_RUN | RPL-491 |
| [empty-state-decoration-graphic.md](empty-state-decoration-graphic.md) | Use Case | 빈 상태, 장식 그래픽, 장식 면 대비(1.4.11 참고), 측정 | Finance | 시안 검증(제품 적용 미적용) | RPL-445, RPL-456 |
| [finance-direction-pilot-partial.md](finance-direction-pilot-partial.md) | Use Case | 방향 결정 절차, 계약 대조, 대안 비교, 판정 PARTIAL | Finance | 절차 1회 실행, 시각 우세 미입증 | RPL-146, RPL-444 |
| [comparison-condition-table.md](comparison-condition-table.md) | Candidate | 디자인 비교, 비교 조건 불일치, 평가 방법 | Finance | NOT_RUN(적용 사례 0) | RPL-146 |
| [source-asof-unbroken.md](source-asof-unbroken.md) | Use Case | 데이터 행 메타, 말줄임, 기준일, 결측·잠정 표기, 그래픽 대비(1.4.11 참고) | Finance | 시안 검증(제품 적용 미적용) | RPL-146 |
| [demo-fixture-disclosure.md](demo-fixture-disclosure.md) | Use Case | AI 결과, 시연·고정 예시 고지, 오인 방지 | Finance | 시안 검증(제품 적용 미적용) | RPL-146 |

태그는 문제 유형과 WCAG 번호를 함께 쓴다(예: 1.4.4 글자 확대). 번호가 없으면 문제 유형만 쓴다.

읽는 법: 색인만 먼저 읽고, 태그가 맞는 사례만 연다.
