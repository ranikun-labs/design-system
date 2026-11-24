# Ranikun Labs Design System

Ranikun Labs 제품이 함께 쓰는 **디자인 계약의 정본 저장소**입니다.
현재 정본은 **Ranikun Labs Design Foundation v1.0.0** (`VERSION`, 2026-11-24 Owner 확정)입니다.

> 이 README와 `products.md`를 뺀 모든 파일은 `ranikun-ds-v1.0.0.zip`
> (SHA-256 `fcc88ea2a468d6bf928bd433814a33283d552fb16a8cee1ee28b06c67f0b7850`)의 원본 구조와 내용을 그대로 옮긴 것입니다.
> 파일 확인: `sha256sum -c MANIFEST.sha256 --quiet` (215개 파일)

AI 세션은 작업 전에 **[`AI_START_HERE.md`](AI_START_HERE.md)를 먼저 읽으세요.**

## 정본 범위

| 영역 | 위치 |
|---|---|
| 토큰 (DTCG Format 2025.10, v1.0.0 동결) | `tokens/*.tokens.json`, `tokens/README.md` |
| Foundation · Guidelines | `docs/02-foundation.md`, `docs/04-guidelines.md` |
| Component · Interaction Spec | `docs/05-specs.md` |
| Pattern | `docs/02-foundation.md` §8 (정보 배치 패턴), §10.5 (Composition Patterns) |
| 대표 화면 · Preview | `preview/` (`ds.css`, `tokens.css`, `screens/`), `images/` |
| QA 체크리스트 · 검증 도구 | `docs/06-qa-checklist.md`, `verification/` |
| AI 진입 문서 | `AI_START_HERE.md` |

규범 문서와 이력 문서의 구분, 충돌 우선순위, 규범 화면 목록은 `AI_START_HERE.md` §2~§4가 기준입니다.
변경 이력은 `CHANGELOG.md`에 있습니다.

## 책임 분리

| 저장소 | 책임 |
|---|---|
| **design-system** (이 저장소) | 디자인 계약 정본 (토큰, 규범 문서, 명세, 대표 화면, QA·검증 도구) |
| react-product-foundation | React 구현 (공통 컴포넌트) |
| oh-my-ai | AI 작업 흐름 |
| 각 제품 저장소 (finance-harness-fe, carelog-fe 등) | 제품 화면 |

이 저장소는 코드 구현과 제품 화면을 갖지 않습니다. 구현 저장소는 여기서 값을 받아 가고, 값을 따로 고치지 않습니다.
제품 기능 계약은 각 제품의 정본이 우선합니다(`AI_START_HERE.md` §3).

## 소비 방식 (현재)

- **임시 방식:** 현재는 Finance 원본(`finance-harness-fe` dev `7dd9590`)을 복사해서 씁니다.
- **Drift 검사:** 복사본과 이 정본의 차이(Drift)를 검사해서 확인합니다.
- **패키지 배포는 아직 하지 않습니다.** npm 패키지 같은 배포 경로는 정해지지 않았습니다.

제품별 적용 버전과 알려진 제한은 [`products.md`](products.md)에 적습니다.

## 검증 도구 실행 시 주의

`verification/run-gate.sh`, `verification/fault-inject.sh`는 원본에 포함된 스크립트입니다.
정본 등록 때는 실행하지 않았습니다. 실행은 내용을 확인한 뒤 각자 환경에서 하세요.

## 라이선스

원본 묶음에 라이선스 파일이 없습니다. 라이선스는 Owner가 정합니다. 정해지기 전에는 Ranikun Labs 내부에서만 씁니다.
