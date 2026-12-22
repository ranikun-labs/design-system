# 제품 인계: Dev AI · Finance · Carelog 디자인 적용 후보 (2026-12-22)

> 상태: 설계 방향만 승인됐다. 제품 코드는 바뀌지 않았다. 이 문서는 제품 Writer가 적용 전에 확인하고 판단할 근거를 모은 인계 문서다.
> 제품 파일 경로·줄 번호는 아래 확인 SHA의 `origin/dev` 기준이다(읽기 전용 `git show`/`git grep`으로 확인).
> 시안(`mockups-v2/`)의 문구는 제품 원문과 다르다. 이 문서는 제품 원문 기준으로 제안하고, 시안 문구를 제품 문구처럼 쓰지 않는다.

## 0. 상태 구분표

| 단계 | Dev AI | Finance | Carelog |
|---|---|---|---|
| 설계 방향 승인 | 승인 (Owner, 2026-12-22) | 승인 (Owner, 2026-12-22) | 승인 (Owner, 2026-12-22) |
| 코드 병합 | 없음 | 없음 | 없음 |
| 패키지 게시 | 해당 없음(react-ui 의존 없음). 열린 PR 47은 0.2.0 적용 시도(미병합) | react-ui 0.3.0 게시됨(2026-12-22, 실행 50978969771). 제품은 0.1.0 사용(dev `0a731f87`) | react-ui 0.3.0 게시됨(2026-12-22, 실행 50978969771). 제품은 0.1.0 사용(dev `26765da9`) |
| 제품 적용 | 미적용 | 미적용 | 미적용 (적용 조건 충족 전 금지) |
| 실제 검증 | NOT_RUN | NOT_RUN | NOT_RUN |
| 확인 커밋 (origin/dev) | 6d7fce4d885ea3f1d9b41073d1759f09c582962b | 0a731f87f5fc60d13a14b795cf047e246e6358bc | 26765da9f045380a0985e990ff7b3d7cf255fb36 |

- 설계 방향 승인은 디자인 방향만 뜻한다. 문구·법적 고지·인증 계약·BM 승인과 다르다.

## 0.1 기준 시안과 대조 방법
- 승인된 시안: `content/mockups-v2/screens/dev-ai-landing.html`, `screens/finance-home.html`(제품 원문 문구로 다시 만든 것). 화면 이미지는 `shots-r5/screen-*-w375-ko.png`와 `product-actual/*-w375-ko.png`를 나란히 열어 확인했다.
- 제품 값: `git show origin/dev:<경로>`로 읽었다(읽기 전용).
- 옛 `mockups-v2/dev-ai-landing.html`, `finance-home.html`(Before/After)은 근거로 쓰지 않는다.
- 우선순위: 1순위는 위험이 낮고 효과가 큰 것(제목 줄바꿈, CTA 배치).

## 1. Dev AI

### 1.1 대상 (oh-my-ai-fe origin/dev 6d7fce4d)
- `src/pages/beta/BetaLandingPage.tsx` (히어로 66~92행, 예시 91행~, 진입 카드 124~146행)
- `src/styles/beta-landing.css` (`--beta-touch-min` 25행, `body` keep-all 55행, `.beta-btn` 121행, `.beta-ctas` 328행, `.beta-hero h1` 284행, 720px 이하 431~438행, `.beta-quote` 677행)

### 1.2 스타일 제안

