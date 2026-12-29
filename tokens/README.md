# tokens/ · DTCG 2025.10 · v1.1.0 (v1.0.0 Owner 확정 값 + 움직임 시간 3개)

이 폴더의 JSON 파일이 v1.0.0 토큰의 단일 데이터 정본이야(정본 위치의 Git 이전은 Owner 결정 D3). Figma와 React는 여기서 값을 받아 가고, 값을 따로 고치지 않아.
현재 게시본(캔버스 v1.1의 tokens.json)은 이 폴더로 교체하지 않았어.

| 파일 | 내용 |
|---|---|
| foundation.tokens.json | Primitive: palette, space, radius, size, font, shadow, motion(v1.1.0: `motion.duration.short`·`medium`·`long` = 120·200·280ms, 쓰임새는 `docs/rules/motion.md`. 이징은 토큰 아님, 키워드 유지) |
| semantic.light.tokens.json / semantic.dark.tokens.json | 모드별 의미 색(모든 제품 공통, 브랜드를 참조하지 않음). RPL-498: 장식 시트 전용 `color.decor.sheet.back\|mid\|front` 3개 추가(`docs/rules/decoration.md` §3) |
| brand.finance.{light,dark}.tokens.json | Finance 브랜드 4개 + focus |
| brand.carelog-a.{light,dark}.tokens.json | Carelog A(현행 청색) 비교안 |
| brand.carelog-b.{light,dark}.tokens.json | Carelog B(Teal) 비교안 |
| brand.devai.{light,dark}.tokens.json | Dev AI 브랜드 초록 5개씩(v1.3.0 정식 등록). 제품 화면 적용 전 |
| density.{comfortable,compact}.tokens.json | 타이포 역할 9개 + 레이아웃 간격 |

**해석 순서:** foundation → semantic.<mode> → brand.<product>.<mode> → density.<density>
**지원 조합(6개):** finance·light·comfortable, finance·dark·comfortable, carelog·light·compact, carelog·dark·compact, devai·light·comfortable, devai·dark·comfortable. 자세한 규칙은 `docs/02-foundation.md` §2.

**형식 주의:** DTCG 2025.10 세부 형식(color 객체, dimension 객체, typography·shadow 복합 타입, 그룹 `$type` 상속)은 이 세션에서 원문을 확인하지 못했어(NOT_VERIFIABLE). 작성자가 아는 규격대로 썼으니 검수할 때 원문과 대조해 줘.

**검증:**
- `verification/check.py`(Haiku 작성)로 6개 조합을 해석했어. 미해결 alias 0, 순환 0, `preview/tokens.css`와의 불일치 0. 대비 35쌍 × 6조합에서 미달 0.
- 다시 돌리는 법: `python3 -I verification/check.py` (작업 폴더는 `ranikun-ds-vnext2/`).

**Delta (2026-11-24):** typography `letterSpacing` 6건을 em에서 px로 바꿨어(값 = em × 글자 크기, 시각 결과 동일). 원래 em 값은 각 토큰의 `$description`에 남겼어. `preview/tokens.css`에 역할별 `--type-*-weight`, `--type-*-tracking`을 추가했고, `check.py`가 굵기와 자간까지 대조해.
