# Changelog

이 패키지의 버전은 Foundation 계약 버전(v1.0.0)과 다른 축입니다. 각 항목에 기준 Foundation 버전을 함께 적습니다.

## Unreleased

- **Dialog 중첩은 지원 패턴이 아닙니다.** 그래도 열리면 Esc 한 번에 가장 위 Dialog만 닫히고, 스크롤 잠금은 마지막 Dialog가 닫힐 때 풀리며, 포커스는 각 Dialog를 연 트리거로 돌아갑니다.
- **Pilot 후보(미게시, 버전 변경 없음):** `Button`, `Input`, `Badge`, `StatusNotice`, `Dialog` 추가. 색·반경은 Theme CSS 변수만 사용. `Dialog`는 Finance의 의존성 없는 native `<dialog>` 구현을 옮김. 사용처: `pilots/ds-v2-pilot`(RPL-148). 게시·버전 올림은 Owner Gate.

## 0.1.0 (게시 준비 완료, 게시 대기)

- **기준 Foundation 버전:** v1.0.0 (`tokens/`, `docs/` 동결본)
- **상태:** 게시 준비가 완료되었으며 아직 게시하지 않았습니다. 게시 절차는 [`PUBLISHING.md`](PUBLISHING.md)에 있습니다.

### 포함

- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` (Finance `card.tsx` 본문과 같음)
- `cn`: Foundation 토큰 클래스(`rounded-*`, `type-*`)를 등록한 tailwind-merge 래퍼
- `source.css`: Tailwind v4 소스 탐지용 `@source` 한 줄 (스타일·토큰 정의 없음)
- 내보내는 상수: `FOUNDATION_RADII`, `FOUNDATION_TYPE_ROLES`, `FOUNDATION_TRACKED_TYPE_ROLES`, `FOUNDATION_UNTRACKED_TYPE_ROLES`

### 검증 게이트 (이 버전 기준)

- `pnpm run typecheck`, `pnpm run test`: 통과
- `pnpm run verify:consumer`: workspace 소비자의 타입검사·시험·빌드·번들 검사(React 한 벌)·`source.css` 검사
- `pnpm run verify:react-mismatch`: 앱 React와 패키지 devDependency React가 다른 경우의 회귀 시험
- `pnpm run verify:pack`: tarball 내용 목록 확인 후, 저장소 밖 소비자에 설치해 React 19.2.8·19.3.1로 검증
- `pnpm run verify:publish-rehearsal`: 로컬 레지스트리(127.0.0.1)에 게시한 것처럼 설치 인증·lockfile·최소 공개 기간을 확인
- `pnpm run verify:manifest`: v1.0.0 원본 무결성

### 알려진 제한

- ESM 전용입니다. `moduleResolution`은 `bundler` 또는 `nodenext`여야 합니다.
- Vite 개발 서버에서 `source.css` 효과는 확인하지 않았습니다.
- 게시 전 실제 GitHub Packages 설치는 아직 확인하지 않았습니다(로컬 레지스트리 리허설만 했습니다).
