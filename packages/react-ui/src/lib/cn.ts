import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Foundation v1.0.0 token names that tailwind-merge cannot infer on its own.
 *
 * - Radius: products define `--radius-{badge,control,inset,card,sheet}` with `@theme`,
 *   so `rounded-card` etc. must be known for `cn('rounded-card', 'rounded-none')` to keep
 *   only the last radius.
 * - Typography roles: products define `@utility type-*` (font-size + line-height +
 *   font-weight [+ letter-spacing]). They are registered as one group so the last role
 *   wins, and a role removes earlier size/leading/weight/tracking classes. A later
 *   `font-*`, `leading-*` or `tracking-*` still refines a role (Tailwind source order).
 *
 * Kept in sync with finance-harness-fe / carelog-fe `src/styles/globals.css`.
 */
export const FOUNDATION_RADII = ['badge', 'control', 'inset', 'card', 'sheet'] as const;

export const FOUNDATION_TYPE_ROLES = [
  'page-title',
  'section-title',
  'content-title',
  'key-value',
  'reading',
  'body',
  'supporting',
  'meta',
  'label',
] as const;

const twMerge = extendTailwindMerge<'type-role'>({
  extend: {
    theme: {
      radius: [...FOUNDATION_RADII],
    },
    classGroups: {
      'type-role': [{ type: [...FOUNDATION_TYPE_ROLES] }],
    },
    conflictingClassGroups: {
      'type-role': ['font-size', 'leading', 'font-weight', 'tracking'],
    },
  },
});

/** shadcn-compatible `cn`: clsx + tailwind-merge extended with Foundation tokens. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
