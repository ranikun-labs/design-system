# 제품 인계: Dev AI · Finance · Carelog 디자인 적용 후보 (2026-12-22)

> 상태: 설계 방향만 승인됐다. 제품 코드는 바뀌지 않았다. 이 문서는 제품 Writer가 적용 전에 확인하고 판단할 근거를 모은 인계 문서다.
> 제품 파일 경로·줄 번호는 아래 확인 SHA의 `origin/dev` 기준이다(읽기 전용 `git show`/`git grep`으로 확인).
> 시안(`mockups-v2/`)의 문구는 제품 원문과 다르다. 이 문서는 제품 원문 기준으로 제안하고, 시안 문구를 제품 문구처럼 쓰지 않는다.

## 0. 상태 구분표

| 단계 | Dev AI | Finance | Carelog |
|---|---|---|---|
| 설계 방향 승인 | 승인 (Owner, 2026-12-22) | 승인 (Owner, 2026-12-22) | 승인 (Owner, 2026-12-22) |
| 코드 병합 | 없음 | 없음 | 없음 |
| 패키지 게시 | 해당 없음 (react-ui 미사용, package.json에 없음) | react-ui 0.3.0 미게시 (별도 Gate). 현재 0.1.0 사용 | react-ui 0.3.0 미게시 (별도 Gate). 현재 0.1.0 사용 |
| 제품 적용 | 미적용 | 미적용 | 미적용 (적용 조건 충족 전 금지) |
| 실제 검증 | NOT_RUN | NOT_RUN | NOT_RUN |
| 확인 커밋 (origin/dev) | 6d7fce4d885ea3f1d9b41073d1759f09c582962b | 0a731f87f5fc60d13a14b795cf047e246e6358bc | 26765da9f045380a0985e990ff7b3d7cf255fb36 |

- 설계 방향 승인은 디자인 방향만 뜻한다. 문구·법적 고지·인증 계약·BM 승인과 다르다.

## 1. Dev AI

### 1.1 대상 화면과 파일 (oh-my-ai-fe origin/dev)
- 랜딩: `src/pages/beta/BetaLandingPage.tsx` (히어로 68~92행, 예시 그림 95행, 예시 카드 108~122행, 진입 카드 124~146행).
- 연결 안내: `src/pages/beta/ConnectPage.tsx` (상태 36~37행, 제목 40~42행, 안내 43~49행, 연결 방법 52~73행, 주소 복사 버튼 85~87행).
- 스타일: `src/styles/beta-landing.css` (`--beta-touch-min: 44px` 25행, `body` keep-all 55행, `.beta-btn` 121행, `min-height` 125행, `.beta-hero h1` 284행, 720px 이하 40px 431~438행).
- 시안: `mockups-v2/dev-ai-landing.html`. 주의: 시안 히어로 문구("AI를 더 쉽게. 더 깊게.")는 제품 원문("AI와 일하는 방법을, 더 명확하게.", BetaLandingPage.tsx:68, BetaLandingPage.test.tsx:50)과 다르다. 제품 원문 기준으로 판단한다.

### 1.2 이미 충족 (제안에서 뺌)
| 항목 | 현재 상태 (파일:줄) |
|---|---|
| 줄바꿈 keep-all | `body`에 `word-break: keep-all` (beta-landing.css:55). 히어로 h1도 상속 |
| 720px 이하 히어로 제목 축소 | 40px (beta-landing.css:431~438) |
| 신청 상태 문구가 CTA와 분리 | 상태 줄은 CTA 뒤 별도 `<p>` (BetaLandingPage.tsx:89~92) |
| 예시 그림의 비실제 표시 | "예시 그림 · 실제 AI 응답 아님" (BetaLandingPage.tsx:95) |
| 모바일 카드 세로 배치 | `.beta-hero`, `.beta-ways` 1열 (beta-landing.css:431~432) |

### 1.3 스타일 제안
| # | 현재 값 (파일:줄) | 제안 값 | 이유 | 근거 |
|---|---|---|---|---|
| D1 | `.beta-btn` `min-height: var(--beta-touch-min)` = 44px (beta-landing.css:125, 25행) | 48px (주 CTA, `.beta-btn-primary`에만 적용 권장) | 터치 여유를 48px로 올린다. 주 행동 버튼이 보조 버튼보다 커야 한다 | RESULTS R4의 "CTA 최소 48px" 후보 (mockups-v2/RESULTS.md:138). 시안 근거만 있고 실기기 측정은 NOT_RUN |

- 제안 1개. 수치 채우기 위한 추가 제안 없음.

