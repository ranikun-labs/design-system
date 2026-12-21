import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { StateView } from './state-view';

describe('StateView', () => {
  it('loading announces politely (no aria-busy), and never shows actions', () => {
    render(<StateView kind="loading" title="일정을 불러오고 있어요" action={{ label: '다시', onClick: () => {} }} />);
    const el = screen.getByRole('status');
    expect(el).toHaveAttribute('aria-live', 'polite');
    expect(el).not.toHaveAttribute('aria-busy');
    expect(el).toHaveTextContent('일정을 불러오고 있어요');
    expect(screen.queryByRole('button')).toBeNull();
    expect(el.querySelector('[data-slot="state-view-spinner"]')?.className).toContain(
      'motion-reduce:animate-none',
    );
  });

  it('error uses role=alert with text label and does not take focus', () => {
    render(<StateView kind="error" title="일정을 불러오지 못했어요" description="다시 불러와 주세요." />);
    const el = screen.getByRole('alert');
    expect(el).toHaveTextContent('오류');
    expect(el).toHaveTextContent('다시 불러와 주세요.');
    expect(el).not.toHaveAttribute('tabindex');
    expect(document.body).toHaveFocus();
  });

  it('empty has no live role and renders icon hidden from AT', () => {
    render(<StateView kind="empty" title="아직 일정이 없어요" icon={<i data-testid="ic" />} />);
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByTestId('ic').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders no button when action is omitted, even with secondaryAction', () => {
    render(<StateView kind="empty" title="없어요" secondaryAction={{ label: '닫기', onClick: () => {} }} />);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('has exactly one primary action; secondary is ghost', () => {
    const onClick = vi.fn();
    render(
      <StateView
        kind="error"
        title="실패"
        action={{ label: '다시 시도', onClick }}
        secondaryAction={{ label: '나중에', onClick: () => {} }}
      />,
    );
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(2);
    expect(buttons.filter((b) => b.className.includes('bg-primary'))).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: '다시 시도' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('uses theme variables only (no literal colors)', () => {
    const { container } = render(<StateView kind="error" title="x" action={{ label: 'y', onClick: () => {} }} />);
    expect(container.innerHTML).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgb\(|blue/);
  });
});
