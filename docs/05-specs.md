# 05 명세: Token · Component · Interaction

상태: v1.0.0 (Owner 확정, 2026-11-24). 기존 문서(캔버스 `03`의 모달 동작 계약, `04` 패턴 11·12)를 재사용하고, 바뀐 부분만 적었어.

## 1. Token Spec (표본 4개, 전체는 `tokens/*.tokens.json`)

| 이름 | 의미 | 타입 | 값 (Finance L / Finance D / Carelog-B L / Carelog-B D) | Alias | 사용 범위 | 대비 조합 | 승인 |
|---|---|---|---|---|---|---|---|
| `color.text.tertiary` | 메타데이터 글자 | color | #5b6673 / #98a2ad / #5b6673 / #98a2ad | `palette.gray.600`, `palette.gray-dark.600` | 날짜·출처·개수 | page 5.30, card 5.84, inset 5.30 (L) / page 7.30, card 6.53, inset 5.87 (D) | 초안 |
| `color.brand.strong` | Strong 버튼 채움, 포커스 | color | #1d64d8 / #4f95ff / #007974 / #3cb7ab | `palette.blue.500` 외 | Strong 버튼 1개, 포커스, 현재 위치 점 | on-strong 5.43 / 6.31 / 5.27 / 7.63 | Finance 값 유지, Carelog B는 비교안 |
| `color.status.info.fg` | 정보·예정 상태 글자 | color | #2a4f86 / #8fb2ea (모든 제품 같음) | `palette.indigo.700` | 정보 라벨, Carelog 예정 레일 | info-bg 7.09 / 7.16 | 초안. 브랜드와 독립(D3) |
| `typography.reading` | 사용자가 쓴 긴 글 중 화면의 목적인 글 | typography | Comfortable 16/27 · 400 / Compact 15/24 · 400 | `font.size.16`, `font.weight.regular` | 판단 이유. 고객 메모는 body(rc2 정정) | text.strong 사용 | 초안 |

## 2. Component Spec: Button

| 항목 | 내용 |
|---|---|
| Anatomy | 컨테이너(높이 `layout.control-height`, 반경 `radius.control`), 라벨(content-title), 선택 아이콘(18) |
| Variant (강조) | strong, subtle, neutral, text, text-neutral, danger-text, danger-strong. 크기는 default, small(시각 36, **조작 44**: 위아래 4px 투명 확장). **의미는 variant가 아니라 라벨과 위치로 표현해** |
| 타이포 (computed) | default·text: 16/24·600(Comfortable), 15/22·600(Compact). small: 14/20·600(Comfortable), 13/19·600(Compact). 전역 버튼 리셋은 특이도 0(`:where`)이라 컴포넌트 타이포를 덮지 않아(rc2 수정). 검증은 CSS 변수 값이 아니라 브라우저의 computed style로 해 |
| State | default, pressed(Strong은 기존 `brand.deep` 면으로 즉시 바뀜. 글자색·크기는 그대로. 새 pressed 토큰은 만들지 않음, Owner 승인 2026-12-22. 다른 강도의 pressed는 정하지 않음), focus(2px `color.focus` + offset 2), disabled(`surface.control` + `text.tertiary`. 배경 없는 Text만 면 없음 + `text.disabled`, `docs/02` §7. 이유는 옆 메타로), loading(라벨 유지 + 스피너, 폭 고정, 클릭 막음) |
| 토큰 | 배경, 글자, 반경, 높이, 간격. 모두 Semantic·Brand·Density 토큰 |
| 사용 | Strong은 화면당 0~1개. 행동의 중요도로 정해(`02` §7 세 질문, 절대 규칙 아님). 짝 버튼은 `actions .pair` 2열, 간격 8 |
| 강조 × 의도 행렬 | 진행(주 행동): Strong 또는 Subtle / 보조: Neutral 또는 Text / 편집·더보기: Text / 위험(화면): Text-neutral 또는 Danger-text / 위험(확정 모달): Danger-strong. 의도는 variant로 만들지 않고 라벨·위치·모달로 표현해 |
| 회피 | Strong 두 개 나란히, 아이콘만 있는 Destructive, "확인·예" 같은 라벨 |
| 배치·크기·반응형 | 폰은 전폭(block) 또는 2열. 고정 하단은 1줄. 데스크톱은 내용 폭(최소 120) 왼쪽 정렬 |
| 상호작용 | 누름 → 즉시 pressed. 비동기 작업은 loading 상태로 바꾸고, 결과는 Notice나 다음 화면으로 알려. 실패하면 버튼을 다시 쓸 수 있게 둬 |
| 접근성 | 터치 대상 44 이상(Compact 포함, `size.touch-min`). 텍스트 대비 4.5 이상(모든 조합 검증). 고정 하단이 있는 화면은 `scroll-padding-bottom` ≥ 고정 하단 높이(미리보기 96px)를 둬서 포커스가 가려지지 않게 함(2.4.11). 아이콘 버튼은 `aria-label` |
| 예시 | 저널 상세: Subtle "복기하기"(복기 섹션 맨 위), Text "수정"·"숨기기"(앱바), Text "추가"(질문). 검토 결과: Strong "판단 기록 남기기"(하단 고정), Subtle "학습 노트로 남기기"(별도 카드) |
| 위험 행동 | 화면에서는 Text 강도여도 돼. 대신 라벨이 결과를 말하고, 확정은 확인 모달의 `danger-strong`으로, 모달 문구가 되돌릴 수 있는지를 말해 |

