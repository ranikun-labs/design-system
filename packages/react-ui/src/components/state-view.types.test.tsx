import { describe, expect, it } from 'vitest';

import type { StateViewAction } from './state-view';

// 타입 계약 테스트: 아래 @ts-expect-error 줄이 실제로 컴파일 오류여야 한다(tsc --noEmit가 검사한다).
describe('StateViewAction type contract', () => {
  it('accepts button and same-app link actions', () => {
    const button: StateViewAction = { label: '확인', onClick: () => {} };
    const link: StateViewAction = { label: '이동', href: '/schedule' };
    const withRender: StateViewAction = { label: '이동', href: '/schedule', render: (p) => <a {...p} /> };
    expect([button, link, withRender]).toHaveLength(3);
  });

  it('rejects onClick together with href', () => {
    const bad = (): StateViewAction => {
      // @ts-expect-error onClick과 href는 동시에 쓸 수 없다
      return { label: 'x', onClick: () => {}, href: '/x' };
    };
    expect(typeof bad).toBe('function');
  });

  it('rejects external URLs at the type level', () => {
    const bad = (): StateViewAction => {
      // @ts-expect-error 외부 URL은 타입에서 거부된다
      return { label: 'x', href: 'https://example.com' };
    };
    expect(typeof bad).toBe('function');
  });

  it('rejects scheme URLs at the type level (protocol-relative "//" is only rejected at runtime)', () => {
    // "//evil.example"은 `/${string}` 타입에 들어가므로 타입으로는 막지 못한다. 런타임 검사가 거부한다(state-view.test.tsx).
    const bad = (): StateViewAction => {
      // @ts-expect-error javascript: 스킴은 거부된다
      return { label: 'x', href: 'javascript:alert(1)' };
    };
    expect(typeof bad).toBe('function');
  });
});
