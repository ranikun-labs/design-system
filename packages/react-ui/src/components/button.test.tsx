import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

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

  it('has the subtle intensity and Disabled uses control surface + disabled text', () => {
    render(
      <>
        <Button variant="subtle">연한</Button>
        <Button disabled>막힘</Button>
      </>,
    );
    expect(screen.getByRole('button', { name: '연한' }).className).toContain('bg-brand-subtle');
    const disabled = screen.getByRole('button', { name: '막힘' });
    expect(disabled).toBeDisabled();
    expect(disabled.className).toContain('disabled:bg-control');
    expect(disabled.className).toContain('disabled:text-text-disabled');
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
});