## 3. Component Spec: Modal (확인 대화상자)

기존 캔버스 Modal 계약을 유지하고(독립 검증 통과), 아래를 보탰어.

| 항목 | 내용 |
|---|---|
| Anatomy | scrim, 패널(`surface.overlay`, `radius.card`, `shadow.overlay`), 제목(section-title, 질문형), 결과 설명 한 문장(body), 행동 2~3개 |
| Variant | 파괴적(숨기기·취소 처리) / 교체(초안 교체) / 정보 |
| 행동 배치 | 취소 계열이 왼쪽, 확정이 오른쪽. 파괴적 확정은 `danger-strong`, 교체 확정은 `strong`. 3택은 세로 쌓기: 확정 → 대안 → 취소 |
| 포커스 | 열릴 때 첫 비파괴 버튼(취소)으로. Tab·Shift+Tab은 대화상자 안에서 순환. ESC는 취소와 같아. 닫히면 트리거로 돌아가 |
| 배경 | `inert`. 파괴적 대화상자는 스크림을 눌러도 닫히지 않아 |
| 문구 | 결과를 말해. 취소 버튼에 보존 결과를 넣어("취소 (입력 유지)") |
| 접근성 | `role="alertdialog"`(파괴적) / `dialog`, `aria-modal`, `aria-labelledby`, `aria-describedby`. APG Dialog 패턴 |
| 검증 | 게시본 v1.1에서 키보드 시나리오 통과(재현 + Haiku 게시본 검증). 스크린리더 NOT_RUN |

## 3a. Component Spec: Checkbox · Status Display · Select Chip (Delta, Finding 3 · Closure 갱신)

분류: Checkbox와 Select Chip은 **Choice**(입력 컨트롤), Status Display는 **Status / Indicator**(읽기 전용 표시)야.

세 컴포넌트는 의미가 달라서 모양과 접근성 역할도 달라.

