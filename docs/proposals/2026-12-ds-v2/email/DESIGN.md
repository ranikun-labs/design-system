# 공통 이메일 템플릿 (Email Design)

상태: 시각 디자인 승인(Owner, 2026-12-22). SES 발송·제품 연동·정식 브랜드 확정은 미승인. 실제 SES 발송 코드는 바꾸지 않았다.
이력: 이 문서의 이전 상태 문구는 "Owner 디자인 승인 전"이었다(승인 전 작성 이력은 RESULTS.md 그래픽 라운드 절에 남긴다).

## 1. 목적과 책임 경계

- 목적: Dev AI·Finance·Carelog가 같은 이메일 골격과 구현 자산을 재사용한다. 제품마다 HTML을 복제하지 않는다.
- Design System(이 문서): 공통 레이아웃, 타이포, 간격, 인증번호·CTA·보안 안내·푸터, HTML·Plain Text 렌더러.
- 제품: 서비스명, 브랜드 색, 콘텐츠 문구, 서비스 링크, 인증번호 길이·유효시간·URL 계약 값.
- Notification (SES Dispatch): 발송·전달·재시도. 이 작업 범위 밖.
- Identity: 인증번호 발급·만료·검증 정책. 이 작업은 정책을 정하지 않고 변수로만 받는다.

## 2. 구현 방식 비교와 결론

- 일반 HTML(table + inline CSS): 메일 클라이언트 호환성을 직접 통제한다. 채택.
- React Email: 의존성과 빌드 단계가 늘고 현재 규모에 비해 크다. 채택 안 함.
- MJML: 새 도구 체인이 필요하다. 채택 안 함.
- 결론: 의존성 0인 Node ESM 함수(`render.mjs`) 하나로 충분하다. 새 패키지·package.json은 만들지 않았다.

## 3. 파일 구성

| 파일 | 역할 |
|---|---|
| `render.mjs` | 공통 렌더러. `renderEmail({ product, type, locale, vars, options })` → `{ subject, preheader, html, text }` |
| `brands.mjs` | 제품 Brand Profile 3개 (정본·후보 상태와 근거 경로 포함) |
| `content.mjs` | 유형별 문구(ko/en)와 변수 스키마 |
| `render.test.mjs` | `node --test` 단위 테스트 58개 (minimal·premium·artSrc 포함) |
| `build.mjs` | `out/`에 발송용 HTML 후보와 .txt 생성 (minimal 48개, `out/premium/` premium 48개) |
| `measure.mjs` | Playwright Chromium 렌더 측정 (`require('playwright')`, 설치 없음) |
| `index.html` | Email Design Playground (정적 한 장) |
| `out/` | build 결과 (제품 3 × 유형 8 × ko/en) |
| `shots/` | 측정 스크린샷과 `results.json` |

## 4. 공통 자산과 제품 자산

공통 자산: Email Foundation, Layout(600px, 본문 table width), Brand Header(4px 띠 + 심벌 + 이름), Typography·간격, 인증번호 블록, CTA(table 셀 + bgcolor + `<a>` + Outlook VML roundrect), 보안 안내, 정보 행(Content Pattern), 푸터, Plain Text.

제품 자산: `brands.mjs`의 서비스명(ko/en), 브랜드 색(light·dark), 상태, 근거. 링크 호스트 허용 목록은 호출자 `options.allowedHosts`로 받는다.

## 5. 유형 (7개, 인증은 method로 선택)

1. 이메일 인증: `type: "verify"`, `vars.method: "code" | "link"`. 한 이메일에 두 방식을 동시에 넣지 않는다. 다른 방식의 변수가 같이 들어오면 거부한다.
2. 가입 환영 (`welcome`)
3. 베타 초대 (`beta-invite`): 기존 Plain Text 구조와 같은 정보(승인 안내, 링크, 유효시간·1회 사용, 문의처)를 담는다. 문구는 해요체로 바꿨다.
4. 보안 알림 (`security-alert`): 시간·기기·위치는 변수. 정책 문구는 추정하지 않았다.
5. 일반 알림·리마인더 (`notice`)
6. 비밀번호 재설정 코드 (`password-reset`): 로그인 아이디, 코드, 유효시간. 번호형만 있다.
7. 외부 앱 연결 확인 코드 (`connect-code`): 앱 이름, 코드, 유효시간. 번호형만 있다.

- 6·7은 승인된 구조와 부품을 그대로 쓴다. 보안 확인 메일이라 `security-alert`처럼 그림을 넣지 않는다. 버린 대안은 인증 그림 재사용이다. 가입 인증 메일과 첫인상이 같아져 무엇을 확인하는 코드인지 헷갈릴 수 있다.
- 메일별 입력값, 판정 이유, 제품 적용 상태는 `APPLICATION.md`에서 관리한다.

