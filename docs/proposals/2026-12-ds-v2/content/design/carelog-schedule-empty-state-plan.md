# M5 Carelog 일정 화면 빈 상태 공통 UI 적용안 (제안만, 코드 변경 없음)

- 상태: **제안 문서(인계용).** Carelog 코드, react-ui 패키지, 디자인 토큰, 문구를 바꾸지 않는다.
- 실행 주체: Carelog Writer (별도 승인 뒤). 이 문서를 근거로 DS가 코드를 바꾸지 않는다.
- 근거 확인 시점: 2026-12-21. 아래 줄 번호는 carelog-fe `origin/dev` `src/pages/SchedulePage.tsx` 기준이다.

## 1. 결론

- **지금 적용할 수 없다.** 차단 이유는 두 가지다.
  - 차단 1: `@ranikun-labs/react-ui`의 `StateView`는 아직 게시되지 않았다. dev 0.1.0에는 Card·cn·FOUNDATION만 있다.
  - 차단 2: 링크 계약 방향 승인(Owner, 2026-12-22). `StateView` 액션의 링크 지원은 react-ui 0.3.0 후보에서 구현 중이며, 게시는 별도 Gate다. 0.3.0 전에는 현재 `{label, onClick}`만 받아 빈 상태의 `Link` CTA를 옮길 수 없다.
- 차단 1 해제에는 패키지 게시 **OWNER_GATE**가 필요하다.
- 이번 적용에서는 로컬 `EmptyState`를 유지한다. 바꾸는 시점은 차단 1, 2가 모두 풀린 뒤다.

## 2. 목적

- Fable M5(실제 제품 전후 비교)에 쓸 적용안을 만든다.
- 지금 바꿀 수 있는 것과 먼저 게시해야 하는 것을 나눈다.

## 3. 대상 (정정 포함)

- 요청서의 "L348·366·381 빈 상태 3곳"은 **틀렸다.** L348~382는 `openEvent`·`openEventCreate` 핸들러다.
- 실제 빈 상태는 **2곳**이다.

| 구분 | 파일:줄 | 현재 마크업 | 바꿀 공통 컴포넌트 | 유지할 i18n 키 |
|---|---|---|---|---|
| A. 고객 0명 | `SchedulePage.tsx:464` (`EmptyState`) + `Link` CTA (`data-schedule-first-customer-cta`) | 로컬 `EmptyState` | `StateView kind="empty"` (미게시) | `schedule.emptyCustomersTitle`, `schedule.emptyCustomersDescription`, `schedule.emptyCustomersFirstAction` |
| B. 일정 0건 | `SchedulePage.tsx:481` (`EmptyState`) + `Link` CTA (subtle) | 로컬 `EmptyState` | `StateView kind="empty"` (미게시) | `schedule.emptyTitle`, `schedule.emptyDescription`, `schedule.emptyCustomersAction` |
| - | `src/components/common/EmptyState.tsx` | icon·title·description·action 슬롯 | 대체 대상 | — |

- 정정(2026-12-22, 확인: carelog-fe `origin/dev`): Carelog는 이미 react-ui 0.1.0을 쓴다. `src/components/ui/card.tsx`가 react-ui `Card`를 재내보내고(`// upstream: @ranikun-labs/react-ui@0.1.0`), `src/styles/globals.css`가 `@ranikun-labs/react-ui/source.css`를 import한다.
- 따라서 이번 변경은 첫 도입이 아니라 0.1.0 이후 버전(StateView 포함)으로 올리는 의존성 변경이다. 빈 상태 두 곳은 여전히 로컬 `EmptyState`를 쓴다.

## 4. 변경 전후 diff 초안 (게시 전 가정, 컴파일 확인 안 됨)

전제: `StateView`를 포함한 react-ui 버전이 설치되어 있어야 한다. 현재는 아니다.

```diff
- import { EmptyState } from '@/components/common/EmptyState';
+ import { StateView } from '@ranikun-labs/react-ui';
```

```diff
  <div className="bg-card rounded-card mx-4 mt-4 md:mx-6">
-   <EmptyState
+   <StateView
+     kind="empty"
      title={t('schedule.emptyTitle')}
      description={t('schedule.emptyDescription')}
-     action={<Link to={buildAppCustomersPath()} ...>...</Link>}
+     action={{ label: t('schedule.emptyCustomersAction'), onClick: () => navigate(buildAppCustomersPath()) }}
    />
  </div>
```