| # | 항목 | 현재 (파일:줄) | 제안 (시안 값) | 이유 | 근거 |
|---|---|---|---|---|---|
| D1 | 히어로 제목 줄바꿈 | 375에서 "AI와 일하는 방법을, 더 / 명확하게."로 갈라짐. 제목에 `text-wrap` 없음 (beta-landing.css:284) | `text-wrap: balance`. 시안은 "AI와 일하는 방법을, / 더 명확하게."로 나뉨 | 어절 단위 줄 나눔이 읽기 쉽다. 위험 낮음. 1순위 | shots-r5/screen-dev-ai-landing-w375-ko.png, screens/dev-ai-landing.html:26 |
| D2 | 모바일 제목 크기 | 720px 이하 `font-size: 40px` (beta-landing.css:438) | 26px / 34px (시안 기준). 실측은 NOT_RUN | 40px이 커서 첫 CTA가 화면 아래로 밀린다 | screens/dev-ai-landing.html:26 |
| D3 | CTA 배치 | `.beta-ctas` 가로 나열, `flex-wrap: wrap`, 버튼은 자동 폭 (beta-landing.css:328~332) | 모바일: 세로 나열, 버튼 전폭. `.ctas { flex-direction: column; gap: 10px; } .ctas .btn { width:100% }` | 시안이 모바일에서 두 버튼을 세로 전폭으로 둔다 | screens/dev-ai-landing.html:44~45, shots-r5 w375 |
| D4 | CTA 높이 | `.beta-btn` min-height 44px (beta-landing.css:125) | 50px (시안 `.btn` min-height) | 주 행동 터치 여유. 44px은 기준 충족이지만 시안은 더 크다 | screens/dev-ai-landing.html:33 |
| D5 | 예시 영역 겹침 | 예시 `beta-band` > 카드 > 인용 `beta-quote`(회색 면, beta-landing.css:677~683). 3겹 | 1겹: 흰 카드 안에 인용을 바로 둔다 | 겹을 줄여 "예시 화면" 표시를 단순하게 | shots-r5 w375 (시안) |

- 제품 유지(시안과 달라도 제품이 더 나은 것): 터치 최소 44px 기준(`--beta-touch-min`)은 낮추지 않는다. 시안 하단 CTA 반복은 제안하지 않는다.
- 이미 충족(제안에서 뺌): keep-all 전역 적용(beta-landing.css:55), 상태 문구가 CTA 뒤 별도 줄(BetaLandingPage.tsx:89~92), 예시 그림에 "실제 AI 응답 아님" 표기(95행).

### 1.3 Content Design 제안 (제품 담당 결정)
- C1 설명 문단 3개(히어로 70·72·76행)가 CTA 전에 몰려 있다. 문단 수·분량 조정은 제품 담당이 결정. 의미 변경 없음.
- C2 말투: 히어로 마지막 문장 "실제 작업은 연결한 AI가 수행한다."(77행)만 한다체. 나머지는 해요체. 제안: "실제 작업은 연결한 AI가 수행해요."로 통일. 의미 변경 없음. 가입·연결 계약 문구는 건드리지 않는다.
- 제품 원문 기준: 시안 히어로 제목과 제품 원문은 같다("AI와 일하는 방법을, 더 명확하게.").

### 1.4 /connect
- 스타일·문구 제안 없음. 이유: 시안에 /connect 화면 근거가 없다. 연결 지원 환경 표와 상태 문구는 계약 범위.

### 1.5 적용 우선순위
- 1순위: D1 (제목 줄바꿈, 위험 낮음, 효과 큼). 2순위: D3·D4 (CTA 배치·높이). 3순위: D2 (제목 크기, 레이아웃 전체에 영향). 4순위: D5 (예시 겹침). C1·C2는 제품 담당 결정.

### 1.6 작업 순서 (제품 Writer)
1. origin/dev 최신화, 적용 승인 확인.
2. D1 → D3·D4 → D2 순서로 한 항목씩 적용하고 항목마다 커밋.
3. 테스트(BetaLandingPage.test.tsx 포함), 전후 캡처.

### 1.7 확인 방법
- 폭 320·375·390·1440, light·dark, ko·en.
- 확인: 제목이 어절 단위로 나뉘는가(D1), 첫 CTA가 667px 안에 보이는가(D2 실측 NOT_RUN), 모바일 CTA 전폭(D3), CTA 높이 50px(D4), 가로 넘침 0, 제품 문구 diff 0.

### 1.8 결정 항목 (제품 담당)
- D1: 적용. 추천 이유: 위험 낮고 효과 큼. 버리는 것: 기존 줄바꿈 유지.
- D2: 26px 적용 여부. 추천: 실측 후 결정(NOT_RUN). 버리는 것: 데스크톱과 큰 제목의 연결감.
- C1·C2: 말투 통일 여부.

