# Pilot 결과 (RPL-148) — Mock 데이터 · Dev AI 후보는 미승인 · 제품 적용 아님

공통 React UI(`@ranikun-labs/react-ui`)에 Theme 5종을 입혀 본 Pilot이다. 모든 데이터는 예시다. 병합은 Owner Gate.

## 열어 보는 법

```
pnpm install
pnpm --filter ds-v2-pilot build
pnpm --filter ds-v2-pilot preview        # http://127.0.0.1:4173
# 또는 pilots/ds-v2-pilot/dist/index.html 을 브라우저로 직접 연다(file:// 확인함)
pnpm --filter ds-v2-pilot verify         # 빌드 후 검증 + 스크린샷 + results/*.json 재생성
```

주소 매개변수: `?theme=finance-light|finance-dark|carelog-light|carelog-dark|devai-light`, `&long=1`, 화면은 `#landing` / `#connections`.

## 검증 결과 (이 HEAD에서 `verify` 1회 실행)

| 항목 | 결과 | 수치·근거 |
|---|---|---|
| computed style 대조 (body·Card·주 Button, Theme 5종) | PASS | 15/15 일치. 생성 CSS의 변수를 해석한 값과 브라우저 background-color·color 비교. `results/computed-style.json` |
| 스크린샷 (화면 2 × Theme 5 × 1440·390) | PASS | 20장 + 긴 문구 4장 + Dialog 2장. `screenshots/` |
| 가로 넘침 (390·1440) | PASS | 모든 조합에서 scrollWidth <= viewport. `results/overflow.json` |
| 키보드: Tab으로 트리거 도달 | PASS | Tab 9회 |
| 키보드: Dialog 포커스 이동·가두기 | PASS | 열면 `취소`로 포커스(alertdialog). Tab 6회·Shift+Tab 6회 모두 dialog 안 |
| 키보드: 스크롤 잠금 | PASS | body overflow hidden |
| 키보드: Esc 닫기 + 포커스 복귀 | PASS | 트리거로 복귀 |
| 대비 (본문, 주 버튼, 보조 버튼, Badge, StatusNotice) | PASS | Badge success·neutral을 Theme 5종 모두 포함해 60건 모두 4.5:1 이상. 최솟값 5.02 (danger 계열). 대비 FAIL 없음. `results/contrast.json` |
| 대비: neutral Badge | PASS | 연결 해제 후 실제 Badge를 측정(success는 해제 전에 따로 측정). success: finance-light 5.81, finance-dark 7.43, carelog-light 5.81, carelog-dark 7.43, devai-light 5.81. 4.5:1 이상: finance-light 6.00, finance-dark 7.03, carelog-light 6.00, carelog-dark 7.03, devai-light 6.00. Badge 매핑 변경 없음. `results/contrast.json` |
| 대비: 비활성 버튼 | NOT_RUN | WCAG 예외 대상이라 측정 제외. 스크린샷으로만 확인 |
| 브라우저 콘솔 오류 | PASS | 0건 |
| 긴 문자열 (버튼·제목·Badge·오류) | PASS(육안) | 줄바꿈 확인. 연결 이름만 2줄 말줄임(전체는 title). 오류·권한 문구는 자르지 않음 |
| 현행 Dev AI와 비교 | PASS(이미지 확보) | 아래 표. 현행 Dev AI 다크 모드 없음 |
| 실제 기기 Safari·Android | NOT_RUN | Chromium만 사용 |
| 스크린리더 실제 낭독 | NOT_RUN | role·aria 속성만 단위 시험으로 확인 |
| Theme 전환 시각 품질(디자인 판단) | Owner 확인 필요 | 자동 검사로 PASS 처리하지 않음 |

## 변경 전/후 (Dev AI, 라이트만)

변경 전은 oh-my-ai-fe origin/dev `ce6d0897`의 현재 화면이다. 현행 Dev AI는 다크 모드가 연결돼 있지 않다. 변경 후 화면은 같은 내용이 아니라 Pilot용 재작성 문구이며 Dev AI 후보 Theme이다(미승인).

| 화면 | 크기 | 변경 전 | 변경 후 (Dev AI 후보 Light) |
|---|---|---|---|
| 소개 | 1440 | `screenshots/before/devai-landing-1440-light.png` | `screenshots/landing-devai-light-1440.png` |
| 소개 | 390 | `screenshots/before/devai-landing-390-light.png` | `screenshots/landing-devai-light-390.png` |
| AI 연결(현행 ConnectPage) | 1440 | `screenshots/before/devai-connect-1440-light.png` | `screenshots/connections-devai-light-1440.png` |
| AI 연결(현행 ConnectPage) | 390 | `screenshots/before/devai-connect-390-light.png` | `screenshots/connections-devai-light-390.png` |

## 지시와 다르게 한 점 · 알려진 한계

- Theme 연결 CSS를 패키지로 옮겼다(`packages/react-ui/theme-bridge.css`, exports `./theme-bridge.css`). Pilot CSS에는 import·@font-face·body 기본값만 있고 토큰 변수 정의는 0개다. fixtures/react-ui-consumer는 고치지 않았다(기존 check:source·check:bundle 통과).
- Button은 docs/02-foundation.md §7 강도(primary=Strong, subtle, secondary=Neutral, ghost=Text)에 destructive를 더했다. Disabled는 control 면 + disabled 글자색, Loading은 라벨 유지 + 스피너 + 클릭 차단이다.
- file:// 직접 열기를 위해 빌드를 IIFE 한 파일로 냈다(CSS는 JS에 포함, 모듈 속성 제거).
- 글꼴 파일 2MB가 dist에 포함된다.
- 대비 측정은 1440 한 크기에서만 했다(Theme별 색은 크기와 무관).
- Dialog는 Finance 구현을 옮긴 것이다. 배경 클릭으로는 닫히지 않는다(의도된 동작).
- 연결 해제 확정은 화면 안 상태만 바꾼다. 실제 API·인증·저장 없음.
