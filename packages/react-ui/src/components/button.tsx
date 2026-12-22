import * as React from 'react';

import { cn } from '../lib/cn';
import { buttonClassName, type ButtonSize, type ButtonVariant } from '../lib/button-classes';

type ButtonProps = React.ComponentProps<'button'> & {
  /**
   * 강조 단계. `text-neutral`은 화면의 "숨기기"처럼 강도가 낮은 행동, `danger-text`는 화면의 위험 행동에 쓴다.
   * 위험 행동의 최종 확정은 확인 Dialog의 `destructive`로 한다.
   */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 진행 중: 라벨 유지 + 스피너 + 폭 고정 + 클릭 막기(Disabled 색으로 바꾸지 않는다). aria-busy가 켜진다. */
  loading?: boolean;
};

/*
 * 로딩 중 클릭은 버튼이 받아서 여기서 끝낸다. pointer-events로 막으면 클릭이 뒤 요소(카드·링크·창)로 지나간다.
 * preventDefault는 form 제출과 링크 이동을, stopPropagation은 부모의 onClick(Enter·Space 포함)을 막는다.
 */
function swallowClick(event: React.MouseEvent<HTMLButtonElement>) {
  event.preventDefault();
  event.stopPropagation();
}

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
      onClick={loading ? swallowClick : onClick}
      className={cn(
        buttonClassName(variant, size, loading),
        loading && 'gap-1',
        className,
      )}
      {...props}
    >
      {/* 스피너 12 + 간격 4 = 16을 양쪽 음수 여백 8+8로 상쇄해, 라벨이 보이는 채로 버튼 폭이 변하지 않는다. */}
      {loading ? (
        <span
          aria-hidden="true"
          className="-ms-2 size-3 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
        />
      ) : null}
      <span className={cn('min-w-0 wrap-anywhere', loading && '-me-2')}>{children}</span>
    </button>
  );
}

export { Button };
export type { ButtonProps };
