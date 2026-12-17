import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Dialog,
  Input,
  StatusNotice,
} from '@ranikun-labs/react-ui';
import { useState } from 'react';

import { CandidateNotice } from './CandidateNotice';
import type { ThemeOption } from './themes';

type Tone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';
type Conn = { id: string; name: string; status: string; tone: Tone; note: string; removed?: boolean };

// 전부 Mock이다. 실제 연결·API·저장은 없다.
const INITIAL: readonly Conn[] = [
  { id: 'c1', name: 'Claude · 업무용', status: '연결됨 (예시)', tone: 'success', note: '마지막 확인 어제 (예시)' },
  { id: 'c2', name: 'Claude · 개인용', status: '확인 필요', tone: 'warning', note: '권한을 다시 확인해 주세요.' },
  { id: 'c3', name: '다른 AI', status: '검증 예정', tone: 'info', note: '아직 연결할 수 없어요.' },
  { id: 'c4', name: '예전 연결', status: '연결이 끊겼어요', tone: 'danger', note: '다시 연결해 주세요.' },
];

const LONG_NAME =
  '아주 긴 이름의 업무용 연결 · 마케팅 팀 공용 계정 · 분기별 보고서 정리와 문서 검수 전용';

export function ConnectionsScreen({ theme, long }: { theme: ThemeOption; long: boolean }) {
  const [items, setItems] = useState<readonly Conn[]>(INITIAL);
  const [target, setTarget] = useState<Conn | null>(null);
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [released, setReleased] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setSaved(false);
      setError(
        long
          ? '연결 이름을 적어 주세요. 이름이 있어야 여러 연결 중에서 이 연결을 알아볼 수 있어요.'
          : '연결 이름을 적어 주세요.',
      );
      return;
    }
    setError(null);
    setSaved(true); // 예시: 어디에도 저장하지 않는다.
  }

  return (
    <div className="flex flex-col gap-8" data-testid="screen-connections">
      <div
        role="note"
        className="type-label sticky top-0 z-10 -mx-(--layout-page-gutter) bg-foreground px-(--layout-page-gutter) py-2 text-center text-background"
        data-testid="mock-banner"
      >
        예시 데이터 · 실제 연결 아님
      </div>
      <CandidateNotice theme={theme} />

      <div className="flex flex-col gap-2">
        <h1 className="type-page-title wrap-anywhere">AI 연결 관리</h1>
        <p className="type-body text-text-secondary">연결한 AI를 확인하고 해제할 수 있어요.</p>
      </div>

      <section aria-labelledby="list-title" className="flex flex-col gap-3">
        <h2 id="list-title" className="type-section-title">
          연결 목록
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((c, i) => {
            const label = long && i === 0 ? LONG_NAME : c.name;
            const status = long && i === 1 ? '권한 확인이 필요해요 · 읽기 권한이 바뀌었어요' : c.status;
            return (
              <li key={c.id}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="line-clamp-2" title={label}>
                      {label}
                    </CardTitle>
                    <div>
                      <Badge tone={c.removed ? 'neutral' : c.tone}>
                        {c.removed ? '해제됨 (예시)' : status}
                      </Badge>
                    </div>
                    <CardDescription className="wrap-anywhere">{c.note}</CardDescription>
                  </CardHeader>
                  <CardFooter className="mt-auto">
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={c.removed || c.tone === 'info'}
                      onClick={() => setTarget(c)}
                    >
                      {long ? '이 연결 해제하고 권한 정리하기' : '연결 해제'}
                    </Button>
                  </CardFooter>
                </Card>
              </li>
            );
          })}
        </ul>
        {released ? (
          <StatusNotice tone="success" title="예시 · 연결을 해제했어요.">
            실제 연결은 바뀌지 않았어요.
          </StatusNotice>
        ) : null}
      </section>

      <section aria-labelledby="status-title" className="flex flex-col gap-3">
        <h2 id="status-title" className="type-section-title">
          상태 표현
        </h2>
        <StatusNotice tone="info" title="Claude를 먼저 연결해 볼 수 있어요.">
          다른 AI는 확인한 뒤 알려 드릴게요.
        </StatusNotice>
        <StatusNotice tone="success" title="예시 · 연결을 확인했어요.">
          화면 확인용 문구예요. 실제 연결은 아니에요.
        </StatusNotice>
        <StatusNotice tone="warning" title="권한을 확인해 주세요.">
          {long
            ? '읽기 권한이 바뀌어서 일부 문서를 찾지 못할 수 있어요. 권한 설정에서 읽기를 다시 허용해 주세요.'
            : '읽기 권한이 바뀌었어요. 다시 허용해 주세요.'}
        </StatusNotice>
        <StatusNotice tone="error" title="연결을 불러오지 못했어요.">
          다시 불러와 주세요.
        </StatusNotice>
      </section>

      <section aria-labelledby="form-title" className="flex flex-col gap-3">
        <h2 id="form-title" className="type-section-title">
          연결 이름 바꾸기
        </h2>
        <Card>
          <CardContent className="pt-5">
            <form onSubmit={submit} noValidate className="flex max-w-md flex-col gap-4">
              <Input
                label="연결 이름"
                hint="20자 이내로 적어 주세요."
                error={error}
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="off"
              />
              <Button type="submit" className="self-start">
                이름 저장
              </Button>
              {saved ? (
                <StatusNotice tone="success" title="예시 · 이름을 저장했어요.">
                  어디에도 저장되지 않았어요.
                </StatusNotice>
              ) : null}
            </form>
          </CardContent>
        </Card>
      </section>

      <Dialog
        open={target !== null}
        destructive
        onClose={() => setTarget(null)}
        title="이 연결을 해제할까요?"
        description="해제해도 다시 연결할 수 있어요. 예시 화면이라 실제 연결은 바뀌지 않아요."
        cancelLabel="취소"
        confirmLabel="해제"
        onConfirm={() => {
          if (target) {
            setItems((prev) => prev.map((x) => (x.id === target.id ? { ...x, removed: true } : x)));
            setReleased(true);
          }
          setTarget(null);
        }}
      >
        <p className="type-supporting text-text-secondary wrap-anywhere">대상: {target?.name}</p>
      </Dialog>
    </div>
  );
}
