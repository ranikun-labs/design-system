import { describe, expect, it } from 'vitest';

import { cn } from './cn';

describe('cn', () => {
  it('keeps clsx behaviour (conditionals, arrays, falsy values)', () => {
    expect(cn('a', false && 'b', ['c', null], { d: true, e: false })).toBe('a c d');
  });

  it('keeps default shadcn/tailwind-merge conflicts', () => {
    expect(cn('p-5', 'p-3')).toBe('p-3');
    expect(cn('bg-card', 'bg-inset')).toBe('bg-inset');
    expect(cn('text-foreground', 'text-text-secondary')).toBe('text-text-secondary');
    expect(cn('rounded-lg', 'rounded-md')).toBe('rounded-md');
  });

  it('resolves Foundation radius tokens against each other and built-in radii', () => {
    expect(cn('rounded-card', 'rounded-inset')).toBe('rounded-inset');
    expect(cn('rounded-card', 'rounded-none')).toBe('rounded-none');
    expect(cn('rounded-xl', 'rounded-control')).toBe('rounded-control');
    expect(cn('rounded-card', 'rounded-t-sheet')).toBe('rounded-card rounded-t-sheet');
  });

  it('treats type-* roles as one group (last role wins)', () => {
    expect(cn('type-content-title', 'type-supporting')).toBe('type-supporting');
  });

  it('lets a role replace earlier size/leading/weight/tracking classes', () => {
    expect(cn('text-sm leading-5 font-bold tracking-tight', 'type-body')).toBe('type-body');
  });

  it('keeps a later weight refinement and colour next to a role', () => {
    expect(cn('type-body', 'font-semibold')).toBe('type-body font-semibold');
    expect(cn('type-supporting', 'text-text-secondary')).toBe('type-supporting text-text-secondary');
  });

  it('does not drop unknown classes', () => {
    expect(cn('type-unknown', 'rounded-unknown', 'rounded-card')).toBe(
      'type-unknown rounded-unknown rounded-card',
    );
  });
});
