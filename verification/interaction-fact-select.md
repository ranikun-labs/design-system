# 상호작용 테스트: fact-select chips + ctx + X8 typography + X3b hit area

- 구분: 상호작용 (real clicks / keys / Tab, Playwright chromium, 393x852)
- 결과: 259/259 PASS

| file | step | check | result | observed | expected |
|---|---|---|---|---|---|
| fin-result-d-light.html | b1 | initial pressed = [T,F] | PASS | [true,false] | [true,false] |
| fin-result-d-light.html | b2 | initial #ctx aria-checked=true | PASS | aria-checked=true | true |
| fin-result-d-light.html | b3 | initial summary "사실 1개를 판단 기록에 함께 남겨요" | PASS | 원래 질문, 체크리스트 문구와 버전, 확인 상태(3개 중 2개), 기록 시점은 항상 함께 남아요.사실 1개를 판단 기록에 함께 남겨요: 매출이  | contains 사실 1개 |
| fin-result-d-light.html | b4 | rendered summary contains context line + "검토 전체는 기록에 남지 않아요" (JS-rendered, initial) | PASS | 석과 모르는 것, 검토 전체는 기록에 남지 않아요. 판단 기록 작성 화면에서 다시 확인하고 고칠 수 있어요. | contains |
| fin-result-d-light.html | a2 | AX name (CDP, from aria-labelledby) of every chip contains "함께 남기기" + fact text | PASS | names with label=3/2; sample="함께 남기기 매출이 3개 분기 연속 늘었어요." | 2 chips matched |
| fin-result-d-light.html | c1 | click unpressed chip-2 -> pressed true, count +1 | PASS | pressed=true count=2 | pressed true, count 2 |
| fin-result-d-light.html | c2 | focused chip-1 + Space -> aria-pressed false | PASS | aria-pressed=false | false |
| fin-result-d-light.html | c3 | same chip-1 + Enter -> aria-pressed true | PASS | aria-pressed=true | true |
| fin-result-d-light.html | d1 | unpress all -> summary "함께 남길 사실을 고르지 않았어요." | PASS | 원래 질문, 체크리스트 문구와 버전, 확인 상태(3개 중 2개), 기록 시점은 항상 함께 남아요.함께 남길 사실을 고르지 않았어요.해석과 모르는 | contains 고르지 않았어요 |
| fin-result-d-light.html | e1 | click #ctx -> aria-checked=false | PASS | aria-checked=false | false |
| fin-result-d-light.html | e2 | every chip aria-disabled=true, no disabled attr, aria-describedby=ctx-off-reason | PASS | [["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"]] | all [true,false,ctx-off-reason] |
| fin-result-d-light.html | e3 | #ctx-off-reason visible with exact text | PASS | visible=true text="검토 맥락을 판단 기록에 함께 남겨야 사실을 고를 수 있어요." | visible, exact text |
| fin-result-d-light.html | e4 | summary contains "검토 맥락 없이 내가 쓴 판단 이유만 남아요." and third line | PASS | 검토 맥락 없이 내가 쓴 판단 이유만 남아요.해석과 모르는 것, 검토 전체는 기록에 남지 않아요. 판단 기록 | contains |
| fin-result-d-light.html | e5 | click chip while ctx off -> aria-pressed unchanged | PASS | [true,false] | [true,false] |
| fin-result-d-light.html | e6 | chip-1 reachable via Tab while ctx off (aria-disabled, not disabled) | PASS | reached=true | true |
| fin-result-d-light.html | f1 | click #ctx again -> aria-checked=true, aria-disabled and describedby removed | PASS | [[null,null],[null,null]] | all [null,null] |
| fin-result-d-light.html | f2 | #ctx-off-reason hidden again | PASS | hidden=true | true |
| fin-result-d-light.html | f3 | previous selection restored | PASS | [true,false] | [true,false] |
| fin-result-d-light.html | g1 | summary never contains "저장" (9 states observed) | PASS | states with 저장=0 | 0 |
| fin-result-d-light.html | g2 | #ctx-summary aria-live=polite | PASS | aria-live=polite | polite |
| fin-result-d-light.html | a1 | every chip visible label exactly "함께 남기기" in all 9 states | PASS | states with mismatch=0 | 0 |
| fin-result-d-light.html | h1 | Tab reaches all 2 chips and #ctx | PASS | focused=7 | all present |
| fin-result-d-light.html | h2 | focused elements (outside footer) not intersecting .footer-action box | PASS | footer position=sticky top=780.0 focusables=7 intersections=0 | 0 intersections |
| fin-result-d-dark.html | b1 | initial pressed = [T,F] | PASS | [true,false] | [true,false] |
| fin-result-d-dark.html | b2 | initial #ctx aria-checked=true | PASS | aria-checked=true | true |
| fin-result-d-dark.html | b3 | initial summary "사실 1개를 판단 기록에 함께 남겨요" | PASS | 원래 질문, 체크리스트 문구와 버전, 확인 상태(3개 중 2개), 기록 시점은 항상 함께 남아요.사실 1개를 판단 기록에 함께 남겨요: 매출이  | contains 사실 1개 |
| fin-result-d-dark.html | b4 | rendered summary contains context line + "검토 전체는 기록에 남지 않아요" (JS-rendered, initial) | PASS | 석과 모르는 것, 검토 전체는 기록에 남지 않아요. 판단 기록 작성 화면에서 다시 확인하고 고칠 수 있어요. | contains |
| fin-result-d-dark.html | a2 | AX name (CDP, from aria-labelledby) of every chip contains "함께 남기기" + fact text | PASS | names with label=3/2; sample="함께 남기기 매출이 3개 분기 연속 늘었어요." | 2 chips matched |
| fin-result-d-dark.html | c1 | click unpressed chip-2 -> pressed true, count +1 | PASS | pressed=true count=2 | pressed true, count 2 |
| fin-result-d-dark.html | c2 | focused chip-1 + Space -> aria-pressed false | PASS | aria-pressed=false | false |
| fin-result-d-dark.html | c3 | same chip-1 + Enter -> aria-pressed true | PASS | aria-pressed=true | true |
| fin-result-d-dark.html | d1 | unpress all -> summary "함께 남길 사실을 고르지 않았어요." | PASS | 원래 질문, 체크리스트 문구와 버전, 확인 상태(3개 중 2개), 기록 시점은 항상 함께 남아요.함께 남길 사실을 고르지 않았어요.해석과 모르는 | contains 고르지 않았어요 |
| fin-result-d-dark.html | e1 | click #ctx -> aria-checked=false | PASS | aria-checked=false | false |
| fin-result-d-dark.html | e2 | every chip aria-disabled=true, no disabled attr, aria-describedby=ctx-off-reason | PASS | [["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"]] | all [true,false,ctx-off-reason] |
| fin-result-d-dark.html | e3 | #ctx-off-reason visible with exact text | PASS | visible=true text="검토 맥락을 판단 기록에 함께 남겨야 사실을 고를 수 있어요." | visible, exact text |
| fin-result-d-dark.html | e4 | summary contains "검토 맥락 없이 내가 쓴 판단 이유만 남아요." and third line | PASS | 검토 맥락 없이 내가 쓴 판단 이유만 남아요.해석과 모르는 것, 검토 전체는 기록에 남지 않아요. 판단 기록 | contains |
| fin-result-d-dark.html | e5 | click chip while ctx off -> aria-pressed unchanged | PASS | [true,false] | [true,false] |
| fin-result-d-dark.html | e6 | chip-1 reachable via Tab while ctx off (aria-disabled, not disabled) | PASS | reached=true | true |
| fin-result-d-dark.html | f1 | click #ctx again -> aria-checked=true, aria-disabled and describedby removed | PASS | [[null,null],[null,null]] | all [null,null] |
| fin-result-d-dark.html | f2 | #ctx-off-reason hidden again | PASS | hidden=true | true |
| fin-result-d-dark.html | f3 | previous selection restored | PASS | [true,false] | [true,false] |
| fin-result-d-dark.html | g1 | summary never contains "저장" (9 states observed) | PASS | states with 저장=0 | 0 |
| fin-result-d-dark.html | g2 | #ctx-summary aria-live=polite | PASS | aria-live=polite | polite |
| fin-result-d-dark.html | a1 | every chip visible label exactly "함께 남기기" in all 9 states | PASS | states with mismatch=0 | 0 |
| fin-result-d-dark.html | h1 | Tab reaches all 2 chips and #ctx | PASS | focused=7 | all present |
| fin-result-d-dark.html | h2 | focused elements (outside footer) not intersecting .footer-action box | PASS | footer position=sticky top=780.0 focusables=7 intersections=0 | 0 intersections |
| fin-result-d6-light.html | b1 | initial pressed = [T,F,T,F,F,F] | PASS | [true,false,true,false,false,false] | [true,false,true,false,false,false] |
| fin-result-d6-light.html | b2 | initial #ctx aria-checked=true | PASS | aria-checked=true | true |
| fin-result-d6-light.html | b3 | initial summary "사실 2개를 판단 기록에 함께 남겨요" | PASS | 원래 질문, 체크리스트 문구와 버전, 확인 상태(3개 중 2개), 기록 시점은 항상 함께 남아요.사실 2개를 판단 기록에 함께 남겨요: 매출이  | contains 사실 2개 |
| fin-result-d6-light.html | b4 | rendered summary contains context line + "검토 전체는 기록에 남지 않아요" (JS-rendered, initial) | PASS | 석과 모르는 것, 검토 전체는 기록에 남지 않아요. 판단 기록 작성 화면에서 다시 확인하고 고칠 수 있어요. | contains |
| fin-result-d6-light.html | a2 | AX name (CDP, from aria-labelledby) of every chip contains "함께 남기기" + fact text | PASS | names with label=7/6; sample="함께 남기기 매출이 3개 분기 연속 늘었어요." | 6 chips matched |
| fin-result-d6-light.html | c1 | click unpressed chip-2 -> pressed true, count +1 | PASS | pressed=true count=3 | pressed true, count 3 |
| fin-result-d6-light.html | c2 | focused chip-1 + Space -> aria-pressed false | PASS | aria-pressed=false | false |
| fin-result-d6-light.html | c3 | same chip-1 + Enter -> aria-pressed true | PASS | aria-pressed=true | true |
| fin-result-d6-light.html | d1 | unpress all -> summary "함께 남길 사실을 고르지 않았어요." | PASS | 원래 질문, 체크리스트 문구와 버전, 확인 상태(3개 중 2개), 기록 시점은 항상 함께 남아요.함께 남길 사실을 고르지 않았어요.해석과 모르는 | contains 고르지 않았어요 |
| fin-result-d6-light.html | e1 | click #ctx -> aria-checked=false | PASS | aria-checked=false | false |
| fin-result-d6-light.html | e2 | every chip aria-disabled=true, no disabled attr, aria-describedby=ctx-off-reason | PASS | [["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"]] | all [true,false,ctx-off-reason] |
| fin-result-d6-light.html | e3 | #ctx-off-reason visible with exact text | PASS | visible=true text="검토 맥락을 판단 기록에 함께 남겨야 사실을 고를 수 있어요." | visible, exact text |
| fin-result-d6-light.html | e4 | summary contains "검토 맥락 없이 내가 쓴 판단 이유만 남아요." and third line | PASS | 검토 맥락 없이 내가 쓴 판단 이유만 남아요.해석과 모르는 것, 검토 전체는 기록에 남지 않아요. 판단 기록 | contains |
| fin-result-d6-light.html | e5 | click chip while ctx off -> aria-pressed unchanged | PASS | [true,false,false,false,false,false] | [true,false,false,false,false,false] |
| fin-result-d6-light.html | e6 | chip-1 reachable via Tab while ctx off (aria-disabled, not disabled) | PASS | reached=true | true |
| fin-result-d6-light.html | f1 | click #ctx again -> aria-checked=true, aria-disabled and describedby removed | PASS | [[null,null],[null,null],[null,null],[null,null],[null,null],[null,null]] | all [null,null] |
| fin-result-d6-light.html | f2 | #ctx-off-reason hidden again | PASS | hidden=true | true |
| fin-result-d6-light.html | f3 | previous selection restored | PASS | [true,false,false,false,false,false] | [true,false,false,false,false,false] |
| fin-result-d6-light.html | g1 | summary never contains "저장" (9 states observed) | PASS | states with 저장=0 | 0 |
| fin-result-d6-light.html | g2 | #ctx-summary aria-live=polite | PASS | aria-live=polite | polite |
| fin-result-d6-light.html | a1 | every chip visible label exactly "함께 남기기" in all 9 states | PASS | states with mismatch=0 | 0 |
| fin-result-d6-light.html | h1 | Tab reaches all 6 chips and #ctx | PASS | focused=11 | all present |
| fin-result-d6-light.html | h2 | focused elements (outside footer) not intersecting .footer-action box | PASS | footer position=sticky top=780.0 focusables=11 intersections=0 | 0 intersections |
| fin-result-d6q-light.html | b1 | initial pressed = [T,F,T,F,F,F] | PASS | [true,false,true,false,false,false] | [true,false,true,false,false,false] |
| fin-result-d6q-light.html | b2 | initial #ctx aria-checked=true | PASS | aria-checked=true | true |
| fin-result-d6q-light.html | b3 | initial summary "사실 2개를 판단 기록에 함께 남겨요" | PASS | 원래 질문, 체크리스트 문구와 버전, 확인 상태(3개 중 2개), 기록 시점은 항상 함께 남아요.사실 2개를 판단 기록에 함께 남겨요: 매출이  | contains 사실 2개 |
| fin-result-d6q-light.html | b4 | rendered summary contains context line + "검토 전체는 기록에 남지 않아요" (JS-rendered, initial) | PASS | 석과 모르는 것, 검토 전체는 기록에 남지 않아요. 판단 기록 작성 화면에서 다시 확인하고 고칠 수 있어요. | contains |
| fin-result-d6q-light.html | a2 | AX name (CDP, from aria-labelledby) of every chip contains "함께 남기기" + fact text | PASS | names with label=7/6; sample="함께 남기기 매출이 3개 분기 연속 늘었어요." | 6 chips matched |
| fin-result-d6q-light.html | c1 | click unpressed chip-2 -> pressed true, count +1 | PASS | pressed=true count=3 | pressed true, count 3 |
| fin-result-d6q-light.html | c2 | focused chip-1 + Space -> aria-pressed false | PASS | aria-pressed=false | false |
| fin-result-d6q-light.html | c3 | same chip-1 + Enter -> aria-pressed true | PASS | aria-pressed=true | true |
| fin-result-d6q-light.html | d1 | unpress all -> summary "함께 남길 사실을 고르지 않았어요." | PASS | 원래 질문, 체크리스트 문구와 버전, 확인 상태(3개 중 2개), 기록 시점은 항상 함께 남아요.함께 남길 사실을 고르지 않았어요.해석과 모르는 | contains 고르지 않았어요 |
| fin-result-d6q-light.html | e1 | click #ctx -> aria-checked=false | PASS | aria-checked=false | false |
| fin-result-d6q-light.html | e2 | every chip aria-disabled=true, no disabled attr, aria-describedby=ctx-off-reason | PASS | [["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"],["true",false,"ctx-off-reason"]] | all [true,false,ctx-off-reason] |
| fin-result-d6q-light.html | e3 | #ctx-off-reason visible with exact text | PASS | visible=true text="검토 맥락을 판단 기록에 함께 남겨야 사실을 고를 수 있어요." | visible, exact text |
| fin-result-d6q-light.html | e4 | summary contains "검토 맥락 없이 내가 쓴 판단 이유만 남아요." and third line | PASS | 검토 맥락 없이 내가 쓴 판단 이유만 남아요.해석과 모르는 것, 검토 전체는 기록에 남지 않아요. 판단 기록 | contains |
| fin-result-d6q-light.html | e5 | click chip while ctx off -> aria-pressed unchanged | PASS | [true,false,false,false,false,false] | [true,false,false,false,false,false] |
| fin-result-d6q-light.html | e6 | chip-1 reachable via Tab while ctx off (aria-disabled, not disabled) | PASS | reached=true | true |
| fin-result-d6q-light.html | f1 | click #ctx again -> aria-checked=true, aria-disabled and describedby removed | PASS | [[null,null],[null,null],[null,null],[null,null],[null,null],[null,null]] | all [null,null] |
| fin-result-d6q-light.html | f2 | #ctx-off-reason hidden again | PASS | hidden=true | true |
| fin-result-d6q-light.html | f3 | previous selection restored | PASS | [true,false,false,false,false,false] | [true,false,false,false,false,false] |
| fin-result-d6q-light.html | g1 | summary never contains "저장" (9 states observed) | PASS | states with 저장=0 | 0 |
| fin-result-d6q-light.html | g2 | #ctx-summary aria-live=polite | PASS | aria-live=polite | polite |
| fin-result-d6q-light.html | a1 | every chip visible label exactly "함께 남기기" in all 9 states | PASS | states with mismatch=0 | 0 |
| fin-result-d6q-light.html | h1 | Tab reaches all 6 chips and #ctx | PASS | focused=11 | all present |
| fin-result-d6q-light.html | h2 | focused elements (outside footer) not intersecting .footer-action box | PASS | footer position=sticky top=780.0 focusables=11 intersections=0 | 0 intersections |
| fin-result-d-light.html | X8 | X8 comfortable .btn default computed 16px/600/24px (2 elements) | PASS | 2/2 match | 16px/600/24px |
| fin-result-d-light.html | X8 | X8 comfortable .btn--text computed 16px/600/24px (1 elements) | PASS | 1/1 match | 16px/600/24px |
| fin-result-d-light.html | X8 | X8 comfortable .select-chip computed 14px/600/20px (2 elements) | PASS | 2/2 match | 14px/600/20px |
| fin-journal-d-light.html | X8 | X8 comfortable .btn default computed 16px/600/24px (1 elements) | PASS | 1/1 match | 16px/600/24px |
| fin-journal-d-light.html | X8 | X8 comfortable .btn--text computed 16px/600/24px (2 elements) | PASS | 2/2 match | 16px/600/24px |
| fin-journal-d-light.html | X8 | X8 comfortable .btn--small computed 14px/600/20px (1 elements) | PASS | 1/1 match | 14px/600/20px |
| fin-start-light.html | X8 | X8 comfortable .btn default computed 16px/600/24px (3 elements) | PASS | 3/3 match | 16px/600/24px |
| fin-start-light.html | X8 | X8 comfortable .btn--small computed 14px/600/20px (1 elements) | PASS | 1/1 match | 14px/600/20px |
| care-list-light.html | X8 | X8 compact .btn--small computed 13px/600/19px (4 elements) | PASS | 4/4 match | 13px/600/19px |
| care-customer-d-light.html | X8 | X8 compact .btn default computed 15px/600/22px (1 elements) | PASS | 1/1 match | 15px/600/22px |
| care-customer-d-light.html | X8 | X8 compact .btn--text computed 15px/600/22px (1 elements) | PASS | 1/1 match | 15px/600/22px |
| care-customer-d-light.html | X8 | X8 compact .btn--small computed 13px/600/19px (3 elements) | PASS | 3/3 match | 13px/600/19px |
| care-event-light.html | X8 | X8 compact .btn default computed 15px/600/22px (3 elements) | PASS | 3/3 match | 15px/600/22px |
| care-event-light.html | X8 | X8 compact .btn--small computed 13px/600/19px (2 elements) | PASS | 2/2 match | 13px/600/19px |
| (all X8 pages) | X8-coverage | X8 coverage comfortable .btn default: PASS on >=1 normative page | PASS | 3 page(s) PASS | >=1 |
| (all X8 pages) | X8-coverage | X8 coverage comfortable .btn--text: PASS on >=1 normative page | PASS | 2 page(s) PASS | >=1 |
| (all X8 pages) | X8-coverage | X8 coverage comfortable .btn--small: PASS on >=1 normative page | PASS | 2 page(s) PASS | >=1 |
| (all X8 pages) | X8-coverage | X8 coverage comfortable .select-chip: PASS on >=1 normative page | PASS | 1 page(s) PASS | >=1 |
| (all X8 pages) | X8-coverage | X8 coverage compact .btn default: PASS on >=1 normative page | PASS | 2 page(s) PASS | >=1 |
| (all X8 pages) | X8-coverage | X8 coverage compact .btn--text: PASS on >=1 normative page | PASS | 1 page(s) PASS | >=1 |
| (all X8 pages) | X8-coverage | X8 coverage compact .btn--small: PASS on >=1 normative page | PASS | 3 page(s) PASS | >=1 |
| fin-start-light.html | X9 | X9 control labels not clipped @320 (7 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-start-dark.html | X9 | X9 control labels not clipped @320 (7 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-result-d-light.html | X9 | X9 control labels not clipped @320 (8 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-result-d-dark.html | X9 | X9 control labels not clipped @320 (8 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-journal-d-light.html | X9 | X9 control labels not clipped @320 (5 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-journal-d-dark.html | X9 | X9 control labels not clipped @320 (5 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-journal-d-empty-light.html | X9 | X9 control labels not clipped @320 (5 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-journal-d-empty-dark.html | X9 | X9 control labels not clipped @320 (5 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-customer-d-light.html | X9 | X9 control labels not clipped @320 (10 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-customer-d-dark.html | X9 | X9 control labels not clipped @320 (10 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-event-light.html | X9 | X9 control labels not clipped @320 (10 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-event-dark.html | X9 | X9 control labels not clipped @320 (10 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-list-light.html | X9 | X9 control labels not clipped @320 (11 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-list-dark.html | X9 | X9 control labels not clipped @320 (11 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-result-d6-light.html | X9 | X9 control labels not clipped @320 (12 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-result-d6q-light.html | X9 | X9 control labels not clipped @320 (12 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-start-light.html | X9 | X9 control labels not clipped @393 (7 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-start-dark.html | X9 | X9 control labels not clipped @393 (7 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-result-d-light.html | X9 | X9 control labels not clipped @393 (8 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-result-d-dark.html | X9 | X9 control labels not clipped @393 (8 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-journal-d-light.html | X9 | X9 control labels not clipped @393 (5 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-journal-d-dark.html | X9 | X9 control labels not clipped @393 (5 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-journal-d-empty-light.html | X9 | X9 control labels not clipped @393 (5 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-journal-d-empty-dark.html | X9 | X9 control labels not clipped @393 (5 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-customer-d-light.html | X9 | X9 control labels not clipped @393 (10 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-customer-d-dark.html | X9 | X9 control labels not clipped @393 (10 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-event-light.html | X9 | X9 control labels not clipped @393 (10 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-event-dark.html | X9 | X9 control labels not clipped @393 (10 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-list-light.html | X9 | X9 control labels not clipped @393 (11 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| care-list-dark.html | X9 | X9 control labels not clipped @393 (11 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-result-d6-light.html | X9 | X9 control labels not clipped @393 (12 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-result-d6q-light.html | X9 | X9 control labels not clipped @393 (12 controls) | PASS | none clipped | scrollWidth <= clientWidth + 1 |
| fin-start-light.html | X3b-size | X3b hit area >=44x44 for 8 targets | PASS | 8 targets ok | all >=44x44 |
| fin-start-light.html | X3b-point | X3b elementFromPoint at hit top+1 / bottom-1 (16 points, 0 skipped offscreen) | PASS | all points hit the target | target or descendant |
| fin-start-light.html | X3b-overlap | X3b no two hit rects overlap (touching allowed) | PASS | no overlaps | 0 overlaps |
| fin-result-d-light.html | X3b-size | X3b hit area >=44x44 for 7 targets | PASS | 7 targets ok | all >=44x44 |
| fin-result-d-light.html | X3b-point | X3b elementFromPoint at hit top+1 / bottom-1 (14 points, 0 skipped offscreen) | PASS | all points hit the target | target or descendant |
| fin-result-d-light.html | X3b-overlap | X3b no two hit rects overlap (touching allowed) | PASS | no overlaps | 0 overlaps |
| fin-result-d6-light.html | X3b-size | X3b hit area >=44x44 for 11 targets | PASS | 11 targets ok | all >=44x44 |
| fin-result-d6-light.html | X3b-point | X3b elementFromPoint at hit top+1 / bottom-1 (22 points, 0 skipped offscreen) | PASS | all points hit the target | target or descendant |
| fin-result-d6-light.html | X3b-overlap | X3b no two hit rects overlap (touching allowed) | PASS | no overlaps | 0 overlaps |
| fin-result-d6q-light.html | X3b-size | X3b hit area >=44x44 for 11 targets | PASS | 11 targets ok | all >=44x44 |
| fin-result-d6q-light.html | X3b-point | X3b elementFromPoint at hit top+1 / bottom-1 (22 points, 0 skipped offscreen) | PASS | all points hit the target | target or descendant |
| fin-result-d6q-light.html | X3b-overlap | X3b no two hit rects overlap (touching allowed) | PASS | no overlaps | 0 overlaps |
| fin-journal-d-light.html | X3b-size | X3b hit area >=44x44 for 5 targets | PASS | 5 targets ok | all >=44x44 |
| fin-journal-d-light.html | X3b-point | X3b elementFromPoint at hit top+1 / bottom-1 (10 points, 0 skipped offscreen) | PASS | all points hit the target | target or descendant |
| fin-journal-d-light.html | X3b-overlap | X3b no two hit rects overlap (touching allowed) | PASS | no overlaps | 0 overlaps |
| fin-journal-d-empty-light.html | X3b-size | X3b hit area >=44x44 for 5 targets | PASS | 5 targets ok | all >=44x44 |
| fin-journal-d-empty-light.html | X3b-point | X3b elementFromPoint at hit top+1 / bottom-1 (10 points, 0 skipped offscreen) | PASS | all points hit the target | target or descendant |
| fin-journal-d-empty-light.html | X3b-overlap | X3b no two hit rects overlap (touching allowed) | PASS | no overlaps | 0 overlaps |
| care-customer-d-light.html | X3b-size | X3b hit area >=44x44 for 9 targets | PASS | 9 targets ok | all >=44x44 |
| care-customer-d-light.html | X3b-point | X3b elementFromPoint at hit top+1 / bottom-1 (18 points, 0 skipped offscreen) | PASS | all points hit the target | target or descendant |
| care-customer-d-light.html | X3b-overlap | X3b no two hit rects overlap (touching allowed) | PASS | no overlaps | 0 overlaps |
| care-event-light.html | X3b-size | X3b hit area >=44x44 for 7 targets | PASS | 7 targets ok | all >=44x44 |
| care-event-light.html | X3b-point | X3b elementFromPoint at hit top+1 / bottom-1 (14 points, 0 skipped offscreen) | PASS | all points hit the target | target or descendant |
| care-event-light.html | X3b-overlap | X3b no two hit rects overlap (touching allowed) | PASS | no overlaps | 0 overlaps |
| care-list-light.html | X3b-size | X3b hit area >=44x44 for 11 targets | PASS | 11 targets ok | all >=44x44 |
| care-list-light.html | X3b-point | X3b elementFromPoint at hit top+1 / bottom-1 (22 points, 0 skipped offscreen) | PASS | all points hit the target | target or descendant |
| care-list-light.html | X3b-overlap | X3b no two hit rects overlap (touching allowed) | PASS | no overlaps | 0 overlaps |
| float-notice-preview.html | N3 | N3 enter: 200ms ease-out | PASS | [{"name":"float-notice-in","duration":200,"easing":"ease-out"}] | float-notice-in 200ms ease-out |
| float-notice-preview.html | N3 | N3 exit: 120ms ease-in | PASS | [{"name":"float-notice-out","duration":120,"easing":"ease-in"}] | float-notice-out 120ms ease-in |
| float-notice-preview.html | N3 | N3 reduced enter: opacity only, <=120ms | PASS | {"duration":120,"transforms":["none","none","none"]} | duration<=120, transform none |
| float-notice-preview.html | N3 | N3 reduced exit: opacity only, <=120ms | PASS | {"duration":120,"transforms":["none","none","none"]} | duration<=120, transform none |
| float-notice-preview.html | N1 | N1 body element top unchanged when notice shown | PASS | before 9 / after 9 tops compared | identical tops |
| float-notice-preview.html | N1 | N1 click passes through notice area | PASS | {"insideNotice":false,"hit":"main","noticeBottom":783,"tabTop":791} | hit element outside notice |
| float-notice-preview.html | N1 | N1 gap between notice bottom and bottom tab top = 8±1px | PASS | gap 8.00px (notice bottom 783 / tab top 791) | 8±1px |
| float-notice-preview.html | N2 | N2 marker comment "[비규범 시안] v1.1 떠 있는 알림" present | PASS | marker found | marker present |
| float-notice-preview.html | N2 | N2 notice rule block is non-empty | PASS | block length 1732 | > 0 |
| float-notice-preview.html | N2 | N2 notice rules use tokens only | PASS | literal hits 0 | 0 literal colors or shadows |
| float-notice-preview.html | N2 | N2 light text contrast >= 4.5:1 | PASS | 16.56:1 (rgb(25, 31, 40) on rgb(255, 255, 255)) | >= 4.5:1 |
| float-notice-preview.html | N2 | N2 dark text contrast >= 4.5:1 | PASS | 13.80:1 (rgb(242, 244, 246) on rgb(34, 38, 43)) | >= 4.5:1 |
| decoration-assets.json | D1-c | D1-c approved asset finance-home-empty-stack-v2: source sha256 and fingerprint match list | PASS | sha256 ok; fingerprint ok | sha256 and fingerprint equal the list |
| care-customer-carelogA-light.html | D1-a | D1-a card box-shadow none (카드 3개) | PASS | all none | box-shadow none |
| care-customer-carelogA-light.html | D1-b | D1-b card border width 0 on all sides (카드 3개, 예외 0) | PASS | all 0px | 0px x4 |
| care-customer-carelogA-light.html | D1-c | D1-c icons in allow-list (svg 1개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| care-customer-d-dark.html | D1-a | D1-a card box-shadow none (카드 3개) | PASS | all none | box-shadow none |
| care-customer-d-dark.html | D1-b | D1-b card border width 0 on all sides (카드 3개, 예외 0) | PASS | all 0px | 0px x4 |
| care-customer-d-dark.html | D1-c | D1-c icons in allow-list (svg 1개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| care-customer-d-light.html | D1-a | D1-a card box-shadow none (카드 3개) | PASS | all none | box-shadow none |
| care-customer-d-light.html | D1-b | D1-b card border width 0 on all sides (카드 3개, 예외 0) | PASS | all 0px | 0px x4 |
| care-customer-d-light.html | D1-c | D1-c icons in allow-list (svg 1개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| care-customer-dark.html | D1-a | D1-a card box-shadow none (카드 3개) | PASS | all none | box-shadow none |
| care-customer-dark.html | D1-b | D1-b card border width 0 on all sides (카드 3개, 예외 0) | PASS | all 0px | 0px x4 |
| care-customer-dark.html | D1-c | D1-c icons in allow-list (svg 1개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| care-customer-desktop-light.html | D1-a | D1-a card box-shadow none (카드 5개) | PASS | all none | box-shadow none |
| care-customer-desktop-light.html | D1-b | D1-b card border width 0 on all sides (카드 5개, 예외 0) | PASS | all 0px | 0px x4 |
| care-customer-desktop-light.html | D1-c | D1-c icons in allow-list (svg 0개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| care-customer-light.html | D1-a | D1-a card box-shadow none (카드 3개) | PASS | all none | box-shadow none |
| care-customer-light.html | D1-b | D1-b card border width 0 on all sides (카드 3개, 예외 0) | PASS | all 0px | 0px x4 |
| care-customer-light.html | D1-c | D1-c icons in allow-list (svg 1개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| care-event-dark.html | D1-a | D1-a card box-shadow none (카드 4개) | PASS | all none | box-shadow none |
| care-event-dark.html | D1-b | D1-b card border width 0 on all sides (카드 4개, 예외 0) | PASS | all 0px | 0px x4 |
| care-event-dark.html | D1-c | D1-c icons in allow-list (svg 1개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| care-event-light.html | D1-a | D1-a card box-shadow none (카드 4개) | PASS | all none | box-shadow none |
| care-event-light.html | D1-b | D1-b card border width 0 on all sides (카드 4개, 예외 0) | PASS | all 0px | 0px x4 |
| care-event-light.html | D1-c | D1-c icons in allow-list (svg 1개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| care-list-dark.html | D1-a | D1-a card box-shadow none (카드 1개) | PASS | all none | box-shadow none |
| care-list-dark.html | D1-b | D1-b card border width 0 on all sides (카드 1개, 예외 0) | PASS | all 0px | 0px x4 |
| care-list-dark.html | D1-c | D1-c icons in allow-list (svg 7개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| care-list-light.html | D1-a | D1-a card box-shadow none (카드 1개) | PASS | all none | box-shadow none |
| care-list-light.html | D1-b | D1-b card border width 0 on all sides (카드 1개, 예외 0) | PASS | all 0px | 0px x4 |
| care-list-light.html | D1-c | D1-c icons in allow-list (svg 7개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-home-empty-decor-light.html | D1-a | D1-a card box-shadow none (카드 1개) | PASS | all none | box-shadow none |
| fin-home-empty-decor-light.html | D1-b | D1-b card border width 0 on all sides (카드 1개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-home-empty-decor-light.html | D1-c | D1-c icons in allow-list (svg 1개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-journal-d-dark.html | D1-a | D1-a card box-shadow none (카드 3개) | PASS | all none | box-shadow none |
| fin-journal-d-dark.html | D1-b | D1-b card border width 0 on all sides (카드 3개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-journal-d-dark.html | D1-c | D1-c icons in allow-list (svg 4개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-journal-d-empty-dark.html | D1-a | D1-a card box-shadow none (카드 3개) | PASS | all none | box-shadow none |
| fin-journal-d-empty-dark.html | D1-b | D1-b card border width 0 on all sides (카드 3개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-journal-d-empty-dark.html | D1-c | D1-c icons in allow-list (svg 4개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-journal-d-empty-light.html | D1-a | D1-a card box-shadow none (카드 3개) | PASS | all none | box-shadow none |
| fin-journal-d-empty-light.html | D1-b | D1-b card border width 0 on all sides (카드 3개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-journal-d-empty-light.html | D1-c | D1-c icons in allow-list (svg 4개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-journal-d-light.html | D1-a | D1-a card box-shadow none (카드 3개) | PASS | all none | box-shadow none |
| fin-journal-d-light.html | D1-b | D1-b card border width 0 on all sides (카드 3개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-journal-d-light.html | D1-c | D1-c icons in allow-list (svg 4개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-journal-desktop-light.html | D1-a | D1-a card box-shadow none (카드 4개) | PASS | all none | box-shadow none |
| fin-journal-desktop-light.html | D1-b | D1-b card border width 0 on all sides (카드 4개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-journal-desktop-light.html | D1-c | D1-c icons in allow-list (svg 7개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-result-d-dark.html | D1-a | D1-a card box-shadow none (카드 6개) | PASS | all none | box-shadow none |
| fin-result-d-dark.html | D1-b | D1-b card border width 0 on all sides (카드 6개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-result-d-dark.html | D1-c | D1-c icons in allow-list (svg 6개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-result-d-light.html | D1-a | D1-a card box-shadow none (카드 6개) | PASS | all none | box-shadow none |
| fin-result-d-light.html | D1-b | D1-b card border width 0 on all sides (카드 6개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-result-d-light.html | D1-c | D1-c icons in allow-list (svg 6개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-result-d6-light.html | D1-a | D1-a card box-shadow none (카드 6개) | PASS | all none | box-shadow none |
| fin-result-d6-light.html | D1-b | D1-b card border width 0 on all sides (카드 6개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-result-d6-light.html | D1-c | D1-c icons in allow-list (svg 10개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-result-d6q-light.html | D1-a | D1-a card box-shadow none (카드 6개) | PASS | all none | box-shadow none |
| fin-result-d6q-light.html | D1-b | D1-b card border width 0 on all sides (카드 6개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-result-d6q-light.html | D1-c | D1-c icons in allow-list (svg 10개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-result-dark.html | D1-a | D1-a card box-shadow none (카드 6개) | PASS | all none | box-shadow none |
| fin-result-dark.html | D1-b | D1-b card border width 0 on all sides (카드 6개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-result-dark.html | D1-c | D1-c icons in allow-list (svg 3개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-result-light.html | D1-a | D1-a card box-shadow none (카드 6개) | PASS | all none | box-shadow none |
| fin-result-light.html | D1-b | D1-b card border width 0 on all sides (카드 6개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-result-light.html | D1-c | D1-c icons in allow-list (svg 3개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-start-dark.html | D1-a | D1-a card box-shadow none (카드 3개) | PASS | all none | box-shadow none |
| fin-start-dark.html | D1-b | D1-b card border width 0 on all sides (카드 3개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-start-dark.html | D1-c | D1-c icons in allow-list (svg 4개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| fin-start-light.html | D1-a | D1-a card box-shadow none (카드 3개) | PASS | all none | box-shadow none |
| fin-start-light.html | D1-b | D1-b card border width 0 on all sides (카드 3개, 예외 0) | PASS | all 0px | 0px x4 |
| fin-start-light.html | D1-c | D1-c icons in allow-list (svg 4개) | PASS | all allowed | functional 4, tab shape in nav.tabbar, or approved decor (decoration-assets.json) |
| preview/screens | D1-a | D1 coverage: 카드가 1개 이상 검사됨 | PASS | cards=89 | >= 1 |
| preview/screens | D1-c | D1 coverage: svg 아이콘이 1개 이상 검사됨 | PASS | svg=91 | >= 1 |

## Tab sequence (fin-result-d-light.html, ctx on)
- button "뒤로"
- button "다시 검토하기"
- button[chip-1] "함께 남기기"
- button[chip-2] "함께 남기기"
- button[ctx] "검토 맥락도 판단 기록에 함께 남기기"
- button "학습 노트로 남기기"
- button "판단 기록 남기기"
- computed html scroll-padding-bottom: 96px

## Tab sequence (fin-result-d-dark.html, ctx on)
- button "뒤로"
- button "다시 검토하기"
- button[chip-1] "함께 남기기"
- button[chip-2] "함께 남기기"
- button[ctx] "검토 맥락도 판단 기록에 함께 남기기"
- button "학습 노트로 남기기"
- button "판단 기록 남기기"
- computed html scroll-padding-bottom: 96px

## Tab sequence (fin-result-d6-light.html, ctx on)
- button "뒤로"
- button "다시 검토하기"
- button[chip-1] "함께 남기기"
- button[chip-2] "함께 남기기"
- button[chip-3] "함께 남기기"
- button[chip-4] "함께 남기기"
- button[chip-5] "함께 남기기"
- button[chip-6] "함께 남기기"
- button[ctx] "검토 맥락도 판단 기록에 함께 남기기"
- button "학습 노트로 남기기"
- button "판단 기록 남기기"
- computed html scroll-padding-bottom: 96px

## Tab sequence (fin-result-d6q-light.html, ctx on)
- button "뒤로"
- button "다시 검토하기"
- button[chip-1] "함께 남기기"
- button[chip-2] "함께 남기기"
- button[chip-3] "함께 남기기"
- button[chip-4] "함께 남기기"
- button[chip-5] "함께 남기기"
- button[chip-6] "함께 남기기"
- button[ctx] "검토 맥락도 판단 기록에 함께 남기기"
- button "학습 노트로 남기기"
- button "판단 기록 남기기"
- computed html scroll-padding-bottom: 96px