### 1.9 수락 상태
- UNKNOWN.

### 1.10 react-ui 적용 현황 (제품 origin/dev 1dece25, PR 47 확인 2026-12-22)

- origin/dev에는 react-ui가 없다. 열린 PR 47(RPL-148, base `6d7fce4`, HEAD `c093f7c`, CI verify 성공, 리뷰 0건)이 0.2.0을 적용하려 한다.
- 방향: 새 PR을 만들지 않고 PR 47을 0.3.0으로 올린 뒤 병합한다(추천, 최종 결정은 제품 담당). 바꿀 곳은 3개(`package.json:36`, `pnpm-workspace.yaml:5`, `pnpm-lock.yaml`)이고 화면 코드는 바꾸지 않는다. integrity 값(react-ui 0.3.0 게시본)은 `content/design/carelog-schedule-empty-state-plan.md`의 게시 항목(63행)에 있다.
- 확인됨: 임시 사본(c093f7c + 0.3.0)에서 설치·타입·테스트 889건·빌드·lint PASS. 정리한 형태의 `--frozen-lockfile` 설치, `format:check`, `verify:leakage`는 NOT_RUN.
- 충돌: `AI_START_HERE.md:30`의 "공통 UI 패키지는 아직 없다"는 PR 47 병합 시 어긋난다. 같은 PR에서 고치는 것을 추천한다(제품 담당). DS 세션은 제품 문서를 고치지 않는다.
- 보호 파일 5개는 PR이 바꾸지 않는다(blob 동일): `wake.ts`, `disconnect-handoff.ts`, `useServerWait.ts`, `DisconnectStartAction.tsx`, `DisconnectReturnPage.tsx`. `pr-verify.yml` 변경은 보호 경로라 Owner 확인이 필요하다.

## 2. Finance

### 2.1 대상 (finance-harness-fe origin/dev 0a731f87)
- `src/pages/HomePage.tsx` (제목 300행, 설명 303행, 질문 입력 317~328행, 예시 목록 336~349행, 최근 기록 355행~)
- `src/i18n/messages/ko.ts` (144행 제목, 153행 placeholder, 155행 CTA, 167행 면책)
- `src/styles/globals.css` 232행 `type-page-title` 24px/32px.

### 2.2 스타일 제안

| # | 항목 | 현재 (파일:줄) | 제안 (시안 값) | 이유 | 근거 |
|---|---|---|---|---|---|
| F1 | 제목 크기 | 24px/32px (globals.css:232~235) | 26px/34px (시안). 실측 NOT_RUN | 시안 제목이 조금 크다. 제품은 24px로 이미 작다 | screens/finance-home.html:26, shots-r5 w375 |
| F2 | 입력칸 높이·테두리 | 제품 textarea 값 미확인 (NOT_RUN) | 최소 120px, 테두리 #d5dbe2, 반경 14px (시안 `.textbox`) | 시안이 입력 영역을 명확히 보여준다 | screens/finance-home.html:55 |
| F3 | 검토 CTA 높이 | `h-12` 48px, 모바일 전폭 (button.tsx 기본 size) | 50px 전폭 (시안 `.btn`) | 2px 차이. 48px은 기준 충족이라 우선순위 낮음 | screens/finance-home.html:33 |
| F4 | 하단 탭 | 제품 `shrink-0` 흐름 배치 (BottomNavigation.tsx) | 시안: `.tabbar` margin-top:auto로 하단 밀착, 선택 탭 배경 #e8f0fd | 시안의 선택 표시가 더 또렷하다 | screens/finance-home.html:19~22 |
| F5 | 면책 박스 | 제품 면책 문장 (ko.ts:167) | 제품 값 유지. 시안 `.policy` 13px/20px, 색 #4e5968은 제품보다 약하다 | 법적 문구는 흐리게 만들지 않는다 | screens/finance-home.html:60 |

