# Carelog Main 계약 후보 (RPL-516)

## 0. 상태
- 시각 방향: Owner 승인(2026-12-11). 실제 구현 승인은 아니다.
- 시안은 React 제품이 아니다. 와이어 수준의 방향 비교 결과다.
- 아래 항목은 계약 후보이며 확정이 아니다. 미확정 AI 계약이나 시안에 그린 기능은 자동으로 구현 승인되지 않는다.
- 근거 SHA: carelog-be origin/dev `7841186`, carelog-fe origin/dev `838ae01` (`direction.md` 근거를 재사용).

## 1. 계약 후보 표
분류: 재사용 = 기존 API·코드 그대로 / 신규 = 새로 필요 / 제품 결정 = Owner 결정 필요

| 항목 | 시안에서의 표현 | 기존 근거 (파일:줄) | 분류 |
|---|---|---|---|
| 기록 저장 | journal API로 기록 저장 | BE `carelog-be/src/main/java/carelog/carelog/journal/web/JournalController.java:16-31` (관계 단위 POST, 권한 L18 MANAGER). FE 기록 호출 없음(grep 확인) | 재사용 (BE 있음, FE 신규) |
| 일정 발생 처리 | 발생 처리, 발생 시각은 지금 또는 예정 선택 | BE `carelog-be/src/main/java/carelog/carelog/customerevent/web/CustomerEventController.java:83` (`/occur`). FE `src/pages/EventDetailPage.tsx:207-209` (handleOccur) | 재사용 |
| 일정 취소 | 취소. PLANNED 상태에서만 노출 | BE `CustomerEventController.java:94` (`/cancel`). FE `src/pages/EventDetailPage.tsx:282-283` (PLANNED 조건) | 재사용 |
| 시각 조정 | 예정 시각 변경 | BE `CustomerEventController.java:74-75` (PATCH) | 재사용 |
| 처리 직후 기록 작성 연결 | 발생 처리 후 같은 패널에서 기록 작성, visitDate는 발생 시각으로 미리 채움 | 근거 없음 (신규 FE 흐름) | 신규 + 제품 결정 (발생 전 기록 허용 여부) |
| 저장 결과 | 성공 / 충돌 / 결과 모름 | save-outcome 규범 재사용(규범 문서 경로 미확인). 응답 코드 미확인 | 재사용 규범 + 미확인 |
| 다음 일정 제안 | 저장 후 다음 미처리 일정을 지연 우선으로 선택. 제안 표시 | 생성은 BE `CustomerEventController.java:42` (POST) 재사용. 제안 기준 로직 없음 | 신규 + 제품 결정 (자동 제안 기준) |
| 고객 전환 시 작성 중 기록 | 작성 중 기록을 "최종 검증 결과 대기"로 표시 | 근거 없음 (기존 코드 미확인, NOT_RUN) | 신규 + 제품 결정 |
| 지연 판정 | 지연 = PLANNED이고 예정 시각이 지남 (FE 파생) | FE `src/components/schedule/agendaModel.ts:88-96` (`getOverdueEvents`) | 재사용 |

## 2. 별도 제품 결정 (구현 전 필수)
- 건강 정보의 AI 전송 범위 (상태 문서 Owner 결정 1)
- Workspace 격리
- AI 근거 반환 범위
- 사람 검토 후 저장 (AI 초안은 저장 전 상태로만 존재)
- 발생 전 기록 허용 여부
- 되돌리기 API 필요 여부와 설계 (현재 BE 엔드포인트 없음, 아래 4번 참고)

## 3. 명시
- 시안의 AI 3종(지난 기록 요약, 기록 초안, 다음 일정 제안)은 제안·미구현으로만 표시한다.
- AI 계약, 건강 정보 전송 범위, 되돌리기 API는 확정되지 않았다. 확정 전에는 구현하지 않는다.

## 4. 근거 정정과 미확인
- 정정: `direction.md`의 인용 중 세 곳이 실제 파일과 맞지 않아 위 표에서 고쳤다.
  - `EventDetailPage.tsx:134-135`는 PLANNED 조건이 아니라 오류 처리 코드다. 정확한 위치는 `:282-283`.
  - `agendaModel.ts:87-95`는 `:88-96`이 맞다.
  - `CustomerEventController.java:29-83`은 `/cancel`(L94)을 빠뜨린다. 범위는 `:33-94`로 본다.
- 확인한 것: 위 인용 중 BE journal·customer-event 컨트롤러 줄, FE agendaModel·EventDetailPage 줄은 해당 SHA의 파일 내용과 대조했다.
- 미확인: origin/dev가 위 SHA를 가리키는지. SHA 객체는 로컬 저장소에서 읽혔으나 원격 ref는 확인하지 않았다.
- 미확인: 저장 결과 응답 코드(충돌·결과 모름).
- 미확인: 되돌리기 5초를 뒷받침하는 API. 현재 일정 컨트롤러에는 생성·조회·목록·수정·발생·취소만 있다.
- 미확인: 템플릿 실제 데이터(시드).
- NOT_RUN: 고객 상세 8주 차트 코드 확인.
- NOT_RUN: AI 보조 어댑터 재확인(상태 문서 인용만 있음).
