# 제품별 적용 현황

이 문서는 제품마다 어느 Design Foundation 버전을 적용했는지, 그리고 알려진 제한을 기록합니다.
적용 버전을 바꾸면 이 표도 함께 갱신하세요.

- 표기: "미적용"은 해당 HEAD에서 v1.0.0을 적용한 흔적이 없다는 뜻입니다.
- 정본 버전: **v1.0.0** (`VERSION`)
- 소비 방식: 임시로 수작업 복사합니다. Drift 검사는 아직 구현하지 않았습니다(계획). 패키지 배포는 하지 않습니다. 자세한 내용은 `README.md` "소비 방식"을 보세요.
- 확인 시점: 2026-11-24, 각 저장소의 아래 HEAD를 읽기 전용으로 확인했습니다.

## 적용 현황

| 제품 | 저장소 · 확인한 HEAD | 지원 조합 (`tokens/README.md`) | 적용 버전 | 계약 기준 SHA (`AI_START_HERE.md` §5) |
|---|---|---|---|---|
| Finance | finance-harness-fe dev `7dd9590` (PR #49 병합) | finance · light/dark · comfortable | **v1.0.0** (수작업 반영, `src/styles/globals.css`) | docs `855053fa…`, fe `db97f7f3…` |
| Carelog | carelog-fe main `c4d67d49` | carelog · light/dark · compact | **미적용** (v1.0.0 표기 없음) | `c4d67d49…` |
| React 공통 | react-product-foundation main `0b821ea1` | 해당 없음 (이관 단계) | **미적용** (v1.0.0 표기 없음) | `0b821ea1…` |

- **Finance 확인 범위:** `globals.css` 머리 주석에 "Foundation v1.0.0 — Finance (Light/Dark · Comfortable)"이 적혀 있는 것까지만 확인했습니다. 토큰 값을 하나씩 대조하는 Drift 검사는 NOT_RUN입니다.
- **Finance 이후 커밋:** dev는 `7dd9590` 뒤로 진행됐습니다(확인 시점 HEAD `f1ad830`). 이후 커밋의 Drift는 확인하지 않았습니다(UNKNOWN).
- **기준 SHA 차이:** finance-harness-fe의 계약 기준 SHA(`db97f7f`)와 적용 기준 커밋(`7dd9590`)이 다릅니다. 이 차이도 Drift 검사가 생기면 확인할 대상입니다.

## 알려진 제한

### 공통
- **미검증 항목** (`AI_START_HERE.md` §10): 스크린리더, 실기기, 200% 확대, 색각
- **Figma·React:** 실제 Figma 이관과 React 빌드는 아직 하지 않았습니다(`docs/10-followups.md` §3, §4).
- **토큰 형식:** DTCG 2025.10 세부 형식은 규격 원문과 대조하지 않았습니다(`tokens/README.md` "형식 주의").
- **미통합 컴포넌트:** 캔버스 v1.1에만 있는 10개 컴포넌트를 아직 `docs/05`로 옮기지 않았습니다(FD-1).
- **캔버스 공유 범위:** 게시본 캔버스가 링크만 있으면 누구나 볼 수 있게 공유돼 있습니다. 내부 전용 정책과 맞지 않습니다(`README.md` "게시본(캔버스) 링크").

### Finance
- **아직 만들지 않은 화면** (FN-6~FN-10):
  - 판단 기록 작성(흐름 5~7)
  - 학습 노트 상세·편집
  - 온보딩·로그인
  - Guest 복귀
  - 설정·숨김
- **비규범 데스크톱:** 데스크톱 참고 시안 `fin-journal-desktop-light`는 비규범입니다(FN-11, `AI_START_HERE.md` §4).
- **Decision Context:** 영속화는 Owner·BE·Privacy 결정을 기다립니다(RE-7).

### Carelog
- **우선순위:** 제품 Host와 DESIGN_SPRINT_FINAL_LOCK이 이 정본보다 우선합니다(`AI_START_HERE.md` §3).
  - LOCK 내용: 카드 12, 컨트롤 8, 웜 배경, 가로 1100 이상 2단
- **브랜드:** A(청색)와 B(Teal)는 비교안입니다.
- **미래 마이그레이션 후보:** Teal, Compact, 카드 16 / 컨트롤 10은 후보이고 별도 승인이 필요합니다(`docs/02-foundation.md` §2, `docs/10-followups.md` §5·CM-3).
- **비규범 데스크톱:** 데스크톱 참고 시안 `care-customer-desktop-light`는 비규범입니다(FN-11, `AI_START_HERE.md` §4).

## Owner 결정이 남은 항목

- **Registry:** RPL-148 설명은 Primary Repository를 `aixion1506/design-system`(Public)로 적고 있습니다. 실제 등록은 `ranikun-labs/design-system`(Private)에 했습니다. Registry에 어떻게 반영할지 결정이 필요합니다.
- **AI 진입 문서 소유:** RPL-148 책임 분리 표는 AI 지시문 진입 문서를 ai-instructions의 책임으로 둡니다. 그런데 v1.0.0 원본에는 `AI_START_HERE.md`가 들어 있습니다. 둘의 관계를 정해야 합니다.
- **캔버스 공유 범위 제한:** 게시본 캔버스의 공유 범위를 제한해야 합니다.
