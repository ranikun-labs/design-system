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
});
