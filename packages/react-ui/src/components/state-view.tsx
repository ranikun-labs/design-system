import * as React from 'react';

import { buttonClassName } from '../lib/button-classes';
import { cn } from '../lib/cn';
import { StatusPrefix } from '../lib/status-prefix';
import { isSameAppHref } from '../lib/same-app-href';
import { Button } from './button';

type StateViewButtonAction = {
  label: React.ReactNode;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  href?: never;
  render?: never;
};

/** 제품이 자기 라우터 링크를 그릴 때 받는 값. aria-label·data-*는 render 안에서 직접 붙인다. */
type StateViewLinkRenderProps = {
  href: string;
  className: string;
  children: React.ReactNode;
  'data-slot': string;
};

type StateViewLinkAction = {
  label: React.ReactNode;
  /** 같은 앱 경로만 허용(`/`로 시작). 외부 URL·스킴은 타입에서 거부된다. `//`로 시작하는 값은 타입을 통과하므로 런타임에서만 거부된다. */
  href: `/${string}`;
  /** 없으면 `<a href>`로 그린다. 제품 라우터 Link를 쓰려면 render로 넘긴다. */
  render?: (props: StateViewLinkRenderProps) => React.ReactElement;
  onClick?: never;
};

type StateViewAction = StateViewButtonAction | StateViewLinkAction;

type StateViewProps = Omit<React.ComponentProps<'div'>, 'title'> & {
  /** 화면이 지금 어떤 상태인지. loading=불러오는 중, empty=보여줄 것이 없음, error=불러오지 못함. */
  kind: 'loading' | 'empty' | 'error';
  /** 현재 상태 한 줄. 제품이 문구를 넘긴다(패키지에 제품 문구 없음). */
  title: React.ReactNode;
  /**
   * `kind="error"`에서 스크린리더가 제목 앞에 읽는 상태 이름(화면에는 안 보임). 뒤에 ": "가 붙으므로 기호 없이 넘긴다. 예: `Error`.
   * **기본값은 한국어 `오류`다.** 다국어 제품은 화면 언어의 문구를 반드시 넘긴다. 한국어 기본값은 앞으로 없앨 예정이다.
   * 빈 문자열이면 읽지 않는다. loading·empty에서는 쓰지 않으므로 `kind`가 바뀌는 자리에 늘 넘겨도 된다.
   */
  statusLabel?: string;
  /** 이유나 안내 한 문장. */
  description?: React.ReactNode;
  /** 다음 행동 1개(버튼 또는 같은 앱 링크). 주 행동은 하나뿐이며 강도는 `actionVariant`가 정한다. loading에서는 그리지 않는다. */
  action?: StateViewAction;
  /** 다음 행동의 강도. 기본 `primary`. 목록·복기 0건처럼 Strong을 두지 않는 화면은 `subtle`을 쓴다. */
  actionVariant?: 'primary' | 'subtle';
  /** 보조 행동(ghost, 버튼 또는 링크). action이 유효할 때만 그려진다. loading에서는 그리지 않는다. */
  secondaryAction?: StateViewAction;
  /** empty에서 쓰는 장식 아이콘(스크린리더에서 숨김). */
  icon?: React.ReactNode;
};

type ResolvedAction =
  | { kind: 'button'; label: React.ReactNode; onClick: React.MouseEventHandler<HTMLButtonElement> }
  | { kind: 'link'; label: React.ReactNode; href: string; render?: StateViewLinkAction['render'] };

/*
 * 행동 검사. 잘못된 href는 그 행동만 그리지 않고 console.error로 필드 이름만 알린다(값은 출력하지 않는다).
 * 화면 전체는 throw로 깨지 않는다.
 */
