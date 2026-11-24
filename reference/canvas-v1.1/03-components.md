# 03 Components

컴포넌트 12개는 모두 Finance(여유 밀도)와 Carelog(B안 적용 예, 촘촘 밀도)를 같은 마크업·같은 CSS로 나란히 보여 준다. 필요한 상태만 만들었다.

| 컴포넌트 | 만든 상태 | 비고 |
| --- | --- | --- |
| Button / Icon Button | default, small, disabled, loading, 4위계, icon | Icon Button 터치 영역 44px |
| Field (Input, Textarea) | default, focus, error, disabled, helper | Carelog Input 최종 계약은 미정 → 제안 |
| Choice (Checkbox, Radio, Select, Segmented) | on/off, 설명 | 터치 44px |
| Card / Section Header | 기본, 요약, 선택 | 카드 안 카드 최소화 |
| Badge / Status Label | 상태 9종 + 레일 | 배지는 버튼이 아님 |
| InfoRow | 라벨-값, 배지 값 | 열 폭 96 / 140 |
| Notice / Alert | 정책, info, success, warning, error, conflict | role status/alert |
| Modal / Confirmation | 삭제, 취소 처리, 교체 확인 + **동작 데모** | 포커스 이동·Tab 제한·ESC·복귀 구현 |
| Bottom Sheet | 작업 목록, 선택 | 폰 전용 |
| Navigation | 하단 탭, 좁은 레일, 사이드 레일 | Finance 검토·저널 / Carelog 일정·고객 |
| StateViews | Empty, Loading, Error | |
| ListItem / Divider | 기본, 레일, 선택 | 행 56px 이상 |

## 모달 동작 계약

| 동작 | 규칙 | 데모에서 확인 |
| --- | --- | --- |
| 열림 | 포커스를 대화상자 안(취소 버튼)으로 이동 | 독립 검증 통과: 열면 포커스가 "취소" |
| 배경 차단 | 스크림 + 배경 `inert` | 독립 검증 통과: 배경 `inert` true, 배경 버튼 클릭 차단 |
| Tab | 대화상자 안에서만 순환 | 독립 검증 통과: Tab ×4 취소→삭제→취소→삭제, Shift+Tab 역순 |
| ESC | 취소와 같음, 삭제·교체 실행 안 됨 | 독립 검증 통과: 닫힘, 결과 "ESC = 취소" |
| 닫힘 | 포커스를 트리거로 복귀 | 독립 검증 통과: ESC·취소·삭제 세 경로 모두 "기록 삭제"로 복귀 |
| 구분 | ESC / 취소 버튼 / 확인 버튼 | 라벨과 결과 문구로 구분 |

독립 검증: 2026-11-24 인수 세션, Chromium(Playwright) 375×800, 키보드 입력으로 실행. 한계: 미리보기 안의 모의 대화상자이며 최상위 레이어(`<dialog>`·포털)가 아니다. 미리보기 밖 요소(설명 문단)는 `inert` 대상이 아니고, 스크린리더 실측은 NOT_RUN.

## 미포함

Toast, Tooltip, Date picker, Table(화면 안 표만 사용)은 이 단계에서 만들지 않았다. 필요성이 확인되면 추가한다(다음 작업 후보).