## 6. 타이포·간격·색 수치 (근거 토큰)

| 항목 | 값 | 근거 |
|---|---|---|
| 제목 | 22px / 30px, 700, 자간 -0.44px | `density.compact` page-title (22px, -0.44px) |
| 본문 | 15px / 24px, 400 | `density.comfortable` body·reading 크기 15·16 중 15 선택 |
| 보조 | 13px, 600 라벨 / 14px 정보 값 | `typography.supporting`, `label` |
| 간격 | 32px 카드 패딩 (모바일 24px), 12·24·28px 단계 | `space.*` 토큰 (4·8·12·16·20·24·32·40) |
| 반경 | 카드 16px, 박스·CTA 12px, 심벌 7px | `radius.card`·`radius.inset`·`radius.control` |
| 본문 폭 | 600px (table width) | 기존 Layout 기준 |
| 중립 글자 | body #333d4b, 보조 #4e5968, 메타 #5b6673 | `palette.gray.800/700/600` |
| 바탕·표면 | 페이지 #f2f4f6, 카드 #ffffff, 안내 박스 #f7f8fa | `palette.gray.100`, `gray.0`, `gray.50` |

웹폰트는 쓰지 않는다. 글꼴 스택: `-apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Segoe UI', Roboto, 'Noto Sans KR', sans-serif`. 한국어 줄바꿈은 `word-break: keep-all`.

## 7. 브랜드 프로필: 정본과 후보

| 제품 | 서비스명 | 브랜드 색 (light strong) | 색 상태 | 근거 |
|---|---|---|---|---|
| Dev AI | Dev AI (후보) | `#191f28` 중립 잉크 | 후보 | 색 미정. 파란색을 새로 도입하지 않음. 근거 없음 |
| Finance | Finance (후보) | `#1d64d8` (blue.500) | 정본 (토큰) | `tokens/brand.finance.light.tokens.json`, dark는 `brand.finance.dark.tokens.json` |
| Carelog | Carelog (후보) | `#007974` (teal.500) | 정본 (Owner 확정 2026-12-09) | `tokens/brand.carelog-b.light.tokens.json`, `products.md` |

- 서비스명은 세 제품 모두 정식 확정 전이라 "후보"다. 제품 정본에서 확인해야 한다.
- 제품 정본 색 대조: Finance·Carelog 토큰 값은 이 정본에서 옮겼다. 제품 코드의 값과 Drift 대조는 NOT_RUN.

## 8. 보안 계약 (구현 완료 항목과 한계)

- 문맥별 escaping: 텍스트·속성 모두 `& < > " '` 이스케이프 (`escapeHtml`).
- CTA URL: https만 허용(포트는 기본 443만). `javascript:`, `data:`, `http:`, 자격증명, 공백·따옴표·제어문자·비가시 문자 거부. 비가시 문자 범위는 Default_Ignorable 전체 + U+061C + U+FFF9–FFFB이고, 이모지 표시 선택자 U+FE00–FE0F는 단일 선택자만 허용한다. 연속 선택자(2개 이상)와 문자열 맨 앞 또는 공백류(`\s`) 바로 뒤에 오는 선택자는 숨은 데이터 운반 가능성 때문에 거부한다(문장부호나 `/` 뒤의 선택자는 허용). U+E0100–E01EF는 계속 거부한다. 경로의 선택자는 퍼센트 인코딩되고, 호스트의 선택자는 IDNA 매핑으로 지워지며 검사하는 hostname과 출력하는 href가 같다. 허용 호스트 목록 옵션 지원. 호스트 목록 미지정 시 제품 계약에서 받아야 한다.
- 허용 호스트 계약: 실제 발송 호출자는 allowedHosts를 반드시 넘긴다. null(전체 허용)은 시안 build와 테스트 전용이다.
- 제목·preheader: CR/LF·제어문자(U+2028, U+2029 포함) 거부, 길이 상한 (제목 120, preheader 160). notice의 preheader는 본문에서 120자 안에 끝나는 문장까지만 쓴다. 제목·preheader·변수에도 같은 비가시 문자 거부 범위(Default_Ignorable 전체 + U+061C + U+FFF9–FFFB, 선택자 규칙 포함)가 적용된다.
- 필수 변수 누락: `EmailTemplateError`로 명확히 실패. 빈 값을 채우지 않는다.
- 로그: 렌더러는 console을 쓰지 않는다. 테스트가 console 호출 0건을 확인한다.
- 오류 메시지: 필드 이름만 담는다. 인증번호·토큰 값은 넣지 않는다 (테스트 확인).
- 인증번호: 영문자·숫자만 허용, 길이는 `codeLength`와 일치해야 한다. 길이·유효시간을 디자인 작업에서 정하지 않는다. 시안 값은 예시(`482913`, 10분)다.
- 한계: 인증번호·토큰은 발송 메일 본문에 들어간다. 보관·로그 금지는 발송 측(SES·Identity) 계약이다. 렌더러 출력은 저장하지 않는다.

