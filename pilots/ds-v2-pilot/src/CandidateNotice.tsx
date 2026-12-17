import { StatusNotice } from '@ranikun-labs/react-ui';

import type { ThemeOption } from './themes';

export function CandidateNotice({ theme }: { theme: ThemeOption }) {
  if (!theme.candidate) return null;
  return (
    <StatusNotice tone="warning" title="미승인 후보 팔레트 · 정본 아님" data-testid="candidate-notice">
      Dev AI 후보 Theme는 Preview 전용이에요. 라이트만 있고 다크는 지원 밖이에요.
    </StatusNotice>
  );
}
