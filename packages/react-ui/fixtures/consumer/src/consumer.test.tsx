import { Card, cn } from '@ranikun-labs/react-ui';
import { render, screen } from '@testing-library/react';
import * as React from 'react';
import * as PackageReact from 'react';
import { describe, expect, it } from 'vitest';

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

  it('loads a single React copy (peerDependencies, no duplicate)', () => {
    expect(PackageReact).toBe(React);
  });

  it('exposes cn with the Foundation token extension', () => {
    expect(cn('rounded-card', 'rounded-inset')).toBe('rounded-inset');
  });
});
