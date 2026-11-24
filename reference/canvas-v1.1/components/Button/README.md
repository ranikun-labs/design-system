Button은 한 화면에 Primary 하나만 둔다. 위계는 Primary(핵심 1개), Secondary(연한 브랜드 배경), Neutral(회색), Destructive 순이다.

**소비자가 제공할 것**: 동사형 라벨(예: "저장", "기록 완료"), 로딩 중 여부, 비활성 사유(텍스트로 노출).

| 상태 | 규칙 |
| --- | --- |
| default | `primary` 채움 + `on-primary` 글자. 높이 `control-h`(Finance 48) / `control-h-compact`(Carelog 40). 작은 버튼 36. |
| hover / pressed | 밝기 6% 낮춤 / `primary-deep`. hover만으로 상태를 전달하지 않는다. |
| focus-visible | 2px `focus` 실선, offset 2px. |
| disabled | `surface-sunken` + `text-disabled`. 사유는 버튼 옆 `help` 텍스트로 쓴다. |
| loading | 라벨 유지 + 스피너, 클릭 차단. 폭이 변하지 않게 라벨을 바꾸지 않는다. |

- Destructive는 `error-solid`(흰 글자 5.77:1). 기존 `#f04452`(흰 글자 3.71:1)는 쓰지 않는다.
- Icon Button은 시각 24px이어도 터치 영역 `touch-min` 44px, `aria-label` 필수.
- 금지: 한 영역에 Primary 둘, 아이콘만 있는 라벨 없는 Destructive, 버튼 라벨에 "AI 질문", "분석 시작".