### 1.4 Content Design 제안 (문구·정보 순서)
- 제안 없음. 이유: 원문 문구는 가입·연결 계약 문구(상태 표현 "지금 사용 가능"·"준비 중", 가입·연결 안내)라 바꾸면 계약 범위에 닿는다. 시안 근거가 제품 원문과 맞지 않는다.

### 1.5 /connect (ConnectPage.tsx)
- 스타일 제안: 제안 없음. 이유: 시안에 /connect 화면 근거가 없다(`dev-ai-landing.html`은 랜딩만 다룬다). 연결 화면의 상태 설명은 "실제 연결 상태 API 없음" 계약에 맞춘 문구다.
- 문구 제안: 제안 없음. 이유: 인증 계약, 지원 환경 표("Claude 웹·Claude Code 문서상 가능, 미검증", "Codex 확인 안 됨") 는 실제 검증 전 바꾸면 안 된다. Codex 지원을 단정하는 문구는 실제 실행 전 쓰지 않는다.

### 1.6 바꾸지 않는 것
- 가입·로그인·연결 계약 문구와 흐름, CTA 라벨("무료 베타 신청", "베타 신청 안내"), 지원 환경 표.
- BM, 지원하지 않는 기능 홍보(V0.1 기능 4개는 "출시 예정" 표시 유지).
- 베타 일정에 영향 주는 변경은 적용하지 않는다.

### 1.7 적용 전 조건
- 제품 적용 승인(Dev AI 제품 담당, 별도). 확인 NOT_RUN.
- 베타 일정 영향 여부: UNKNOWN.

### 1.8 제품 Writer 작업 순서
1. `origin/dev` 최신화, 적용 승인 확인.
2. D1 한 곳만 변경(`.beta-btn-primary` 높이).
3. 테스트(BetaLandingPage.test.tsx 포함)와 전후 캡처.

### 1.9 전후 확인 방법
- 320·390·1440, light·dark, ko·en. 가로 넘침 0. 주 CTA 높이 48px. 제품 문구 diff 0.

### 1.10 제품 담당이 결정할 것
- D1 적용 여부. 추천: 적용. 이유: 주 행동 터치 여유 확보. 버리는 것: 보조 버튼과 높이 동일성(시각 통일).

### 1.11 수락 상태
- UNKNOWN.

## 2. Finance

### 2.1 대상 화면과 파일 (finance-harness-fe origin/dev)
- 검토 홈(`/app`, 로그인 후 첫 화면): `src/pages/HomePage.tsx` (제목 300행, 설명 303행, 질문 입력 317~328행, 예시 목록 336~349행, 최근 기록 355행~).
- 공개 첫 화면(`/`): `src/pages/public/PublicHomePage.tsx`. 시안(`finance-home.html`)의 제목은 검토 홈이므로 이 절은 `HomePage.tsx`를 기준으로 한다. 공개 홈은 이번 제안 범위에 넣지 않았다.
- 문구·법적 고지: `src/i18n/messages/ko.ts` (`app.home.hero.heading` 144행, `submit` 155행, 면책 문장 167행).
- 시안: `mockups-v2/finance-home.html`. 주의: 시안 제목("지금 판단하려는 것을 검토해 보세요")과 CTA("검토 시작 →")는 제품 원문("어떤 판단을 검토할까요?", "예시 검토 시작")과 다르다. 제품 원문 기준으로 판단한다.

### 2.2 이미 충족 (제안에서 뺌)
| 항목 | 현재 상태 (파일:줄) |
|---|---|
| 제목 크기 24/32 (모든 폭) | `type-page-title` = 24px / 32px (globals.css:232~235), HomePage.tsx:300. 시안의 Before 30px는 제품에 없다 |
| 제목·설명 줄바꿈 | `wrap-anywhere break-keep` (HomePage.tsx:300), `break-keep` (303행) |
| CTA 48px | 기본 버튼 `h-12` = 48px (src/components/ui/button.tsx 기본 size, 주석 "기본 컨트롤 높이 48") |
| 예시 질문 항목 최소 높이 | `min-h-14` (HomePage.tsx:344) = 56px, 세로 나열 `ul` |
| 면책 문구 존재 | ko.ts:167 "검토는 매수·매도 추천이나 수익률 예측을 제공하지 않습니다..." |

### 2.3 스타일 제안
- 제안 없음. 이유: 시안의 주요 제안(제목 축소, CTA 48px, 예시 세로 나열, 긴 식별자 줄바꿈)이 이미 제품에 적용돼 있다. 근거 없는 추가 제안을 만들지 않는다.
- 보류(DEFERRED → 해당 없음으로 정정): 시안의 "좁은 화면 22/30"은 제품 토큰에 좁은 화면 변형이 없다. 제품은 전 폭 24/32이므로 바꿀 대상이 없다. 제품 토큰 변경을 원하면 별도 Owner 결정.

