# RPF Starter 선택형 react-ui 도입 절차 (내부 제품용)

> 상태: 절차 제안. Starter 코드와 설정을 바꾸지 않는다. 기본 Starter는 react-ui 의존 없이 유지한다(Owner 결정 D).
> 근거: `fable/product-handoff.md` Track E, `packages/react-ui` 0.2.0 export 목록(Card 계열, Button, Input, Badge, StatusNotice, Dialog, `cn`), `fable/track-d-contract.md`.

## 원칙
- Starter에 공통 UI를 **복제하지 않는다**. 필요한 제품이 react-ui를 설치해서 쓴다.
- 기본 Starter 경로(`react-product-foundation`)는 의존 0을 유지한다. react-ui 연결은 **선택 단계**다.
- 시크릿·토큰 값은 문서·코드·커밋에 넣지 않는다. 사설 레지스트리 토큰은 사용자 환경 변수로만 둔다.

## 절차
1. **레지스트리 설정**: `.npmrc`에 `@ranikun-labs` 스코프의 사설 레지스트리 매핑을 둔다. 토큰은 사용자 환경(예: `NODE_AUTH_TOKEN`)에서 읽는다. 파일에 값을 쓰지 않는다.
2. **설치**: `@ranikun-labs/react-ui`를 설치한다. 버전은 `package.json` 기준으로 고정한다.
3. **Theme 연결**: `theme-bridge.css`를 import 한다. 제품 Theme 변수를 정의한다(체크리스트 아래).
4. **Theme 변수 체크리스트**: `--color-status-*-bg/fg`, `--layout-control-height`, `--size-control-small`, `--typography-*`(type-* 역할용). Track E에서 Finance·Carelog CSS에 없다고 확인된 변수다. 빠지면 Badge·Button 배경과 높이가 비어 화면이 바뀐다.
5. **교체 순서**: Card부터 교체한다. 로컬 사본과 export 본문이 같은 컴포넌트를 먼저 고른다(Finance 예: `src/components/ui/card.tsx`는 import 한 줄 차이, 시각 변화 낮음). Badge·Button·Dialog는 Theme 변수 준비 후 교체한다.
6. **검증**: 교체 전후 같은 화면을 320·390·1440에서 캡처 비교한다. `cn`의 className 병합 결과가 다를 수 있으니(react-ui `cn`은 Foundation 토큰 인식) 전수 확인한다.

## 하지 않는 것
- Starter 템플릿에 react-ui 컴포넌트 파일을 복사해 넣기.
- 0.2.0 전체 업그레이드를 교체 PR에 섞기(별도 PR).
- 제품 문구를 react-ui에 넣기(S-1 개선 전까지 한국어 sr 라벨이 남아 있음, `string-a11y-fixes.md`).

## 롤백
- 교체 PR 단위로 되돌린다. Starter 기본 경로는 react-ui 없이 빌드되어야 한다(확인 명령: 의존 목록에 react-ui가 없는 상태로 빌드).

## NOT_RUN
- 실제 사설 레지스트리 설치·빌드(토큰 미사용, 이번 단계 범위 밖).
- 제품별 캡처 비교(제품 Writer 몫).