| 항목 | Checkbox (`.checkbox`) | Status Display (`.check .mark`) | Select Chip (`.select-chip`) |
|---|---|---|---|
| 의미 | 지금 바꿀 수 있는 내 확인·포함 여부 | 이미 끝난 검토의 확인 상태 | 기록에 함께 남길 항목 고르기 |
| 쓰는 곳 | 검토 시작의 "내가 확인할 것", 결과의 "검토 맥락도 판단 기록에 함께 남기기" | 검토 결과의 "확인할 것", 저널의 "당시 검토 맥락" | 검토 결과의 "확인된 사실" 각 행(판단 기록에만 적용) |
| 모양 | 22px 각진 상자. 켜짐은 `brand.strong` 채움 + `brand.on-strong` 체크 | 20px 원. 확인은 `status.neutral.bg`(= `surface.control` 별칭) 면 + 체크, 미확인은 빈 원 + "아직 확인하지 않았어요" | 알약(`radius.full`) 36 높이. **라벨은 항상 "함께 남기기"**. 켜짐은 체크 아이콘 + Subtle 면. 4개 이상이면 quiet 변형(꺼짐이 텍스트 강도) 줄 안에서 줄어들지 않아(`flex-shrink: 0`, rc2: 굵기 600 적용 뒤 선택 칩 글자가 잘리던 것을 막음. QA X9) |
| 상호작용 | 클릭, Space | 없음 | 클릭, Space, Enter |
| 접근성 | `button role="checkbox"` + `aria-checked`, 행 전체가 44 높이 | 컨트롤 아님(포커스 안 받음). 상태는 텍스트로 씀 | `button` + `aria-pressed`. 이름은 `aria-labelledby`(라벨 + 사실 문장). 시각 36에 투명 확장을 더해 44 |
| 연동 | 맥락 포함이 꺼지면 Select Chip이 모두 `aria-disabled="true"`가 돼(포커스는 남음). 이때 칩은 `surface.control` 면(quiet는 면 없음) + `text.disabled` 글자야. 배경 있는 버튼·입력칸의 비활성(`text.tertiary`)과 달리 흐리게 둬서 꺼진 칩과 구분해. 이유 문장 "맥락을 함께 남겨야 사실을 고를 수 있어요."를 보여 주고 `aria-describedby`로 연결해 | | 선택이 바뀌면 요약("사실 N개를 기록에 함께 남겨요" / 0개 "함께 남길 사실을 고르지 않았어요")이 `aria-live="polite"`로 갱신됨 |

## 3b. Interaction Spec: 검토 결과 → 판단 기록 / 학습 노트 (rc2 정합화, Fable M3 · Sol MAJOR-02)

근거: Finance 정본 `finance-ux-delta-auth-journal-handoff.md`(finance-harness-docs@855053f) §2~§7을 검수자(Fable·Sol)가 인용한 범위, FE `ko.ts`(finance-harness-fe@db97f7f), FROZEN §6~§8, Guard 3. **이 세션은 정본 원문을 직접 열람하지 않았어.** 검수자 인용과 메인 세션 지시를 기준으로 정합화했고, v1.0.0 전에 Fable Delta Review가 finance-harness-docs@855053f·finance-harness-fe@db97f7f 원문과 대조해 일치를 확인했어.

**두 기록의 의미 구분**

| | 판단 기록 (Review-derived) | 학습 노트 |
|---|---|---|
| 진입 CTA (정본) | "판단 기록 남기기" (Strong) | "학습 노트로 남기기" (Subtle, 별도 카드) |
| 검토 맥락(Decision Context) | **이 기록에만** 붙을 수 있음. 사용자가 끌 수 있음 | 붙지 않음 |
| 최소 맥락 (맥락 포함 시 항상) | 원래 질문, 체크리스트 문구와 버전, 확인 상태, 기록 시점 | 해당 없음 |
| 선택 맥락 | 사용자가 고른 사실만, 출처·기준 시점과 함께 | 해당 없음 |
| 내용 | 판단 이유(필수, 사용자 문장) | 이 검토에서 본 내용으로 시작하는 **편집 가능한 독립 초안** |
| 자동 저장 | 없음 | 없음 |
| 검토 전체·대화 원문 저장 | 금지 | 금지 |

**흐름**

| 단계 | 화면 | 행동 | 결과 |
|---|---|---|---|
| 1 | 검토 결과 | 사실 행의 "함께 남기기" | 판단 기록 후보로 선택돼. **저장 아님** |
| 2 | 검토 결과 | 다시 누름 | 선택 해제. 0개면 "함께 남길 사실을 고르지 않았어요." |
| 3 | 검토 결과 | "검토 맥락도 판단 기록에 함께 남기기" 끔 | 맥락을 붙이지 않음. 칩은 aria-disabled + 이유 문장, 선택은 기억 |
| 4 | 검토 결과 | 다시 켬 | 이전 선택 복원 |
| 5a | 검토 결과 | "판단 기록 남기기" | 판단 기록 작성 화면으로 이동. 아직 아무것도 저장하지 않음 |
| 5b | 검토 결과 | "학습 노트로 남기기" | 학습 노트 초안 편집 화면으로 이동. 맥락·사실 선택은 넘어가지 않음 |
| 6 | 판단 기록 작성 | 상단 맥락 요약 확인, 사실 선택 수정, 맥락 끄기 가능 | 최종 확인·수정 |
| 7 | 판단 기록 작성 | 판단 이유 쓰고 저장 | **이때만 저장.** 맥락을 켰다면 최소 맥락 + 고른 사실이 함께 만들어지고 이후 바뀌지 않음 |