- 이미 충족: CTA 48px 이상(F3 현재 값이 기준 충족), 예시 항목 `min-h-14` 56px(HomePage.tsx:344), 줄바꿈 `break-keep`(300, 303행).
- 제품 유지: 면책 박스 글자 크기·대비, 하단 탭 고정 여부는 제품 값 유지(시안보다 약하게 하지 않는다).

### 2.3 Content Design 제안 (제품·법무 확인 필요)
- C1 "현재 검토 결과는 입력한 질문에 대한 실제 분석이 아닌 화면 흐름 예시입니다." "화면 흐름"은 만드는 쪽 용어다. 쉬운 말 후보: "이 화면은 예시 결과입니다. 실제 분석이 아닙니다." 실제 분석이 아니라는 고지 의미는 그대로 남아야 한다. 제품·법무 확인 대상.
- C2 같은 화면에 "입니다/않습니다"와 "해요"가 섞여 있다. 고지문(면책 박스, 예시 고지)은 유지. 안내문만 후보: "입력한 질문은 예시 결과 상단에 표시돼요." 의미 변경 없음.
- C3 예시 질문 "보유 중인 반도체 ETF를 지금 추가 매수해도 될까?"는 매수 판단 요청으로 읽힐 수 있다. 제품 정책 담당 확인 필요. 이 문서는 정책 원문을 해석하지 않는다.

### 2.4 작업 순서 (제품 Writer)
- 적용 승인 후 F1 → F3 → F2 → F4 순서. F5는 제안 없음. C1·C2·C3은 제품·법무 확인 후.

### 2.5 확인 방법
- 폭 320·375·390·1440, light·dark, ko·en. 면책 문장 diff 0. 가로 넘침 0. 예시 질문 문구는 정책 담당 확인 후에만 바꾼다.

### 2.6 결정 항목
- F1 26px 적용 여부: 실측 후 결정(NOT_RUN). 추천: 실측 전 보류.
- C1 "화면 흐름" 용어 교체: 법무 확인 필요.
- C3 예시 질문 유지 여부: 제품 정책 담당 확인.

### 2.7 우선순위
- 1순위: C1(고지 의미 유지를 전제로 한 용어 교체, 위험 낮음). 2순위: F2 입력칸. 3순위: F4 탭. F1은 실측 후.

### 2.8 수락 상태
- UNKNOWN.

## 3. Carelog

### 3.1 대상 화면과 파일 (carelog-fe origin/dev, 26765da9)
- 일정 화면 빈 상태: `src/pages/SchedulePage.tsx` 464행(고객 0명, `EmptyState`), CTA `data-schedule-first-customer-cta` 472행(Link 468~475행). 481행(일정 0건, `EmptyState`), CTA Link 485~491행. 오류 상태 443~461행(로컬 `ErrorState`).
- 원 적용안: `content/design/carelog-schedule-empty-state-plan.md` (이 절은 중복해 쓰지 않고 링크만 둔다).
- 현재 react-ui 0.1.0: `src/components/ui/card.tsx`가 Card를 재내보내고, `src/styles/globals.css`가 `source.css`를 import한다.

### 3.2 제안 (최대 2개)
| # | 현재 (파일:줄) | 제안 | 이유 | 근거 |
|---|---|---|---|---|
| C1 | 고객 0명 빈 상태 CTA가 `Link` (SchedulePage.tsx:471~474) | 링크 유지(변경 없음), 빈 상태 디자인 교체는 제품 결정과 승인 뒤(0.3.0은 게시됨) | e2e가 `href`를 검사한다 (`e2e/customer-lifecycle.spec.ts:214~219`, 확인함) | 원 적용안 §4·§5 |
| C2 | 로컬 `EmptyState` (`src/components/common/EmptyState.tsx`) | 0.3.0 `StateView`로 교체 (A 우선). B는 제품 결정 1 뒤 | 0.3.0 main에서 액션은 `href`·`render`를 지원한다(링크 계약 충족). 0.3.0 게시됨(2026-12-22), 제품 미적용 | 원 적용안 §4·§5·§7 |

