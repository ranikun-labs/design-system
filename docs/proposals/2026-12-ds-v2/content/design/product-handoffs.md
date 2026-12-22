# 제품 인계: Dev AI · Finance · Carelog 디자인 적용 후보 (2026-12-22)

> 상태: 설계 방향만 승인됐다. 제품 코드는 아직 바뀌지 않았다. 이 문서는 제품 담당 Writer가 바로 쓸 수 있도록 대상 화면, 제안, 확인 방법을 정리한 인계 문서다.
> 정본: 디자인 토큰·정본 규칙(`docs/rules`, `tokens/`)은 바꾸지 않는다. 제품 적용은 각 제품 승인 뒤에만 한다.
> 기준 SHA: 제품 파일 경로와 줄 번호는 각 제품 `origin/dev` 기준이다. 확인 명령은 절별로 적었다.

## 0. 상태 구분표

| 단계 | Dev AI | Finance | Carelog |
|---|---|---|---|
| 설계 방향 승인 | 승인 (Owner, 2026-12-22) | 승인 (Owner, 2026-12-22) | 승인 (Owner, 2026-12-22) |
| 코드 병합 | 없음 | 없음 | 없음 |
| 패키지 게시 | 해당 없음 (react-ui 0.3.0 후보, 게시 Gate 별도) | 해당 없음 (같은 후보) | 해당 없음 (StateView 필요 시 0.3.0 게시 Gate 별도) |
| 제품 적용 | 미적용 | 미적용 | 미적용 (적용 조건 충족 전 금지) |
| 실제 검증 | NOT_RUN | NOT_RUN | NOT_RUN |

- 설계 방향 승인은 디자인 방향만 뜻한다. 문구·법적 고지·인증 계약·BM 승인과 다르다.

## 1. Dev AI

### 1.1 대상 화면과 파일
- 랜딩: `src/pages/AppHomePage.tsx`가 아니라 `src/pages/beta/` 하위 화면이 베타 화면이다. 랜딩 히어로 문구 원본은 `mockups-v2/dev-ai-landing.html`의 `.hero-h1`(Before/After)이다. 제품 파일 줄 번호는 이 Writer가 `git -C /home/user/oh-my-ai-fe show origin/dev:<경로>`로 확인해야 한다. 이번 작업에서는 확인 NOT_RUN.
- `/connect`: `src/pages/beta/` 하위 연결 화면(확인 NOT_RUN, 경로만 참고).
- 참고 시안: `mockups-v2/dev-ai-landing.html`, `mockups-v2/RESULTS.md` Dev AI 절.

### 1.2 제안하는 변경 (최대 5개, 시안 근거 있는 것만)
1. 히어로 제목 크기: 모바일에서 `clamp(1.5rem, 1.1rem + 2vw, 2.25rem)` (현재 Before 38px). 이유: 360·390 폭에서 줄바꿈 줄 수 감소(시안 실측 근거).
2. CTA 높이: 최소 48px, 높이 자동. 주 CTA 1개 solid, 보조 1개 ghost. 이유: 시안 R4.
3. 모바일에서 카드 2개를 세로로 쌓고 CTA를 전폭으로. 이유: 360·390 배치 시안.
4. 상태 문구 "지금 사용 가능"·"준비 중"의 자리 분리(CTA 아래). 이유: 신청 상태가 CTA와 섞이지 않게.
5. 한국어 줄바꿈 `word-break: keep-all`, `text-wrap: balance`(히어로). 이유: 어절 중간 줄바꿈 방지.

### 1.3 바꾸지 않는 것
- CTA 라벨 "무료 베타 신청"과 "Local Harness 시작하기" (가입·신청 흐름 계약).
- 인증·가입·연결 계약 문구와 흐름, 상태 표현 "지금 사용 가능"·"준비 중".
- BM, 지원하지 않는 기능 홍보(Codex 지원 문구 포함: 실제 실행 전에는 쓰지 않는다).
- 베타 일정에 영향 주는 변경은 적용하지 않는다.

### 1.4 적용 전 조건
- 설계 방향 승인(완료). 제품 적용 승인은 Dev AI 제품 담당의 별도 승인이 필요하다(NOT_RUN: 승인 기록 확인 안 함).
- 베타 일정 영향 여부 확인: UNKNOWN.

### 1.5 제품 Writer 작업 순서
1. `origin/dev` 최신화, 제품 승인 확인.
2. 히어로와 CTA 스타일만 변경(문구 변경 없음).
3. 단위 테스트와 e2e 실행(담당 확인 후).
4. 전후 캡처.

### 1.6 전후 확인 방법
- 320·390·1440 폭, light·dark, ko·en. 가로 넘침 0, CTA 높이 48px 이상, 대비는 본문 4.5:1 이상.

### 1.7 제품 담당이 결정할 것
- 히어로 제목 크기 변경 여부(추천: 1번 적용, 이유: 줄바꿈 감소가 측정으로 확인됨, 버리는 것: 기존 데스크톱 크기 유지).
- 신청 상태 문구 위치(추천: CTA 아래 유지).

### 1.8 수락 상태
- UNKNOWN (제품 담당 수락 기록 없음).

## 2. Finance

