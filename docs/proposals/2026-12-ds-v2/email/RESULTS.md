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


## Premium 그래픽 라운드 (RPL-592 후속, 상태: 디자인 방향 승인 2026-12-22, SES 발송·정식 브랜드 미승인)

- 원인: 기존 Premium은 색 띠와 같은 도형의 색 교체였다. 제품마다 구도가 같아 Art Direction이 없었다. 해결은 공통 레이아웃 1개에 제품별 그래픽 PNG를 붙이는 방식이다.
- 자동 검사 결과(단위 테스트 48개 통과)는 시각 품질 통과가 아니다. 아래는 PNG와 메일 렌더를 직접 열어 본 소견이다.
- 이미지별 한 줄 소견 (1차 → 2차 다듬기 후):
  - devai-verify: 1차 판이 작고 커서 색이 흐림 → 판 확대, 커서 뒤 녹색 칸으로 lime 커서 대비 확보.
  - devai-welcome: 왼쪽 판이 가장자리에서 잘려 실수처럼 보임 → 판 위치 조정으로 잘림 제거.
  - devai-beta-invite: 티켓이 판 뒤에 숨어 거의 안 보임 → 티켓을 위로 빼 판 사이에서 올라오게 함.
  - finance-verify: 방패 크고 명확. 기울기 자연스러움. 조정 없음.
  - finance-welcome: 렌즈 테두리·하이라이트 읽힘. 렌즈 안 막대는 글자 대신 정보 없는 장식으로 유지.
  - finance-beta-invite: 문서가 봉투에서 올라오는 구도 명확. 조정 없음.
  - carelog-verify: 잠금 배지 위치와 곡선 길이 적절. 조정 없음.
  - carelog-welcome: 달력·노트·잎 구성 읽힘. 조정 없음.
  - carelog-beta-invite: 봉투에서 달력 카드가 올라옴. 조정 없음.
