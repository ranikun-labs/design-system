# M5 Carelog 일정 화면 빈 상태 공통 UI 적용안 (제안만, 코드 변경 없음)

- 상태: **인계 자료 확정(DS 쪽), 적용 대상 Owner 승인(2026-12-22), 담당 세션 수락 전.** 시각 디자인은 Owner 조건부 승인(2026-12-22, 한국어 새 시안 `content/mockups-v2/screens/carelog-schedule.html`). 제품 적용과 접근성 최종 PASS는 아니다. Carelog 코드, react-ui 패키지, 디자인 토큰, 문구를 바꾸지 않는다.
- 실행 주체: Carelog 제품 담당. DS 세션은 공통 계약과 인계 자료까지만 맡는다.
- 근거 확인 시점: 2026-12-22. 제품 줄 번호는 carelog-fe `origin/dev` `26765da` 기준이다(읽기 전용 `git show`, 2026-12-22 재확인).
- 사전 확인(2026-12-22): 아래 "사전 확인"은 0.3.0 게시본(실행 50978969771)을 DS 세션이 저장소 밖 임시 사본에 설치해 확인한 결과다. 제품 적용이 아니다. 제품 저장소 안 실행은 NOT_RUN이다.
- 예행(2026-12-22): 제품 코드 `26765da`의 저장소 밖 임시 사본에 §6을 적용해 Chromium과 제품 글꼴로 쟀다. 가짜 데이터만 썼다. **예행이며 제품 적용이 아니다.** 아래 "예행"은 이 결과다.
- 정정 이력: 2026-12-21 초안의 "링크 지원 구현 중", "onClick·navigate 방식", "aria-label 불가" 서술은 2026-12-22 기준으로 틀렸다. 아래에서 고쳤다.

## 0. 한 화면 요약 (2026-12-22)

- 대상: Carelog 일정 화면의 고객 0명 빈 상태(A). Owner 확정 2026-12-22. B(오류)와 제외.
- 제품 담당 결정 3건(추천, 제품 담당이 정함): ① 결정 1 ① ② 결정 2 ① ③ 결정 3 ① (§7).
- 적용 기준: StateView kind `empty`, 액션은 `href`와 `render`(라우터 Link), 화면에서 직접 import. 토큰 값은 바꾸지 않고 새 전역 변수도 넣지 않는다. 높이는 §6의 `min-h-(--control-h)`가 맡는다.
- 완료 조건: 전후 비교 320·390·1440, 기능(href·키보드 포커스), 반응형(글자 200% 확대와 실제 브라우저 확대를 구분), E2E `customer-lifecycle`.
- UNKNOWN: 포커스 테스트 `CustomerDetailRecovery.integration.test.tsx`가 다른 작업과 겹쳐 돌 때 1회 간헐 실패. 그 파일만 5회, 전체 재실행은 0.1.0·0.3.0 각각 통과(985건)로 기록돼 있으나, 횟수는 기록 불일치로 확인 불가(15행 2회, 229행 1회). 0.1.0에서도 재현되지 않아 0.3.0 영향 여부를 확정할 수 없다. 원인 UNKNOWN. "부하 때문으로 보임"은 추정이다.
- 실제 화면 적용, 제품 수락, 상위 작업 완료는 아직 아니다.
- 시안 상태: 반려본(4+3)은 `content/mockups-v2/regression/carelog-schedule-rejected.html`에 회귀 사례로 보존. 수정 과정과 측정은 `content/mockups-v2/RESULTS.md` 14절.

## 1. 결론

- **지금 적용하지 않는다.** 게시 차단은 해제됐다. 고객 0명 화면은 Owner가 첫 적용 대상으로 승인했다(2026-12-22). 남은 시작 조건은 담당 세션 수락과 제품 결정 3건(§7)이다.
  - 게시 완료: `@ranikun-labs/react-ui` 0.3.0이 2026-12-22에 레지스트리에 게시됐다(실행 50978969771, main `2492a59`에서 게시). 레지스트리 latest는 0.3.0이다. 제품 저장소는 아직 0.1.0을 쓴다.