## 9. 클라이언트 호환 전략

- 다크 모드: 기본은 밝은 색을 inline으로 지정. `@media (prefers-color-scheme: dark)`는 `<style>` head에만 두고 `!important`로 덮는다 (Apple Mail 등).
- `color-scheme: light only` 강제는 하지 않는다. 이 결정은 Owner 결정 후보다.
- Outlook: CTA는 mso 조건부 VML `v:roundrect`, 본문 폭은 mso 조건부 table 600px.
- 이미지 차단: minimal과 artSrc가 없는 premium은 외부 이미지 0개. 심벌과 워드마크는 CSS 도형과 텍스트. 이미지가 없어도 완성된 모습이다. premium 그래픽(artSrc)은 차단되면 그래픽 행이 접혀 높이 0이 되고 배경색도 남지 않는다. 인증번호·CTA·문구는 텍스트로 남는다.
- 인증번호는 이미지가 아닌 텍스트다.
- 렌더 측정은 Chromium만 수행했다. Gmail·Outlook·Apple Mail 실수신은 NOT_RUN.

## 10. Owner 결정 후보

1. 다크 모드 강제 여부 (`color-scheme: light only` 강제 안 함이 현재 기본).
2. Dev AI 정식 브랜드 색 (현재 중립 잉크 후보). 파란색 도입 여부.
3. 인증 방식 Q3 (링크형 vs 인증번호형). 현재 두 방식 모두 지원하고, 제품이 method를 고른다.
4. 제품별 정식 서비스명 (세 제품 모두 후보).
5. 링크 호스트 허용 목록 (제품 계약 값).

## 11. SES 담당 인계 (실제 소비 방식 확인, 코드 변경 없음)

읽기만 한 파일: Dev AI 베타 서버 코드의 `server/beta/ses-sender.mjs`, `mail-templates.mjs` (oh-my-ai 작업 브랜치, 수정 안 함).

- 런타임: Node ESM (`"type": "module"`, `engines` Node 22 계열). 이 렌더러도 ESM, 내장 모듈만 쓴다.
- 현재 발송 함수: `createSesSender({ client, SendEmailCommand, fromAddress, fromDisplayName, configurationSet, replyTo, inviteBaseUrl, serviceName, supportContact, tag })` → `sendInvite({ to, token, expiresAt })`.
- 템플릿 소비: `renderInviteMail({ inviteUrl, expiresHours, serviceName, supportContact })` → `{ subject, text }`. 발송 입력은 `Content.Simple.Subject`와 `Content.Simple.Body.Text`만 쓴다.
- text/plain만 보낸다. HTML 파트는 아직 없다.
- HTML 추가 가능 여부: SESv2 `SendEmail`의 `Simple` 형식은 `Body.Html`과 `Body.Text`를 함께 받을 수 있으므로, HTML 파트는 `Simple`에 `Body.Html`을 추가하는 방식으로 Raw 전환 없이 붙일 수 있다. 실제 SES 호출로 확인하지 않았으므로 NOT_RUN.
- SES API 형태: 현재 `SendEmailCommand` + `Simple`. `Raw`는 쓰지 않는다.
- 이번 작업에서 SES 코드는 바꾸지 않았다. 기존 Plain Text 발송 경로는 그대로다.
- 인계 항목: (a) 렌더러 호출 시그니처 `renderEmail({ product:"devai", type:"beta-invite", locale, vars })`, (b) 베타 초대 vars는 현재 발송 함수와 같은 값(`inviteUrl`, `expiresHours`, `supportContact`) 사용, (c) `renderEmail`의 `text`를 `Body.Text`로, `html`을 `Body.Html`로 넘기는 것은 Owner 디자인 승인 후 SES 담당이 결정.
- 발송 전 확인: 인증번호·토큰이 로그에 남지 않는지, 발송 실패 시 재시도 정책.

## 12. NOT_RUN

- Gmail·Outlook(Windows Word 엔진)·Apple Mail 실수신 호환성: NOT_RUN (실제 계정과 발송 없음)
- 실제 SES 발송·수신·Bounce 처리: NOT_RUN (발송 금지 범위)
- 제품 코드 색 Drift 대조: NOT_RUN
- 320·375·390·430·1280 외 기기, 실제 Dark 기기: NOT_RUN (Chromium emulation만)

## 13. Premium 시안 (개선 라운드)

