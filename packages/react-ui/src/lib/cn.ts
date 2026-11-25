import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Foundation v1.0.0 token names that tailwind-merge cannot infer on its own.
 *
 * - Radius: products define `--radius-{badge,control,inset,card,sheet}` with `@theme`,
 *   so `rounded-card` etc. must be known for `cn('rounded-card', 'rounded-none')` to keep
 *   only the last radius.
 * - Typography roles: products define `@utility type-*`. Every role sets font-size,
 *   line-height and font-weight; only the TRACKED roles also set letter-spacing. Roles
 *   replace each other (last wins) and remove earlier size/leading/weight classes. Only a
 *   tracked role removes an earlier `tracking-*`, so `cn('tracking-tight', 'type-body')`
 *   keeps the tracking (type-body defines none). A later `font-*`, `leading-*` or
 *   `tracking-*` still refines a role.
 *
 * Kept in sync with finance-harness-fe@2ae32e3 / carelog-fe@9c3a028 `src/styles/globals.css`.
 */
export const FOUNDATION_RADII = ['badge', 'control', 'inset', 'card', 'sheet'] as const;

/** Roles whose `@utility` also sets letter-spacing. */
export const FOUNDATION_TRACKED_TYPE_ROLES = ['page-title', 'section-title', 'key-value'] as const;

/** Roles that set size, leading and weight only. */
export const FOUNDATION_UNTRACKED_TYPE_ROLES = [
  'content-title',
  'reading',
  'body',
  'supporting',
  'meta',
  'label',
] as const;

export const FOUNDATION_TYPE_ROLES = [
  ...FOUNDATION_TRACKED_TYPE_ROLES,
  ...FOUNDATION_UNTRACKED_TYPE_ROLES,
] as const;

const twMerge = extendTailwindMerge<'type-role' | 'type-role-tracked'>({
  extend: {
    theme: {
      radius: [...FOUNDATION_RADII],
    },
    classGroups: {
      'type-role': [{ type: [...FOUNDATION_UNTRACKED_TYPE_ROLES] }],
      'type-role-tracked': [{ type: [...FOUNDATION_TRACKED_TYPE_ROLES] }],
    },
    conflictingClassGroups: {
      'type-role': ['type-role-tracked', 'font-size', 'leading', 'font-weight'],
      'type-role-tracked': ['type-role', 'font-size', 'leading', 'font-weight', 'tracking'],
    },
  },
});

/** shadcn-compatible `cn`: clsx + tailwind-merge extended with Foundation tokens. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