- 이전 차단(링크 지원)은 해제됐다. 0.3.0 `StateView` 액션은 `href`(같은 앱 경로)를 받고, 제품 라우터 `Link`는 `render`로 넘긴다. `aria-label`·`data-*`도 `render` 안에서 직접 붙인다(0.3.0을 게시한 main `2492a59`의 `packages/react-ui/src/components/state-view.tsx` 확인. 그 뒤 0.4.0이 main `6b8ce363`에서 2026-12-22 게시됐다).
- 이번 적용 범위에서도 로컬 `EmptyState`는 그대로 둔다. 교체는 담당 세션 수락과 제품 결정 뒤다.

## 1-1. 제품 담당 시작 안내 (2026-12-22 재확인)

- 재확인: carelog-fe dev는 26765da9f045380a0985e990ff7b3d7cf255fb36로 동일. 0.3.0은 게시됐다(2026-12-22). 제품 저장소 설치와 교체는 아직 없다.
- 시작 조건: 제품 결정 3건(§7) 확정과 Carelog 담당 세션 수락. 적용 대상은 Owner 승인됨(2026-12-22). 추천은 결정 1 ①, 결정 2 ①, 결정 3 ①(200% 측정 후 병합).
- 제품 담당 순서(그대로 따라 한다):
  1. 결정 1~3을 기록하고 승인을 받는다.
  2. 의존성 변경 5개 파일을 한 커밋에 둔다: `package.json`(react-ui 0.3.0), `pnpm-workspace.yaml`(제외 목록 `'@ranikun-labs/react-ui@0.1.0'`을 `'@ranikun-labs/react-ui@0.3.0'`으로 바꾼다), `pnpm-lock.yaml`, `design-foundation.lock.json`(packageVersion 0.3.0, localSha256 갱신), `src/components/ui/card.tsx` 1행 헤더 주석. integrity는 §4 값이다. `card.tsx` 1행만 바꾼 뒤 localSha256은 `51dbb6ac43d60ac7239843f87e59861c54d086314bb52f0748cddcdde44a0d54`다(임시 사본 관측).
  3. `src/pages/SchedulePage.test.tsx:278`의 기대값은 고치지 않는다. §6의 보완 클래스를 넣으면 그대로 통과한다(예행 10/10).
  4. A(고객 0명) 블록만 `StateView`로 교체한다(§6 diff). B(일정 0건)와 오류 상태는 손대지 않는다.
  5. 교체 브랜치에서 §10의 320·390·1440 폭 캡처(전·후)와 200% 확대 측정을 한다. 한국어와 영어를 모두 잰다. 제품의 기존 200% 검사는 루트 글자 크기만 키워 이 화면의 글자를 키우지 못하므로(예행, 글자 23개 중 0개) 글자가 실제로 커졌는지 먼저 확인한다. 200%에서 CTA가 잘리면 병합하지 않는다.
  6. 측정이 통과한 뒤에만 병합한다. 의존성 커밋과 교체 커밋은 나눈다(§11 #10).
- 멈출 조건: 게시본 integrity가 §4 값과 다르거나, 결정 1~3이 없거나, 200% 측정 전에 병합하려 할 때. 그때는 교체를 멈추고 DS 세션에 보고한다.
- DS에 돌려줄 증거: §11 완료 조건 1~11 중 제품 저장소에서 실행한 결과(설치 로그, 타입 검사, 단위 테스트, e2e, 버전 고정 검사, 전후 캡처, 200% 캡처, §10 측정 값). 현재 모두 NOT_RUN이다.
- 저장소 밖 임시 사본 결과(제품 적용 아님): Carelog는 설치·타입·빌드·lint가 통과했다. 버전만 올리면 고정 검사 1건이 실패한다(예상된 실패). 위 5개 파일을 함께 고치면 985개 통과·11개 건너뜀. 제품 저장소 안 테스트와 e2e는 NOT_RUN이다.

## 2. 목적

- Fable M5(실제 제품 전후 비교)에 쓸 적용안을 만든다.
- 지금 바꿀 수 있는 것과 게시 뒤에 바꿀 것을 나눈다.

## 3. 대상 (정정 포함)

- 초안의 "L348·366·381 빈 상태 3곳"은 **틀렸다.** L348~382는 `openEvent`·`openEventCreate` 핸들러다.
- 실제 빈 상태는 **2곳**이다(`src/pages/SchedulePage.tsx`, `origin/dev` `26765da`).

| 구분 | 줄 | 현재 마크업 | 교체 대상 | 유지할 i18n 키 |
|---|---|---|---|---|
| A. 고객 0명 | 462~478 (`EmptyState` 464, `Link` 468~475, `data-schedule-first-customer-cta` 472) | 로컬 `EmptyState` + `Link`, `buttonVariants` strong, `aria-label` 있음 | `StateView kind="empty"` | `schedule.emptyCustomersTitle`, `schedule.emptyCustomersDescription`, `schedule.emptyCustomersFirstAction` |
| B. 일정 0건 | 479~494 (`EmptyState` 481, `Link` 485~491) | 로컬 `EmptyState` + `Link`, `buttonVariants` subtle, `aria-label` 있음 | `StateView kind="empty"` (제품 결정 1 대상) | `schedule.emptyTitle`, `schedule.emptyDescription`, `schedule.emptyCustomersAction` |
| - | 443~461 | 오류 상태: 로컬 `ErrorState` + subtle "다시 시도" | 이번 범위 밖 (아래 §11) | `schedule.errorTitle`, `schedule.errorDescription`, `schedule.retry` |
| - | `src/components/common/EmptyState.tsx` | icon·title·description·action 슬롯 | 교체 후 사용처 확인 필요 | — |

- 로컬 `EmptyState` 사용 파일은 8개다(확인함). 이 문서는 그중 일정 화면만 다룬다.

## 4. 현재 의존성과 교체 시 바뀔 것 (확인됨)

- Carelog는 이미 react-ui **0.1.0**을 쓴다. `src/components/ui/card.tsx`가 `Card`를 재내보내고(`upstream: @ranikun-labs/react-ui@0.1.0`), `src/styles/globals.css`가 `source.css`를 import한다.
- 이 화면에는 **0.3.0**이 필요하다. 게시본의 integrity는 아래 값이다(main `2492a59`에서 게시, 2026-12-22 확인). 제품 lock에는 이 값을 기록한다.
  - `sha512-AGLUYhKktrbgA5LGwm5HpI+VA7WAMvR8AMk5UCLbIsSvdz2M2cM0f1nPGiRT70vlPB8zQ/6jlteWMTERR4B/xA==`
- 버전을 올리면 같이 바뀌는 곳(확인함): `package.json`, `pnpm-workspace.yaml`의 제외 목록(`'@ranikun-labs/react-ui@0.1.0'`), `pnpm-lock.yaml`, 레포 루트 `design-foundation.lock.json`(packageVersion·localSha256), `card.tsx` 1행 헤더 주석.
- 버전 고정 검사 `src/components/ui/design-foundation-drift.test.ts`는 기대 버전을 lock에서 읽는다(코드 읽기로 확인). 테스트 파일 자체 수정은 필요 없어 보인다(추론). 실행 결과는 NOT_RUN이다.
- 같은 검사는 `src/components/ui/*.tsx`가 모두 lock에 있어야 통과한다. StateView를 `src/components/ui/` 래퍼로 만들면 lock 항목이 추가로 필요하다. **화면(`SchedulePage.tsx`)에서 패키지를 직접 import하면 이 조건은 해당 없다.** 권장: 직접 import.
- 토큰 확인: `--control-h`는 44px(`globals.css:28`)이다. `--layout-control-height`는 Carelog에 없다. `--motion-duration-short`, `--color-status-*-fg/bg`도 없다(확인함). `globals.test.ts`는 `.dark`에 없는 새 `:root` 변수를 막는다. 구조 토큰 허용 목록(`isStructural`)에 있는 이름만 예외다(코드 확인).
- 사전 확인: react-ui가 쓰는 변수 13개가 제품 `globals.css`에 없다. 이 화면은 대체값으로 버튼 높이 44px과 기존 색이 그대로 나온다.
- 이번 적용에서는 `globals.css`에 `--layout-control-height`를 넣지 않는다. 넣으면 `globals.test.ts`가 실패해 구조 토큰 허용 목록도 고쳐야 한다. 이 버튼의 높이는 §6의 `min-h-(--control-h)`가 제품 값을 따라가게 한다.

## 5. 교체 시 행동 차이 (0.3.0 `StateView` 기준)

| 항목 | 현재 (로컬 `EmptyState`) | 0.3.0 `StateView` | 영향 |
|---|---|---|---|
| 액션 강조 | A strong, B subtle | `action`은 항상 primary. `secondaryAction`은 `action`이 유효할 때만 그려진다 | **B는 subtle 단독으로 못 그린다.** `SchedulePage.tsx:418` 주석 "고객 0명 CTA만 Strong 1" 규칙과 맞물림 → 제품 결정 1 |
| 링크 | `Link` (href·중클릭·새 탭 보존) | `href` 또는 `render`로 제품 `Link` 전달 | `render`로 `Link`를 넘기면 현재 동작 유지(확인: 0.3.0 render 지원) |
| aria-label·data 속성 | `aria-label`, `data-schedule-first-customer-cta` 있음 | `render` 안에서 직접 붙인다 | `data-*`·`aria-label` 유지 가능. e2e `customer-lifecycle.spec.ts:215~217`의 `href` 검사도 유지 가능 |
| 높이 | `min-h-(--control-h)` (`SchedulePage.test.tsx:278` 클래스 검사) | 액션 높이는 고정 높이 변수(`h-[var(--layout-control-height,44px)]`) | 그대로 쓰면 클래스 기대값 1건이 실패하고, 영어 "Add first customer"가 폭 320·글자 200%에서 두 줄이 되어 위아래 16px씩 잘린다(예행). §6의 `h-auto min-h-(--control-h)`를 넣으면 둘 다 해결되고 버튼이 84px로 늘어난다(예행). Carelog 로컬 button 패치와 충돌 가능 → 제품 결정 3 |
| 버튼 글자·크기 | 글자 15px, 줄 높이 24px, 폭 104px | 글자 14px, 줄 높이 21px, 폭 99px | 버튼이 조금 작아 보인다(폭은 예행, 제품 글꼴·폭 390 실측). §6 보완 뒤에도 남는 차이다 |
| 설명과 버튼 간격 | `mt-2` 있음, 블록 높이 191px | `mt-2` 없음, 블록 높이 183px | 그대로 쓰면 간격이 20px에서 12px로 8px 좁아진다. §6처럼 `mt-2`를 덧붙이면 20px이 유지된다(예행) |
| hover | 진한 브랜드색 | 투명도 90% | 그대로 쓰면 라이트의 글자 대비가 7.43에서 4.38로 떨어져 4.5:1에 못 미친다. §6의 `hover:bg-brand-deep hover:opacity-100`을 넣으면 7.43이 유지된다(예행). 누르는 순간의 색 변화는 0.3.0에 없어 차이로 남는다(코드 확인) |
| 오류 문구 | — | sr-only "오류: " 접두가 한국어로 고정 | 영어 화면이 있다면 문제(UNKNOWN: Carelog 다국어 범위는 이 문서에서 확인 안 함) |
| 역할 | — | loading은 `role=status`, error는 `role=alert`(포커스 이동 없음) | 빈 상태에는 영향 적음 |

## 6. 변경 전후 diff 초안 (0.3.0 게시본 기준, 저장소 밖 컴파일 통과)

**예행 결과(제품 적용 아님):** 보완 클래스 없이 `props.className`만 쓰면 `SchedulePage.test.tsx:278` 1건 실패, 영어 200% 잘림, hover 대비 4.38이 생긴다. 아래 diff는 보완 클래스를 넣은 최종 후보이며, 임시 사본에서 타입 검사와 `SchedulePage.test.tsx` 10/10이 통과했다.

전제: 0.3.0 게시본이 설치된 상태. 제품 저장소에는 아직 설치하지 않았다.
**사전 확인:** 제품의 실제 `routes.ts`, react-router 8.2.0, TypeScript 6.0.3으로 컴파일을 통과했다. 렌더 결과에 `href=/app/customers/new`와 `data-schedule-first-customer-cta`가 남아 있다. 제품 저장소 안의 타입 검사와 테스트는 NOT_RUN이다(§11 조건 2~5).

```diff
  import { EmptyState } from '@/components/common/EmptyState'; // B가 계속 쓰므로 지우지 않는다
+ import { StateView } from '@ranikun-labs/react-ui';
```

```diff
  <div className="bg-card rounded-card mx-4 mt-4 md:mx-6">
-   <EmptyState
+   <StateView
+     kind="empty"
      title={t('schedule.emptyCustomersTitle')}
      description={t('schedule.emptyCustomersDescription')}
-     action={<Link to={buildAppCustomerCreatePath()} ...>...</Link>}
+     action={{
+       label: t('schedule.emptyCustomersFirstAction'),
+       href: buildAppCustomerCreatePath(),
+       // render가 주는 props를 제품 Link 형식으로 옮긴다. href는 Link의 to로 넘긴다.
+       // children은 StateView가 준 값을 그대로 쓴다(라벨을 다시 쓰지 않는다).
+       render: (props) => (
+         <Link
+           to={props.href}
+           className={cn(props.className, 'mt-2 h-auto min-h-(--control-h) hover:bg-brand-deep hover:opacity-100')}
+           data-slot={props['data-slot']}
+           data-schedule-first-customer-cta
+           aria-label={t('schedule.emptyCustomersFirstAction')}
+         >
+           {props.children}
+         </Link>
+       ),
+     }}
    />
  </div>
```

- 0.4.0으로 올리는 PR에서는 이 `className` 줄을 아래 표대로 함께 정리한다. 0.4.0은 2026-12-22 게시됐다(게시 run 51093545063). 레지스트리 직접 조회와 공개 범위는 확인하지 못했다. 아래 값은 게시 전 후보 파일로 잰 예행 결과다(제품 적용 아님, 게시본으로 다시 재지 않음).

| 버전 | `cn(props.className, …)`에 넣는 클래스 |
|---|---|
| 0.3.0 | `'mt-2 h-auto min-h-(--control-h) hover:bg-brand-deep hover:opacity-100'` |
| 0.4.0 (게시됨) | `'mt-2 min-h-(--control-h)'` |

| 클래스 | 구분 | 0.4.0에서 이것만 뺐을 때 |
|---|---|---|
| `h-auto` | 0.3.0 임시 보완, 0.4.0에서 제거 | 달라지는 것 없음 |
| `hover:opacity-100` | 0.3.0 임시 보완, 0.4.0에서 제거 | 달라지는 것 없음 |
| `hover:bg-brand-deep` | 0.3.0 임시 보완, 0.4.0에서 제거 | hover 색이 0.4.0 공통 색으로 돌아온다 |
| `mt-2` | 0.4.0에서도 유지 | 간격이 20px에서 12px로 준다 |
| `min-h-(--control-h)` | 제품 선택(유지 추천) | 화면은 같지만 `SchedulePage.test.tsx:278` 1건이 실패한다 |

- 0.4.0 권장 줄의 예행 결과: hover 대비 라이트 4.95·다크 6.32, 200% 잘림 0(한국어·영어, 320·390), 버튼 글자 15px로 복귀, `SchedulePage.test.tsx` 10/10.
- 0.3.0 줄을 그대로 두어도 이 테스트와 대비 기준은 통과한다. 하지만 제품 색과 0.4.0의 밝기 효과가 겹쳐 정본에 없는 hover 색이 나오고, 이번 검사로는 잡히지 않는다.

- B(일정 0건)는 이 diff에 넣지 않는다. 제품 결정 1이 정해지기 전까지 로컬 `EmptyState`를 유지한다.

## 7. 제품 결정 3건 (DS는 추천만 낸다. 결정은 제품 담당)

**결정 1. B(일정 0건) 액션 강조 처리**
- ① **추천:** B는 이번 적용에서 로컬 `EmptyState`(subtle)를 유지한다. 이유: StateView는 액션을 primary로 그려서 "Strong 1" 규칙을 깬다. 이번 범위는 A 한 곳이다.
- ② B를 StateView primary로 바꾸고 강조가 커지는 것을 수용.
- ③ react-ui에 subtle 단독 액션 API를 요청. 공통 계약을 바꾸는 일이라 0.3.0 게시 뒤 별도 이슈로 다룬다.
- 버리는 것: ①은 빈 상태 두 곳의 시각 통일을 미룬다. ②는 규칙을 깨고 B의 시각 위계가 바뀐다.

**결정 2. A(고객 0명) 링크를 `render`로 유지할지**
- ① **추천:** `href` + `render`로 `Link`를 유지한다. 이유: e2e의 `href`·`data-*` 검사가 그대로 살고, 중클릭·새 탭이 보존된다. A의 strong은 StateView primary와 위계가 같아 충돌이 없다.
- ② `onClick` 버튼으로 바꾼다. 버리는 것: e2e 검사 재작성, 새 탭 열기 손실.

**결정 3. StateView 고정 높이를 받아들일지 (확대 텍스트)**
- ① **추천:** 200% 확대 측정은 교체 브랜치에서 하고, 통과 전에는 병합하지 않는다. 예행에서 고정 높이 그대로는 영어 200%가 잘렸고, §6의 보완 클래스를 넣으면 잘리지 않았다. 그래서 보완 클래스를 넣는 쪽을 추천한다. 채택은 제품 담당이 정한다.
- ② 측정 없이 수용. 버리는 것: 확대 사용자에게 CTA가 잘리지 않는다는 제품 확인. 보완 없이는 실제로 잘린다(예행). 선택하면 §8 조건 4와 §11 완료 조건 7을 제품 담당이 함께 바꿔야 한다.
- 추가 확인(결정 아님): 영어 화면 sr-only "오류: " 문구 범위는 UNKNOWN.

## 8. 적용 조건 (1~3 충족 전에는 교체 시작 금지, 4 통과 전에는 병합 금지)

1. react-ui 0.3.0 게시: 완료(2026-12-22, 실행 50978969771).
2. 적용 대상 Owner 승인: 완료(2026-12-22). 담당 세션 수락과 의존성 변경은 대기(Carelog 제품 범위). 변경 목록은 §4.
3. 제품 결정 1~3 확정.
4. §10 전후 측정(200% 확대 포함)은 교체 브랜치에서 하고, 통과 전에는 병합하지 않는다. 전부 NOT_RUN으로 시작한다.

## 9. 권장 순서 (DS와 제품 역할 분리)

1. (DS) 0.3.0 게시 완료. integrity와 설치 확인 값을 인계한다(§4).
2. (제품 담당) 결정 1~3 확정.
3. (제품 담당) 의존성 변경 후 A만 교체, Vertical Slice 검증(§11).
4. (DS) 결과 증거를 받아 Delta Closure 준비. 상위 작업은 실제 적용·검증 전까지 열어 둔다.

## 10. 전후 측정 계획 (실행 주체: 제품 담당, 전부 NOT_RUN)

| 항목 | 방법 | 판정 기준 |
|---|---|---|
| 스크린샷 | 320·390·1440 폭, 전·후 각 2상태(고객 0명, 일정 0건) | 전후 캡처 첨부 |
| 대비비 | 제목 `text-foreground`, 설명 `text-text-secondary` 대비 측정 | 4.5:1 이상 (본문) |
| 여백 | 카드 `px-6 py-10` 등 전후 픽셀 비교 | 의도하지 않은 차이 0 |
| 터치 영역 | CTA 버튼 높이 측정 | 44px 이상 |
| 확대 | 한국어·영어, 320·390 폭에서 글자 200% CTA 잘림 여부. 글자가 실제로 커졌는지 먼저 확인(기존 200% 검사는 이 화면의 글자를 키우지 못함) | 잘림 0 |
| hover 대비 | 마우스를 올린 CTA의 글자 대비, 라이트·다크 | 4.5:1 이상 |
| 회귀 | 일정 정상 상태(이벤트 있음), 로딩, 에러, 고객 목록·추가 화면 | 기존과 동일 |
| 자동 테스트 | `SchedulePage.test.tsx:278` 클래스 기대(수정 없이 통과해야 함), `:276~277` 첫 고객 추가 href, `:256~270` 일정 0건·오류 상태 검사(고객 보기 링크 포함), `e2e/customer-lifecycle.spec.ts:207~222` 테스트 블록(data 속성 검사 215~220) | 전부 통과 |
| 버전 고정 검사 | `design-foundation-drift.test.ts` (lock 0.3.0 갱신 후) | 통과 |

- 예행에서는 §6 최종 후보로 200% 잘림 0(영어 320은 84px로 늘어남), hover 대비 라이트 7.43·다크 12.30이었다. 제품 측정을 대신하지 않는다.
- 환자 정보 사용 금지. 빈 목록 상태만 본다.
- 측정은 §8 조건 1~3 충족 뒤 교체 브랜치에서 하고, 통과 전에는 병합하지 않는다.

## 11. Vertical Slice: 한 화면에서 함께 검증하는 범위와 완료 조건

**목적:** react-ui 0.3.0, Theme, StateView, Content Design, Composition을 한 화면(Carelog 일정 빈 상태 A)에서 같이 검증해 다음 제품 적용의 기준을 만든다. 강제 규격이 아니라 검증 단위다.

**구성 요소별 역할**
- react-ui 0.3.0: 설치와 `StateView` 사용. 직접 import, 래퍼 폴더 없음.
- Theme: Carelog `--control-h` 44px 그대로. 새 전역 변수는 넣지 않는다(§4).
- StateView: A 블록의 `kind="empty"`, `action`에 `href`+`render`.
- Content Design: 문구 키 유지, 문구 변경 없음. 빈 목록 상태만 본다.
- Composition: 빈 상태 블록 자체는 **P3 단일 초점**에 해당한다. 일정 화면 전체의 구성은 **P2 업무 시작**(머리 + 작업 카드 + 보조)으로 본다. 추천 분류이며 제품 담당이 확인한다.

**포함**
- A(고객 0명) 빈 상태 1곳의 교체, 의존성 변경(§4), 전후 측정(§10 중 A 상태).

**제외**
- 오류 상태(443~461, `ErrorState`): 이번 범위 밖. 결정 1 뒤 별도 판단.
- B(일정 0건): 결정 1 전까지 제외.
- 다른 로컬 `EmptyState` 사용 7개 파일: 제외.
- 랜딩·다른 제품: 제외.
- 고객 목록을 조회 중이거나 조회에 실패했을 때도 고객 0명 안내가 나오는 제품 문제: 이번 교체 범위 밖이며 별도 티켓을 제안한다.

**완료 조건 (전부 NOT_RUN으로 시작)**

| # | 조건 | 증거 형식 | 상태 |
|---|---|---|---|
| 1 | react-ui 0.3.0 설치(게시본 확인 완료, 제품 저장소 설치는 제품 담당) | 설치 로그, lock 갱신 diff | NOT_RUN |
| 2 | 타입 검사 통과 (`render` 시그니처 포함) | 명령 결과 | NOT_RUN |
| 3 | 단위 테스트 통과 (`SchedulePage.test.tsx` 기대값 수정 없이) | 명령 결과 | NOT_RUN |
| 4 | e2e `customer-lifecycle` 통과 (href·data 속성) | 명령 결과 | NOT_RUN |
| 5 | 버전 고정 검사 통과 (lock 0.3.0) | 명령 결과 | NOT_RUN |
| 6 | 320·390·1440 실제 스크린샷 전후 비교 | 캡처 경로(저장소 밖, 기록만) | NOT_RUN |
| 7 | 한국어·영어 모두, 글자가 실제로 커졌는지 확인한 뒤 200%에서 CTA 잘림 0. 마우스를 올린 CTA의 글자 대비 4.5:1 이상 | 캡처, 글자 크기와 대비 측정값 | NOT_RUN |
| 8 | 키보드: Tab으로 CTA 도달, 포커스 표시(2px `color.focus`) 확인 | 수동 기록 | NOT_RUN |
| 9 | 사람 시각 검수 (주인공 한 개, 문구 변경 없음) | 검수자, 날짜, 캡처 경로 | NOT_RUN |
| 10 | 되돌리기 방법 확인 (의존성·교체 커밋 분리) | 커밋 목록 | NOT_RUN |
| 11 | 제품 결정 1~3 기록 | 결정 기록 | NOT_RUN |

- 통과 선언: 1~11 전부 증거가 있어야 한다. 하나라도 없으면 "구조 검사 통과, 시각 품질 미확인"으로만 쓴다.

## 12. 위험과 제약

- 토큰·디자인 LOCK 변경 없음. 이 적용안은 토큰 값을 바꾸지 않고 새 변수도 넣지 않는다.
- 제품 문구 변경 없음. 모든 i18n 키를 유지한다.
- 숨은 비용: react-ui 도입으로 번들 크기와 의존성이 늘어난다.
- 숨은 비용: 공통 컴포넌트로 옮기면 액션 동작(링크 vs 버튼, 강조 규칙)을 제품이 떠안는다.
- 숨은 비용: 현재 근거는 0.3.0 게시본의 저장소 밖 임시 사본 확인과 예행뿐이다. 제품 저장소 실행 전이다.
- 알려진 한계: react-ui 0.3.0의 비활성 버튼 대비는 2.56이다. 이 CTA에 대한 직접 영향은 확인하지 않았다.

## 13. 미확인 (UNKNOWN 유지)

- react-ui 0.3.0 게시: 확인됨(2026-12-22). 제품 저장소 설치는 NOT_RUN.
- `globals.test.ts`가 새 `:root` 변수를 막는지: 확인됨. 막는다. 이번 적용은 새 변수를 넣지 않는다(§4).
- 영어 화면 sr-only 문구 범위: UNKNOWN.
- `src/components/common/EmptyState.tsx` 다른 사용처 7개 파일의 교체 영향: UNKNOWN.
- 디자인 토큰(`type-content-title`, `bg-card`, `rounded-card`)의 Carelog Theme 존재: 이 문서에서 확인 안 함.
- 3번째 빈 상태(초안의 L381): 해당 파일에 없다. 다른 컴포넌트에 있는지는 확인 안 함.
- `design-foundation-drift.test.ts` 실패: 원인 확인됨. 0.3.0으로 버전만 올리면 lock 버전 고정 1건이 실패한다. 제품 lock과 `card.tsx` 1행을 함께 고치면 통과한다(임시 사본). 제품 저장소 재실행은 NOT_RUN이다.
- `CustomerDetailRecovery.integration.test.tsx` 포커스 테스트: 다른 작업과 겹쳐 돌 때 1회 실패했다. 그 파일만 5회 재실행은 통과했다. 전체 재실행 횟수는 기록 불일치로 확인 불가(15행과 다름). 원인 UNKNOWN(부하에 따른 간헐 실패로 보임).

## 14. 근거 (저장소 기준)

- carelog-fe `src/pages/SchedulePage.tsx` (`origin/dev` `26765da`): 빈 상태 462~494, 오류 443~461, 주석 418.
- carelog-fe `src/styles/globals.css` (`origin/dev`): `--control-h` 44px(28행), `--layout-control-height` 없음.
- carelog-fe `src/components/ui/card.tsx`, 레포 루트 `design-foundation.lock.json`, `src/components/ui/design-foundation-drift.test.ts`: 0.1.0 고정과 lock 구조 확인(코드 읽기).
- carelog-fe `e2e/customer-lifecycle.spec.ts` (`origin/dev` `26765da`, 2026-12-22 재확인): 고객 0명 테스트 207~222, `data-schedule-first-customer-cta` href 검사 215~217, 클릭·URL 검사 219~220.
- design-system `packages/react-ui` (0.3.0을 게시한 main `2492a59` 고정): `package.json` 0.3.0, `CHANGELOG.md` 0.3.0 항목(이 커밋의 문구에 '게시 후보' 표현이 남아 있다), `src/components/state-view.tsx`의 href·render·secondaryAction 규칙.
- 레지스트리(2026-12-22 확인): 0.3.0 게시됨(실행 50978969771, integrity §4).
