// upstream: finance-harness-fe@2ae32e3:src/components/ui/card.tsx (cn import path changed; section padding reads --layout-card-padding since 0.4.0)
import * as React from 'react';

import { cn } from '../lib/cn';

/**
 * Foundation v1: 테두리·그림자 없이 page 대비 surface로 구분한다(반경 16).
 * `inset`은 카드 안의 면(반경 12) — 중첩은 inset만 허용한다.
 * Header·Content·Footer 여백은 제품의 `--layout-card-padding`을 읽고, 없으면 20px이다.
 * Header의 제목-설명 간격은 `--layout-item-gap`을 읽고, 없으면 이전 값 6px이다.
 * 화면별 padding/레이아웃은 호출부 책임.
 */
function Card({
  className,
  inset = false,
  ...props
}: React.ComponentProps<'div'> & { inset?: boolean }) {
  return (
    <div
      data-slot="card"
      className={cn(
        inset
          ? 'bg-inset text-card-foreground rounded-inset'
          : 'bg-card text-card-foreground rounded-card',
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn('flex flex-col gap-[var(--layout-item-gap,6px)] p-[var(--layout-card-padding,20px)]', className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-title" className={cn('type-content-title', className)} {...props} />;
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      className={cn('type-supporting text-text-secondary', className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-content" className={cn('p-[var(--layout-card-padding,20px)] pt-0', className)} {...props} />;
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn('flex items-center p-[var(--layout-card-padding,20px)] pt-0', className)}
      {...props}
    />
  );
}

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
