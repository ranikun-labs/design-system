import * as React from 'react';

import { cn } from '../lib/cn';

/*
 * 상태 색은 Theme의 status 변수(--color-status-*-fg/bg)를 직접 읽는다.
 * 색만으로 전달하지 않도록 라벨 텍스트(children)가 필수다.
 */
const TONE = {
  neutral:
    'bg-[var(--color-status-neutral-bg)] text-[var(--color-status-neutral-fg)]',
  success:
    'bg-[var(--color-status-success-bg)] text-[var(--color-status-success-fg)]',
  warning:
    'bg-[var(--color-status-warning-bg)] text-[var(--color-status-warning-fg)]',
  danger: 'bg-[var(--color-status-danger-bg)] text-[var(--color-status-danger-fg)]',
  info: 'bg-[var(--color-status-info-bg)] text-[var(--color-status-info-fg)]',
} as const;

type BadgeProps = React.ComponentProps<'span'> & {
  tone?: keyof typeof TONE;
};

function Badge({ tone = 'neutral', className, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-tone={tone}
      className={cn(
        'type-label inline-flex w-fit max-w-full items-center rounded-badge px-2 py-0.5 wrap-anywhere',
        TONE[tone],
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
export type { BadgeProps };
