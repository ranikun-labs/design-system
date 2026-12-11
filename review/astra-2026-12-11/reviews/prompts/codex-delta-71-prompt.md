[Codex Delta 확인 · carelog-fe#71 · RPL-254 · 읽기 전용]

역할: 독립 Reviewer(작성 세션과 다른 주체). 읽기 전용: 저장소·PR·Jira에 쓰지 않는다. 하위 Agent·세션·예약 금지.
이번에는 전체 재검수가 아니라 **이전 Finding이 닫혔는지만** 본다. 새로 생긴 회귀가 보이면 그것만 추가로 적는다.

## 대상 (고정)
- `ranikun-labs/carelog-fe` PR #71, base `dev`, 이전 HEAD `bc0ec21` → **새 HEAD `3bacfcd`**. 다르면 멈추고 보고.
- 확인할 diff: `git diff bc0ec21 3bacfcd`
- 코드: `git fetch origin pull/71/head && git checkout --detach FETCH_HEAD`, `git rev-parse --short HEAD` = `3bacfcd`
- 기준: design-system `1bf6641` `docs/drafts/v1.1-motion-and-perceived-baseline.md` §1.6·§1.7. 문구·알림 수명·안내 표시 위치는 바꾸지 않는 것이 Owner 결정.

## 이전 Finding (두 검수를 합친 목록)
1. Enter로 저장 실패(5xx·네트워크) 시 낮은 화면(393×320)에서 폼 안내가 화면 밖에 남음 (`EventForm.tsx`). Owner 방향: 안내 위치 유지, 포커스는 입력칸, 스크롤 1회, 안내가 보이는 쪽 우선. 테스트는 포커스와 안내의 뷰포트 안 위치를 함께 단언해야 함.
2. 넓은 화면에서 칸 열기·닫기 시 알림이 이전 칸 중앙에 남음 (`EventSavedNotice.tsx`).
3. 하단 메뉴 높이 변화·하단 고정 영역을 반영하지 않는 고정 오프셋 (`EventSavedNotice.tsx`). 기준: 실제 하단 메뉴/고정 영역 상단 + space-8, 둘 다 없으면 space-16.
4. e2e가 등장 전 좌표를 등장 후 값으로 읽을 수 있고, 클릭 통과를 실제 클릭으로 확인하지 않음 (`e2e/rpl-254-overlay-occlusion.spec.ts`). 고객 상세·일정 × 375/768/1180/1440.
5. 알림 최대 2줄(다른 검수의 MINOR): 실제 최장 문구 320px에서 2줄.

## 작성 세션이 밝힌 한계 (판정에 반영)
- 일정 화면 1180/1440은 두 칸 닫힘 재배치 때문에 "표시 중 전 구간" 대신 등장·만료 순간 비교만 함 → 이 대체가 충분한지 판단.
- 임의 긴 문구의 2줄 보장은 불가(말줄임 금지 규칙과 충돌) → 현 문구 기준으로 충분한지 판단.
- ResizeObserver와 함께 MutationObserver 추가 → 관찰 해제(unmount·만료)와 성능 누수 여부 확인.

## 실행 (가능하면)
- 이전 검수에서 `pnpm install`이 사내 패키지 401로 실패했다. 같으면 `NOT_RUN`으로 두고 정적 확인 + 같은 HEAD의 GitHub Actions 결과를 근거로 쓴다.
- `format:check`·`verify:leakage` 실패는 dev 기존 실패로 보고됨. #71 변경 파일의 새 실패만 Finding으로.

## 출력 (한국어)
- 결론 1줄: `MERGE_READY` / `CHANGES_REQUIRED` / `BLOCKED`
- Finding 1~5 각각 `CLOSED` / `OPEN` / `UNKNOWN` + 근거(파일:줄 또는 테스트 이름)
- 새 회귀(있으면): 심각도 · 파일:줄 · 실패 시나리오 · 최소 수정안
- 실행한 검증, `NOT_RUN`·`UNKNOWN`
