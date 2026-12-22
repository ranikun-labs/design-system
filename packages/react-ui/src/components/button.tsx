import * as React from 'react';

import { cn } from '../lib/cn';
import { buttonClassName, type ButtonSize, type ButtonVariant } from '../lib/button-classes';

type ButtonProps = React.ComponentProps<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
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
        buttonClassName(variant, size),
        loading && 'pointer-events-none',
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