> 상태: 시각 디자인 승인(Owner, 2026-12-22). 발송 승인은 아님. 실제 수신 확인 NOT_RUN. 아래 "Visual Slot" 항목은 그래픽 라운드에서 제거되었다(이력으로만 남김).

### 13-A. Premium 그래픽 라운드 (현재 구현)

- 공통 레이아웃 1개: 카드 맨 위 그래픽(1200×560 PNG를 600×280으로 표시, 카드 가장자리까지) → 서비스명 행(심벌 20px + 이름 14px/600) → 제목 30/40 700 자간 -0.8 → 본문 16/26 → 인증번호 면 → CTA 54px → 안내 구분선 텍스트 → 카드 밖 푸터. 모바일은 제목 24/32, 코드 34/42 자간 5px, CTA 전폭.
- 그래픽 전달: `options.artSrc`(premium 전용). 허용 값은 `cid:<이름>`(영숫자·._- 1~64자) 또는 허용 호스트의 https URL뿐이다. data:·http:·javascript:·상대경로·공백·따옴표는 `EmailTemplateError`. minimal에 artSrc를 주면 거부한다.
- artSrc가 없으면 그래픽 행을 만들지 않는다. 메일은 텍스트만으로 완결된다(테스트 확인).
- security-alert·notice는 그래픽 유형이 아니므로 artSrc를 검증한 뒤 무시한다(단순한 쪽 선택).
- 그래픽 행 `<img width="600" height="280" alt="">`, 셀 `bgcolor`는 제품별 단색 후보(`brands.mjs`의 `art.bgcolor`).
- 발송 후보(`out/premium/`)는 `cid:<product>-<type>`를 쓴다. 브라우저 미리보기(`out/premium-preview/`)만 build 단계에서 상대경로 PNG로 바꾼다. 렌더러는 치환하지 않는다.
- 그래픽 후보 자산: `art/<product>-<type>.svg` 9개 → `art/build-art.mjs`로 PNG 9개(1200×560, 팔레트 128색, 각 150KB 이하). SVG에는 글자·인증번호·로고 이름이 없고 외부 리소스가 없다.
- 후보 색(교체 가능, 정식 브랜드 확정 아님): Dev AI premium 버튼·심벌은 현재 제품 CSS의 green `#216247`(흰 글자 7.23:1), dark `#6fc596`(글자 `#0b1f17` 8.26:1). Dev AI 그래픽은 녹색 잉크 계열, 포인트는 lime `#e0f4a5` 한 곳. Finance·Carelog는 토큰 정본 색을 그대로 쓴다. 그래픽 배경색은 별도 `art` 후보다.
- 로고: 현재 CSS 심벌(둥근 사각 + 점)을 유지하는 후보다. 제품별 심벌 PNG는 만들지 않았다.
- 버린 대안: (1) 색 띠·원형 글리프 Visual Slot 유지 — Owner 불승인 사유. (2) 제품별 HTML 복제 — 공통 렌더러 원칙 위배. (3) data: URI 인라인 이미지 — 허용 목록 밖이고 많은 클라이언트가 막는다. (4) SVG 직접 삽입 — 이메일 클라이언트가 제거한다. (5) 그래픽 안에 글자 넣기 — 차단 시 정보가 사라지고 번역·교체가 어렵다.
- 미확인(NOT_RUN): SES에서 cid 첨부 방식으로 발송할 수 있는지는 발송 담당이 확인한다. Gmail·Outlook·Apple Mail 실수신은 NOT_RUN.

### 13-B. Visual Slot 이력 (제거됨)

- 적용 방식: `renderEmail({ ..., options: { variant: "premium" } })`. 기본값은 `minimal`이며 minimal 출력은 바이트 동일하게 유지한다.
- 같은 공통 렌더러와 제품 프로필을 쓴다. 제품 차이는 `brands.mjs`의 색 값뿐이다. 문구(content.mjs)는 그대로이고, 유형명 kicker 라벨만 추가했다.
- Visual Slot (2차 다듬기): 본문 위에 유형명 kicker(브랜드 진한 색)를 두고, 그 아래 높이 약 76px의 브랜드 면을 둔다. 면 왼쪽에 흰 원형 오브젝트와 유형 글리프(✓ ✦ ✉ ! ●), 오른쪽에 옅은 겹침 원 2개를 둔다. 면 배경은 `bgcolor` 단색(strong)이 기준이고, 그라디언트(strong→deep)는 `background-image`로만 덧입힌다. Premium에서는 카드 상단 4px 띠를 없앤다(Slot과 중복). 글리프는 `aria-hidden`이고, 같은 의미는 바깥 kicker 텍스트가 전달한다. 색 면이 차단돼도 kicker 텍스트와 글리프 색이 남는다.
- 선택 이유(대안 A 상징 타일형 vs B 브랜드 색 면 + 오브젝트형, Finance 인증 기준 실제 렌더 비교):
  - 선택: B. 색 면이 첫인상을 만들고 흰 오브젝트가 유형을 한눈에 알린다. Toss식 큰 오브젝트와 Apple식 절제를 함께 얻는다.
  - 버린 것: A는 앱 아이콘 카드처럼 보여 SaaS 평범함이 남는다. B의 비용은 색 면이 커서 Dev AI 중립 잉크 면이 무겁게 보일 수 있다는 점이다.
  - 방어: 인증번호·CTA는 Visual Slot과 독립된 셀이다. 면 안에 흰 글자를 두면 배경 차단 시 사라지므로(실측 발견), 텍스트는 면 밖에 둔다.
