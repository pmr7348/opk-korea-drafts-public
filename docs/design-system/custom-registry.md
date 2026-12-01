# 커스텀 기록 — SEED 와 다르게 정한 것 (2026-11-23~)

원칙: SEED 를 기본으로 쓰되, OPK 기획 의도(초록 대표색 · 직각 · 1px 선 · 4칸 격자 · 잉크 #111)와 맞지 않는 것만 **토큰 기반으로** 바꾼다. 바꿀 때마다 여기에 한 줄.

| # | 대상 | SEED 기본 | OPK | 왜 | 어디 (토큰) |
|---|---|---|---|---|---|
| T1 | 브랜드 색 | 당근 주황(carrot-600) | OPK 초록 #6eb92b | 사용자 지시: 메인 컬러 = OPK 색 | opk-tokens.css `--opk-color-palette-green-*` → `--seed-color-*-brand-*` |
| T2 | 초록 바탕 위 글자 | 흰 글씨(fg-on-brand-solid) | 검정 #111 | 흰 글씨 대비 2.4:1 로 읽기 어려움, 검정 7.8:1 | `--opk-color-fg-on-brand` |
| T3 | 흰 바탕 위 초록 글자 | carrot-600 | green-900 #437d17 | #6eb92b 글자는 2.4:1 → 5.0:1 | `--opk-color-fg-brand` |
| T4 | 제목 글자색 | gray-1000 #1a1c20 | #111 | 기존 OPK 잉크 유지 | `--opk-color-palette-gray-1000` |
| T5 | 캡션 회색 | fg-neutral-subtle #868b94 | #6b7079 | #868b94 는 3.4:1 — 12~13px 글에 부족 | `--opk-color-palette-gray-650` · `--opk-color-fg-neutral-faint` |
| T6 | 모서리 | r1~r4 · full(칩 알약) | 0 직각 (라디오 원형만 유지) | OPK 시안 결 = 직각 네모 | `--opk-radius-none` → `--seed-radius-r*` |
| T7 | 글꼴 | 시스템 글꼴 스택 | 사이트 글꼴(Pretendard) 상속 | 기존 글꼴 유지 | `--seed-font-family: inherit` |
| T8 | 추가 토큰 | — | gray-650 · font-weight-semibold(600) · dimension-x11(44) · x18(72) | 누르는 곳 44 · 폰 구간 72 · 라벨 600 이 SEED 단계에 없음 | opk-tokens.css |
| C1 | 버튼 | ActionButton(둥근 · 단색) | OPK 두 칸 버튼 [글 \| →] 46px · 1px 선 | 시안 고유 모양(nice.co.kr 결) — 사이트 전체 51곳 | components/r/Btn.tsx · `--opk-size-button` |
| C2 | 입력칸 | outline 둥근 모서리 · 높이 SEED 기본 | 높이 56 · 1px 회색 선(inset) · 직각 · 초점 = 잉크 선 · 오류 = 빨간 선 | 4칸 격자 1px 선 결 | opk-components.css `.seed-text-input__root` · `--opk-size-field` |
| C3 | 칩 | 알약 · 고르면 연회색 + 진한 테두리 | 직각 44px · 고르면 잉크 바탕 + 흰 글 | 고른 상태가 한눈에 / 시안 결 | `.seed-chip__root` · `--opk-size-control` |
| C4 | 체크박스 | 둥근 네모 | 직각 · tone=brand(초록 + 검정 체크) | T2 · T6 | `.seed-checkmark__root` |
| C5 | 배지 「확인 중」 | Badge(React 부품) | 같은 모양을 CSS 클래스 `.tag-ga` 로 | 서버 컴포넌트 · 데이터 문자열 안에서도 쓰려고 | opk-components.css |
| C6 | 폼 라벨 | field-label 기본 크기 | 16 · 600 | 폼 묶음 제목(20)과 위계 맞춤 | `.seed-field-label__root` |
| C7 | 맞춤 패널 | 둥근 모서리 · 둥근 회색 닫기 · 층 z 2 | 직각 · 1px 선 닫기 · layerIndex 93(헤더 80 위) | 헤더가 패널을 덮던 문제(QA d1#1) · 시안 결 | opk-components.css `.opk-czp` |
| C8 | 탭 | 인디케이터 바 | 고른 탭 2px 잉크 밑줄 · 큰 글(20 · 700) | 기존 보기 전환 위계 유지 | `.dl-tabs-seed` |
| C9 | 칩 탭 | 알약 · 회색 | 직각 44 · 고르면 잉크 | C3 와 같은 칩 규칙 | `.dl-chiptabs` |
| C10 | 아코디언 | 셰브론 ↓ · 둥근 카드 | +/− 아이콘 · 위 1px 잉크 선 · 4칸 dt/dd | 서브 페이지 정보 줄 결 유지 | `.sg-box` · `.sg-box-pm` |
| C11 | 패널 틀 여백 | — | margin 0 강제 | 본문(.sub) 안 「마지막 요소 아래 여백」이 PC 패널 높이를 깎음(792/900) | opk-components.css |
| T9 | 폭 기준(배치 전환) | sm 480 · md 768 · lg 1280 · xl 1440 | 배치(2칸 ↔ 4칸)는 **900** 하나 유지, SEED 폭 기준은 부품 전환(패널 ↔ 시트 등)에만 | 820/920 비교 캡처: 4칸은 920 에서도 카드 글이 4~5자씩 끊김 → 768 부터 4칸이면 더 좁음 (`_workspace/qa-2026-11-23-mobile/visual/breakpoint/`) | 각 CSS `@media (max-width: 900px)` |
| T10 | 옛 사이트 색 · 변수 | — | 숫자 색 530곳 → `--opk-color-palette-*`, --ink · --muted · --line · --bg-2 · --green 등 → OPK 원색 | 비슷한 회색 20여 가지를 SEED 단계 11개로 정리(#151715 · #111 → gray-1000, #6b6e72 계열 → gray-650 …) | opk-tokens.css 맨 아래 · 각 CSS |
| T11 | 큰 제목 글 크기 | t14(48) 까지 | 30 · 34 · 36 · 44 · 52~64 · 80 · 120px 그대로(clamp) | nice.co.kr 결의 큰 영문 · 숫자 표제가 시안의 핵심 — SEED 단계에 없는 크기 | 각 CSS(큰 제목) |
| T12 | 단계 밖 글 크기 정리 | — | 13.5 → 13 · 14.5 → 14 · 15.5 → 16 · 15 → 14(짧은 글) / 16(문장) · 17 → 18 · 19 · 21 → 20 | 0.5px 단위 8단계 → SEED 단계로(2차 시각 QA _measure #1) | 각 CSS font-size |
| C12 | 상태 배지(걱정 없어요 / 확인 필요) | Badge(둥근 · 색 배경) | 직각 22px, 괜찮음 = `bg-brand-weak` + `fg-brand`, 확인 필요 = `bg-neutral-solid` + `fg-inverted` | 기획의 주황 경고색은 OPK 팔레트에 없음 — 경고가 아닌 「확인할 것」이라 검정으로 구분 (11-23 방식 상세) | method-1123.css .fc-pill |
| C13 | 방식 비교 표 | Table 부품 없음 | 1px 줄 표 + 지금 줄 연초록 바탕 · 왼쪽 3px 초록, 폰은 카드 | 기획 CompareMethods 를 v3 선 결로 (11-23) | method-1123.css .mcmp-* |
| T13 | 입력칸 경계 토큰 | stroke-neutral-weak(gray-400) 를 입력칸에도 씀 | 새 토큰 `--opk-color-stroke-field` = gray-700 #868b94 (흰 바탕 3.42:1) — 입력칸 · 선택칸 · 달력 · 체크박스 · 담기 체크칸 · 검색칸에만, 구분선 · 칩은 그대로 | 11-24 시각 QA V02: 1.35:1 로 UI 경계 3:1 미달 (ui-visual-detail 6-2) | opk-tokens.css · opk-components.css · visual-1124.css |
| T14 | 안내 문구 색 | fg-placeholder = gray-600 #b0b3ba | gray-650 #6b7079 (4.98:1) | 11-24 시각 QA V03: 2.10:1 — 안내 문구도 읽어야 하는 글(4-8). 같은 토큰을 쓰던 /doors 꺼진 탭 글자도 함께 올라감 | opk-tokens.css |
| T15 | 키보드 초점 테두리 | 파랑 blue-600(#5e98fe) | 잉크 #111 | OPK 버튼(잉크 2px)과 SEED 부품(파랑)이 섞여 보임 — /ds 스펙 추출에서 발견 | opk-tokens.css `--seed-color-stroke-focus-ring` ← `--opk-color-stroke-neutral-strong` |
| T16 | 체크박스 줄 높이 | size large 36px | 44px | 누르는 영역 44px 기준. OPK 규칙이 SEED large 규칙과 같은 무게라 지고 있었음 | opk-components.css `.seed-checkbox__root.seed-checkbox__root--size_large` |
| T17 | 체크박스 오류 | 모양 없음(data-invalid 만) | 빨간 경계 | 필수 동의를 안 했을 때 어느 칸인지 보이게 | visual-1124.css `[data-invalid]:not([data-checked])` → `--opk-color-stroke-critical` |
| T18 | 안내 상자 · 비교함 글 크기, 비교함 담기 버튼 | body 17px 물려받음, 옮겨 온 CSS 15px, 버튼 36px | 본문 16px · 보조 14px, 버튼 44px | 글자 단계(t1 ~ t14) 밖 값 정리, 누르는 영역 44px — /ds 스펙 추출에서 발견 | opk-components.css `.seed-callout__root`, visual-1124.css `.ctray`, `.ctg.inline` |
| T19 | 사이트 본문 기본 글 | (옛 사이트) clamp(17px, 1.1vw, 18px) | 16px | 토큰 text-body(16px)와 1px 어긋나 물려받는 글(비교 표, 안내 상자 …)이 단계 밖 값이 됨 — 영향: 포켓도어 비교 표 64곳 외 몇 곳(1440px 기준 측정) | opk-tokens.css `--t-body` ← `--opk-text-body` |
| T20 | 드롭다운(components/g/Dropdown) | (모양 없음 — 11-10 c.css 가 v3 로 합칠 때 빠짐, 높이 21px 글자만) | 밑줄 칸 52px + 흰 목록 + 초록 체크, 계산기 칸(.sy-fields)에서는 옆 입력칸과 같은 회색 52px 칸 | 엔터프라이즈 시스템 「크기로 계산해 보기」 유리 두께가 글자만 세로로 늘어서 보였음. 11-10 모양을 OPK 토큰으로 되살림 | opk-components.css 「드롭다운」 |
| T21 | 날짜 고르기 오늘 / 고른 날 표시 | SEED radius-full(동그라미) | 직각(--opk-radius) | 다른 부품은 모두 직각 — 상담 신청 방문 날짜 | opk-components.css `.seed-date-picker__dateButton::before, ::after` |
| T22 | 선택 칩 좌우 여백 | 10px(SEED size large 규칙이 이김) | 16px(dimension-x4) | opk-components.css 에 16px 로 적어 둔 값이 적용되지 않던 것 | opk-components.css `html body .seed-chip__root.seed-chip__root--size_large` |
| T23 | 푸터 바탕 | #0b0b0b (토큰 밖) | 같은 색, 토큰 color-bg-footer | 값은 그대로, 이름만 붙임 | opk-tokens.css `--opk-color-bg-footer`, g.css `.gf` |
| T24 | 홈 슬라이드 움직임 줄이기 | (규칙 없음 — 켠 사용자에게도 덮는 효과, 확대, 글 올라옴) | 움직임 줄이기에서 효과 없이 바로 바꿈 | 접근성(파운데이션 / 움직임 원칙) | home-g.css `@media (prefers-reduced-motion: reduce)` .gs-* |
| T25 | 맞춤 옵션 문 미리보기 | 2D 도식 SVG, 화면 높이 18% | Three.js 3D 두 짝 슬라이딩 문(끌어서 돌리기, 열어 보기), 화면 높이 32%(240 ~ 380px). 11-25: three 0.169 로 다시 — 방(마루 · 벽 · 천장 레일 · 그림자) + 유리 너머 거실 사진, 유리 5종 실제 투과 재질, 둥근 프로파일 · 받침 있는 손잡이, 폰은 화면 전체 창 | 작아서 옵션을 바꿔도 차이가 안 보임(사용자) — 불러오지 못하면 도식으로 | components/site/DoorPreview3D.tsx, opk-components.css `.dp3` |
| T26 | 헤더 펼침 메뉴(GNB) | (SEED 에 GNB 부품 없음) 11-24 까지: 도어만 큰 메뉴(네 칸 차지, 470px), 나머지는 작은 메뉴(약 330px) | 펼침 한 가지 — 네 칸 모두 「대표 링크(굵게 + →) → 목록」, 도어 칸만 초록 묶음 제목(여는 방식 / 공간 / 고르기 도움), 쇼룸 카드는 쇼룸 칸, 띠 높이 = 가장 긴 칸을 잰 값(--drop-h). 「느낌」은 /doors/all 거르기에만 | 갈래마다 메뉴 모양과 높이가 달라 어느 메뉴인지 헷갈림, 고르기 도움 넷째 줄 잘림, 쇼룸 카드가 엔터프라이즈 칸 아래(사용자 지적 11-24) — 폰 메뉴도 같은 틀 | components/g/GHeader.tsx(SubCol, DOOR_GROUPS, HEAD), visual-1124.css 「GNB 한 가지 펼침」 |
| T27 | 사진 표시와 AI 사진 예외 | (SEED 범위 밖) 「연출 이미지」 / 「AI 연출 이미지」 섞임, 공장 · 사람 AI 사진 금지 | 배지는 「AI 연출 이미지」 하나, 홈 만드는 과정 4컷만 AI 연출 예외(배지 필수) | 공장 실사가 기업 자료처럼 보여 소비자 눈높이 컷을 생성(사용자 요청 11-25) | content/site.ts manufacturing, /ds/brand/imagery |
| T28 | 버튼 크기 체계 | SEED ActionButton 크기(small 36 · medium 40 · large 52) | A 행동 48 / B 도구 40(사진 위 아이콘 36) / C 칩 44, 글 16/600 · 14/600 · 14/500 | 사이트에 버튼 모양 20여 가지가 섞여 있었음(사용자 지적 11-25, 측정 _workspace/qa-2026-11-25-buttons). 48 은 SEED 에 없지만 v3 두 칸 버튼 기준값 | visual-1124.css 「버튼 일관성」(--btn-a · --btn-b · --chip-c) |
| T29 | 세로 격자선 세기 | (SEED 범위 밖) 흰 12% difference — 흰 바탕 #E1E1E1, 구분선(stroke-neutral-weak)과 거의 같음 | 흰 7%(--g-line) — 흰 바탕 #EDEDED | 격자선이 글 사이를 지나가며 정보 가독성을 방해(사용자 11-25). 장식은 구분선보다 약하게 | g.css .g-lines |
| T30 | 계산기 드롭다운(opk-dd-sm) | (SEED 범위 밖, OPK 드롭다운) | 옆 입력칸과 같은 밑줄 칸 44px, 값 18px / 700 | 시스템 페이지 버튼 규칙(13px / 600 !important)이 드롭다운 값까지 덮고, 입력칸이 밑줄로 바뀐 뒤에도 회색 상자로 남아 한 줄에서 모양이 둘이었음(11-26) | app/(site)/ent-port-1123.css(.sy-page section button 에서 .opk-dd-btn 제외, .sy-calc .opk-dd-btn 밑줄) |
| T31 | 올림 / 초점 / 폰 글 크기 5곳 | SEED 고른 칩 · 칩 탭 올림(neutral-weak-pressed / solid-pressed), 사이트 공통 잉크 초점 | 고른 칩 / 칩 탭 올림 gray-900 + 흰 글, 푸터와 홈 슬라이드 초점 흰 테두리, 푸터 파트너 문의 올림 초록, 비교하기 올림 초록 + 잉크 글, 자주 묻는 질문 폰 16px / 56px / 답 14px | /ds 상세 쪽 상태 미리보기 검수(11-26)에서 나온 것 — 글이 사라지거나, 테두리가 안 보이거나, 의도한 규칙이 더 센 규칙에 덮여 있었음(11-27) | app/opk-components.css 끝 「11-27」 묶음 |
| T32 | 화면 읽기 / 키보드 9곳 | SEED TextField 칸 id, AttachmentInput 「파일 선택」, DatePicker 첫 초점(보이는 범위 첫날), ChipTabs aria-controls | label 연결 + aria-required, 첨부 버튼 이름에 칸 이름 / 설명, 날짜 첫 초점 오늘, 드롭다운 combobox + activedescendant, 아침 / 저녁 aria-controls 뺌, 슬라이드 더 보기 숨은 이름 + aria-current, 카드 연출 표시 이름 끝으로, 첫 사진 표시 span | /ds 접근성 기본 6줄 실측(11-26)에서 나온 기능 문제(11-27) | seed-design/ui/attachment-field.tsx, date-picker.tsx, components/g/Dropdown.tsx, GSlides.tsx, c/DayEve.tsx, ConsultSteps / PartnerSteps, site/sub.tsx, c/DoorsAll.tsx, c/SubHero.tsx |
| T33 | 누르는 칸 경계 / 누르는 영역 | SEED stroke-neutral-weak(흰 위 1.35:1) 칩 / 칩 탭 / 첨부 칸 선, 사이트 작은 버튼과 글 링크 | 새 토큰 --opk-color-stroke-control(gray-700, 3.42:1, 입력칸 선과 같음)을 고르기 전 칩 / 칩 탭 / 첨부 칸 / 계산기 밑줄에. 탭 / 헤더 갈래 / 날짜 앞뒤 / 드롭다운 / 옆 패널 여는 버튼 44px, 푸터 링크 24px, 비교함 빼기 24 / 모두 빼기 44, 홈 점 44 × 34 — 보이지 않는 덮개나 「안쪽 여백 + 같은 만큼 당김」이라 모양은 그대로(헤더 / 푸터 / 탭 전후 픽셀 차이 0) | /ds 접근성 실측(11-26)에서 선 1.35:1, 44px 미달이 나옴(11-27) | app/opk-tokens.css, app/opk-components.css 끝 「T33」 묶음 |
