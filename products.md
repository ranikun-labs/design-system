# 제품별 적용 현황

이 문서는 제품마다 어느 Design Foundation 버전을 적용했는지와 알려진 제한을 기록합니다.
적용 버전을 바꾸면 이 표를 함께 갱신하세요. "미확인"은 등록 시점에 확인하지 않은 값입니다.

- 정본 버전: **v1.0.0** (`VERSION`)
- 소비 방식: Finance 원본(`finance-harness-fe` dev `7dd9590`)을 복사하는 임시 방식이고, Drift 검사를 둡니다. 패키지 배포는 아직 하지 않습니다.

## 적용 현황

| 제품 | 저장소 | 지원 조합 (`tokens/README.md`) | 적용 버전 | 계약 기준 SHA (`AI_START_HERE.md` §5) |
|---|---|---|---|---|
| Finance | finance-harness-fe | finance · light/dark · comfortable | 미확인 (복사 원본: dev `7dd9590`) | docs `855053fa…`, fe `db97f7f3…` |
| Carelog | carelog-fe | carelog · light/dark · compact | 미확인 | `c4d67d49…` |
| React 공통 | react-product-foundation | 해당 없음 (이관 단계) | 미확인 | `0b821ea1…` |

## 알려진 제한

### 공통
- 미검증: 스크린리더, 실기기, 200% 확대, 색각 (`AI_START_HERE.md` §10)
- 실제 Figma 이관과 React 빌드는 아직 하지 않았습니다 (`docs/10-followups.md` §3·§4).
- 토큰의 DTCG 2025.10 세부 형식은 규격 원문과 대조하지 않았습니다 (`tokens/README.md` "형식 주의").
- 캔버스 v1.1에만 있는 10개 컴포넌트는 아직 `docs/05`로 통합하지 않았습니다 (FD-1).
- `AI_START_HERE.md` §5의 finance-harness-fe 계약 SHA(`db97f7f`)와 현재 복사 원본(dev `7dd9590`)이 다릅니다. Drift 검사로 차이를 확인해야 합니다.

### Finance
- 판단 기록 작성(흐름 5~7), 학습 노트 상세·편집, 온보딩·로그인, Guest 복귀, 설정·숨김 화면은 아직 없습니다 (FN-6~FN-10).
- 데스크톱 화면 2개는 비규범 참고 시안입니다 (FN-11).
- Decision Context 영속화는 Owner·BE·Privacy 결정을 기다립니다 (RE-7).

### Carelog
- 제품 Host와 DESIGN_SPRINT_FINAL_LOCK이 이 정본보다 우선합니다.
- 브랜드 A(청색)와 B(Teal)는 비교안입니다. Teal·Compact·16/10 전환은 미래 마이그레이션 후보이고 별도 승인이 필요합니다 (CM-1~CM-6).
