import { fireEvent, render, screen } from '@testing-library/react';
import type * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { buttonClassName } from '../lib/button-classes';
import { Button } from './button';

describe('Button', () => {
  it('renders variants from Theme aliases without hardcoded colors', () => {
    render(
      <>
        <Button>기본</Button>
        <Button variant="destructive">삭제</Button>
      </>,
    );
    expect(screen.getByRole('button', { name: '기본' }).className).toContain('bg-primary');
    expect(screen.getByRole('button', { name: '삭제' }).className).toContain('bg-destructive');
    expect(document.body.innerHTML).not.toMatch(/#[0-9a-f]{3,8}\b/i);
  });

  it('defaults to type=button and calls onClick', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>누르기</Button>);
    const button = screen.getByRole('button', { name: '누르기' });
    expect(button).toHaveAttribute('type', 'button');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('blocks clicks and sets aria-busy while loading, and when disabled', () => {
    const onClick = vi.fn();
    render(
      <>
        <Button loading onClick={onClick}>
          저장
        </Button>
        <Button disabled onClick={onClick}>
          막힘
        </Button>
      </>,
    );
    const loading = screen.getByRole('button', { name: '저장' });
    expect(loading).toHaveAttribute('aria-busy', 'true');
    expect(loading).toHaveAttribute('aria-disabled', 'true');
    expect(loading).toHaveTextContent('저장');
    fireEvent.click(loading);
    fireEvent.click(screen.getByRole('button', { name: '막힘' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('loading ends the click at the button: no parent click, no form submit, no pass-through, no hover style', () => {
    const parent = vi.fn();
    const submit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(
      <div onClick={parent}>
        <form onSubmit={submit}>
          <Button type="submit" loading>
            저장
          </Button>
        </form>
        <Button>보통</Button>
      </div>,
    );
    const loading = screen.getByRole('button', { name: '저장' });
    loading.focus();
    expect(fireEvent.click(loading)).toBe(false); // 기본 동작(제출·이동)이 막혔다
    expect(parent).not.toHaveBeenCalled();
    expect(submit).not.toHaveBeenCalled();
    expect(loading).toHaveFocus();
    expect(loading.className).not.toMatch(/pointer-events-none|hover:|active:/);
    fireEvent.click(screen.getByRole('button', { name: '보통' }));
    expect(parent).toHaveBeenCalledTimes(1);
  });

  it('has the subtle intensity and Disabled uses control surface + tertiary text', () => {
    render(
      <>
        <Button variant="subtle">연한</Button>
        <Button disabled>막힘</Button>
      </>,
    );
    expect(screen.getByRole('button', { name: '연한' }).className).toContain('bg-brand-subtle');
    const disabled = screen.getByRole('button', { name: '막힘' });
    expect(disabled).toBeDisabled();
    expect(disabled.className).toContain('disabled:bg-[var(--color-surface-control,');
    expect(disabled.className).toContain('disabled:text-[var(--color-text-tertiary,');
  });

  it('filled variants share one disabled look, text-only variants drop the surface, and loading alone is not disabled', () => {
    const variants = ['primary', 'subtle', 'secondary', 'ghost', 'destructive', 'text-neutral', 'danger-text'] as const;
    render(
      <>
        {variants.map((v) => (
          <Button key={v} variant={v} disabled>
            {v}
          </Button>
        ))}
        <Button loading>저장 중</Button>
      </>,
    );
    for (const v of variants) {
      const { className } = screen.getByRole('button', { name: v });
      const textOnly = ['ghost', 'text-neutral', 'danger-text'].includes(v);
      const disabled = className.split(' ').filter((c) => /^disabled:(bg|text)-/.test(c));
      expect(disabled).toHaveLength(2);
      expect(disabled[0]).toContain(textOnly ? 'bg-transparent' : '--color-surface-control');
      expect(disabled[1]).toContain(textOnly ? '--color-text-disabled' : '--color-text-tertiary');
    }
    expect(screen.getByRole('button', { name: '저장 중' })).not.toBeDisabled();
  });

  it('supports two sizes', () => {
    render(
      <>
        <Button size="sm">작게</Button>
        <Button>보통</Button>
      </>,
    );
    expect(screen.getByRole('button', { name: '작게' }).className).toContain('size-control-small');
    expect(screen.getByRole('button', { name: '보통' }).className).toContain('layout-control-height');
  });

  it('md uses the content-title role; sm keeps the visual height and widens only the hit area to 44', () => {
    render(
      <>
        <Button>보통</Button>
        <Button size="sm">작게</Button>
      </>,
    );
    const md = screen.getByRole('button', { name: '보통' }).className;
    expect(md).toContain('type-content-title');
    expect(md).not.toMatch(/type-body|after:/);
    const sm = screen.getByRole('button', { name: '작게' }).className;
    expect(sm).toContain('h-[var(--size-control-small,36px)]');
    expect(sm).toContain('after:h-[max(100%,var(--size-touch-min,44px))]');
  });

  it('height is a minimum so long labels grow the button instead of overflowing', () => {
    render(
      <>
        <Button>보통</Button>
        <Button size="sm">작게</Button>
      </>,
    );
    for (const name of ['보통', '작게']) {
      const classes = screen.getByRole('button', { name }).className.split(' ');
      expect(classes.some((c) => c.startsWith('min-h-['))).toBe(true);
      expect(classes.some((c) => c.startsWith('h-'))).toBe(false);
    }
  });

  it('secondary reads surface.control first and falls back to the product aliases', () => {
    render(<Button variant="secondary">취소</Button>);
    expect(screen.getByRole('button', { name: '취소' }).className).toContain(
      'bg-[var(--color-surface-control,var(--control,var(--secondary)))]',
    );
  });

  it('hover never lowers opacity (contrast must not depend on what is behind the button)', () => {
    const variants = ['primary', 'subtle', 'secondary', 'ghost', 'destructive', 'text-neutral', 'danger-text'] as const;
    render(
      <>
        {variants.map((v) => (
          <Button key={v} variant={v}>
            {v}
          </Button>
        ))}
      </>,
    );
    for (const v of variants) {
      const { className } = screen.getByRole('button', { name: v });
      expect(className).toContain('hover:');
      expect(className).not.toContain('opacity');
    }
  });

  it('only primary has a pressed surface (brand.deep), without limiting it to enabled form controls', () => {
    const variants = ['subtle', 'secondary', 'ghost', 'destructive', 'text-neutral', 'danger-text'] as const;
    expect(buttonClassName('primary', 'md')).toContain('active:bg-brand-deep');
    expect(buttonClassName('primary', 'md')).not.toContain('enabled:'); // 링크 모양 버튼에서도 눌림이 보여야 한다
    expect(buttonClassName('primary', 'md', true)).not.toContain('active:');
    for (const v of variants) expect(buttonClassName(v, 'md')).not.toContain('active:');
  });

  it('text-neutral and danger-text are transparent text buttons', () => {
    render(
      <>
        <Button variant="text-neutral">숨기기</Button>
        <Button variant="danger-text">취소 처리</Button>
      </>,
    );
    const neutral = screen.getByRole('button', { name: '숨기기' }).className;
    expect(neutral).toContain('bg-transparent');
    expect(neutral).toContain('text-text-secondary');
    const danger = screen.getByRole('button', { name: '취소 처리' }).className;
    expect(danger).toContain('bg-transparent');
    expect(danger).toContain('text-[var(--color-status-danger-fg,var(--destructive))]');
  });

  it('loading keeps the visible label, stops spinning under reduced motion, and offsets the spinner width', () => {
    render(<Button loading>저장</Button>);
    const button = screen.getByRole('button', { name: '저장' });
    const [spinner, label] = Array.from(button.children);
    expect(spinner).toHaveAttribute('aria-hidden', 'true');
    expect(spinner?.className).toContain('motion-reduce:animate-none');
    // 스피너 12 + 간격 4 = 음수 여백 8 + 8
    expect(spinner?.className).toMatch(/-ms-2\b.*\bsize-3\b/);
    expect(button.className).toMatch(/\bgap-1\b/);
    expect(label?.className).toContain('-me-2');
    expect(label).toHaveTextContent('저장');
  });
});
