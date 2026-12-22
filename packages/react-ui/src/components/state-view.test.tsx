import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { buttonClassName } from '../lib/button-classes';
import { Button } from './button';
import { Input } from './input';
import { StateView, type StateViewLinkRenderProps } from './state-view';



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

  it('title and description are 8px apart (related items)', () => {
    render(<StateView kind="empty" title="제목" description="설명" />);
    expect(screen.getByText('설명').parentElement?.className).toMatch(/\bgap-2\b/);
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

  it('keeps the {label, onClick} button contract unchanged', () => {
    const onClick = vi.fn();
    render(<StateView kind="empty" title="없어요" action={{ label: '추가', onClick }} />);
    const btn = screen.getByRole('button', { name: '추가' });
    expect(btn.tagName).toBe('BUTTON');
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders a same-app link as <a href> with role=link (never a button wrapping a link)', () => {
    render(<StateView kind="empty" title="없어요" action={{ label: '일정 보기', href: '/schedule?day=1#top' }} />);
    const link = screen.getByRole('link', { name: '일정 보기' });
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/schedule?day=1#top');
    expect(link).toHaveAttribute('data-slot', 'state-view-link');
    expect(screen.queryByRole('button')).toBeNull();
    expect(link.querySelector('a')).toBeNull();
  });

  it('uses the render prop when given and passes href, className, children, data-slot', () => {
    const renderLink = vi.fn((props: StateViewLinkRenderProps) => (
      <a {...props} aria-label="커스텀" data-testid="custom" />
    ));
    render(<StateView kind="error" title="실패" action={{ label: '다시', href: '/retry', render: renderLink }} />);
    expect(renderLink).toHaveBeenCalledTimes(1);
    const props = renderLink.mock.calls[0]?.[0] as StateViewLinkRenderProps;
    expect(props.href).toBe('/retry');
    expect(props.className).toContain('bg-primary');
    expect(props['data-slot']).toBe('state-view-link');
    const el = screen.getByTestId('custom');
    expect(el).toHaveAttribute('aria-label', '커스텀');
    expect(el).toHaveAttribute('href', '/retry');
  });

  it.each([
    ['//evil.example/x'],
    ['/\\evil.example'],
    ['https://example.com'],
    ['javascript:alert(1)'],
    ['mailto:a@b.c'],
    ['data:text/html,x'],
    [''],
    [' /spaced'],
    ['/has space'],
    ['/tab\there'],
    ['\u200B/zero-width'],
    ['/nl\nx'],
    ['relative/path'],
  ])('rejects unsafe href %j: no link drawn', (href) => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<StateView kind="empty" title="없어요" action={{ label: '이동', href: href as `/${string}` }} />);
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    expect(err).toHaveBeenCalled();
    err.mockRestore();
  });

  it('rejects a non-string href without throwing and logs only the field name', () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    const bad = { label: '이동', href: 12345 } as unknown as { label: string; href: `/${string}` };
    expect(() => render(<StateView kind="empty" title="없어요" action={bad} />)).not.toThrow();
    expect(screen.queryByRole('link')).toBeNull();
    expect(err).toHaveBeenCalledTimes(1);
    expect(String(err.mock.calls[0]?.[0])).toContain('action.href');
    err.mockRestore();
  });

  it('console.error never includes the rejected value', () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    const secret = 'https://secret-host.example/token=ABC123';
    render(<StateView kind="empty" title="없어요" action={{ label: 'x', href: secret as `/${string}` }} />);
    const logged = err.mock.calls.map((c) => c.map(String).join(' ')).join('\n');
    expect(logged).not.toContain('secret-host');
    expect(logged).not.toContain('ABC123');
    expect(logged).not.toContain('https');
    err.mockRestore();
  });

  it('secondaryAction link is ghost and is drawn only when action is valid', () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { rerender } = render(
      <StateView kind="error" title="실패" action={{ label: '주', href: '//bad' as `/${string}` }} secondaryAction={{ label: '보조', href: '/back' }} />,
    );
    expect(screen.queryByRole('link', { name: '보조' })).toBeNull();
    rerender(
      <StateView kind="error" title="실패" action={{ label: '주', onClick: () => {} }} secondaryAction={{ label: '보조', href: '/back' }} />,
    );
    const back = screen.getByRole('link', { name: '보조' });
    expect(back.className).toContain('bg-transparent');
    expect(back.className).toContain('text-primary');
    err.mockRestore();
  });

  it('loading never shows link or button actions', () => {
    render(<StateView kind="loading" title="불러오는 중" action={{ label: '이동', href: '/x' }} secondaryAction={{ label: '보조', href: '/y' }} />);
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('link shares the Button md classes (height, padding, type, focus ring, radius, motion)', () => {
    render(<StateView kind="empty" title="x" action={{ label: 'y', href: '/z' }} />);
    const link = screen.getByRole('link', { name: 'y' });
    for (const token of buttonClassName('primary', 'md').split(/\s+/)) {
      expect(link.className).toContain(token);
    }
    expect(link.className).toContain('h-[var(--layout-control-height,44px)]');
    expect(link.className).toContain('focus-visible:outline-ring');
  });

  it('height fallbacks exist on Button md/sm and Input, and the fallback is only used when the variable is missing', () => {
    render(
      <>
        <Button>a</Button>
        <Button size="sm">b</Button>
        <Input label="이름" />
      </>,
    );
    expect(screen.getByRole('button', { name: 'a' }).className).toContain('h-[var(--layout-control-height,44px)]');
    expect(screen.getByRole('button', { name: 'b' }).className).toContain('h-[var(--size-control-small,36px)]');
    expect(screen.getByRole('textbox', { name: '이름' }).className).toContain('h-[var(--layout-control-height,44px)]');
  });

  it('secondary/ghost and primary rules stay: exactly one bg-primary action', () => {
    render(<StateView kind="error" title="실패" action={{ label: '가', href: '/a' }} secondaryAction={{ label: '나', href: '/b' }} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
    expect(links.filter((l) => l.className.includes('bg-primary'))).toHaveLength(1);
  });

  it('does not draw an action that has neither a valid href nor an onClick function; logs the field name only', () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    const bad = { label: '없는 행동' } as unknown as { label: string; onClick: () => void };
    render(<StateView kind="empty" title="없어요" action={bad} />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
    expect(err).toHaveBeenCalledTimes(1);
    expect(String(err.mock.calls[0]?.[0])).toContain('action');
    err.mockRestore();
  });

  it('does not draw a button whose onClick is not a function (href undefined)', () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    const bad = { label: '깨진 버튼', onClick: 'nope' } as unknown as { label: string; onClick: () => void };
    render(<StateView kind="empty" title="없어요" action={bad} />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(err).toHaveBeenCalledTimes(1);
    err.mockRestore();
  });

  it('actionVariant="subtle" lowers the action emphasis for buttons and links; the default stays primary', () => {
    render(
      <>
        <StateView kind="empty" title="a" action={{ label: '기본', onClick: () => {} }} />
        <StateView kind="empty" title="b" actionVariant="subtle" action={{ label: '연한 버튼', onClick: () => {} }} />
        <StateView kind="empty" title="c" actionVariant="subtle" action={{ label: '연한 링크', href: '/new' }} />
      </>,
    );
    expect(screen.getByRole('button', { name: '기본' }).className).toContain('bg-primary');
    for (const el of [screen.getByRole('button', { name: '연한 버튼' }), screen.getByRole('link', { name: '연한 링크' })]) {
      expect(el.className).toContain('bg-brand-subtle');
      expect(el.className).not.toContain('bg-primary');
    }
  });

  it('statusLabel replaces the Korean error name; default stays, empty leaves no separator, other kinds ignore it', () => {
    const title = (ui: React.ReactElement) => {
      const { container, unmount } = render(ui);
      const text = container.querySelector('p')?.textContent;
      const html = container.innerHTML;
      unmount();
      return { text, html };
    };
    const english = title(<StateView kind="error" title="The lookup failed" statusLabel="Error" />);
    expect(english.text).toBe('Error: The lookup failed');
    expect(english.html).not.toMatch(/[가-힣]|statuslabel/i);
    expect(title(<StateView kind="error" title="불러오지 못했어요" />).text).toBe('오류: 불러오지 못했어요');
    // 번역 함수가 null을 돌려줘도(타입 밖의 값) 오류 화면이 깨지지 않고 기본값으로 읽힌다.
    expect(title(<StateView kind="error" title="Failed" statusLabel={null as unknown as string} />).text).toBe('오류: Failed');
    expect(title(<StateView kind="error" title="Failed" statusLabel="" />).text).toBe('Failed');
    expect(title(<StateView kind="loading" title="Loading" statusLabel="Error" />).text).toBe('Loading');
    expect(title(<StateView kind="empty" title="Nothing yet" statusLabel="Error" />).text).toBe('Nothing yet');
  });
});
