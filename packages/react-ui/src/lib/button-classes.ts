import { cn } from './cn';
import { DISABLED, DISABLED_TEXT_ONLY } from './disabled-classes';

/*
 * Button과 StateView 링크가 같은 모양을 쓰도록 클래스를 한 곳에서 만든다(패키지 내부 전용, 공개 API 아님).
 * 높이·전환 시간은 Theme 변수를 먼저 읽고, 변수가 없을 때만 대체값을 쓴다.
 * 대체값은 Theme이 정의한 값과 같을 때만 "변수 없음" 상황에서 깨지지 않게 하는 안전망이다.
 * Finance 기준 높이는 48px인데 대체값은 44px이므로, 제품이 변수를 정의하기 전까지 4px 작게 보인다(CHANGELOG Migration 참고).
 *
 * 채운 버튼의 hover는 불투명도 대신 밝기(brightness-90)로 표시한다. 불투명도는 뒤 배경이 비쳐 글자 대비가
 * 4.5 아래로 내려갈 수 있지만, 밝기는 배경과 무관하다(제품 2 × 모드 2 모두 4.5 이상).
 * secondary의 면은 surface.control이다(docs/02-foundation.md §4). 공식 Theme의 `--secondary`는 surface.inset이라
 * 페이지 바탕과 같은 색이므로 직접 읽지 않고, control 변수가 없는 제품에서만 대체값으로 쓴다.
 */
const VARIANT = {
  primary: 'bg-primary text-primary-foreground',
  subtle: 'bg-brand-subtle text-brand-deep',
  secondary: 'bg-[var(--color-surface-control,var(--control,var(--secondary)))] text-secondary-foreground',
  ghost: `bg-transparent text-primary ${DISABLED_TEXT_ONLY}`,
  destructive: 'bg-destructive text-destructive-foreground',
  'text-neutral': `bg-transparent text-text-secondary ${DISABLED_TEXT_ONLY}`,
  'danger-text': `bg-transparent text-[var(--color-status-danger-fg,var(--destructive))] ${DISABLED_TEXT_ONLY}`,
} as const;

/*
 * hover·누름 모양은 누를 수 있을 때만 붙인다. 로딩 중에는 빼서 커서를 올리거나 눌러도 그대로 보인다.
 * primary를 누르면 면이 brand.deep이 된다(docs/05-specs.md §2). 밝기 효과를 함께 풀어 정확한 색을 쓰고, 전환 시간은 0으로 둔다.
 * 전환을 남기면 밝기만 먼저 풀려 누르는 순간 잠깐 밝아지고, 짧은 터치에서는 누른 색이 늦게 보인다. 뗄 때는 원래 전환 시간으로 돌아온다.
 * 비활성은 `disabled:`가 `active:`보다 뒤에 만들어져 이긴다. 링크(StateView)는 `:enabled`가 아니므로 `enabled:`를 쓰지 않는다.
 */
const INTERACTION: Record<ButtonVariant, string> = {
  primary: 'hover:brightness-90 active:bg-brand-deep active:filter-none active:duration-0',
  subtle: 'hover:brightness-90',
  secondary: 'hover:brightness-90',
  ghost: 'hover:bg-accent',
  destructive: 'hover:brightness-90',
  'text-neutral': 'hover:bg-accent',
  'danger-text': 'hover:bg-accent',
};

/*
 * 높이는 최소 높이다. 한 줄 라벨은 제품 기준 높이 그대로이고, 긴 라벨이나 확대한 글자는 줄이 늘며 버튼이 커진다.
 * sm은 보이는 높이를 그대로 두고 눌리는 높이만 최소 44로 넓힌다(투명 `::after`, 위아래만. content는 Tailwind의 after: 변형이 넣는다).
 * 보이는 높이가 이미 44 이상이면 넓어지지 않는다. 좌우로는 넓히지 않는다.
 * 세로 간격은 작은 버튼끼리 8px 이상, 다른 눌리는 요소와는 4px 이상 띄운다. 더 좁으면 문서 순서와 관계없이
 * 작은 버튼이 눌린다. 작은 버튼끼리 겹친 곳만 문서에서 뒤에 있는 버튼이 눌린다.
 */
const SIZE = {
  md: 'min-h-[var(--layout-control-height,44px)] min-w-11 px-4 py-2 type-content-title font-semibold',
  sm: 'min-h-[var(--size-control-small,36px)] min-w-11 px-3 py-1.5 type-supporting font-semibold relative after:absolute after:inset-x-0 after:top-1/2 after:h-[max(100%,var(--size-touch-min,44px))] after:-translate-y-1/2',
} as const;

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-control text-center break-keep transition-colors duration-[var(--motion-duration-short,120ms)]';
const FOCUS =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

type ButtonVariant = keyof typeof VARIANT;
type ButtonSize = keyof typeof SIZE;

function buttonClassName(variant: ButtonVariant, size: ButtonSize, loading = false): string {
  return cn(BASE, FOCUS, DISABLED, 'disabled:filter-none', VARIANT[variant], !loading && INTERACTION[variant], SIZE[size]);
}

export { buttonClassName };
export type { ButtonVariant, ButtonSize };