**구현 경계 (Gate C):**
- 현재 FE Journal Create 요청 DTO(finance-harness-fe@db97f7f `journalCreateRequest.ts`)에는 Decision Context 필드가 없어(Sol 확인).
- 이 명세는 FE·API·DB가 Decision Context 영속화를 지원한다고 가정하지 않아. 실제 저장은 제품·BE·Privacy 승인 뒤에 해.
- 질문 원문 영속 저장은 User Data Policy상 미결정이야.

**검증:**
- 1~4단계: 미리보기에서 실제 클릭·키보드로 검증(이 세션 · 상호작용, `verification/interaction-fact-select.md`).
- 5~7단계: 작성 화면이 없어 NOT_RUN.

## 3c. Interaction Spec: Guest 인증 후 기록 작성 복귀 (rc2 신설)

§4의 "서버 초안 저장 중 인증 실패"와는 다른 흐름이야. 근거는 정본 §3.2·§6(finance-harness-docs@855053f)이야. Architect 세션은 원문을 열지 못했고, Fable Delta Review가 원문과 대조해 일치를 확인했어.

| 단계 | 시작 상태 | 행동 | 결과 | 보존 |
|---|---|---|---|---|
| 1 | Guest가 검토 결과를 봄(사실 선택·맥락 설정 포함) | "판단 기록 남기기" 또는 "학습 노트로 남기기" | 로그인 안내. 어떤 기록 유형으로 가려 했는지(의도) 기억 | 결과 화면, 사실 선택, 맥락 설정 |
| 2a | 로그인 화면 | 취소 | 원래 검토 결과로 돌아옴 | 결과와 입력 모두 그대로 |
| 2b | 로그인 화면 | 실패 | 실패 이유와 다시 시도를 안내함. 결과로 돌아갈 수 있음 | 결과와 입력 모두 그대로 |
| 2c | 로그인 화면 | 성공 | **원래 고른 Editor(판단 기록 / 학습 노트)로 복귀**하고, 기록 유형과 의도를 유지 | 판단 기록이면 맥락 설정과 사실 선택을 가져옴 |
| 항상 | | | 인증 과정에서 아무것도 자동 저장하지 않음 | 인지 기능 테스트 없는 로그인(3.3.8, 원문 미확인) |

검증: 화면 없음, NOT_RUN(Finance 전체 디자인에서 제작).

## 4. Interaction Spec: Finance 초안 저장 충돌

근거: Finance 통합 클릭 시안(시안 문구 대조), FROZEN §8, 브리프의 충돌 규칙. 서버 초안 저장은 **승인 전 제안·모의 동작**이야.

| 단계 | 시작 상태 | 사용자 행동 / 사건 | 결과 | 입력 보존 | 포커스 | 실제/모의 |
|---|---|---|---|---|---|---|
| 1 | 검토 시작 화면에 입력 있음, 서버 초안 v3 확인함 | 임시저장 | 성공: "임시저장했어요. 판단 기록은 만들어지지 않아요" | 유지 | 버튼 유지 | 모의 |
| 2 | 같은 상태, 다른 탭이 v4를 저장 | 임시저장 | 충돌: "다른 탭에서 더 최근에 저장한 초안이 있어요." 서버에는 아무것도 저장하지 않음 | 유지(자동 덮어쓰기 금지) | 충돌 안내 제목으로 이동, 스크린리더 알림 | 모의 |
| 3 | 충돌 안내 | 서버 저장본 보기 | 나란히 보기(서버 v4 / 내 입력, 다른 곳 밑줄) | 유지 | 보기 영역 제목 | 모의 |
| 4 | 나란히 보기 | 내 입력으로 돌아가기 | 편집 화면. **마지막으로 확인한 서버 버전 = v4**로 갱신 | 유지 | 입력 필드 | 모의 |
| 5 | v4 확인함 | 다시 임시저장 | 확인 모달 "저장된 초안을 이 화면의 내용으로 교체할까요?" 3택: 이 내용으로 교체해 임시저장 / 저장된 초안 이어쓰기 / 취소 (입력 유지) | 취소하면 유지 | 모달 규칙 | 모의 |
| 6 | 모달 | 교체 확정 | v4 기준으로만 저장(v5). 그 사이 v5가 또 생기면 2단계로 돌아감 | 유지 | 결과 문구 | 모의 |
| 지연 | 저장 중 응답 늦음 | (대기) | loading 유지. 늦게 온 응답이 더 최신 입력을 덮지 않음 | 유지 | 이동 없음 | 모의 |
| 로그아웃 | 저장 안 한 입력 있음 | 로그아웃 | "저장하지 않은 입력이 있어요" 모달: 계속 작성하기 / 입력을 지우고 로그아웃 | 계속 작성하면 유지 | 모달 규칙 | 모의 |
| 인증 실패 (서버 초안 저장 중, §3c Guest 복귀와 별개) | 세션 만료 | 저장 | 다시 로그인 안내. 같은 계정으로 돌아오면 서버 초안에서 이어쓰기. 인지 기능 테스트 없는 로그인 유지(3.3.8, 원문 미확인) | 화면 입력은 지워짐(통합 시안 동작). 서버 초안은 남음 | 로그인 화면 | 모의 |