- 호환: Outlook mso는 Slot을 같은 표 셀의 평면 블록으로 두고 둥근 모서리는 무시된다. 이미지는 0개다.
- 최종 시각 승인은 Owner 몫이다. 이 절은 기술 측정과 선택 근거일 뿐 디자인 승인이 아니다.
- 2차 다듬기 전/후 (Finance·Carelog, w375 Light ko): 면 높이 120px → 76px, 인증번호 박스 위쪽 426px → 372px (Owner 기준 600px 이내는 1차에서도 이미 충족). 제목 줄바꿈은 "오신 / 것을 환영해요"(끝 묶음 깨짐) → "홍길동님, Finance에 / 오신 것을 환영해요"(끝 3어절 묶음 유지). 320·375·390에서 묶음 한 줄 확인.
- 브랜드 로고(둥근 사각 + 점)는 후보 자리표시다. 확정 로고가 없어 바꾸지 않았다. 로고 확정은 Owner 결정이다.

## 14. 유형별 표현 강도 (2026-12-22 방향 승인 후 정리)

- 결정: 승인된 Premium 구조(그래픽 행 → 헤더 → 제목 → 인증번호 면)는 유지한다. 이 절은 "정보 우선"이 지켜지는지 실측으로 확인한 기록이다.
- 원칙: 인증·보안·일반 알림은 정보 전달이 먼저다. 환영·초대는 브랜드 표현을 강하게 쓸 수 있다.
- 현재 구현 근거: `render.mjs` `ART_TYPES = ["verify","welcome","beta-invite"]`. premium에서만 그래픽 행을 헤더 앞(맨 위)에 넣는다(render.mjs:426 부근). security-alert·notice는 artSrc를 검증한 뒤 무시한다.

### 14.1 verify 첫 화면 실측 (인증번호 면이 스크롤 없이 보이는가)
- 측정: `out/premium-preview/<제품>/verify-code-ko.html`, Chromium, 뷰포트 높이 667px(스크롤 없음 기준). 그래픽 원본은 실제 PNG를 data URI로 넣어 로드했다(imgLoaded=true 확인).
- 값은 CSS px, 면 기준 top/bottom.

| 제품 | 폭 | 그래픽 행 top–bottom | 인증번호 면 top–bottom | 인증번호 글자 top–bottom | 667px 안에 보임 |
|---|---|---|---|---|---|
| Dev AI | 320 | 24–162 | 350–474 | 404–446 | 예 |
| Dev AI | 375 | 24–188 | 376–500 | 430–472 | 예 |
| Finance | 320 | 24–162 | 350–474 | 404–446 | 예 |
| Finance | 375 | 24–188 | 376–500 | 430–472 | 예 |
| Carelog | 320 | 24–162 | 350–474 | 404–446 | 예 |
| Carelog | 375 | 24–188 | 376–500 | 430–472 | 예 |

- 판단: 그래픽이 맨 위에 있어 첫 시선은 그래픽에 간다. 그러나 인증번호 글자가 667px 안(320에서 446px, 375에서 472px 끝)에 들어와 스크롤 없이 보인다. 따라서 **구조 변경 불필요, 유지**. 후속 후보로 올리지 않는다.
- 한계: 실제 메일 앱의 상단 바·주소창을 뺀 높이가 아니며, 실기기 확인은 NOT_RUN이다. 실제 기기 높이가 더 작으면 인증번호가 밀릴 수 있다(후속 확인 항목).
- 이미지 차단 시(같은 측정, 이미지 요청 차단): 수정 전에는 그래픽 행이 138px(320)·164px(375)를 차지했고 단색 bgcolor가 남았다(height 속성이 공간을 잡았다). 수정 후에는 배경색과 고정 높이를 뺐으므로 행이 접힌다(Chromium 측정: 375폭 164→0px, 600폭 269→0px). 인증번호 면은 위로 올라온다.

### 14.2 유형별 표