function resolveAction(action: StateViewAction | undefined, field: string): ResolvedAction | null {
  if (!action) return null;
  if (action.href === undefined && typeof action.onClick !== 'function') {
    console.error(`[StateView] ${field} 에 href 또는 onClick이 없어 행동을 그리지 않았습니다.`);
    return null;
  }
  if (action.href !== undefined) {
    if (!isSameAppHref(action.href)) {
      console.error(`[StateView] ${field}.href 가 같은 앱 경로(/ 로 시작)가 아니어서 행동을 그리지 않았습니다.`);
      return null;
    }
    return { kind: 'link', label: action.label, href: action.href, render: action.render };
  }
  return { kind: 'button', label: action.label, onClick: action.onClick };
}

function renderAction(a: ResolvedAction, variant: 'primary' | 'subtle' | 'ghost') {
  if (a.kind === 'button') {
    return (
      <Button variant={variant} onClick={a.onClick}>
        {a.label}
      </Button>
    );
  }
  const className = cn(buttonClassName(variant, 'md'), 'no-underline');
  const children = <span className="min-w-0 wrap-anywhere">{a.label}</span>;
  const linkProps: StateViewLinkRenderProps = {
    href: a.href,
    className,
    children,
    'data-slot': 'state-view-link',
  };
  return a.render ? a.render(linkProps) : <a {...linkProps} />;
}

/**
 * 로딩·빈 화면·오류를 "현재 상태 1 + 설명 1 + 다음 행동 1" 한 형식으로 보여준다.
 * - loading: role=status, aria-live=polite. 스피너는 reduced motion에서 멈춘다.
 * - error: role=alert(알리기만 하고 포커스를 옮기지 않는다). 색 + 표식 + 상태 이름(`statusLabel`).
 * - empty: 정적 안내(역할 없음).
 * 색은 Theme CSS 변수만 참조한다.
 * 안내가 읽히도록 같은 자리에 StateView를 둔 채 `kind`만 바꾼다. aria-busy는 필요하면 제품의 내용 컨테이너에 둔다.
 * 페이지 안 짧은 알림은 StatusNotice, 영역 전체를 대신하는 상태 화면은 StateView.
 */
function StateView({
  kind,
  title,
  statusLabel,
  description,
  action,
  actionVariant = 'primary',
  secondaryAction,
  icon,
  className,
  ...props
}: StateViewProps) {
  const isLoading = kind === 'loading';
  const isError = kind === 'error';
  const primary = resolveAction(action, 'action');
  // secondaryAction은 action이 유효할 때만 그린다.
  const secondaryResolved = resolveAction(secondaryAction, 'secondaryAction');
  const secondary = primary ? secondaryResolved : null;
  return (
    <div
      data-slot="state-view"
      data-kind={kind}
      role={isLoading ? 'status' : isError ? 'alert' : undefined}
      aria-live={isLoading ? 'polite' : undefined}
      className={cn('flex flex-col items-center gap-3 px-6 py-10 text-center', className)}
      {...props}
    >
      {isLoading ? (
        <span
          aria-hidden="true"
          data-slot="state-view-spinner"
          className="size-6 shrink-0 animate-spin rounded-full border-2 border-text-secondary border-t-transparent motion-reduce:animate-none"
        />
      ) : isError ? (
        <span
          aria-hidden="true"
          className="type-label flex size-6 shrink-0 items-center justify-center rounded-full border border-current text-[var(--color-status-danger-fg,var(--destructive))]"
        >
          !
        </span>
      ) : icon ? (
        <div aria-hidden="true" className="text-text-secondary">
          {icon}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-col gap-2">
        <p className="type-content-title text-foreground wrap-anywhere">
          {isError ? <StatusPrefix label={statusLabel ?? '오류'} /> : null}
          {title}
        </p>
        {description ? (
          <p className="type-supporting text-text-secondary max-w-prose wrap-anywhere">
            {description}
          </p>
        ) : null}
      </div>
      {!isLoading && primary ? (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {renderAction(primary, actionVariant)}
          {secondary ? renderAction(secondary, 'ghost') : null}
        </div>
      ) : null}
    </div>
  );
}

export { StateView };
export type {
  StateViewProps,
  StateViewAction,
  StateViewButtonAction,
  StateViewLinkAction,
  StateViewLinkRenderProps,
};
