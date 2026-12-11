# Carelog Direction Pilot — 거친 방향 비교 (2026-12-11, 합성 데이터)

## 결론
- 추천: **대안 A "작업 큐"**. 지연 목록에서 일정을 고르고, 같은 상세 패널에서 발생 처리 → 기록 작성 → 다음 일정 확인까지 이어진다.
- 대안 B "타임라인 단계"는 하루 흐름과 시각 조정 충돌 확인에 강하다. 다만 단계 전환 탭이 늘고 375에서 밀도가 높다. A의 상세 패널에 시간축 요약을 붙이는 쪽을 권한다.
- 이 문서는 와이어(거친 구조)다. 승인된 제품 방향이 아니며, 구현 승인도 아니다.

## 근거 SHA·기준
- Carelog FE: origin/dev `838ae01ce46dc466ebbf84162930e8053b6deea0` (로컬 worktree `<local>`의 HEAD는 `c4d67d4`로 달라 근거로 쓰지 않았다. 읽기만 함)
- Carelog BE: Main이 origin/dev `7841186`에서 기록 API를 직접 확인했다고 보고함 (Writer는 이 SHA를 재확인하지 않음). 로컬 체크아웃 `<local>`의 HEAD `a68f118`은 근거로 쓰지 않았다.

## 0. 비교 조건 고정표

| 항목 | 값 |
|---|---|
| 데이터 | 고객 42명(고객 A01~A42, 가명), 오늘 일정 13건 (지연 3 · 예정 5 · 완료 4 · 취소 1), 연락처 마스킹(010-****-12NN). 두 대안이 같은 DATA 배열을 쓴다 |
| 과업 | 지연 일정 확인 → 일정 처리(발생·취소·시각 조정) → 기록 작성 → 다음 일정 확인 |
| 화면 크기 | 375px, 1440px (각 대안·각 상태 동일) |
| 글꼴 | `system-ui,-apple-system,"Noto Sans KR","Apple SD Gothic Neo",sans-serif` (wireframes.html body). 캡처 환경에 실제 설치된 글꼴은 확인하지 않음 |
| 캡처 배율 | deviceScaleFactor 1 |
| 방향 재작업 횟수 | 0회 (이번 보완은 데이터 규모 보완이며 방향 변경 아님) |

## 1. 현재 구현 근거

| 항목 | 확인 내용 | 근거 (파일:줄) |
|---|---|---|
| 일정 상태 | FE 상태는 `PLANNED`·`OCCURRED`·`CANCELLED` 3개. "지연"은 상태가 아니라 PLANNED이고 예정 시각이 지난 것으로 파생 | `src/domain/customerEvent.ts:1`, `src/components/schedule/agendaModel.ts:87-95` |
| 일정 동작 | 발생·취소는 PLANNED에서만 노출. 발생 시각은 지금/예정 선택 | `src/pages/EventDetailPage.tsx:134-135, 246-248` |
| 일정 화면 | 지연 알림(OverdueCue)과 지연 계산이 목록 상단에 있음. 생성 버튼 있음 | `src/pages/SchedulePage.tsx:122, 325-335, 396` |
| BE 일정 API | 조회·수정(PATCH)·발생(`/occur`)·취소(`/cancel`). "되돌리기" 엔드포인트는 확인 못 함 | `carelog-be/.../customerevent/web/CustomerEventController.java:29-83` |
| 고객 상세 순서 | 신원 정보 → 버튼 → **EventForm** → 다음 일정(CustomerUpcoming) → 메모 → 타임라인. QA F2의 "다음 일정 → 메모 → 타임라인"과 비교하면 EventForm이 앞에 끼어 있음 | `src/pages/CustomerDetailPage.tsx:222-283` |
| 고객 상세 차트 | 8주 막대 차트 코드는 확인 못 함 (v0.4 캡처 기준만) | NOT_RUN |
| 기록 FE | 기록(journal) 관련 화면·호출 없음. 테스트 외 참조 0건 | `grep journal|기록` 결과 |
| 기록 BE | **있음.** `/relations/{relationPublicId}/journals` POST·PUT·GET 목록·GET 상세·GET history (MANAGER 권한). `/journal-templates` POST·GET. Main이 carelog-be origin/dev `7841186`에서 직접 확인 | `carelog-be/.../journal/web/JournalController.java:16-63`, `JournalTemplateController.java:17-33` (Main 보고 기준) |
| 기록 요청 필드 | templatePublicId, title, visitDate, caseData(JSON), privateData(JSON, "AI 파이프라인 진입 불가") | `carelog-be/.../journal/web/dto/JournalCreateRequest.java:11-48` |
| 관계 조회 | `/relations/customer/{customerPublicId}` 있음(고객→관계 매핑에 재사용 가능) | `carelog-be/.../relation/web/RelationController.java:60` |
| AI 보조 | 고정 응답 어댑터(`createDeterministicAssistantAdapter`)로 보고됨. 이번에 재확인하지 않음 | 상태 문서 인용, 재확인 NOT_RUN |

