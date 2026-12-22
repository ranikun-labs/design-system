import * as React from 'react';

import { cn } from '../lib/cn';
import { StatusPrefix } from '../lib/status-prefix';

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
  /**
   * 스크린리더가 제목 앞에 읽는 상태 이름(화면에는 안 보임). 뒤에 ": "가 붙으므로 기호 없이 넘긴다. 예: `Error`.
   * **기본값은 한국어다**(안내·완료·주의·오류). 다국어 제품은 화면 언어의 문구를 반드시 넘긴다. 한국어 기본값은 앞으로 없앨 예정이다.
   * 빈 문자열이면 상태 이름을 읽지 않는다. 제목이 상태를 이미 말할 때만 쓴다.
   */
  statusLabel?: string;
  /** 보조 설명. 필수 정보는 줄바꿈으로 모두 보인다(말줄임 없음). */
  children?: React.ReactNode;
};

/**
 * 공통 상태 표현. 색 + 표식 + 제목 텍스트로 전달하고,
 * info/success는 role=status, warning/error는 role=alert로 알린다.
 */
function StatusNotice({ tone = 'info', title, statusLabel, children, className, ...props }: StatusNoticeProps) {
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
          <StatusPrefix label={statusLabel ?? t.label} />
          {title}
        </p>
        {children ? <div className="type-supporting wrap-anywhere">{children}</div> : null}
      </div>
    </div>
  );
}

export { StatusNotice };
export type { StatusNoticeProps };
