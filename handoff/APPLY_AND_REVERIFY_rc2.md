# 게시본 적용·재검증 절차 (rc2 → v1 → 캔버스)

> **아직 실행하지 마.** 실행 조건은 세 가지야.
> 1. rc2 Delta Review 통과
> 2. Owner의 v1 확정 승인
> 3. Owner의 게시본 적용 승인
>
> 지금 캔버스(v1.1, 버전 `1795500023-8f64`)와 게시본은 그대로 둬.

## 0. 시작 전 확인 (Haiku Medium, 읽기 전용)

```
cd ranikun-ds-v1.0.0-rc2
sha256sum -c MANIFEST.sha256 --quiet && echo MANIFEST OK
cat VERSION                         # v1.0.0-rc2
bash verification/run-gate.sh       # exit 0
bash verification/fault-inject.sh   # 9/9
```

- 하나라도 다르면 멈추고 보고해.
- Delta Review가 수정을 요구하면 rc3 작업공간을 따로 만들어. rc2를 고치지 마.

## 1. v1 확정 (Architect, Owner 승인 뒤)

1. rc2를 복사해 v1.0.0 작업공간을 만들어. rc2는 보존해.
2. 바꾸는 것:
   - `VERSION`을 `v1.0.0`으로 바꿔.
   - 토큰 `$description`의 "DRAFT"는 Owner가 정하면 바꿔. 값은 바꾸지 마. 바꾸면 sha 변경 목록을 따로 남겨.
   - `docs/08` §10에 확정 기록을 남기고 `CHANGELOG.md`를 만들어.
3. 게이트를 다시 실행하고 MANIFEST를 다시 만들어.
4. Owner가 Git 정본 위치를 정하면(D3) 그 저장소에 넣어. 정하기 전까지 정본은 v1 ZIP이야.

## 2. 캔버스 적용 (Sonnet Medium 제작 → Architect 게시)

1. `prompts/sonnet-apply.md`를 v1 기준으로 실행해. Sonnet은 로컬 스테이지만 만들고, 게시하지 않아.
2. 데스크톱 2개는 Owner D2 결정대로 처리해. 정하기 전이면 "비규범 참고 시안" 부제로만 넣어.
3. Architect가 스테이지를 직접 검토해.
   - 변경 파일 목록
   - 별칭 목록
   - 토큰 해석값 대조
   - 393 화면을 눈으로 확인
4. Architect가 한 번에 게시해. Writer는 Architect 하나야.

## 3. 게시본 재검증 (Haiku Medium, 읽기 전용)

- `prompts/haiku-verify.md`를 실행해.
- 재검증하는 것:
  - 게시본과 스테이지의 sha 대조
  - 토큰 6조합
  - 대비 210
  - 렌더 320·375·393(+1360)
  - X3b, X8, X9
  - Modal 키보드
  - 계약 문자열(정본 용어)
  - 금지어
- 게시 전후로 바뀐 파일만 재검증 대상이야. 전체 종합 검수를 반복하지 마.

## 4. 되돌리기

- 캔버스는 게시 버전 이력이 있어. 문제가 생기면 직전 버전(`1795500023-8f64`)으로 되돌리는 결정은 Owner가 해.
- 로컬 rc1, rc2, v1 ZIP은 지우지 마.
