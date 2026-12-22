import * as React from 'react';

import { cn } from '../lib/cn';

const TONE = {
  info: {
    box: 'bg-[var(--color-status-info-bg,var(--color-info-bg))] text-[var(--color-status-info-fg,var(--color-info))]',
    mark: 'i',
    label: '안내',
    role: 'status',
  },
  success: {
    box: 'bg-[var(--color-status-success-bg,var(--color-success-bg))] text-[var(--color-status-success-fg,var(--color-success))]',
    mark: '✓',
    label: '완료',
    role: 'status',
  },
  warning: {
    box: 'bg-[var(--color-status-warning-bg,var(--color-warning-bg))] text-[var(--color-status-warning-fg,var(--color-warning))]',
    mark: '!',
    label: '주의',
    role: 'alert',
  },
  error: {
    box: 'bg-[var(--color-status-danger-bg,var(--color-danger-bg))] text-[var(--color-status-danger-fg,var(--destructive))]',
    mark: '!',
    label: '오류',
    role: 'alert',
  },
} as const;

type StatusNoticeProps = Omit<React.ComponentProps<'div'>, 'title'> & {
  tone?: keyof typeof TONE;
  title: React.ReactNode;
  /** 보조 설명. 필수 정보는 줄바꿈으로 모두 보인다(말줄임 없음). */
  children?: React.ReactNode;
};

/**
 * 공통 상태 표현. 색 + 표식 + 제목 텍스트로 전달하고,
 * info/success는 role=status, warning/error는 role=alert로 알린다.
 */
function StatusNotice({ tone = 'info', title, children, className, ...props }: StatusNoticeProps) {
  const t = TONE[tone];
  return (
    <div
      data-slot="status-notice"
      data-tone={tone}
      role={t.role}
      className={cn('flex gap-3 rounded-inset p-4', t.box, className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className="type-label mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-current"
      >
        {t.mark}
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="type-content-title wrap-anywhere">
          <span className="sr-only">{t.label}: </span>
          {title}
        </p>
        {children ? <div className="type-supporting wrap-anywhere">{children}</div> : null}
      </div>
    </div>
  );
}

export { StatusNotice };
export type { StatusNoticeProps };