### 2.1 대상 화면과 파일
- 홈·첫 화면: `src/pages/HomePage.tsx`(`origin/dev` 기준, 이 Writer가 `git -C /home/user/finance-harness-fe show origin/dev:src/pages/HomePage.tsx`로 줄 번호 확인, NOT_RUN). 로컬 확인 복사본은 scratchpad `product-src/finance/src/pages/HomePage.tsx`.
- 근거 시안: `mockups-v2/finance-home.html`(Before/After 재현), `mockups-v2/product-actual/`, `content/content-system.md`.

### 2.2 제안하는 변경 (최대 5개)
1. 검토 홈 CTA "검토 시작 →"의 높이 48px 이상, 주 행동 1개. 이유: 시안 R4.
2. "지금 판단하려는 것을 검토해 보세요" 제목 줄바꿈을 `keep-all`로. 이유: "검토해 / 보세요" 같은 어절 깨짐 방지.
3. 예시 질문 칩 3개를 세로로 쌓기(모바일). 이유: 320 폭 줄바꿈 줄 수 감소.
4. 기록 카드 본문 `break-word`. 이유: 긴 가상 식별자 넘침 방지(시안 실측).
5. 도움말 줄 "검토는 매수·매도 추천이나 수익률 예측을 제공하지 않습니다" 위치를 CTA 아래로 유지. 이유: 법적 문구 위치 고정.

- 보류(DEFERRED): 좁은 화면(폭 389px 이하) 제목 `.fh1` 24/32 → 22/30. 이유: 반응형 compact 값을 쓰지만 제품 토큰 변경이므로 Owner 확인 필요. 320×200% KO에서 5줄→4줄이어도 3줄 목표 미달.

### 2.3 바꾸지 않는 것
- 법적 문구 전부: "사겠다/팔겠다는 답을 드리지 않습니다", "매수·매도 추천이나 수익률 예측을 제공하지 않습니다", 고지 문구.
- 질문 입력 동작, 기록 데이터 구조, API, 인증 계약.
- 가상 금액·기록 예시는 시안용이며 실제 사용자 금융정보를 넣지 않는다.

### 2.4 적용 전 조건
- 설계 방향 승인(완료). 법적 문구 검토자 확인: UNKNOWN.

### 2.5 제품 Writer 작업 순서
1. 홈 CTA와 제목 스타일만 변경.
2. 법적 문구 텍스트 diff 0 확인.
3. 테스트, 전후 캡처.

### 2.6 전후 확인 방법
- 320·375·390·1440, light·dark, ko·en. 가로 넘침 0, 법적 문구 diff 0, CTA 48px 이상.

### 2.7 제품 담당이 결정할 것
- 좁은 화면 제목 22/30 적용 여부(추천: 보류 유지, 이유: 토큰 변경은 Owner 확인 필요, 버리는 것: 320 폭 줄 수 개선).

### 2.8 수락 상태
- UNKNOWN.

## 3. Carelog

### 3.1 대상 화면과 파일
- 일정 화면 고객 0명 빈 상태: `src/pages/SchedulePage.tsx:464`(`EmptyState`, CTA `data-schedule-first-customer-cta` 471~474행). 일정 0건 빈 상태: 같은 파일 481행(`EmptyState`, CTA 488행). `origin/dev` 기준(2026-12-21 확인).
- 상세 적용안: `content/design/carelog-schedule-empty-state-plan.md`. 이 절은 중복해 쓰지 않고 링크만 둔다.

### 3.2 제안하는 변경 (최대 5개)
1. 고객 0명 빈 상태를 첫 검증 후보로 둔다. 상세: 위 적용안 링크.
2. 빈 상태 제목·설명은 기존 i18n 키 유지(`schedule.emptyCustomersTitle` 등). 이유: 문구 변경 없음.
3. 액션 CTA를 링크 유지. 이유: e2e `e2e/customer-lifecycle.spec.ts:214-219`가 `[data-schedule-first-customer-cta]`의 `href`가 `/app/customers/new`인지 검사한다.
4. 320·390 폭에서 CTA 높이 44px 이상. 이유: 터치 영역.
5. 적용 시점은 react-ui 0.3.0 게시 뒤로 둔다(적용 조건 1·2). 이유: 게시 전 적용은 의존성 변경을 앞당긴다.

### 3.3 바꾸지 않는 것
- 문구, 토큰, 링크 `href`와 `data-*` 셀렉터, 환자 정보 표시(빈 목록 상태만 본다).

### 3.4 적용 전 조건
- 적용안 §5의 조건 1~3 모두 충족(react-ui 게시 OWNER_GATE, StateView 링크 지원, Carelog 제품 승인).

### 3.5 제품 Writer 작업 순서
- 적용안 §8 순서 그대로.

### 3.6 전후 확인 방법
- 적용안 §6 그대로(320·390·1440, 고객 0명·일정 0건, 대비, 터치 영역, 회귀, e2e 셀렉터 테스트). 실행은 NOT_RUN.

### 3.7 제품 담당이 결정할 것
- 적용 시점(추천: react-ui 게시 뒤 한 번에, 이유: 의존성 변경 1회, 버리는 것: 단계별 적용의 빠른 피드백).

### 3.8 수락 상태
- UNKNOWN.

## 4. 공통 NOT_RUN

- 실제 기기, 실제 폰트 렌더, 스크린리더, 실제 제품 캡처 재생성은 이번 작업에서 실행하지 않았다.
- 제품 `origin/dev` 줄 번호 재확인(Dev AI, Finance)은 이번 작업에서 완료하지 못했다. 제품 Writer가 적용 전에 확인해야 한다.
