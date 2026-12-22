import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Input } from './input';

describe('Input', () => {
  it('connects the label and hint to the input', () => {
    render(<Input label="연결 이름" hint="20자 이내로 적어 주세요." />);
    const input = screen.getByLabelText('연결 이름');
    expect(input).not.toHaveAttribute('aria-invalid');
    const hint = screen.getByText('20자 이내로 적어 주세요.');
    expect(input.getAttribute('aria-describedby')).toBe(hint.id);
  });

  it('marks the error state with aria-invalid, aria-describedby and role=alert', () => {
    render(<Input label="연결 이름" error="연결 이름을 적어 주세요." hint="무시됨" />);
    const input = screen.getByLabelText('연결 이름');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('연결 이름을 적어 주세요.');
    expect(input.getAttribute('aria-describedby')).toBe(alert.id);
    expect(screen.queryByText('무시됨')).toBeNull();
  });

  it('fixes the typed text at 16/24 while height and padding stay with the product', () => {
    render(<Input label="이름" />);
    const input = screen.getByLabelText('이름');
    expect(input.className).toContain('text-[16px]');
    expect(input.className).toContain('leading-[24px]');
    expect(input.className).not.toContain('type-body');
    expect(input.className).toContain('h-[var(--layout-control-height,44px)]');
    expect(input.className).toContain('focus-visible:outline-offset-2');
    expect(input.parentElement?.className).toMatch(/\bgap-2\b/);
  });

  it('disabled keeps the locked value readable: control surface + tertiary text, no opacity fade', () => {
    render(<Input label="이름" disabled defaultValue="잠긴 값" />);
    const input = screen.getByLabelText('이름');
    expect(input).toBeDisabled();
    expect(input.className).toContain('disabled:bg-[var(--color-surface-control,');
    expect(input.className).toContain('disabled:text-[var(--color-text-tertiary,');
    expect(input.className).toContain('disabled:placeholder:text-[var(--color-text-tertiary,');
    expect(input.className).not.toContain('disabled:opacity-50');
  });
});
