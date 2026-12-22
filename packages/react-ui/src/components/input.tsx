import * as React from 'react';

import { cn } from '../lib/cn';
import { DISABLED } from '../lib/disabled-classes';

type InputProps = Omit<React.ComponentProps<'input'>, 'id'> & {
  id?: string;
  label: React.ReactNode;
  /** 도움말. 오류가 없을 때 보인다. */
  hint?: React.ReactNode;
  /** 있으면 오류 상태. aria-invalid와 aria-describedby가 연결된다. */
  error?: React.ReactNode;
};

/** label 연결·도움말·오류를 한 묶음으로 가진 텍스트 입력. 문구는 호출부가 넘긴다. */
function Input({ id, label, hint, error, className, ...props }: InputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const messageId = `${inputId}-message`;
  const hasError = Boolean(error);
  const message = hasError ? error : hint;

  return (
    <div data-slot="input" className="flex min-w-0 flex-col gap-2">
      <label htmlFor={inputId} className="type-label text-foreground">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={hasError || undefined}
        aria-describedby={message ? messageId : undefined}
        // 글자는 제품 밀도와 무관하게 16/24 고정(iOS 입력 확대 방지, docs/04-guidelines.md §5). 높이·여백은 제품이 정한다.
        className={cn(
          'h-[var(--layout-control-height,44px)] w-full min-w-0 rounded-control border bg-card px-3 text-[16px] leading-[24px] font-normal text-foreground',
          'placeholder:text-muted-foreground',
          // 잠긴 값을 읽을 수 있게 흐리게(opacity) 하지 않는다. 안내 글자가 값보다 진해지지 않게 같은 색을 쓴다.
          DISABLED,
          'disabled:opacity-100 disabled:placeholder:text-[var(--color-text-tertiary,var(--text-tertiary,var(--muted-foreground)))]',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
          hasError ? 'border-destructive' : 'border-input',
          className,
        )}
        {...props}
      />
      {message ? (
        <p
          id={messageId}
          role={hasError ? 'alert' : undefined}
          className={cn(
            'type-supporting wrap-anywhere',
            hasError ? 'text-[var(--color-status-danger-fg,var(--destructive))]' : 'text-muted-foreground',
          )}
        >
          {hasError ? <span aria-hidden="true">! </span> : null}
          {message}
        </p>
      ) : null}
    </div>
  );
}

export { Input };
export type { InputProps };
