import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Badge } from './badge';

describe('Badge', () => {
  it('renders the label for every tone using Theme status variables', () => {
    const tones = ['neutral', 'success', 'warning', 'danger', 'info'] as const;
    render(
      <>
        {tones.map((tone) => (
          <Badge key={tone} tone={tone}>
            {tone}
          </Badge>
        ))}
      </>,
    );
    for (const tone of tones) {
      const el = screen.getByText(tone);
      expect(el).toHaveAttribute('data-tone', tone);
      expect(el.className).toContain(`--color-status-${tone}-fg`);
    }
  });
});
