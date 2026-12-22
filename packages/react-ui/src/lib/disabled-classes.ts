/*
 * 비활성인 배경 있는 버튼과 입력칸의 공통 모양(패키지 내부 전용, 공개 API 아님): surface.control 면 + text.tertiary 글자.
 * 잠긴 값과 라벨을 읽을 수 있게 text.disabled보다 진한 기존 색을 쓴다. 선택 칩은 계속 text.disabled다(docs/05-specs.md §3a).
 * 공식 Theme 변수 → 제품 별칭 → shadcn 별칭 순으로 읽어, 변수 이름이 다른 제품에서도 비활성 모양이 사라지지 않는다.
 */
export const DISABLED =
  'disabled:cursor-not-allowed disabled:bg-[var(--color-surface-control,var(--control,var(--secondary)))] disabled:text-[var(--color-text-tertiary,var(--text-tertiary,var(--muted-foreground)))]';

/*
 * 배경 없는 버튼(ghost, text-neutral, danger-text)만의 예외(docs/02-foundation.md §7): 면 없음 + text.disabled 글자.
 * 활성일 때 없던 회색 면이 생기면 오히려 누를 수 있는 중립 버튼처럼 보인다. 면이 없으니 글자를 흐리게 해 활성과 구분한다.
 * DISABLED 뒤에 두어 덮어쓴다.
 */
export const DISABLED_TEXT_ONLY =
  'disabled:bg-transparent disabled:text-[var(--color-text-disabled,var(--text-disabled,var(--muted-foreground)))]';
