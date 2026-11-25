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

  describe('Foundation radius tokens', () => {
    it('resolve against each other and built-in radii', () => {
      expect(cn('rounded-card', 'rounded-inset')).toBe('rounded-inset');
      expect(cn('rounded-card', 'rounded-none')).toBe('rounded-none');
      expect(cn('rounded-xl', 'rounded-control')).toBe('rounded-control');
    });

    it('work on directional sides and keep other sides', () => {
      expect(cn('rounded-t-card', 'rounded-t-none')).toBe('rounded-t-none');
      expect(cn('rounded-card', 'rounded-t-sheet')).toBe('rounded-card rounded-t-sheet');
    });

    it('resolve against arbitrary values in both directions', () => {
      expect(cn('rounded-card', 'rounded-[3px]')).toBe('rounded-[3px]');
      expect(cn('rounded-[3px]', 'rounded-card')).toBe('rounded-card');
    });

    it('resolve only within the same variant', () => {
      expect(cn('md:rounded-card', 'md:rounded-inset')).toBe('md:rounded-inset');
      expect(cn('rounded-card', 'md:rounded-inset')).toBe('rounded-card md:rounded-inset');
    });
  });

  describe('type-* roles', () => {
    it('replace each other (last role wins), across tracked and untracked roles', () => {
      expect(cn('type-content-title', 'type-supporting')).toBe('type-supporting');
      expect(cn('type-page-title', 'type-body')).toBe('type-body');
      expect(cn('type-body', 'type-section-title')).toBe('type-section-title');
    });

    it('replace earlier size, leading and weight', () => {
      expect(cn('text-sm leading-5 font-bold', 'type-body')).toBe('type-body');
    });

    it('only tracked roles replace an earlier tracking class', () => {
      expect(cn('tracking-tight', 'type-body')).toBe('tracking-tight type-body');
      expect(cn('tracking-tight', 'type-page-title')).toBe('type-page-title');
    });

    it('keep a later refinement, colour and font family', () => {
      expect(cn('type-body', 'font-semibold')).toBe('type-body font-semibold');
      expect(cn('type-supporting', 'text-text-secondary')).toBe('type-supporting text-text-secondary');
      expect(cn('font-sans', 'type-body')).toBe('font-sans type-body');
    });

    it('resolve only within the same variant', () => {
      expect(cn('md:type-body', 'md:type-meta')).toBe('md:type-meta');
      expect(cn('type-body', 'md:type-meta')).toBe('type-body md:type-meta');
      expect(cn('dark:type-body', 'dark:type-label')).toBe('dark:type-label');
    });
  });

  it('does not drop unknown classes', () => {
    expect(cn('type-unknown', 'rounded-unknown', 'rounded-card')).toBe(
      'type-unknown rounded-unknown rounded-card',
    );
  });
});
