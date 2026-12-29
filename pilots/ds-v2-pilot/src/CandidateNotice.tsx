import { StatusNotice } from '@ranikun-labs/react-ui';

import type { ThemeOption } from './themes';

export function CandidateNotice({ theme }: { theme: ThemeOption }) {
  if (!theme.candidate) return null;
  return (
    <StatusNotice tone="warning" title="미출시 예시 · 제품 적용 아님" data-testid="candidate-notice">
      Dev AI 테마는 Preview 전용 예시예요. 정식 등록된 브랜드 색이지만 제품 화면에는 아직 적용되지 않았어요. 이 예시는 라이트만 보여줘요.
    </StatusNotice>
  );
}