정정: 상태 문서(`order-v2-status.md`)는 기록 BE를 "신규·relation_entries"로 적었다. 실제 코드는 **journal 도메인 API가 이미 있다**. 테이블명도 CLAUDE.md의 `relation_entries`와 코드 명칭이 다르다. 계약 작업 전에 이름을 맞춰야 한다.

## 2. 대안 비교

| 항목 | A 작업 큐 | B 타임라인 단계 |
|---|---|---|
| 경험 모델 | 지연 목록을 고르고 상세 패널에서 처리·기록 | 하루 시간축의 카드 하나를 단계(확인→처리→기록→다음)로 진행 |
| 시각 중심 | 상세 패널 (처리 → 기록 연속) | 단계형 작업 카드 |
| 흐름 단계 수 (지연 확인 → 다음 일정) | 약 3~4탭 (선택 0~1, 발생 1, 기록 입력·저장 1~2, 다음 일정 0~1) | 약 4~5탭 (펼침 1, 발생 1, 기록 단계 전환 1, 저장 1, 다음 0~1) |
| 1440 한 화면 일정 수 (와이어 기준 추정) | 목록 약 12건(13건 중 대부분) + 상세 | 시간축 카드 약 9개 + 접힘 1 |
| 375 사용성 | 목록→상세 전체 화면, ← 목록. 기존 하단 탭과 맞음 | 시간축 카드 펼침. 펼친 카드가 화면 대부분을 차지해 스크롤 증가 |
| 시각 조정 충돌 확인 | 약함 (목록에서 시간 겹침이 바로 안 보임) | 강함 (시간축에서 겹침 확인) |
| 기존 계약·API 재사용 | 높음: 기존 EventDetail 패널 구조, 일정 API, 지연 파생 로직 | 중간: 시간축 컴포넌트 신규, 일정 API는 동일 |
| 신규 FE 작업량 | 중간 (상세 패널에 기록 섹션 추가) | 큼 (시간축 + 단계형 카드 + 펼침 상태) |
| 위험 | 기록을 패널에 넣으면 패널이 길어짐. 발생 전 기록 허용 여부 미정 | 단계 상태 관리 복잡. 375 정보 밀도 낮음. 시간축 빈 구간 낭비 |

공통 주의: 연락처는 마스킹, 되돌리기 5초, Teal 강조는 두 안 모두 와이어에 반영. 되돌리기를 뒷받침하는 API는 확인 못 함(미확인).

## 3. 추천과 이유

- **추천: A 작업 큐.**
  - 이유 1: 지연 먼저 목록은 v0.4 일정 화면과 같은 구조라 재사용 폭이 가장 넓다.
  - 이유 2: "처리 후 같은 패널에서 기록"은 기존 상세 패널을 확장하면 되므로 새 화면 수가 적다.
  - 이유 3: 375에서 목록→상세 구조가 기존 모바일 탭과 맞는다.
  - 숨은 비용: 패널에 처리·기록·AI 3개가 몰려 길어진다. 기록 섹션을 접었다 펴는 규칙이 필요하다.