중복 입력 방지(3.3.7, 원문 미확인): 이어쓰기를 하면 질문과 체크 상태를 다시 입력하지 않게 서버 초안에서 채워 줘.

미결정: 교체 시점 A(새 초안 저장 성공 시) 추천은 미확정이야. 검토를 끝낸 뒤 초안을 어떻게 할지는 미결정. 서버 초안 영속 저장은 Product Owner + Privacy Owner 승인이 필요해.

## 5. Interaction Spec: Carelog 일정 상태 전환

근거: Carelog LOCK(DESIGN_SPRINT_FINAL_LOCK). 상태는 PLANNED / OCCURRED / CANCELLED 셋뿐이고, Overdue와 Prepared는 PLANNED를 표현하는 방식이야. **LOCK은 바꾸지 않아.** 실패 UX와 되돌리기는 제안이야.

| 시작 상태 (표현) | 행동 | 성공 | 실패 | 취소 | 입력 보존 | 화면 표현 |
|---|---|---|---|---|---|---|
| PLANNED (예정) | 준비 표시 | PLANNED (예정 · 준비됨) | "저장하지 못했어요" + 다시 시도 (제안) | — | 유지 | 레일 info + 라벨 "예정 · 준비됨" |
| PLANNED (정리 필요: 예정 시각 지남) | 기록 완료 | OCCURRED (기록됨). 원래 예정 시각을 보존하고 실제 시각을 기록 | 입력 유지 + 재시도 (제안) | 모달 닫힘, 상태 그대로 | 유지 | 레일 warning + 라벨 "정리 필요" → 레일 neutral + "기록됨" |
| PLANNED | 취소 처리 | CANCELLED (취소됨). 원래 예정 시각 보존 | 재시도 (제안) | "닫기"는 상태 유지 | — | 확인 모달(파괴적), 결과: 라벨 "취소됨" |
| CANCELLED | 되돌리기 | PLANNED (제안, 계약 미정) | — | — | — | 제공 여부는 Owner 결정 |
| PLANNED (예정·정리 필요·준비됨 표현 포함) | 시간 수정 | `scheduledAt`만 바꿈. 상태는 PLANNED 유지. Overdue·Prepared는 새 시각으로 다시 계산되는 파생 표현 | 입력 유지 | — | 유지 | |
| OCCURRED | 시간 수정 | `occurredAt`(실제 시각)만 바꿈. **원래 `scheduledAt`은 보존** | 입력 유지 | — | 유지 | "실제 시각" 라벨 |
| CANCELLED | 시간 수정 | 제공하지 않음. `scheduledAt` 보존, **`occurredAt`을 만들지 않음** | — | — | — | 시간 수정 버튼 없음 |

근거: carelog-fe@c4d67d4 `src/domain/customerEvent.ts`(Sol 확인. rc2 Architect 세션이 같은 SHA의 `editCustomerEvent` 원문을 직접 대조해 일치 확인). rc1의 "모든 상태: 예정 시각 변경"은 데이터 의미를 바꿀 수 있는 오류였어(Sol MAJOR-03).

포커스: 상태가 바뀌면 상태 라벨 근처 결과 문구로 알려(`aria-live="polite"`). 모달 규칙은 §3과 같아. 색만으로 상태를 전달하지 않고, 모든 전환에 텍스트 라벨이 붙어.
