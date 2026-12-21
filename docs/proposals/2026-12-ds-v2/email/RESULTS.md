# Email Design 렌더 측정 결과 (RPL-592)

이 결과는 Playwright Chromium 브라우저 렌더링 결과입니다. Gmail·Outlook·Apple Mail 실수신 검증은 NOT_RUN입니다.

- 브라우저: Chromium 158.0.8127.36, deviceScaleFactor 1
- 측정 원본: `shots/results.json` (행 360개 = 제품 3 × 유형 6 × ko/en 2 × 폭 5 × 테마 2)
- 측정 명령: `node email/measure.mjs` (1회 실행 + 수정 후 영향 범위 재실행 2회)

## 요약

| 항목 | 결과 |
|---|---|
| 가로 넘침 (scrollWidth > clientWidth + 1) | 0 / 360 |
| 끝 줄 고립 (제목·본문·보조·안내, 끝 줄 2자 이하) | 0 |
| 인증번호 줄바꿈 | 0 (모든 폭에서 1줄) |
| 긴 값 케이스 (긴 서비스명·긴 기기명, 긴 인증번호 8자리) 가로 넘침 | 0 / 8 |
| 최소 대비비 (WCAG): 제목 15.34, 본문 7.11, 인증번호 6.29, 보조 5.84, 안내 6.53, 정보 값 6.53, CTA 5.27 | 모두 4.5 이상 |
| 페이지 오류 (Playground) | 0 |

측정 범위: 320, 375, 390, 430, 1280px. Light·Dark는 `emulateMedia` 기준.

## 발견과 수정

1. 카드 고정 폭 600px이 모바일에서 가로 624px 넘침을 만듦 → 카드를 `width:100%; max-width:600px`로 바꾸고 Outlook만 mso 조건부 고정 폭 wrapper 사용. 수정 후 넘침 0.
2. 다크 모드에서 카드 아래 바깥 배경이 밝게 남음 → body에 `rl-outer` 클래스를 달고 다크 규칙 추가. 수정 후 스크린샷 재확인.

## 직접 본 이미지 관찰

- `shots/devai-verify-code-ko-w375-light.png`: 위계가 분명하다. 제목, 본문, 인증번호 박스, 유효시간, 안내 순서. 인증번호 "482913"이 가장 크고 읽기 쉽다. 여백이 넉넉하고 장식이 없다.
- `shots/compare-carelog-verify-code-ko-w375-light.png`: 상단 4px 띠와 심벌, 인증번호 박스가 Teal 연한 면 위 진한 Teal 글자다. 대비 충분. 장식이 과하지 않다.
- `shots/compare-finance-verify-code-ko-w375-light.png`: Blue 정본 토큰으로 인증번호 박스가 파란 연한 면 위 파란 글자다. 제품 색만 바뀌고 구조는 같다.
- `shots/devai-verify-code-ko-w375-dark.png`: 다크 모드에서 카드와 페이지 배경이 어둡고 글자 대비가 유지된다. 수정 후 카드 아래 밝은 띠는 없다.
- `shots/devai-verify-code-ko-w1280-light.png`, `shots/devai-verify-code-ko-w320-light.png`: 데스크톱과 320px에서 카드 폭이 맞게 줄어든다.
- `shots/long-code-w320-light.png`: 긴 서비스명과 8자리 인증번호에서도 줄바꿈 없이 한 줄.
- `shots/playground-devai-verify-code-ko.png`: Playground가 모바일과 데스크톱 iframe 두 개를 띄운다.

## 한계 (NOT_RUN)

- 실제 메일 클라이언트 수신 (Gmail·Outlook·Apple Mail): NOT_RUN
- 320·375·390·430·1280 외 기기와 실제 Dark 기기: NOT_RUN
- 서비스명 길이 극단 케이스(40자 이상)는 프로필 값으로 한 번만 확인했다.

## 레퍼런스 비교 (f54557e3-ranikun-email-system.html, 읽기만, 저장소에 복사하지 않음)

| 항목 | 레퍼런스 | 우리 결과 | 채택 여부와 이유 |
|---|---|---|---|
| 구조 | 제품 탭 + 유형 탭 + 한/영 + Light/Dark + 저장, 하나의 템플릿 | 같은 구조. 정적 Playground 한 장 | 채택. 이미 같은 방향 |
| 폭 | Desktop 560px max, Mobile 375px | 본문 600px max, 모바일 375·데스크톱 비교 | 유지. 600px은 Layout 기준 |
| 색 | Dev AI 초록(#216247) 후보, Finance·Carelog는 정본과 같은 값 | Dev AI는 중립 잉크 후보 | 채택 안 함. 초록은 정본·근거 없음. 색은 정본 또는 후보로만 쓴다 |
| 글꼴 | 시스템 스택 + Arial 대체 | 시스템 스택 (Arial 추가 반영) | 채택. 한글 폰트 없는 환경 대비 작은 개선 |
| 다크 모드 | 브라우저 수동 시뮬레이션 | `prefers-color-scheme` 실제 규칙 + 측정 | 채택 안 함. 실제 미디어 규칙이 메일 클라이언트에 더 가깝다 |

반영한 작은 개선 2개: 보안 안내의 의미 단위 줄바꿈(끝 두 단어 nowrap), 브랜드 띠를 카드 위쪽 둥근 테두리로 정리. 나머지는 참고만 했다.
