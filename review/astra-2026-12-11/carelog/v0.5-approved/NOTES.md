# Carelog 일정 작업 큐 시안 v0.5 (v0.4 발전안, 합성 데이터)

## v0.4에서 유지
- 앱 셸: 레일 232px(로고·워크스페이스·사용자), <1024 하단 탭 + 상단 로고 바, 고지 띠 1회.
- 타입 역할 28/20/15/13/12, 행 위계(시간 16/700 = 이름), 주간 세그먼트(375 끝 그라데이션 + ›).
- 지연 = 경고 틴트 배경 1개, 선택 행 = 왼쪽 Teal inset 3px. 카드 16 / 컨트롤 10 / 배지 6.
- 상세 패널 min(560px,40%), 구분선 섹션, 하단 행동 버튼(1440 sticky). 발생 시각 "지금" 기본.
- Spec 모드(?mode=spec)로 계약 상태 분리.

## 바뀐 것
- 데이터 13건(지연 3·예정 5·완료 4·취소 1), 헤더 우측 진행 수치(지연/예정/완료). 완료는 2건만 보이고 "더 보기".
- 상세 패널에 3단계 표시(발생 처리 → 기록 작성 → 다음 일정)와 "남은 8건 중 N번째". 주 버튼이 단계에 맞춰 "발생 처리" → "기록 저장 후 다음 일정"으로 바뀌고, 저장 시 다음 미처리 일정(지연 우선)을 자동 선택.
- AI 3종은 각 단계 안에: 지난 기록 요약(패널 상단), 기록 초안(내용 필드), 다음 일정 제안(다음 일정 섹션). 표식은 하나뿐: brand.subtle 위 brand.deep "제안 · 근거 N건" 라벨. 점선·별도 카드 없음.
- v0.4의 "5초 안에 되돌릴 수 있어요" 문구 제거(되돌리기 API 미확인).
- Dark 테마 신규(carelog-b dark + semantic dark 값). 375 상세(?s=detail&step=record).
- 행 버튼 높이 36 → 44(터치 최소).

## 쓴 토큰 (이름=값, Light / Dark)
- bg.page #f2f4f6 / #0f1114; surface.card #ffffff / #1a1d21; surface.inset #f2f4f6 / #22262b; surface.control #e9ecef / #2a2f35
- text.strong #191f28 / #f2f4f6; text.body #333d4b / #d1d6db; text.secondary #4e5968 / #b4bcc5; text.tertiary #5b6673 / #98a2ad
- line.divider #e5e8eb / #2a2f35; line.border #d1d6db / #3a4048; line.control #8b95a1 / #7f8995
- brand.strong #007974 / #3cb7ab; brand.deep #00605c / #8fe0d6; brand.subtle #d9f1ef / #0f2e2c; brand.on-strong #ffffff / #0b1220; focus = brand.strong
- status.warning fg/bg #8a4a00 #fff1d6 / #f0b44c #33260c; success #0a6b3b #e5f4ec / #5fd08f #12301f; info #2a4f86 #e9eff8 / #8fb2ea #172538; neutral #4e5968 #e9ecef / #b4bcc5 #2a2f35
- radius card 16, control 10, badge 6 (v0.4 값)

## 토큰 밖 값과 이유
- 레일 232, 상세 min(560px,40%), 콘텐츠 1680, 행 56 — v0.4 제안값 그대로.
- 주간 세그먼트 반경 12/9, 단계 바 3px — v0.4 세그먼트 값 재사용, 단계 바는 신규 치수(색은 토큰).
- 선택 세그먼트 그림자: Light rgba(25,31,40,.12)(v0.4), Dark는 그림자 대신 1px line.border 링.
- brand.border(#9fcfcb/#2a6b65 정본 충돌)는 이번 시안에서 쓰지 않음.

## 셀프 점검 (Playwright, deviceScaleFactor 1, 1회 + 375 하단 버튼 겹침 1회 수정 후 재캡처)
- 5장 모두 가로 넘침 0, 뷰포트 밖 요소 0(주간 세그먼트 스크롤 영역 제외), JS 오류 0.
- 직접 본 캡처: schedule-1440-light, schedule-1440-dark, schedule-375-dark, schedule-375-detail-light(수정 전·후). schedule-375-light는 열어보지 않음.
- 캡처 한계: 375는 fullPage 캡처라 고정 하단 탭이 812px 위치(페이지 중간)에 찍힘. 실제 화면에선 뷰포트 하단 고정.
- 1440 step 1에서 기록·다음 일정 섹션이 접혀 패널 중간 여백이 큼(v0.4와 같은 성격의 남은 격차).
- 대비 실측·키보드·스크린리더 NOT_RUN.

## 계약 (Spec 모드 요약)
- 기록 저장: journal API(POST /relations/{id}/journals) 재사용 후보일 뿐. 충돌·결과 미확인 표현 미구현.
- AI 계약·건강 정보 전송 범위·되돌리기 API: 없음/미확인. 발생 전 기록 허용 여부: 제품 결정 필요.

## LOCK 불일치
- design-system AI_START_HERE.md의 Carelog LOCK은 카드 12·컨트롤 8, 이 시안은 Owner 지시·v0.4 값 16·10을 따름.

## 검증 반영 수정 (마지막 1회)
- 글꼴: 모든 font 스택 맨 앞에 "Pretendard Variable"(외부 로드 없음). 이 환경에는 Pretendard가 없어 캡처는 대체 글꼴로 렌더됨.
- 상세 패널 상단에 v0.4 사실 정보를 조밀한 2열로 복원(연락처 마스킹 010-****-12NN · 진행 단계 · 담당 · 최근 방문). 접힌 "기록 작성"·"다음 일정"은 한 줄 미리보기(무엇이 열리는지). 1440 하단 버튼 고정 유지.
- "원문 기록 3건 보기" 링크 높이 44px, 발생 시각 라디오 label 44px(실측 44/44/44).
- 375 헤더: 통계를 한 줄(숫자+라벨 인라인)로 줄여 첫 행을 올림. 주간 세그먼트 끝 그라데이션 + "›" 유지.
- 반경: 주간 세그먼트 12→10(radius-control), 세그먼트 버튼 9→6(radius-badge), 단서 그라데이션 모서리 10. 토큰 밖 반경 없음(아바타 원형 50% 제외).
- 점검: 5장 재캡처, 가로 넘침 0, 뷰포트 밖 요소 0, JS 오류 0. 직접 본 캡처: schedule-1440-light, schedule-375-detail-light.
- 검증 보고서 qa/report.md는 경로에 없었음(읽지 못함). qa/side-375.png만 열어 봄.
