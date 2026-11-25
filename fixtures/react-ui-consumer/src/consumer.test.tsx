import { realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

import { Card, cn } from '@ranikun-labs/react-ui';
import { render, screen } from '@testing-library/react';
import { createContext } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

const fromApp = createRequire(import.meta.url);
// The package is ESM-only (`exports` has no `require`), so locate it via its exported
// package.json, then resolve as the package's own `import 'react'` would: from its entry.
const packageDir = realpathSync(dirname(fromApp.resolve('@ranikun-labs/react-ui/package.json')));
const fromPackage = createRequire(join(packageDir, 'dist/index.js'));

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

  it('makes the package resolve the same React copy as the app (peerDependency)', () => {
    for (const id of ['react', 'react-dom', 'react/jsx-runtime']) {
      expect(realpathSync(fromPackage.resolve(id))).toBe(realpathSync(fromApp.resolve(id)));
    }
  });

  it("shares the app's React instance: a hook called through the package's React reads the app's Context", () => {
    // With two React copies the package-side hook has no dispatcher and throws
    // "Invalid hook call"; with one copy it reads the provider value.
    const PackageReact = fromPackage('react') as typeof import('react');
    const Theme = createContext('default');
    function Reader() {
      return PackageReact.createElement('span', { 'data-testid': 'ctx' }, PackageReact.useContext(Theme));
    }
    render(
      <Theme.Provider value="consumer">
        <Card>
          <Reader />
        </Card>
      </Theme.Provider>,
    );
    expect(screen.getByTestId('ctx').textContent).toBe('consumer');
  });

  it('renders on the server (SSR / prerender) with the app react-dom/server', () => {
    const Theme = createContext('default');
    const html = renderToString(
      <Theme.Provider value="ssr">
        <Card inset>
          <Theme.Consumer>{(v) => <span>{v}</span>}</Theme.Consumer>
        </Card>
      </Theme.Provider>,
    );
    expect(html).toContain('data-slot="card"');
    expect(html).toContain('rounded-inset');
    expect(html).toContain('<span>ssr</span>');
  });

  it('exposes cn with the Foundation token extension', () => {
    expect(cn('rounded-card', 'rounded-inset')).toBe('rounded-inset');
  });
});