### 3.3 이미 충족 / 제외
- 이미 충족: CTA 링크 유지, i18n 키 유지(`schedule.emptyCustomersTitle` 등). 링크 지원은 0.3.0 게시본에서 충족.
- 제외: 문구 변경, 토큰 변경, 환자 정보 표시(빈 목록 상태만 본다).

### 3.4 적용 전 조건
- 원 적용안 §8의 조건 충족: react-ui 0.3.0 게시(완료, 2026-12-22), 적용 대상 Owner 승인(완료, 2026-12-22), Carelog 담당 세션 수락(대기), 제품 결정 1~3 확정(대기). StateView 링크 지원은 0.3.0 main에서 확인됨.

### 3.5 전후 확인 방법
- 원 적용안 §6 그대로. 실행은 NOT_RUN.

### 3.6 제품 담당이 결정할 것
- 적용 시점: 추천 제품 결정과 승인 뒤 한 번에. 이유: 의존성 변경 1회. 버리는 것: 단계별 피드백.

### 3.7 수락 상태
- 시각 디자인: Owner 한국어 새 시안 조건부 승인(2026-12-22). 시안은 `content/mockups-v2/screens/carelog-schedule.html`, 반려본은 `content/mockups-v2/regression/`에 회귀 사례로 보존.
- 제품 수락: 적용 대상(고객 0명 화면)은 Owner 승인됨(2026-12-22). 담당 세션 수락과 제품 결정 3건은 대기. 제품 적용, 운영 반영, 접근성 최종 PASS는 승인 범위가 아니다.
- 미해결: 영어 200%, 고객 0명 행동 정책, "+ 일정" 보이는 높이 36·눌리는 높이 44, 빈 상태 공용 부품 정렬, 띠 가로 이동 안전장치(`mockups-v2/RESULTS.md` 14.7절).

## 4. 공통 NOT_RUN
- 실제 기기, 실제 폰트 렌더, 스크린리더, 제품 빌드·테스트 실행은 이번 작업에서 하지 않았다.
- 제품 적용 결정, 법적 문구 검토자, 베타 일정 영향은 UNKNOWN.

## 5. react-ui 0.3.0 적용 조건

> 상태: 제품 저장소는 바뀌지 않았다. 0.3.0은 main 병합됨(2026-12-22, main 2492a59), 게시 완료(2026-12-22, 실행 50978969771). 적용 여부와 시점은 제품 담당이 정한다. 아래 Carelog·버튼 높이 관측은 이번 세션의 제품 임시 사본 검증에서 나온 사실이며, 제품 origin/dev 소스 경로는 이 문서에서 재확인하지 않았다.

- 자세한 Migration은 react-ui CHANGELOG 0.3.0 항목(정확 버전 고정, 나머지 변수 대체값 포함)을 따른다.

### 5.1 Finance (`finance-harness-fe`, origin/dev 0a731f8)
- 확인: `src/styles/globals.css:22`에 `--control-h: 48px`이 있다. `--layout-control-height`는 `src`에서 정의·사용되지 않는다(`git grep` 확인).
- 현재 사용: react-ui에서 `Card`·`cn`만 쓴다(`JournalDetailPage.tsx`, 제품 origin/dev 읽기 수집). 버전만 올리면 버튼 높이 영향은 없을 것으로 보인다(추론, 실행 NOT_RUN). `Button`·`Input`·`StateView`를 쓰기 시작하면 `--layout-control-height` 정의가 필요하다.
- 문제: 0.3.0이 `--layout-control-height`를 읽는데 제품에 정의가 없으면 버튼 높이가 react-ui 기본값으로 떨어진다. 기준 48px을 유지하지 못한다. 0.3.0 기본 높이 44px은 이번 세션의 제품 임시 사본 검증에서 관측했다(0.3.0 후보 tarball 설치, 버튼 실측 44px). 제품 origin/dev 소스 경로는 재확인하지 않았다.
- 조건: 제품 `:root`에 한 줄을 추가한다.
  - `--layout-control-height: var(--control-h);`
