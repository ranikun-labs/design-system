import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@ranikun-labs/react-ui';

import { CandidateNotice } from './CandidateNotice';
import type { ThemeOption } from './themes';

// 문구: 현행 Dev AI 랜딩을 참고하되 ux-writing §1(해요체·짧게·다음 행동 하나)로 다시 썼다.
// 지원하지 않는 기능(자동 실행, 모든 AI 연결 등)은 홍보하지 않는다.
const VALUES = [
  { title: '문서 찾기', body: '정리된 업무 가이드와 기준 문서를 찾아 줘요.' },
  { title: '진행 절차', body: '어떤 순서로 할지, 무엇을 확인할지 알려 줘요.' },
  { title: '검수 확인', body: '결과가 정해진 형식을 갖췄는지 참고용으로 봐 줘요.' },
] as const;

const STEPS = ['초대 받기', 'Claude 연결하기', '업무 물어보기'] as const;

export function LandingScreen({ theme, long }: { theme: ThemeOption; long: boolean }) {
  return (
    <div className="flex flex-col gap-10" data-testid="screen-landing">
      <CandidateNotice theme={theme} />

      <section aria-labelledby="hero-title" className="flex flex-col gap-4 py-4 sm:py-8">
        <Badge tone="info" className="self-start">
          무료 Private Beta · 준비 중
        </Badge>
        <h1
          id="hero-title"
          className="type-page-title text-foreground text-[length:clamp(28px,6vw,48px)] leading-[1.2] tracking-tight wrap-anywhere"
        >
          {long
            ? 'AI와 일하는 방법을, 더 명확하게 만들어 주는 업무 안내 도구를 기다려 주세요.'
            : 'AI와 일하는 방법을, 더 명확하게.'}
        </h1>
        <p className="type-reading max-w-prose text-text-body">
          Dev AI는 평소 쓰는 AI에 업무 지식과 진행 절차, 확인 기준을 연결해요.
        </p>
        <p className="type-supporting max-w-prose text-text-secondary">
          Claude를 먼저 연결해 보고 있어요. 다른 AI는 확인한 뒤 알려 드릴게요.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <div className="flex flex-col gap-1.5">
            <Button disabled aria-describedby="cta-help" className="sm:self-start">
              {long ? '무료 베타 신청 접수가 열리면 이곳에서 시작할 수 있어요' : '베타 신청 준비 중'}
            </Button>
            <p id="cta-help" className="type-supporting max-w-prose text-text-secondary">
              신청 접수를 준비하고 있어요. 열리면 이 자리에서 알려 드릴게요.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <Button disabled variant="secondary" aria-describedby="login-help">
              로그인 준비 중
            </Button>
            <p id="login-help" className="type-supporting max-w-prose text-text-secondary">
              로그인은 아직 열리지 않았어요.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="flex flex-col gap-4">
        <h2 id="values-title" className="type-section-title">
          이런 일을 도와요
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {VALUES.map((v) => (
            <Card key={v.title}>
              <CardHeader>
                <CardTitle className="wrap-anywhere">
                  {long ? `${v.title}부터 마무리까지 한 곳에서 확인하는 업무 안내` : v.title}
                </CardTitle>
                <CardDescription>{v.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="start-title" className="flex flex-col gap-4">
        <h2 id="start-title" className="type-section-title">
          이렇게 시작할 예정이에요
        </h2>
        <Card>
          <CardContent className="pt-5">
            <ol className="flex flex-col gap-3 sm:flex-row sm:gap-6">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="type-label flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
                  >
                    {i + 1}
                  </span>
                  <span className="type-body">{s}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
        <p className="type-supporting text-text-secondary">
          예시 그림이에요. 실제 AI 응답이 아니에요.
        </p>
      </section>
    </div>
  );
}