- **버리는 안 B의 장점:** 하루 시간 감각과 시각 조정 충돌 확인이 강하다. 나중에 A의 목록 옆에 "오늘 시간축"을 보조 뷰로 붙이는 방식으로 되살릴 수 있다.

## 4. 제품 계약 초안 후보 (확정 아님)

분류: [재사용] 기존 API·코드 그대로 / [신규] 새로 필요 / [제품 결정] Owner 결정 필요

| 항목 | 내용 | 분류 |
|---|---|---|
| 기록 작성 | `POST /relations/{id}/journals` (title, visitDate, caseData) | 재사용 (BE 있음, FE 없음 → FE 신규) |
| 고객→관계 매핑 | `GET /relations/customer/{customerPublicId}` | 재사용 |
| 템플릿 선택 | `GET /journal-templates`, 템플릿 없이 자유 양식(templatePublicId null) 허용 | 재사용 + 자유 양식 기본값은 [제품 결정] |
| 업무 데이터(caseData) 구조 | 업종별 JSON 구조. 필수 필드 목록 | [제품 결정] |
| 저장 결과 | 성공 / 충돌 / 결과 모름 처리. save-outcome 규범 재사용 | 재사용 규범 + 응답 코드 확인 미확인 |
| 기록 수정 이력 | `PUT` + `GET history` | 재사용 |
| 처리→기록 연결 | 발생 처리 직후 같은 패널 열기, visitDate는 발생 시각으로 미리 채움 | 신규 FE 흐름 + [제품 결정] (발생 전 기록 허용 여부) |
| 처리 되돌리기 5초 | 되돌리기 API 확인 못 함 | 미확인 (FE 타이머 방식이면 신규) |
| 발생·취소·시각 조정 | `/occur`, `/cancel`, PATCH(scheduledAt) | 재사용 |
| AI P1 지난 기록 요약 | 입력: caseData만. privateData는 제외(BE 주석 기준). 근거 건수·원문 열기 반환 | 신규 + [제품 결정] (건강 정보 전송 범위, 상태 문서 Owner 결정 1) |
| AI P2 기록 초안 | 초안은 저장 전 상태. 검토 후 저장이므로 저장은 재사용 create 호출 | 신규 (초안 상태 계약) |
| AI 공통 | 입력 범위, Workspace 격리, 근거 반환, 실패·빈 응답 처리 | 신규 (Shared AI 계약) |
| P3 다음 일정 제안 | 제안 기준(주기·직전 기록)과 생성은 `POST /customer-events` 재사용 | 신규 제안 로직 + [제품 결정] (자동 제안 기준) |
| 지연 판정 | PLANNED && 예정 시각 < 현재, FE 파생 | 재사용 |

## 5. 미확인·NOT_RUN

- NOT_RUN: 고객 상세 8주 차트 코드 확인. v0.4 캡처 기준만 본 상태.
- NOT_RUN: AI 보조 어댑터 재확인(상태 문서 인용).
- 미확인: 되돌리기 5초를 뒷받침하는 API 존재 여부.
- 미확인: BE 로컬 HEAD와 origin/dev 일치 여부. FE 로컬 HEAD는 근거로 쓰지 않음.
- 미확인: 기록 저장 충돌·결과 모름 응답 코드.
- 미확인: 템플릿 실제 데이터(시드) 내용.
- 미확인: 토큰 사용량 UNKNOWN.
- 와이어 한계: 1440 밀도 수치는 와이어 기준 추정이며 실제 폰트·데이터로 재측정하지 않음. 실제 AI·기록 호출 없음.
- 점검 결과: `check.json` 기준 6장 모두 가로 넘침 0, 요소 프레임 밖 삐져나옴 0, JS 오류 0. 직접 눈으로 본 캡처는 A-1440, B-1440, B-375 (보완 후 재캡처 기준).