- 확인 방법: 적용 후 버튼 높이 48px을 375와 1440에서 측정 (NOT_RUN).

### 5.2 Carelog (`carelog-fe`, origin/dev 26765da9)
- 확인: `src/styles/globals.css:28`에 `--control-h: 44px`이 있다. `--layout-control-height`는 `src`에 없다(`git grep` 확인). 기준 44px은 제품 값 그대로다.
- 버전 올림 시 같이 바뀔 곳(제품 origin/dev 읽기 확인): `package.json`(38행), `pnpm-workspace.yaml` 제외 목록(`'@ranikun-labs/react-ui@0.1.0'`), `pnpm-lock.yaml`, 레포 루트 `design-foundation.lock.json`(packageVersion·localSha256), `src/components/ui/card.tsx` 헤더 주석.
- 관측: 0.3.0 후보 tarball을 설치한 Carelog 임시 사본에서 단위 테스트 985건 중 `design-foundation-drift.test.ts` 1건이 실패했다(0.1.0 기대값). 제품 origin/dev 소스 경로는 재확인하지 않았다. lock과 기대값을 0.3.0으로 갱신이 필요한 것으로 관측됨. 적용 여부와 시점은 제품 담당 결정.
- 검사 파일 `src/components/ui/design-foundation-drift.test.ts`가 origin/dev에 있다(확인함). 기대 버전은 레포 루트 `design-foundation.lock.json`에서 읽는다. 테스트 파일 자체 수정은 필요 없어 보인다(추론). 같은 검사는 `src/components/ui/*.tsx`가 모두 lock에 있어야 통과한다. 화면에서 패키지를 직접 import하면 이 조건은 해당 없다.
- 참고: `docs/design/carelog/README.md:81`이 이 검사 파일을 설명한다.

### 5.3 두 제품 공통
- 조건: `pnpm-workspace.yaml`의 `minimumReleaseAgeExclude` 목록에 `- '@ranikun-labs/react-ui@0.3.0'`을 추가하고 lockfile을 갱신한다.
- 확인: Finance와 Carelog `pnpm-workspace.yaml` 모두 `minimumReleaseAgeExclude` 목록이 있고 형식은 `- '패키지@버전'`이다(`git show` 확인, Carelog는 `'@ranikun-labs/react-ui@0.1.0'`).

### 5.4 Carelog 빈 화면 StateView 전환
- 확인(제품 origin/dev 읽기 수집, 2026-12-22): `SchedulePage.test.tsx:278`이 `toHaveClass('bg-primary','min-h-(--control-h)')`를 검사하고, `:256~270`이 링크 이름·href를 검사한다. StateView 액션은 고정 높이 변수를 써서 이 클래스 기대가 깨진다. `render`로 클래스를 덧붙이면 유지할 수 있다.
- 확대 텍스트: 저장소 밖 예행에서 보완 없이는 영어 200%·폭 320의 CTA가 잘렸고, 적용안 §6의 보완 클래스로 해결됐다(2026-12-22, 제품 측정은 NOT_RUN). 로컬 button 패치(RPL-56)와 충돌 가능.
- 관련: `carelog-schedule-empty-state-plan.md` §8 조건과 같이 본다.
- 관련: `carelog-schedule-empty-state-plan.md` §8 조건 1~3과 같이 본다.

### 5.5 적용 순서와 결정 (제품 담당)
- 0.3.0은 게시됐다. 제품 결정과 제품 담당 승인 뒤 5.3 의존성 변경을 한 번에 한다.
- 5.1 Finance의 변수 한 줄(`--layout-control-height`)만 0.3.0 적용 전에 넣어도 되는지 제품 담당이 확인한다. 5.2 Carelog는 0.3.0 기본 높이 44px이 제품 값 44와 같아 변수 한 줄이 필수는 아니다(관측 기준, 제품 담당 확인). 제품 빌드·테스트 영향은 이 작업에서 실행하지 않았다(NOT_RUN).
- 결정: 제품별 적용 시점과 테스트 갱신 담당은 제품 담당이 정한다. 이 문서는 조건만 적는다.