| 유형 | 분류 | 그래픽 허용(현재) | 첫 시선(현재, premium) | 그래픽이 하면 안 되는 일 | 판단 |
|---|---|---|---|---|---|
| verify (인증) | 정보 우선 | 허용 (600×280 행) | 그래픽 → 헤더 → 인증번호 면 | 인증번호 대신 시선을 끌기, 번호를 그림에 넣기 | 유지. 14.1 실측으로 인증번호가 첫 화면 안에 보인다. |
| security-alert (보안) | 정보 우선 | 없음(artSrc 무시) | 헤더 → 제목 → 본문 | 경고 문구 앞에 장식 배치 | 일치 |
| welcome (환영) | 브랜드 강화 | 허용 | 그래픽 → 헤더 → 제목 | 법적 문구·서비스 약속을 그림에 넣기 | 일치 |
| beta-invite (초대) | 브랜드 강화 | 허용 | 그래픽 → 헤더 → 제목 | 베타 조건·기능 약속을 그림에 넣기 | 일치. "지원하지 않는 기능"을 그림이 암시하지 않는지는 사람 확인 필요. |
| notice (일반 알림) | 정보 우선 | 없음(artSrc 무시) | 헤더 → 제목 → 본문 | 장식 그래픽 추가 | 일치 |

### 14.3 본문 구조 (content.mjs 확인)
- security-alert: 시간(eventTime), 기기(deviceName), 위치(locationText, 선택), 연결 URL(actionUrl, 선택). 본문은 "본인이 아니라면 비밀번호를 바꾸고 로그인한 기기를 확인해 주세요."
- notice: 제목(title), 본문(body), CTA(ctaLabel·ctaUrl, 선택). 본문 안내 "본인이 요청하지 않았다면 이 메일을 무시해 주세요."는 notice 함수에 따라 유형별 문구가 있다.

## 15. 그래픽 기준

- 근거: `art/*.svg` 9개(소스 값)와 PNG 9개를 직접 열어 봤다. 색 수는 `identify`로 셌다.
- `<text>` 요소 확인(grep, 2026-12-22): `art/*.svg` 9개 모두 0개. 그래픽 안에 글자가 없다는 뜻이다(재질·장식 요소만).

