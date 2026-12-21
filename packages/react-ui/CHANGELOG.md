# Changelog

이 패키지의 버전은 Foundation 계약 버전(v1.0.0)과 다른 축입니다. 각 항목에 기준 Foundation 버전을 함께 적습니다.

## Unreleased (미게시 후보)

- **상태:** 후보입니다. `package.json` 버전은 0.2.0 그대로이며 게시(버전 올림)는 별도 Owner Gate입니다.

### 추가

- `StateView`(타입 `StateViewProps`, `StateViewAction`): 로딩·빈 화면·오류를 "현재 상태 + 설명 + 다음 행동 1개" 한 형식으로 보여주는 Pattern 후보. `kind`, `title`은 필수이고 문구는 제품이 넘깁니다. 행동은 `action`(항상 primary 1개)과 `secondaryAction`(ghost)이며 loading에서는 그리지 않습니다. loading은 `role="status"`·`aria-live="polite"`(`aria-busy`는 쓰지 않으며, 필요하면 제품의 내용 컨테이너에 둡니다), error는 `role="alert"`(포커스를 옮기지 않음)이며 스피너는 reduced motion에서 멈춥니다.

## 0.2.0 (private 게시 2026-12-21)

- **기준 Foundation 버전:** v1.0.0
- **상태:** 2026-12-21 private GitHub Packages에 게시되었습니다 [Owner 제공, 레지스트리 GET 200 기록, 게시 run ID 미기록]. 0.1.0은 2026-11-30 run 46340720045에서 게시되었습니다.

### 추가

- 새 컴포넌트: `Button`, `Input`, `Badge`, `StatusNotice`, `Dialog` (타입 `ButtonProps`, `InputProps`, `BadgeProps`, `StatusNoticeProps`). 색·반경은 Theme CSS 변수만 참조합니다. `Dialog`는 Finance의 의존성 없는 native `<dialog>` 구현을 옮긴 것입니다. Dialog API: `cancelLabel`은 필수 prop이며 취소 버튼 문구를 제품이 직접 넘깁니다(0.1.0에는 Dialog가 없었으므로 0.1.0 대비 breaking 변경은 없습니다).
- 새 export `@ranikun-labs/react-ui/theme-bridge.css`: 제품 Theme의 CSS 변수를 Tailwind v4 토큰으로 잇는 CSS(`source.css`와 별도로 import).

### 변경

- `LICENSE` 문구 정리: "내부 전용"을 "All rights reserved, 공개해도 권리 미부여"로 바꾸고 연도를 제거했습니다(tarball에 포함되는 파일).
- **Dialog 중첩은 지원 패턴이 아닙니다.** 그래도 열리면 Esc 한 번에 가장 위 Dialog만 닫히고, 스크롤 잠금은 마지막 Dialog가 닫힐 때 풀리며, 포커스는 각 Dialog를 연 트리거로 돌아갑니다.
- **ESM 전용입니다.** `exports`에 `require` 조건이 없습니다(0.1.0과 같음, 명시 유지).

### 변경 없음 (Git 이력 대조, 0.1.0 게시 커밋 `0fbe171` 기준)

- `cn`, `FOUNDATION_*` export, `source.css`의 `@source` 경로, 의존성 목록(`class-variance-authority`는 처음부터 없음)은 0.1.0과 같습니다.

## 0.1.0 (2026-11-30 게시)

- **기준 Foundation 버전:** v1.0.0 (`tokens/`, `docs/` 동결본)
- **상태:** run 46340720045에서 게시되었습니다. 현재 패키지 존재·가시성은 Packages API 403으로 확인하지 못했습니다(UNKNOWN). 게시 절차는 [`PUBLISHING.md`](PUBLISHING.md)에 있습니다.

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