- 주의 1: `action`이 primary 버튼으로 그려진다. 현재 B는 subtle이라 시각이 바뀐다.
- 주의 2: `Link`가 `Button onClick`으로 바뀌면 중클릭·새 탭 열기와 `href`가 사라진다. 접근성 이름(`aria-label`)도 `action`에 없다.
- 주의 3: `data-schedule-first-customer-cta`는 `...props`로 wrapper에만 붙는다. 셀렉터를 쓰는 e2e가 있다. carelog-fe `origin/dev`의 `e2e/customer-lifecycle.spec.ts:214-219`가 `[data-schedule-first-customer-cta]`의 `href`가 `/app/customers/new`인지 검사하고 클릭 후 URL을 확인한다. A를 버튼(`onClick`)으로 바꾸면 이 e2e가 깨진다.
- 권장: 이번 적용에서는 A·B를 바꾸지 않는다.
- A(고객 0명) 경우의 diff(strong 스타일, aria-label, data-schedule-first-customer-cta)는 작성하지 않음, 범위 밖.

## 5. 적용 조건 (모두 충족 전에는 적용 금지)

1. react-ui에 `StateView`가 포함된 버전이 게시된다. **OWNER_GATE** (패키지 게시).
2. `StateView` 액션이 링크(`href`) 또는 동등한 이동 수단을 지원한다(링크 계약 방향 승인 2026-12-22, 구현 중·게시 Gate 별도). 지원하지 않으면 A·B는 로컬 `EmptyState`를 유지한다.
3. Carelog가 react-ui 버전을 올리고 A·B를 교체한다. **OWNER_GATE** (Carelog 제품 승인, 코드 변경은 Carelog 제품 범위).
4. 교체 뒤 §6 전후 측정을 한다.

## 6. 전후 측정 계획 (실행 주체: Carelog Writer)

| 항목 | 방법 | 판정 기준 |
|---|---|---|
| 스크린샷 | 320·390·1440 폭, 전·후 각 2상태(고객 0명, 일정 0건) | 전후 캡처 첨부 |
| 대비비 | 제목 `text-foreground`, 설명 `text-text-secondary` 대비 측정 | 4.5:1 이상 (본문) |
| 여백 | 카드 `px-6 py-10` 등 전후 픽셀 비교 | 의도하지 않은 차이 0 |
| 터치 영역 | CTA 버튼 높이 측정 | 44px 이상 |
| 회귀 | 일정 정상 상태(이벤트 있음), 로딩, 에러, 고객 목록·추가 화면 | 기존과 동일 |
| 자동 테스트 | 셀렉터 `data-schedule-first-customer-cta`를 쓰는 테스트 실행 | 전부 통과 |

- 환자 정보 사용 금지. 빈 목록 상태만 본다.
- 측정은 적용 조건 충족 뒤에만 한다.

## 7. 위험과 제약

- 토큰·디자인 LOCK 변경 없음. 이 적용안은 토큰을 바꾸지 않는다.
- 제품 문구 변경 없음. 모든 i18n 키를 유지한다.
- 숨은 비용: react-ui 도입으로 번들 크기와 의존성이 늘어난다.
- 숨은 비용: 공통 컴포넌트로 옮기면 액션 동작(링크 vs 버튼) 차이를 제품이 떠안는다.

## 8. 권장 순서

1. (DS) `StateView`를 포함한 react-ui 버전 게시. **OWNER_GATE.**
2. (DS) `StateView` 액션의 링크 지원 여부 결정. 없으면 A·B는 로컬 유지.
3. (Carelog) react-ui 버전 올리고 A·B 교체, 전후 측정.

## 9. 미확인 (UNKNOWN 유지)

- `packages/react-ui` CHANGELOG(main) 기준으로 0.2.0(private GitHub Packages)에는 `StateView`가 없다. `StateView`는 Unreleased 후보다. 레지스트리 직접 확인은 NOT_RUN.
- dev(0.1.0) `packages/react-ui/src/index.ts` 확인 사실: `StateView`·`EmptyState` export가 없고 cn·FOUNDATION·Card만 있다.
- `data-schedule-first-customer-cta` 셀렉터 e2e 위치는 확인했다: carelog-fe `origin/dev`의 `e2e/customer-lifecycle.spec.ts:214-219` (`gh api` 읽기 1회). 이 테스트의 실행 결과는 NOT_RUN.
- 요청서의 3번째 빈 상태(L381)는 해당 파일에 없다. 다른 컴포넌트에 있는지 확인하지 않았다.
- 디자인 토큰(`type-content-title`, `bg-card`, `rounded-card`)이 Carelog 테마에 있는지 확인하지 않았다.

## 10. 근거 (저장소 기준)

- carelog-fe `src/pages/SchedulePage.tsx` (`origin/dev`): `EmptyState` import L5, 빈 상태 L464·L481.
- carelog-fe `src/components/common/EmptyState.tsx`: 로컬 컴포넌트, props = icon·title·description·action.
- design-system `packages/react-ui/package.json` (`main`): 0.2.0. `origin/dev`: 0.1.0.
- design-system `packages/react-ui/CHANGELOG.md`: StateView는 Unreleased 후보.
- design-system `packages/react-ui/src/components/state-view.tsx`: kind·title·description·action·secondaryAction·icon.