### 2.4 Content Design 제안 (문구·정보 순서)
- 제안 없음. 이유: 시안 문구는 제품 원문이 아니다. 제품 원문의 면책 문장과 "확인하지 못한 내용은 모르는 것으로 남깁니다"는 법적 고지 성격이라 바꾸지 않는다. 시안이 쓴 "사겠다/팔겠다는 답을 드리지 않습니다"는 제품 원문에 없으므로 제품 문구로 옮기지 않는다.

### 2.5 바꾸지 않는 것
- 면책 문장 전부(ko.ts:167 포함), 매수·매도 관련 표현, 질문 입력 동작, 기록 데이터 구조, API, 인증 계약.
- 가상 금액·기록 예시는 시안용이다. 실제 사용자 금융정보를 넣지 않는다.

### 2.6 적용 전 조건
- 제품 적용 승인(Finance 제품 담당, 별도). 법적 문구 검토자 확인: UNKNOWN.

### 2.7 제품 Writer 작업 순서
- 제안이 없으므로 적용 작업 없음. 제품 담당이 시안 채택을 결정하면 그때 범위를 다시 잡는다.

### 2.8 전후 확인 방법
- 적용 없음. 적용 시: 320·375·390·1440, light·dark, ko·en, 면책 문구 diff 0.

### 2.9 제품 담당이 결정할 것
- 공개 첫 화면(`PublicHomePage.tsx`)에도 같은 디자인 방향을 적용할지 여부(추천: 별도 Gate로 분리, 이유: 공개 화면은 문구·SEO 영향이 커서 별도 검토가 필요).

### 2.10 수락 상태
- UNKNOWN.

## 3. Carelog

### 3.1 대상 화면과 파일 (carelog-fe origin/dev, 26765da9)
- 일정 화면 빈 상태: `src/pages/SchedulePage.tsx` 464행(고객 0명, `EmptyState`), CTA `data-schedule-first-customer-cta` 471~474행. 481행(일정 0건, `EmptyState`), CTA 488행.
- 원 적용안: `content/design/carelog-schedule-empty-state-plan.md` (이 절은 중복해 쓰지 않고 링크만 둔다).
- 현재 react-ui 0.1.0: `src/components/ui/card.tsx`가 Card를 재내보내고, `src/styles/globals.css`가 `source.css`를 import한다.

### 3.2 제안 (최대 2개)
| # | 현재 (파일:줄) | 제안 | 이유 | 근거 |
|---|---|---|---|---|
| C1 | 고객 0명 빈 상태 CTA가 `Link` (SchedulePage.tsx:471~474) | 링크 유지(변경 없음), 빈 상태 디자인 교체는 react-ui 0.3.0 게시 뒤 | e2e가 `href`를 검사한다 (`e2e/customer-lifecycle.spec.ts:214~219`, 확인함) | 원 적용안 §4·§5 |
| C2 | 로컬 `EmptyState` (`src/components/common/EmptyState.tsx`) | 0.3.0 `StateView`로 교체. 링크 지원 전에는 로컬 유지 | StateView 액션은 현재 `{label, onClick}`만 (0.3.0 후보, 게시 Gate) | 원 적용안 §1·§5 |

### 3.3 이미 충족 / 제외
- 이미 충족: CTA 링크 유지, i18n 키 유지(`schedule.emptyCustomersTitle` 등).
- 제외: 문구 변경, 토큰 변경, 환자 정보 표시(빈 목록 상태만 본다).

### 3.4 적용 전 조건
- 원 적용안 §5의 조건 1~3 충족: react-ui 0.3.0 게시(별도 Gate), StateView 링크 지원, Carelog 제품 승인.

### 3.5 전후 확인 방법
- 원 적용안 §6 그대로. 실행은 NOT_RUN.

### 3.6 제품 담당이 결정할 것
- 적용 시점: 추천 0.3.0 게시 뒤 한 번에. 이유: 의존성 변경 1회. 버리는 것: 단계별 피드백.

### 3.7 수락 상태
- UNKNOWN.

## 4. 공통 NOT_RUN
- 실제 기기, 실제 폰트 렌더, 스크린리더, 제품 빌드·테스트 실행은 이번 작업에서 하지 않았다.
- 제품 적용 결정, 법적 문구 검토자, 베타 일정 영향은 UNKNOWN.
