import * as React from 'react';

import { cn } from '../lib/cn';

/*
 * 색은 Theme CSS 변수(shadcn 별칭: --primary, --secondary, --destructive, --ring …)에서만 온다.
 * 소비 앱이 `@theme inline`으로 bg-primary 등을 연결한다(themes/theme-contract.md §2).
 * 브랜드 이름·브랜드 색은 이 패키지에 없다.
 */
/* 강도(docs/02-foundation.md §7): primary=Strong, subtle=Subtle, secondary=Neutral, ghost=Text.
 * destructive는 확인창의 확정용(danger-strong). Disabled는 surface.control + text.disabled. */
const VARIANT = {
  primary: 'bg-primary text-primary-foreground hover:opacity-90',
  subtle: 'bg-brand-subtle text-brand-deep hover:opacity-80',
  secondary: 'bg-secondary text-secondary-foreground hover:opacity-80',
  ghost: 'bg-transparent text-primary hover:bg-accent',
  destructive: 'bg-destructive text-destructive-foreground hover:opacity-90',
} as const;

const SIZE = {
  md: 'h-(--layout-control-height) min-w-11 px-4 type-body font-semibold',
  sm: 'h-(--size-control-small) min-w-11 px-3 type-supporting font-semibold',
} as const;

type ButtonProps = React.ComponentProps<'button'> & {
  variant?: keyof typeof VARIANT;
  size?: keyof typeof SIZE;
  /** 진행 중: 라벨 유지 + 스피너 + 클릭 막기(Disabled 색으로 바꾸지 않는다). aria-busy가 켜진다. */
  loading?: boolean;
};

function Button({
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  type = 'button',
  onClick,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      data-slot="button"
      type={type}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={loading ? (e) => e.preventDefault() : onClick}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-control text-center break-keep transition-colors duration-(--motion-duration-short)',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        'disabled:cursor-not-allowed disabled:bg-control disabled:text-text-disabled',
        loading && 'pointer-events-none',
        VARIANT[variant],
        SIZE[size],
        className,
      )}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : null}
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </button>
  );
}

export { Button };
export type { ButtonProps };
