import { cn } from './cn';

/*
 * Button과 StateView 링크가 같은 모양을 쓰도록 클래스를 한 곳에서 만든다(패키지 내부 전용, 공개 API 아님).
 * 높이·전환 시간은 Theme 변수를 먼저 읽고, 변수가 없을 때만 대체값을 쓴다.
 * 대체값은 Theme이 정의한 값과 같을 때만 "변수 없음" 상황에서 깨지지 않게 하는 안전망이다.
 * Finance 기준 높이는 48px인데 대체값은 44px이므로, 제품이 변수를 정의하기 전까지 4px 작게 보인다(CHANGELOG Migration 참고).
 */
const VARIANT = {
  primary: 'bg-primary text-primary-foreground hover:opacity-90',
  subtle: 'bg-brand-subtle text-brand-deep hover:opacity-80',
  secondary: 'bg-secondary text-secondary-foreground hover:opacity-80',
  ghost: 'bg-transparent text-primary hover:bg-accent',
  destructive: 'bg-destructive text-destructive-foreground hover:opacity-90',
} as const;

const SIZE = {
  md: 'h-[var(--layout-control-height,44px)] min-w-11 px-4 type-body font-semibold',
  sm: 'h-[var(--size-control-small,36px)] min-w-11 px-3 type-supporting font-semibold',
} as const;

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-control text-center break-keep transition-colors duration-[var(--motion-duration-short,120ms)]';
const FOCUS =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
const DISABLED = 'disabled:cursor-not-allowed disabled:bg-control disabled:text-text-disabled';

type ButtonVariant = keyof typeof VARIANT;
type ButtonSize = keyof typeof SIZE;

function buttonClassName(variant: ButtonVariant, size: ButtonSize): string {
  return cn(BASE, FOCUS, DISABLED, VARIANT[variant], SIZE[size]);
}

export { buttonClassName };
export type { ButtonVariant, ButtonSize };
