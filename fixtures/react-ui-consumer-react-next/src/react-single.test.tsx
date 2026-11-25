import { readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

import { Card } from '@ranikun-labs/react-ui';
import { render, screen } from '@testing-library/react';
import { createContext } from 'react';
import { describe, expect, it } from 'vitest';

const fromApp = createRequire(import.meta.url);
const packageDir = realpathSync(dirname(fromApp.resolve('@ranikun-labs/react-ui/package.json')));
const fromPackage = createRequire(join(packageDir, 'dist/index.js'));
const versionAt = (req: NodeRequire) =>
  (JSON.parse(readFileSync(req.resolve('react/package.json'), 'utf8')) as { version: string }).version;

// The workspace source of the package, where its own devDependency React lives.
const workspaceSource = createRequire(join(import.meta.dirname, '../../../packages/react-ui/package.json'));

describe('consumer on a different React than the package devDependency', () => {
  it('precondition: the app React really differs from the package devDependency React', () => {
    // If these ever become equal, this fixture stops guarding anything: bump one of them.
    expect(versionAt(fromApp)).not.toBe(versionAt(workspaceSource));
  });

  it("the package resolves the app's React, not its own devDependency (injected install)", () => {
    for (const id of ['react', 'react-dom', 'react/jsx-runtime']) {
      expect(realpathSync(fromPackage.resolve(id))).toBe(realpathSync(fromApp.resolve(id)));
    }
  });

  it("a hook called through the package's React reads the app's Context", () => {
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
});