- 메일 렌더(375·600, light, 이미지 차단, dark) 소견:
  - 375 light: 인증번호가 700px 이내 첫 화면에 있음. 제목 줄바꿈은 끝 3어절 묶음 유지.
  - 푸터가 카드 끝에 붙던 문제 → 카드 하단 32px 여백과 푸터 상단 20px 간격으로 수정.
  - 이미지 차단: 셀 배경색과 깨진 이미지 아이콘이 보이지만 코드·CTA·문구는 완결이다.
  - dark: 인증번호 색이 민트로 보이던 문제 → premium 규칙을 base 규칙 뒤로 옮겨 중립 밝은 색(#f2f4f6)으로 고쳤다(minimal 출력 불변).
- 시안 파일: shots/premium-r3/ (PNG 30장, 약 3MB). 비교 페이지: compare.html (제안, 실제 수신 확인 NOT_RUN).
- NOT_RUN: Gmail·Outlook·Apple Mail 실수신, SES cid 첨부 발송, 320px 긴 코드 실측(긴 코드 케이스는 기존 long-cases 측정 대상이며 이번 라운드에서 재측정하지 않음).

## Premium 그래픽 라운드 3차 (Owner 1차 검토 반영, 상태: 제안)

- 구도: 9장 모두 주 오브젝트 묶음의 중심을 캔버스 중앙(600, 280)에 맞췄다. 위아래 여백은 38px 이상(1200×560 기준, 메일 표시 절반 19px 이상).
- 그림자 잘림: 필터 영역을 사용자 좌표 넓은 영역으로 바꿔 직선 잘림을 없앴다(9종 점검).
- Dev AI verify: 활성 칸 전체를 lime 면으로, 커서 선은 ink. 포인트 색이 한 면적에서 보인다.
- Dev AI welcome: 활성 줄 아래 lime 면 + ink 줄.
- Dev AI invite: 빈 자리가 있는 판 + 그 자리에서 올라오는 lime 카드(모서리 둥글게). 기존 뒤 튀어나온 종이 제거.
- Carelog verify·welcome: 빈 흰 카드에 기록 줄을 넣었다. welcome의 잎사귀는 제거하고 시간 띠 위에 기록 카드 3장(좌·중앙 달력·우)을 순서대로 놓았다.
- Finance·Carelog invite (정정, 4차에서 수정): 3차 당시 finance 뒤판은 회전 그룹 안에 있어 앞면과 다르게 기울어 삐져나왔다. carelog 뒤판도 아래 띠가 보였다. 4차에서 두 뒤판을 앞면 기준으로 고쳤다.
- 메일 (정정, 4차에서 수정): 3차에서 꼬리말 왼쪽 선은 카드 본문 선(40px, 모바일 24px)에 맞췄다. 제목→본문 간격은 4px로 줄였다고 적었으나, 모바일 미디어 쿼리가 본문 행에도 32px를 적용해 375에서는 실제 32px였다. 4차에서 고쳤다.
- 직접 본 검토: 375 light 9장, 375 이미지 차단 3장, 375 dark 3장, 600 light 1장을 Read로 열어 확인했다. 이미지 차단 시 셀 배경과 깨진 이미지 아이콘이 보이지만 인증번호·CTA·문구는 완결이다. dark는 코드 색 수정 후 세 제품 모두 같은 밝은 중립 색이다.
- NOT_RUN: 실제 메일 클라이언트 수신, SES cid 첨부 발송(발송 담당 확인).

## Premium 4차 수정 (봉투 뒤판·제목 간격 실측)

- 봉투: finance-beta-invite 뒤판이 회전 그룹 안에 있어 앞면과 다르게 기울어 삐져나왔다 → 뒤판을 회전 밖에서 앞면과 같은 폭으로 두고 아래를 앞면 뒤에 가렸다. carelog-beta-invite 뒤판 아래 띠도 앞면 뒤로 숨겼다(뒤판 끝 y 470, 앞면 바닥 490).
- 제목→본문 간격 원인: 모바일 미디어 쿼리 `.rl-pad-p{padding-top:32px}`가 본문 행까지 덮어 375에서 본문 위 여백이 32px가 되었다(제목 행 16→32도 같은 원인). 수정: 모바일 상단 32px 규칙을 서비스명 행(`.rl-pad-head`)에만 적용한다.
- DOM 실측(h1 하단 → 본문 p 상단, 상자 간격): 375 = 4px (수정 전 32px), 600 = 4px. 줄 높이 여백을 더하면 글자 사이 시각 간격은 약 13px(375: 제목 줄 4 + 본문 줄 5 + 상자 4)이다. 목표 12~16px 범위.
- minimal은 바뀌지 않았다(바이트 동일 확인).

## Premium 5차 수정 (Playground·본문 여백·긴 코드, 독립 검수 MINOR 반영)

- Playground 링크: 발송용 HTML 후보와 Plain Text 링크를 `out/<product>/...`(minimal)과 `out/premium/...`(premium 발송 후보)로 가리키게 고쳤다. 미리보기 화면(srcdoc)만 `out/premium-preview/art/`의 PNG를 쓴다. 이전에는 minimal 링크도 `out/` 접두가 빠졌고, premium 링크가 미리보기 폴더를 가리키며 Plain Text 링크가 undefined였다.
- Playground 상태 문구: "Premium (Visual Slot)" → "Premium (그래픽 행, 후보)".
- 브라우저 확인(Playwright, index.html): Minimal·Premium × 3제품 × 6유형 × ko/en = 72개 조합에서 링크 2개가 모두 존재하는 파일을 가리킨다. undefined 0건, 페이지 오류 0건.
- 본문 좌우 여백: 유효시간·문의·대체 링크를 premium에서 40px(모바일 24px)로 맞췄다. 유효시간 위·아래 여백은 24px로 같다. 안내 구분선 위 여백도 24px로 맞췄다(이전 32px).
- 긴 코드 (정정: 5차 초안의 "넘치지 않음"은 면 폭이 아니라 글자 폭을 잰 잘못된 측정이었다). 재측정은 페이지 가로 넘침(scrollWidth > 뷰포트)과 면 폭으로 했다.
  - 기준: 7자 넘으면 `.rl-code-long`(모바일 26px·자간 3px). 7자 이하는 34px·자간 5px.
  - 수정 전 실측(320px, 34px 기본 크기): AB12CD34 가로 넘침(페이지 330px), ABCDEFGH 넘침(333px), WWWWWWWWW(9자)·WWWWWWWWWW(10자)는 26px에서도 넘침(378·409px).
  - 수정 후 실측(320·375px, finance 인증번호): AB12CD34·ABCDEFGH·WWWWWWWWWW·WWWWWWWWW·0123456789·ABCDEFGHI·482913 모두 페이지 가로 넘침 0. 넓은 글자 10자는 모바일에서 줄바꿈 대비(`.rl-code-p{white-space:normal;word-break:break-all}`)로 두 줄이 된다.
  - 문자 종류: 대문자 영문(A–H), 숫자, 넓은 대문자 W. 소문자·기호는 renderer가 허용하지 않는다(`/^[A-Za-z0-9]+$/`).
  - 경계 테스트: 7자 기본, 8자 `rl-code-long`, 모바일 줄바꿈 규칙 존재(render.test.mjs).
- 주석: 렌더러의 긴 코드 주석을 구현(8자 이상, .rl-code-long)과 맞췄다.
- minimal: 바이트 동일 확인 대상은 기준선(f461bb7의 out/)과 비교한 77개 파일 중 premium 케이스 1개(out/long/carelog-long-welcome-en-premium.html)를 뺀 76개다. 나머지 76개는 동일하다.
- 테스트: node --test render.test.mjs, 49개 중 49 PASS. (2026-12-22 재실행 확인)

## 다크 모드 정보 행 값 색 수정 (RPL-592, 2A)

- 원인: 정보 행 값 칸(`rl-line rl-strong`)에서 `.rl-line` 다크 규칙(#98a2ad)이 뒤에 있어 `.rl-strong`(#f2f4f6)을 이겼다. 값(예: 유효시간 10분)이 라벨과 같은 회색이 됐다.
- 수정: `render.mjs` 다크 규칙에 `.rl-line.rl-strong{color:#f2f4f6 !important;}` 한 줄을 더했다. 라벨 색은 그대로다.
- 테스트: `render.test.mjs`에 1개 추가. 수정 전 실패, 수정 후 통과. 전체 `node --test` 50개 중 50개 통과(수정 전 49개).
- 라이트 확인: 대표 3장(premium devai 인증 번호 ko, carelog 환영 ko, finance 초대 ko, 375 폭)의 수정 전후 스크린샷이 픽셀 동일하다(해시 비교).
- 다크 확인: 인증 번호 메일 3제품에서 값 "10분"이 밝은 색(rgb 242,244,246)으로 나오고 라벨은 회색(rgb 152,162,173)을 유지한다. 직접 열어 확인했다.
- out/ 재생성: HTML 112개가 다크 규칙 한 줄만 달라졌다. `manifest.js` 3개는 HTML 해시가 바뀌어 함께 달라졌다.
- 소견: 로컬 렌더에서 상단 장식 이미지가 깨진 아이콘으로 보인다. 수정 전에도 같았다. 원인은 이번 작업에서 확인하지 않았다.
- NOT_RUN: 실제 메일 앱(Gmail, Outlook, Apple Mail)의 다크 모드 표시.

## 이미지 차단 시 붕괴 · 베타 초대 문구 · 로고 구조 (RPL-592, 2단계 1차)

- 배너 셀: 배경색(bgcolor)·img 높이 속성·고정 높이를 뺐다. width(600)와 alt=""는 유지한다. 이미지가 보이면 높이는 비율로만 정해진다.
- 차단 시 Chromium 측정(이미지 경로를 없는 파일로 바꿔 재현): 배너 높이 375px 폭 164px→0px, 600px 폭 269px→0px. 배경은 단색 면→투명.
- 이미지 보임 상태 전후 비교: 3개 제품 × 2개 유형(인증번호, 환영) × 375·600 = 12쌍, PNG 바이트 동일(픽셀 동일).
- 베타 초대 문구: HTML은 버튼 문구("아래 버튼을 눌러 가입을 이어서 진행해 주세요." / "Use the button below to continue signing up.")로 바꿨다. Plain Text는 버튼이 없으므로 "아래 링크에서…" 문구를 유지하고 바로 아래 링크 주소를 준다(`plain` 필드로 분리).
- 다른 유형 점검: "아래 링크"·"link below" 불일치는 베타 초대에만 있었다. 인증(링크형) 문구는 이미 "아래 버튼"이다.
- 로고 구조: 심벌은 CSS 도형이고 두 헤더에 같은 코드가 있었다. `brandMarkHtml()` 한 함수로 합쳤다. 정식 로고 확정 시 이 함수만 바꾸면 된다. 로고 파일 슬롯은 아직 없다(NOT_RUN, 브랜드 확정 후).
- 테스트: 새 테스트 3개(셀 붕괴 구조, 베타 초대 HTML 문구, Plain Text 문구). 수정 전 2개 실패 확인, 수정 후 52/52 통과. 기존 "bgcolor 차단 셀" 테스트 1개는 새 계약으로 대체했다.
- NOT_RUN: 실제 메일 앱(Gmail, Outlook, Apple Mail)의 이미지 차단 표시. Chromium 결과는 메일 앱과 다를 수 있다.