### 15.1 공통 기준
- 구도: 장면 중앙에 피사체 1개(카드 묶음·문서·봉투). 캔버스 1200×560, 메일에는 600×280으로 표시(높이 속성 280).
- 배경: 좌상→우하 대각선 2색 선형 그라디언트(x1 0,y1 0 → x2 1,y2 1). 두 색 명도 차는 작다.
- 재질(반사·표면): 피사체 면은 그라디언트(예: 흰 카드 #fff→#f4f8ff, Dev AI 앞면 #f6f6f1→#dce3dc)와 상단 하이라이트 띠(Dev AI: 흰색 .9→0 그라디언트 120px 영역, opacity .55). Finance는 방패 안쪽 흰 선(opacity .18), Carelog는 물결 위 흰 선(opacity .5). 반사 표현은 이 셋뿐이다.
- 그림자: 2겹 `feDropShadow`. 큰 그림자 dy 26~30, stdDeviation 22~26, 불투명도 .28~.5. 접촉 그림자 dy 7~8, stdDeviation 5~6.
- 색 수: PNG8 축소 후 80~106색(9개 파일, `identify -format %[colors]`).
- 나쁜 예(금지): (1) 그림 안 글자·숫자(번역·교체가 어렵고 차단 시 정보가 사라진다). (2) 인증번호를 흉내 낸 숫자 그래픽. (3) 강한 원색 그라디언트가 배경 전체를 덮는 것(글자 대비가 떨어진다). (4) 그림자가 가장자리에서 잘리는 것. (5) 그림 밖으로 피사체가 넘치는 것.

### 15.2 제품별 Art Direction (공통 기준과 분리)
- Dev AI: 짙은 녹색 배경(#162e25→#1f4034), 카드 3장(뒤 2장 짙은 녹색 #2c5443·#3a6654 계열, 앞 1장 흰색), 포인트 라임 #e0f4a5 1곳. 어두운 면.
- Finance: 연한 파랑 배경(#e9f1ff→#d3e3ff), 파란 문서와 방패(#3f86f0→#174fb0). 밝은 면.
- Carelog: 민트 배경(#e3f4f1→#f6f1e7), 물결 띠(#a9dcd3→#d7ece6), 포인트 청록 #007974. 밝은 면.

### 15.3 피사체 여백 (SVG 좌표 계산)
- Carelog verify: 그룹 translate(5,-5) 적용. 피사체 최소 x 150+5=155, 최대 x 1040+5=1045(우측 카드), 최소 y 110-5=105, 최대 y 450-5=445(자물쇠 원 r70, cy 380). 여백: 좌 155, 우 155, 위 105, 아래 115(캔버스 1200×560 기준 px). 물결 띠는 배경 장식으로 제외.
- Dev AI·Finance verify: 회전 행렬(matrix·rotate)이 들어가 이번에 bbox를 계산하지 않았다. NOT_RUN. 자동 trim은 그라디언트 배경 때문에 믿을 수 없다(예: devai-verify는 y 62~560으로 잡힘).

### 15.4 기준별 확인 방식
- 파일 크기, 색 수, `<text>` 없음: 자동 확인 가능(`ls`, `identify`, grep).
- 그라디언트·그림자 값 존재: 자동 확인 가능(SVG 소스 grep).
- 여백, 재질의 인상, 제품 간 톤 차이, 나쁜 예 판단: 사람 판단.

## 16. 검증 계획

### 16.1 이미지 용량
- PNG 9개 실제 바이트(KiB = 바이트/1024).

| 파일 | 바이트 | KiB |
|---|---|---|
| art/carelog-beta-invite.png | 145403 | 142.0 |
| art/carelog-verify.png | 149143 | 145.6 |
| art/carelog-welcome.png | 141810 | 138.5 |
| art/devai-beta-invite.png | 106647 | 104.1 |
| art/devai-verify.png | 107533 | 105.0 |
| art/devai-welcome.png | 97931 | 95.6 |
| art/finance-beta-invite.png | 124734 | 121.8 |
| art/finance-verify.png | 135261 | 132.1 |
| art/finance-welcome.png | 138694 | 135.5 |
| 합계 | 1147156 | 1120.3 |

- 기준 권장 1개: **그래픽 파일 1개 150KB 이하**(150,000바이트 기준 모든 파일 통과, 최대 149,143바이트). `art/build-art.mjs` 주석의 "200KB 이하"는 옛 기준이므로 맞춘다(정정 필요, 후속 작업).

### 16.2 메일 총량
- 측정: `out/premium/<제품>/`의 HTML 36개 합 301,112바이트(평균 약 8.4KB, 최대 9,450바이트). txt 36개 합 11,907바이트.
- 메일 1통 추정 = HTML + 그래픽 PNG × 1.37(base64 전송 가정). 발송 전 실제 MIME 크기는 NOT_RUN.
- 제품별 ko 대표 메일(추정):

| 제품·유형 | HTML | PNG | 추정 합계 |
|---|---|---|---|
| Carelog verify-code | 8,528 | 149,143 | 약 212,854 (약 208KB) |
| Carelog beta-invite | 8,817 | 145,403 | 약 208,019 |
| Carelog welcome | 7,585 | 141,810 | 약 201,865 |
| Finance verify-code | 8,528 | 135,261 | 약 193,836 |
| Finance welcome | 7,585 | 138,694 | 약 197,596 |
| Finance beta-invite | 8,817 | 124,734 | 약 179,703 |
| Dev AI verify-code | 8,522 | 107,533 | 약 155,842 |
| Dev AI beta-invite | 8,812 | 106,647 | 약 154,918 |
| Dev AI welcome | 7,578 | 97,931 | 약 141,743 |

- Gmail 본문 잘림 기준(HTML 약 102KB): 일반적으로 알려진 값이며 원문은 확인하지 못했다. 이번 HTML은 최대 9.5KB라 잘림 기준을 넘지 않는다. 이미지가 base64로 HTML 안에 들어가는 경우만 문제다(현재는 cid 첨부 방식).
- 주의: 150KB 기준은 파일 1개, 메일 총량은 이미지 포함 약 140~213KB. 두 숫자는 다른 것이다. 총량은 Carelog에서 200KB를 넘으므로 발송 전 실측이 필요하다(NOT_RUN).

### 16.3 이미지 차단 시 인증번호·CTA
- 측정: 3제품 verify-code-ko, 375·320, 이미지 요청을 차단(data URI 없음, imgLoaded=false).
- 결과: 인증번호 글자 위치는 이미지 로드 여부와 같았다(Dev AI 375 기준 430–472). 그래픽 행은 공간을 유지한다.
- verify-code 유형에는 버튼(CTA)이 없다. CTA가 있는 verify-link·welcome·beta-invite의 차단 확인은 NOT_RUN(이번 라운드에서 생략).
- 자동 테스트 근거: `artSrc가 있으면 그래픽 한 개이고 alt가 비어 있으며 인증번호·CTA는 텍스트로 남는다`.
- 캡처 파일은 저장소에 넣지 않았다(결과만 기록).

### 16.4 HTML과 Plain Text 대조
- 방법: 임시 스크립트(커밋하지 않음)로 premium 36쌍을 비교했다. 텍스트 줄을 글자·숫자만 남기고 HTML 텍스트에서 찾았다.
- 결과: 36쌍 전부 열었다. 링크가 없는 줄(인증번호·유효시간 등)은 전부 HTML 텍스트에 있었다. 링크 줄 30개는 HTML 텍스트가 아니라 `href`에 있어서 따로 확인했다: 36쌍 전부에서 txt의 URL이 HTML에 그대로 있다(36/36).
- 문의처는 제품 공통 푸터(support 주소)로, 36쌍 모두 같은 문구가 양쪽에 있는지 자동 테스트 `교차 출력` 케이스가 담당한다(수동 개수 확인은 이번에 하지 않았다).

### 16.5 실제 클라이언트 매트릭스

| 클라이언트 | 담당 | 합격 기준 | 상태 |
|---|---|---|---|
| Gmail web | 기존 발송 담당 | 그래픽·인증번호·CTA 표시 | NOT_RUN |
| Gmail Android | 기존 발송 담당 | 동일 | NOT_RUN |
| Gmail iOS | 기존 발송 담당 | 동일 | NOT_RUN |
| Outlook Windows | 기존 발송 담당 | 동일(VML 버튼 포함) | NOT_RUN |
| Outlook web | 기존 발송 담당 | 동일 | NOT_RUN |
| Apple Mail macOS | 기존 발송 담당 | 동일 | NOT_RUN |
| Apple Mail iOS | 기존 발송 담당 | 동일 | NOT_RUN |
| 네이버 메일 | 기존 발송 담당 | 동일 | NOT_RUN |

- SES 발송은 기존 발송 담당만 한다. 이 문서는 발송을 요청하지 않는다.

## 발송 전 제품 계약 연결표 (2026-12-22)

기준: platform-services `dff1317`, oh-my-ai `16b3d3d`, oh-my-ai-fe `1dece25`(origin/dev, 읽기 전용). 예시 값(10분, 72시간 등)은 디자인 예시이며 계약이 아니다. 값은 발송 코드가 렌더러 입력으로 넘긴다.

| 항목 | 제품 계약 (확인된 값) | 출처 | 상태 |
| --- | --- | --- | --- |
| Dev AI 인증번호 | 숫자 6자리 | DevAiEmailVerificationService.java | 확인됨 |
| Dev AI 유효시간 | 15분(FE 기록 DEV 값) | oh-my-ai-fe devai-auth.ts | 배포 값 UNKNOWN |
| Dev AI 시도·재발송 | 5회, 60초(화면 안내) | devai-auth.ts | 확인됨(DEV) |
| Dev AI 인증번호 메일 | 영문 고정, 언어 입력 없음, 문의처 입력 없음, 링크 없음 | SesVerificationCodeSender.java | 확인됨 |
| 베타 초대 유효시간 | 72시간, 1회용 | invite-token.mjs, mail-templates.mjs | 확인됨 |
| 베타 초대 URL | https 기준 URL + `#t=` + 43자 토큰, 경로 `/invite` | mail-templates.mjs | 확인됨(허용 호스트 목록은 코드에 없음, 렌더러 `allowedHosts`로 제품이 넘긴다) |
| 베타 초대 문구 | 한국어 합니다체 고정(시안은 해요체) | mail-templates.mjs | 문구 차이, 제품 확인 필요 |
| 환영 메일 "지금 바로 시작해 보세요" | Dev AI는 인증 뒤 운영자 권한 부여가 필요 | EmailVerificationPage.tsx | 제품 담당이 문구 확인 |
| 보안 안내("신청하지 않았다면 무시") | Dev AI 실제 발송 문구에는 없다. 본문은 코드와 유효시간 두 문장뿐이다(origin/dev SesVerificationCodeSender.java). 베타 초대에는 "신청하지 않으셨다면 이 메일을 무시해 주세요."가 있다. | SesVerificationCodeSender.java, mail-templates.mjs | 문구 추가 여부는 제품 담당 결정 |
| 인증 링크·보안 알림·일정 안내 | 대응 발송 코드 없음 | — | 계약 없음 |
| 가입 미완료 안내 | 훅은 있으나 발송하지 않음, 시안 유형 밖 | — | 기록만 |
| Finance·Carelog | 메일 코드 없음(Plain Text만 시안) | — | 담당 UNKNOWN |
| 발신 주소·표시 이름·Reply-To | 발송 측 입력 | — | UNKNOWN |
| 이미지 제공 방식 | 현재 발송 입력에 HTML·첨부 없음(cid 방식 미정) | — | 미정 |

- 시각 승인(Owner 2026-12-22)은 시각 디자인 승인이다. 발송, 인증 정책, 운영 활성화 승인이 아니다.
- 실제 메일 앱 검증: NOT_RUN(발송 작업에서 추적).
- 담당: 인증 정책 Identity, 발송 Notification, 베타 발송(도메인 포함)은 별도 작업.
