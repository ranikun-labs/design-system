import { Badge, Button } from '@ranikun-labs/react-ui';
import { useEffect, useState } from 'react';

import { ConnectionsScreen } from './ConnectionsScreen';
import { LandingScreen } from './LandingScreen';
import { THEMES, applyTheme, findTheme } from './themes';

type Screen = 'landing' | 'connections';

function readScreen(): Screen {
  return window.location.hash === '#connections' ? 'connections' : 'landing';
}

export function App() {
  const [themeId, setThemeId] = useState(() =>
    findTheme(new URLSearchParams(window.location.search).get('theme')).id,
  );
  const [long, setLong] = useState(
    () => new URLSearchParams(window.location.search).get('long') === '1',
  );
  const [screen, setScreen] = useState<Screen>(readScreen);
  const theme = findTheme(themeId);

  useEffect(() => applyTheme(theme), [theme]);
  useEffect(() => {
    const onHash = () => setScreen(readScreen());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <div className="min-h-dvh">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-(--layout-page-gutter) py-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="type-content-title">Design System v2 Pilot</p>
            <Badge tone="warning">예시 데이터 · 제품 적용 아님</Badge>
          </div>
          <nav aria-label="화면" className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={screen === 'landing' ? 'primary' : 'secondary'}
              aria-pressed={screen === 'landing'}
              onClick={() => (window.location.hash = '#landing')}
            >
              Dev AI 소개
            </Button>
            <Button
              size="sm"
              variant={screen === 'connections' ? 'primary' : 'secondary'}
              aria-pressed={screen === 'connections'}
              onClick={() => (window.location.hash = '#connections')}
            >
              AI 연결 관리
            </Button>
          </nav>
          <div role="group" aria-label="Theme" className="flex flex-wrap gap-2">
            {THEMES.map((t) => (
              <Button
                key={t.id}
                size="sm"
                variant={t.id === themeId ? 'primary' : 'ghost'}
                aria-pressed={t.id === themeId}
                data-theme-id={t.id}
                onClick={() => setThemeId(t.id)}
              >
                {t.label}
              </Button>
            ))}
          </div>
          <label className="type-supporting flex w-fit items-center gap-2">
            <input
              type="checkbox"
              data-testid="long-toggle"
              checked={long}
              onChange={(e) => setLong(e.target.checked)}
              className="size-5 accent-[var(--primary)]"
            />
            긴 문구로 보기
          </label>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-(--layout-page-gutter) py-6">
        {screen === 'landing' ? (
          <LandingScreen theme={theme} long={long} />
        ) : (
          <ConnectionsScreen theme={theme} long={long} />
        )}
      </main>
    </div>
  );
}
