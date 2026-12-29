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
- 채택 근거(선택: 채택된 화면에서 나온 사례일 때. 누가 무엇을 채택했는지)
- 전 버전과 차이(선택: 고치기 전 버전이 있을 때)
- 버린 대안
- 적용 조건 / 제외 조건
- Before/After(링크 또는 NOT_RUN)
- 승격 조건
- Git HEAD·원본 링크(내부 업무 번호는 적지 않는다)
- 선택 필드(화면 자료가 있는 사례): 제품 목적, 사용자 목적, 그림에서 볼 것, 피해야 할 표현, 그대로 베끼지 말 것, 한계, `## 화면 자료`

## 종결 시 공통화 판단

사례를 닫을 때 Main이 한 번 판단한다. 별도 검수 Agent는 쓰지 않는다. 작업 중에는 후보만 기록한다.

1. 기존 규범이나 Pattern으로 해결되는가? 해결되더라도 새 해결법이나 검증 근거가 재사용 가치가 있으면 기존 사례를 보강한다.
2. 같은 문제의 사례가 이미 있는가? 있으면 문제 유형, 사용자 상황, 관련 규범을 비교해 붙인다. 티켓마다 새 사례를 만들지 않는다.
3. 제품 고유 문제인가? 그러면 제품 업무로 종결한다.
4. 필수 접근성 계약이 명백히 빠져 있는가? 단일 사례라도 공통 개선을 Owner에게 제안한다.
5. 재사용 가능한가?
   - 근거가 부족하면 Candidate로 둔다.
   - 실제 검증이 있으면 Use Case로 둔다.
   - Pattern 후보 조건(제품 독립적인 사용자 문제, 재현 가능한 해결, 적용·제외 조건, 실제 검증 근거)을 모두 충족하면 Pattern을 제안한다. 다른 제품에서 재현되면 신뢰도 근거가 되지만 필수는 아니다.
   - Pattern 제안은 규범 승격이 아니다. 승격은 Owner 승인이 필요하다.

## 화면 자료

사례 글에는 승인된 화면 그림을 붙일 수 있다. 기본은 2장이며, 필요하면 이유를 글에 적고 늘릴 수 있다. 그림은 `assets/<사례 이름>/`에 두고, 글의 `## 화면 자료` 표에 파일 경로·sha256·화면 폭·데이터(가상/실제)·구분(내부 승인)·AI 전달(허용/불가)을 적는다. 이 저장소는 공개 저장소라서 비공개 제품 화면, 실제 데이터, 외부 사이트 화면은 넣지 않는다. 가상 데이터로 만든 내부 승인 화면만 AI 전달 대상으로 넣는다. 고치기 전 비교 그림은 구분을 `내부 비교`, AI 전달을 `불가`로 둔다. 외부 참고 화면은 그림 파일을 저장소에 넣지 않고, 링크와 한 줄 설명으로만 글에 적는다. 그림 파일을 바꾸면 sha256도 함께 갱신하고, 더 이상 맞지 않는 그림은 글에서 "대체됨"으로 표시한다. 그림은 사례의 원리를 보여 주는 자료이며 베껴 쓰는 정답이 아니다. 새로 적는 사례부터, 외부 레퍼런스를 적을 때는 다음 다섯 가지를 확인해 글에 적는다: 그림 보관 여부, 원본 접근 가능 여부, AI가 실제로 볼 수 있는지, 공개·저작권 범위, 런타임별 지원 여부. 확인하지 못한 항목은 모름으로 적는다.

## 색인

| 사례 | 분류 | 문제 유형 태그 | 제품 | 검증 상태 | 나온 화면 |
|---|---|---|---|---|---|
| [text-zoom-summary-clamp.md](text-zoom-summary-clamp.md) | Candidate | 글자 확대, 줄임(clamp), 정보 소실, WCAG 1.4.4 | Carelog | 제품 dev 반영(2026-12-10), 실제 화면 NOT_RUN | Carelog/일정 목록, Carelog/고객 목록 |
| [empty-state-decoration-graphic.md](empty-state-decoration-graphic.md) | Use Case | 빈 상태, 장식 그래픽, 장식 면 대비(1.4.11 참고), 측정 | Finance | 시안 검증, 제품 dev 반영(2026-12-10), 실제 화면 NOT_RUN | Finance/홈 |
| [finance-direction-pilot-partial.md](finance-direction-pilot-partial.md) | Use Case | 방향 결정 절차, 계약 대조, 대안 비교, 판정 PARTIAL | Finance | 절차 1회 실행, 시각 우세 미입증 | Finance/검토 시작, Finance/app, Finance/검토 결과, Finance/ask |
| [comparison-condition-table.md](comparison-condition-table.md) | Candidate | 디자인 비교, 비교 조건 불일치, 평가 방법 | Finance | NOT_RUN(적용 사례 0) | Finance/검토 결과, Finance/ask |
| [source-asof-unbroken.md](source-asof-unbroken.md) | Use Case | 데이터 행 메타, 말줄임, 기준일, 결측·잠정 표기, 그래픽 대비(1.4.11 참고) | Finance | 시안 검증(제품 적용 미적용) | Finance/검토 결과, Finance/ask |
| [demo-fixture-disclosure.md](demo-fixture-disclosure.md) | Use Case | AI 결과, 시연·고정 예시 고지, 오인 방지 | Finance | 시안 검증(제품 적용 미적용) | Finance/검토 결과, Finance/ask, Finance/검토 시작, Finance/app |
| [guide-first-action-flow.md](guide-first-action-flow.md) | Use Case | 단계 안내, 온보딩, 첫 행동, 진행 순서, 중복 문구 | Dev AI | Owner 채택, 제품 운영 반영(2026-12-26), 사용자 평가 NOT_RUN | Dev AI/연결 안내, Dev AI/connect, Dev AI/사용 가이드, Dev AI/guide |
| [telling-color-surfaces-apart.md](telling-color-surfaces-apart.md) | Use Case | 색 면 혼동, 상태 표시, 경고색, 강조, 도움말 | Dev AI | Owner 채택, 제품 운영 반영(2026-12-26), 사용자 평가 NOT_RUN | Dev AI/연결 안내, Dev AI/connect, Dev AI/사용 가이드, Dev AI/guide |

태그는 문제 유형과 WCAG 번호를 함께 쓴다(예: 1.4.4 글자 확대). 번호가 없으면 문제 유형만 쓴다.

"나온 화면"은 그 사례의 답이 나온 화면이다. 같은 화면을 새로 만들어 보는 시험에서 답이 미리 새지 않게 빼는 데 쓴다.

- `제품/화면`으로 적고, 여러 개면 쉼표로 나눈다. 화면 이름과 주소가 다르면 둘 다 적는다(예: `Dev AI/연결 안내, Dev AI/connect`). 주소는 마지막 부분만 적는다.
- 모르면 `-`만 적는다. "모름" 같은 글자를 적으면 도구가 화면 이름으로 읽어 시험에서 빼지 못한다.
- 태그는 사례의 성격에서 나온 말로 붙인다. 특정 요청에 걸리게 하려고 붙이지 않는다.

읽는 법: 색인만 먼저 읽고, 태그가 맞는 사례만 연다.
