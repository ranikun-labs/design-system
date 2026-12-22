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

  it('statusLabel replaces the Korean status name so an English screen has no Korean text', () => {
    render(
      <>
        <StatusNotice tone="info" title="Heads up" statusLabel="Info" />
        <StatusNotice tone="success" title="Saved" statusLabel="Done" />
        <StatusNotice tone="warning" title="Check the date" statusLabel="Warning" />
        <StatusNotice tone="error" title="The lookup failed" statusLabel="Error" />
      </>,
    );
    expect(document.body.innerHTML).not.toMatch(/[가-힣]/);
    expect(document.body.innerHTML).not.toMatch(/statuslabel/i);
    expect(screen.getByText('The lookup failed').textContent).toBe('Error: The lookup failed');
  });

  it('keeps the Korean defaults, and an empty statusLabel leaves no stray separator', () => {
    render(
      <>
        <StatusNotice tone="info" title="가" />
        <StatusNotice tone="success" title="나" />
        <StatusNotice tone="warning" title="다" />
        <StatusNotice tone="error" title="라" />
        <StatusNotice tone="error" title="마" statusLabel="" />
        <StatusNotice tone="error" title="바" statusLabel=" " />
      </>,
    );
    const titles = Array.from(document.querySelectorAll('p')).map((p) => p.textContent);
    expect(titles).toEqual(['안내: 가', '완료: 나', '주의: 다', '오류: 라', '마', '바']);
  });
});
