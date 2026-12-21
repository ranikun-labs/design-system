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

## Premium 비교 (RPL-592 개선 라운드)

최종 시각 승인은 Owner 몫이다. 이 절은 기술 측정과 직접 본 소감이며, 디자인 승인이 아니다.

- 측정 명령: `node email/measure.mjs` (이 라운드 최종 1회). 행 720개 = minimal 360 + premium 360 (제품 3 × 유형 6 × ko/en 2 × 폭 5 × 테마 2)
- 측정 원본: `shots/results.json` (`rows` = minimal, `premiumRows` = premium)
- 비교 스크린샷: `shots/premium/` (제품 3 × 유형 3 쌍 w375 Light ko, Dev AI 인증 w320·w600·Dark·배경 차단)

| 항목 | Minimal | Premium |
|---|---|---|
| 가로 넘침 (360행) | 0 | 0 |
| 끝 줄 고립 | 0 | 0 |
| 최소 대비비 (WCAG, 4.5 미만) | 0 | 0 |

유형별 최소 대비비 (Minimal / Premium, 측정 키: 제목 title, 본문 body, 인증번호 code, 정보 info, CTA, 보조 meta, 안내 notice, Visual Slot 유형명 kicker):

| 유형 | title | body | code | info | cta | meta | notice | kicker |
|---|---|---|---|---|---|---|---|---|
| verify-code | 15.34 / 15.34 | 7.11 / 7.11 | 6.29 / 6.29 | 6.53 / 6.53 | - | 5.84 / 5.84 | 6.69 / 6.69 | - / 7.43 |
| verify-link | 15.34 / 15.34 | 7.11 / 7.11 | - | 6.53 / 6.53 | 5.27 / 5.27 | 5.84 / 5.84 | 6.69 / 6.69 | - / 7.43 |
| welcome | 15.34 / 15.34 | 7.11 / 7.11 | - | - | 5.27 / 5.27 | 5.84 / 5.84 | 6.69 / 6.69 | - / 7.43 |
| beta-invite | 15.34 / 15.34 | 7.11 / 7.11 | - | 6.53 / 6.53 | 5.27 / 5.27 | 5.84 / 5.84 | 6.69 / 6.69 | - / 7.43 |
| security-alert | 15.34 / 15.34 | 7.11 / 7.11 | - | 6.53 / 6.53 | 5.27 / 5.27 | 5.84 / 5.84 | 6.69 / 6.69 | - / 7.43 |
| notice | 15.34 / 15.34 | 7.11 / 7.11 | - | - | 5.27 / 5.27 | 5.84 / 5.84 | - | - / 7.43 |

- Premium이 Minimal보다 나빠진 항목은 없다. 기존 문구·인증번호·CTA 색은 그대로다.
- 정정: 이전 RESULTS.md 요약의 "안내 6.53"은 정보 값(info)의 수치였다. 안내(notice)의 실측 최소값은 6.69다.
- 장식 면의 흰 텍스트가 배경 차단 시 사라지는 문제를 실측으로 발견하고, 유형명을 면 밖 텍스트로 옮겼다.

### 직접 본 스크린샷 소감

- `shots/premium/pair-carelog-verify-code-ko-w375-light-premium.png`: 본문 위에 유형명과 Teal 면이 생겨 첫 화면에서 메일의 종류가 바로 보인다. 인증번호 박스와 CTA는 여전히 같은 위계로 읽힌다. 면 오른쪽이 비어 보이는 점은 더 다듬을 여지다.
- `shots/premium/extra-devai-verify-code-ko-w375-bgblocked-premium.png`: 색 면과 배경을 모두 뺀 상태다. 유형명, 제목, 인증번호, 체크 글리프가 남아 핵심 정보가 전달된다. 이 상태에서 흰 텍스트를 면 안에 두면 사라지는 것을 보고 구조를 고쳤다.
- `shots/premium/extra-devai-verify-code-ko-w375-dark-premium.png`: Dev AI 중립 잉크 면이 다크에서 밝은 면으로 뒤집힌다. 글자 대비는 유지되지만 Dev AI는 색이 후보라 Owner 색 결정 후에 다시 본다.
- `shots/devai-verify-code-ko-w375-light.png`(Minimal 기존): 위계는 분명하나 장식이 없어 일반 메일처럼 보인다. Premium과 비교하면 면이 브랜드 표현력을 더한다.

## 한계 (Premium, NOT_RUN 포함)

- Gmail·Outlook·Apple Mail 실수신: NOT_RUN. 실제 계정과 발송이 없다. Outlook mso는 Slot 둥근 모서리가 무시된다(평면 블록으로 깨지지 않는다).
- 배경 차단 상태는 Chromium에서 `background` 제거로 근사했다. 실제 클라이언트별 차단 방식은 NOT_RUN.
- 실제 Dark 기기: NOT_RUN. `prefers-color-scheme` 에뮬레이션만 했다.
- Visual Slot 오른쪽 여백과 제품별 면 색은 Owner 시각 승인 대상이다.

## Premium 2차 다듬기 (RPL-592)

변경 요지: 면 높이 축소, 옅은 겹침 원, bgcolor 단색 fallback을 둔 그라디언트, Premium 상단 4px 띠 제거, Premium 제목 끝 3어절 묶음.

| 항목 (w375 Light ko, 측정 원본 `shots/results.json`의 `premiumRows`) | 1차 (d7db7e1) | 2차 |
|---|---|---|
| Visual Slot 면 높이 | 120px | 76px (약 63%) |
| 인증번호 박스 위쪽 (문서 기준) | 426px | 372px |
| Finance 환영 제목 줄바꿈 | "…오신 / 것을 환영해요" (끝 묶음 깨짐) | "홍길동님, Finance에 / 오신 것을 환영해요" (320·375·390에서 묶음 한 줄) |
| 카드 상단 브랜드 띠 | 4px | 없음 (Minimal은 4px 유지) |
| 가로 넘침 / 끝 줄 고립 / 대비 4.5 미만 | 0 / 0 / 0 | 0 / 0 / 0 (premium 360행) |

- 장식 면이 빠졌을 때: bgcolor 단색(strong)이 같은 면을 유지한다. 그라디언트만 빠지고 색은 같다. 흰 텍스트는 면 밖에 두었다.
- 다크: 면의 그라디언트는 `background-image:none`으로 끄고 단색 다크 면을 쓴다.
- 직접 본 스크린샷 소감:
  - `shots/premium/pair-finance-welcome-ko-w375-light-premium.png`: 제목이 "Finance에 / 오신 것을 환영해요"로 자연스럽게 끊긴다. 면 높이가 줄어 본문과 CTA가 한 화면에 더 들어온다. 오른쪽 겹침 원은 장식으로만 읽히고 정보를 주지 않는다.
  - `shots/premium/pair-carelog-verify-code-ko-w375-light-premium.png`: 인증번호 박스가 위로 올라와 첫 화면의 위계가 명확하다. 면 색과 인증번호 박스 색이 같은 계열이라 한 브랜드로 묶인다. 과하게 화려하지 않다.
- 최종 시각 승인은 Owner 몫이다. 이 절은 기술 측정과 소감이다.
- 브랜드 로고 미확정(Owner 결정): 헤더의 둥근 사각 + 점은 후보 자리표시다. 확정 로고가 없어 이번에 바꾸지 않았다.
- NOT_RUN: 실제 메일 클라이언트(Gmail·Outlook·Apple Mail)의 그라디언트 렌더링, 실기기 Dark. 그라디언트 빠짐은 Chromium에서 background-image를 끈 상태로 근사하지 않았고 NOT_RUN이다.

