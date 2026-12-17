import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { StatusNotice } from './status-notice';

describe('StatusNotice', () => {
  it('uses role=status for info/success and role=alert for warning/error', () => {
    render(
      <>
        <StatusNotice tone="info" title="안내 제목" />
        <StatusNotice tone="success" title="성공 제목" />
        <StatusNotice tone="warning" title="주의 제목" />
        <StatusNotice tone="error" title="오류 제목" />
      </>,
    );
    expect(screen.getAllByRole('status')).toHaveLength(2);
    expect(screen.getAllByRole('alert')).toHaveLength(2);
  });

  it('shows title and description as text, not by color alone', () => {
    render(
      <StatusNotice tone="error" title="저장하지 못했어요">
        입력한 내용은 그대로 있어요.
      </StatusNotice>,
    );
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('저장하지 못했어요');
    expect(alert).toHaveTextContent('입력한 내용은 그대로 있어요.');
    expect(alert).toHaveTextContent('오류');
  });
});
