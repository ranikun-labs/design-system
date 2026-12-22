import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';

import { Dialog } from './dialog';

function Harness({ destructive = false }: { destructive?: boolean }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        열기
      </button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="연결을 해제할까요?"
        description="언제든 다시 연결할 수 있어요."
        cancelLabel="취소"
        confirmLabel="해제"
        onConfirm={() => setOpen(false)}
        destructive={destructive}
      />
    </>
  );
}

describe('Dialog', () => {
  it('names the dialog by its title and uses alertdialog when destructive', () => {
    render(<Harness destructive />);
    fireEvent.click(screen.getByText('열기'));
    const dialog = screen.getByRole('alertdialog', { hidden: true });
    expect(dialog).toHaveAccessibleName('연결을 해제할까요?');
    expect(dialog).toHaveAccessibleDescription('언제든 다시 연결할 수 있어요.');
  });

  it('focuses cancel first when destructive, traps Tab, closes on Esc and restores focus', () => {
    render(<Harness destructive />);
    const trigger = screen.getByText('열기');
    trigger.focus();
    fireEvent.click(trigger);
    const cancel = screen.getByRole('button', { name: '취소', hidden: true });
    const confirm = screen.getByRole('button', { name: '해제', hidden: true });
    expect(document.activeElement).toBe(cancel);

    confirm.focus();
    fireEvent.keyDown(confirm, { key: 'Tab' });
    expect(document.activeElement).toBe(cancel);
    fireEvent.keyDown(cancel, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(confirm);

    const dialog = screen.getByRole('alertdialog', { hidden: true });
    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(screen.queryByText('연결을 해제할까요?')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('locks body scroll while open and releases it on close', () => {
    render(<Harness />);
    fireEvent.click(screen.getByText('열기'));
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.click(screen.getByRole('button', { name: '취소', hidden: true }));
    expect(document.body.style.overflow).not.toBe('hidden');
  });

  it('closes only the topmost dialog on Esc when nested and releases scroll lock on the last close', () => {
    function Nested() {
      const [outer, setOuter] = React.useState(false);
      const [inner, setInner] = React.useState(false);
      return (
        <>
          <button type="button" onClick={() => setOuter(true)}>
            바깥 열기
          </button>
          <Dialog open={outer} onClose={() => setOuter(false)} title="바깥" cancelLabel="바깥 취소">
            <button type="button" onClick={() => setInner(true)}>
              안쪽 열기
            </button>
            <Dialog open={inner} onClose={() => setInner(false)} title="안쪽" cancelLabel="안쪽 취소" />
          </Dialog>
        </>
      );
    }
    render(<Nested />);
    const outerTrigger = screen.getByText('바깥 열기');
    outerTrigger.focus();
    fireEvent.click(outerTrigger);
    const innerTrigger = screen.getByText('안쪽 열기', { selector: 'button' });
    innerTrigger.focus();
    fireEvent.click(innerTrigger);
    expect(document.body.style.overflow).toBe('hidden');

    const innerCancel = screen.getByRole('button', { name: '안쪽 취소', hidden: true });
    fireEvent.keyDown(innerCancel, { key: 'Escape' });
    expect(screen.queryByText('안쪽 취소')).toBeNull();
    expect(screen.getByText('바깥 취소')).toBeTruthy();
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.activeElement).toBe(innerTrigger);

    fireEvent.keyDown(screen.getByRole('button', { name: '바깥 취소', hidden: true }), { key: 'Escape' });
    expect(screen.queryByText('바깥 취소')).toBeNull();
    expect(document.body.style.overflow).not.toBe('hidden');
    expect(document.activeElement).toBe(outerTrigger);
  });

  it('caps button width on wide screens: half each for two buttons, full for a single one', () => {
    const { unmount } = render(<Harness />);
    fireEvent.click(screen.getByText('열기'));
    for (const name of ['취소', '해제']) {
      expect(screen.getByRole('button', { name, hidden: true }).className).toContain('sm:max-w-[calc(50%-4px)]');
    }
    unmount();
    render(<Dialog open onClose={() => {}} title="안내" cancelLabel="닫기" />);
    expect(screen.getByRole('button', { name: '닫기', hidden: true }).className).toContain('sm:max-w-full');
  });

  it('panel uses surface.overlay and the cancel button reads surface.control, so they differ in dark mode', () => {
    render(<Harness />);
    fireEvent.click(screen.getByText('열기'));
    const { className } = screen.getByRole('dialog', { hidden: true });
    expect(className).toContain('bg-[var(--color-surface-overlay,var(--popover,var(--card)))]');
    expect(className).not.toMatch(/\bbg-card\b/);
    expect(screen.getByRole('button', { name: '취소', hidden: true }).className).toContain('--color-surface-control');
  });
});
