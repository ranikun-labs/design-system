import { realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

import { Card, cn } from '@ranikun-labs/react-ui';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

const fromApp = createRequire(import.meta.url);
// The package is ESM-only (`exports` has no `require`), so locate it via its exported
// package.json, then resolve as the package's own `import 'react'` would: from its entry.
const packageDir = dirname(fromApp.resolve('@ranikun-labs/react-ui/package.json'));
const packageEntry = join(packageDir, 'dist/index.js');
const fromPackage = createRequire(packageEntry);

describe('consumer fixture', () => {
  it('renders the package Card through the package entry point', () => {
    render(
      <Card className="w-full" data-testid="card">
        본문
      </Card>,
    );
    const card = screen.getByTestId('card');
    expect(card.className).toContain('rounded-card');
    expect(card.className).toContain('w-full');
    expect(screen.getByText('본문')).not.toBeNull();
  });

  it('resolves the package to its built ESM entry', () => {
    expect(realpathSync(packageEntry)).toMatch(/packages\/react-ui\/dist\/index\.js$/);
  });

  it('makes the package load the same React copy as the app (peerDependency, no duplicate)', () => {
    for (const id of ['react', 'react-dom', 'react/jsx-runtime']) {
      expect(realpathSync(fromPackage.resolve(id))).toBe(realpathSync(fromApp.resolve(id)));
    }
  });

  it('exposes cn with the Foundation token extension', () => {
    expect(cn('rounded-card', 'rounded-inset')).toBe('rounded-inset');
  });
});

