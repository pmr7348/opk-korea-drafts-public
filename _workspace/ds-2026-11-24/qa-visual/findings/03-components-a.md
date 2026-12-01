# 검수 03 — 컴포넌트 A (/ds)

범위: components(개요) · button · button-code · accordion · chip-tabs · tabs · text-field · checkbox · checkbox-code · select
근거: `_workspace/ds-2026-11-24/qa-visual/before/pc/*.jpg` 59장, `before/mo/` components-01~06 · components-button-01~08 · components-checkbox-01~08 22장을 한 장씩 봄.
전체 인상: 잉크 선, 직각, 초록 포인트는 페이지마다 같게 지켜져 있고, 흐리게 봐도 H2 / H3 / 표 / 미리보기 판의 위계가 잘 보인다. 문제는 주로 **동작 표시**(목차 현재 위치), **미리보기 판 안의 배치**(상태 줄 겹침, 번호 위치), **폰 표**에 몰려 있다.

판정 합계: 수정 필수 5건 / 수정 권장 25건 (공통 필수 4 · 권장 11, 페이지별 필수 1 · 권장 14)

---

## 공통 (여러 부품 페이지에 되풀이되는 것)

### 수정 필수

1. [3-1 · 7-1 현재 위치 표시] 오른쪽 「이 페이지」 목차가 지금 보는 구간을 거의 매번 틀리게 표시한다.
   - 페이지 맨 위인데 마지막 항목에 불이 들어옴: pc/components-01(「패턴」), components-button-code-01(「CSS 클래스」), components-accordion-01(「접근성」), components-chip-tabs-01 · components-tabs-01 · components-select-01(「발견한 점」), components-checkbox-code-01(「CSS」), components-text-field-01(「접근성」), components-checkbox-01(「쓰는 법」), components-button-01(「어두운 바탕에서는 light」).
   - 스펙 / 접근성을 보는 중인데 앞 구간에 머묾: components-button-07 · 08(스펙 표인데 「어두운 바탕에서는 light」), components-button-code-03 · 04(「어두운 바탕 (light)」), components-accordion-08(「답 안에서 스크롤하지 않기」), components-chip-tabs-04 · 05(「칩 글은 짧게」), components-tabs-04, components-text-field-05 · 06(「꼭 필요한 것만」), components-checkbox-04~06(계속 「쓰는 법」), components-select-05(접근성인데 「스펙」).
   - 원인: `components/ds/DsToc.tsx` 의 IntersectionObserver 가 `rootMargin: -80px 0 -65% 0` 띠에 **들어오는 제목이 있을 때만** `setOn` 을 바꾼다. 띠 안에 제목이 없는 긴 구간(스펙 표, 미리보기)에서는 이전 값이 남고, 처음 그릴 때나 위로 다시 올릴 때도 맞춰지지 않는다.
   - 제안: 스크롤할 때마다(rAF로 묶어서) `top < ds-top + 24px` 인 **마지막 제목**을 활성으로 고르고, 첫 제목보다 위이면 첫 항목, 페이지 끝이면 마지막 항목으로 정한다. 처음 그릴 때도 한 번 계산한다.

2. [9-4 · 7-5 미리보기 잘림 / 겹침] 상태 줄(`.dsf-state-row`) 칸이 부품보다 좁아 버튼이 서로 겹치고 판 밖으로 잘린다.
   - pc/components-button-03: 4칸(기본 / 올림 / 초점 / 누름)이 붙어 버려 앞 버튼의 화살표 칸을 다음 버튼이 덮고(light 줄은 「→」가 반쯤 가려짐), fill / light 줄 오른쪽 끝이 판 경계(1144px)에서 잘린다. 판 안에 세로 스크롤 막대도 생김.
   - mo/components-button-04 · 05: 2칸으로 바뀌어도 칸 폭(약 139px)이 버튼(약 195px)보다 좁아 올림 버튼이 기본 버튼의 화살표 칸을 덮고, 오른쪽 버튼이 화면 밖으로 나가며 가로 스크롤 막대가 보인다.
   - 원인: `app/(dsframe)/ds-frame/frame.css` `.dsf-state-row { grid-template-columns: 56px repeat(4, minmax(0, 1fr)); }` — 칸이 내용보다 좁아져도 figure 가 넘친다.
   - 제안: `.dsf-state-row { grid-template-columns: 56px repeat(auto-fill, minmax(220px, 1fr)); row-gap: 24px; }`(폰: `grid-template-columns: 1fr`, 상태 하나에 한 줄) 또는 `display:flex; flex-wrap:wrap; gap:16px 24px`. figure 에 `min-width: max-content` 를 줘서 겹침 대신 줄바꿈되게.

3. [4-6 · 9-3 폰 표 읽기] 폰(390)에서 스펙 표와 3칸 표가 한 줄에 한두 단어씩 끊겨 읽기 어렵고, 토큰 칸은 화면 밖에 있다.
   - mo/components-checkbox-04~06: 「상태」 칸이 넓게 비어 있고 「2 / 네모」, 「글 / 아이콘 / 색」, 「초점 / 테두리 / 두께」처럼 세 줄로 쪼개짐. 「토큰」 칸은 가로 스크롤해야만 보이고 스크롤 막대(06 아래)만 보인다.
   - mo/components-button-06: 「요소」 표의 「언제」 칸이 「다른 / 페이지로 / 갈 때 / (대부분)」으로 한 단어씩 4~5줄.
   - 제안(`app/(ds)/ds.css` `@media (max-width: 700px)`): `.ds-spec` 는 행마다 블록으로 쌓기 — 상태는 묶음 제목 줄(굵게, 위 잉크 선), 그 아래 「부분 · 속성」 한 줄 + 「값 / 토큰」 한 줄. 일반 3칸 표는 `.ds-table td { white-space: nowrap }` + `.ds-table { min-width: 560px }` 로 가로 스크롤을 분명히 하고, 첫 칸을 `position: sticky; left: 0` 으로 고정.

4. [10 모바일 · 7-1 현재 위치] 폰 위 막대에서 지금 있는 「컴포넌트」 탭이 보이지 않는다.
   - mo/components-01~06, mo/components-button-01, mo/components-checkbox-01: 오버뷰 / 브랜드 / 파운데이션까지만 보이고, 현재 탭(초록 밑줄)은 오른쪽으로 밀려 스크롤 막대도 없이 숨어 있다.
   - 제안: `components/ds/DsShell.tsx` 에서 처음 그릴 때 `.ds-tabs a[aria-current]` 를 `scrollIntoView({ inline: "center", block: "nearest" })`. 또는 600px 이하에서 `.ds-tabs` 끝에 흰색 → 투명 그라데이션을 깔아 넘길 수 있다는 걸 알림.

### 수정 권장

5. [3-5 장식 · 8-2 그림자] 폰 화면 왼쪽 끝에 회색 그림자 띠(약 0~16px)가 모든 화면에 깔려 있다.
   - mo/components-01~06, components-button-*, components-checkbox-* 전부(왼쪽 가장자리가 흐리게 어두움).
   - 원인: `ds.css` 1000px 이하 `.ds-side { transform: translateX(-101%); box-shadow: 8px 0 24px rgba(17,17,17,.08); }` — 닫힌 서랍의 그림자가 화면 안으로 번짐.
   - 제안: 그림자를 `.ds-side.open` 에만 주거나, 닫힘을 `translateX(calc(-100% - 40px))` 로 더 밀기.

6. [7-1 · 1-2 구조 번호 위치] 번호가 가리키는 부분이 헷갈리는 경우가 있다(번호가 빈 공간에 떠 있거나 다른 부분 옆에 붙음).
   - pc/components-select-01: ③이 칸 한가운데 빈 곳(값 글자와 멀리)에 떠 있음.
   - pc/components-text-field-01: ④가 입력칸 안쪽, 안내 문구 오른쪽 빈 곳에 있어 칸 내용처럼 보임. ②는 별표에 거의 붙음.
   - pc/components-tabs-01: ②(개수)가 「8」과 「디자인」 사이 틈에 끼어 어느 쪽 번호인지 애매함.
   - 원인: `components/ds/FrameMarkers.tsx` 가 대상 상자의 가운데 / 변을 기준으로 놓는데, 대상이 넓은 상자(줄 전체, 칸 전체)이면 번호가 글자에서 멀어진다.
   - 제안: 넓은 대상은 `at: "l"` / `"tl"` 로 글자 시작 쪽에 붙이고, 번호에 대상 요소 윤곽(1px 초록 점선 outline)을 함께 그려 어디를 가리키는지 보이게. 번호끼리 24px 이내로 붙으면 한쪽을 반대편으로.

7. [2-4 · 4-6 구조 목록 이름 칸 줄바꿈] 구조 목록의 이름 칸(160px)이 좁아 영문 이름이 두 줄로 꺾인다.
   - pc/components-tabs-01: 「고른 탭 trigger[data- / selected]」, pc/components-text-field-02: 「입력 글 / 안내 문구 value / ::placeholder」.
   - 제안: `.ds-anatomy li { grid-template-columns: 40px 200px minmax(0,1fr) }` 또는 `.ds-anatomy b small { display:block; margin-top:2px }` 로 영문 이름을 한글 이름 아래 줄로 내리기.

8. [2-4 · 1-4 쓰는 법 카드 쌍 정렬] 「이렇게 / 이렇게 하지 않아요」 두 카드의 미리보기 높이가 달라 설명 위치가 어긋난다.
   - pc/components-button-05: 왼쪽만 미리보기 위에 작은 설명 줄이 있어 버튼 시작 높이가 다르고(458 / 452), 아래 회색 설명판 시작도 10px 어긋남.
   - pc/components-accordion-07: 오른쪽 카드는 미리보기가 짧아 설명이 위쪽(113px)에 오고 그 아래로 회색 빈 면이 약 420px 남음. 왼쪽 카드 설명은 아래쪽(476px).
   - 제안: `.ds-dodont li { display:grid; grid-row: span 2; grid-template-rows: subgrid; }`(미리보기 / 설명 두 줄을 쌍끼리 맞춤), 또는 `.ds-dd-demo` 를 쌍 중 큰 쪽 높이로 늘리고 미리보기는 세로 가운데. 미리보기 위 작은 설명은 두 카드 모두에 두거나 둘 다 빼기.

9. [1-2 묶음 간격] 미리보기 판 안에서 작은 라벨과 그 부품 사이가 묶음 사이 간격과 거의 같아 라벨이 어느 부품 것인지 흐려진다.
   - pc/components-accordion-02: 「닫힘 — 질문만, 오른쪽 +」 라벨 → 부품 약 95px, 부품 → 다음 라벨 「열림 —」 약 110px. pc/components-accordion-04 · 05 상태 / 여러 개 열기 판도 같은 모양. pc/components-accordion-03 종류 판도 위쪽 빈 곳 약 100px.
   - 원인: 사이트 부품(.mg-faq 안쪽 제목 줄 · 구간 여백)이 판 안에서도 위 여백을 가짐.
   - 제안: `frame.css` 에 `.dsf-label + * { margin-top: 0 }` 과 함께 FAQ 장면의 안쪽 위 여백 제거(`.dsf .mg-faq > :first-child { margin-top:0; padding-top:0 }`), 라벨→부품 8~12px / 부품→다음 라벨 32px 로.

10. [4-1 글꼴] 코드 글꼴 안의 한글이 대체 글꼴로 그려져 자간이 벌어진다.
    - pc/components-button-code-01 · 02(「상 담  신 청」, 「구 성  바 꿔  보 기」), 스펙 표 값 칸 「안쪽 선 1px #868b94」, 「숨김 scaleX(0)」, 「없음 (none)」(pc/components-button-07 · 08, text-field-05, checkbox-04, select-04).
    - 제안: `ds.css` `.ds code` 글꼴 묶음에 한글용을 넣기 — `font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Pretendard", monospace;`. 스펙 표 값 칸은 한글 낱말(안쪽 선 / 숨김 / 없음)을 `<span>` 으로 빼서 본문 글꼴로.

11. [7-1 상태 보여 주는 방식이 페이지마다 다름] 상태 판의 이름표가 부품마다 다른 모양이다.
    - 버튼: 버튼 아래 작은 회색 캡션(pc/components-button-03). 칩 탭 / 탭: 부품 글자 자체가 상태 이름(chip-tabs-02, tabs-02). 입력칸 / 선택칸: 실제 필드 라벨(16px 굵게)로 씀 — 「오류*」처럼 필수 별표까지 붙어 데모 이름표와 부품 라벨이 구분되지 않음(text-field-03, select-02). 체크박스: 체크 글자가 상태 이름(checkbox-02).
    - 제안: 상태 이름은 모두 같은 데모 캡션(`.dsf-label` 12px 회색)으로 부품 **위**에 두고, 부품 안 글자는 실제 문구(「예) 홍길동」, 「상담 신청」)로 통일.

12. [3-2 · 4-9 긴 스펙 표] 스펙 표가 길어(버튼은 look 3개 × 30줄 안팎) 머리줄이 금방 사라지고, 값 / 토큰 칸을 비교하기 어렵다.
    - pc/components-button-06~08, accordion-08, chip-tabs-04 · 05, text-field-05 · 06, checkbox-04 · 05, select-04 · 05.
    - 제안: `.ds-spec thead th { position: sticky; top: var(--ds-top); background: var(--opk-color-bg-layer); z-index: 1 }`(표 감싸개의 `overflow-x:auto` 때문에 PC에서는 감싸개 overflow 를 visible 로). 값 칸 `font-variant-numeric: tabular-nums`. 버튼처럼 look 별 표가 여러 개면 기본 상태만 펼치고 나머지는 `<details>` 로 접기.

13. [5-4 의미색] 「더 볼 것」 안내가 「고친 것」과 같은 초록 상자다. 바로 위 문장이 「고친 것은 초록, 남은 것은 빨강」이라고 정해 두어서 뜻이 섞인다.
    - pc/components-chip-tabs-06, tabs-05, text-field-07, checkbox-06, select-06.
    - 제안: 「더 볼 것」은 회색 안내(`.ds-callout.info` — 배경 `palette-gray-100`, 왼쪽 선 `--ds-line` 또는 잉크)로 나누기. 입력칸 페이지는 「발견한 점」 제목 없이 접근성 표 바로 아래에 붙어 있어(text-field-07) 다른 페이지와 자리가 다름.

14. [3-5 · 7-1 코드 블록 가로 스크롤] 검은 코드 블록 아래에 밝은 회색 기본 스크롤 막대가 붙어 블록과 따로 놀아 보인다.
    - pc/components-button-code-02(svg 줄이 넘침).
    - 제안: `.ds-code pre { scrollbar-color: #4a5058 transparent; }` + `::-webkit-scrollbar` 높이 8px 짙은 색, 또는 긴 줄을 줄바꿈된 예시로 바꾸기.

15. [2-1 정렬선] 왼쪽 사이드바에서 묶음 이름(행동 / 탐색, x=24)과 항목 글자(버튼 / 칩 탭, x=27)의 시작선이 3px 어긋난다.
    - pc 모든 페이지 사이드바. 원인: `.ds-side a { border-left: 3px solid transparent }` 가 글자를 3px 밀어냄.
    - 제안: `.ds-side a { padding-left: calc(var(--opk-dimension-x6) - 3px) }` 또는 선을 `box-shadow: inset 3px 0 0 var(--ds-g)` 로.

---

## components (개요) — 필수 0 / 권장 3

1. [1-4 빈 공간] 카드 높이(`min-height: 168px`)가 내용보다 커서 설명 아래에 40~60px 빈 곳이 남는다. 폰에서는 카드 하나가 화면의 1/5을 차지해 목록이 길어짐 — pc/components-02 · 03, mo/components-02~05. 제안: `.ds-cards a { min-height: 0 }`(PC는 같은 줄 높이만 맞추면 충분), 폰은 패딩 x5.
2. [2-3 격자 완결] 한 줄을 다 채우지 못한 묶음(행동 1장, 내용 둘째 줄 2장, 알림 2장, 패턴 1장)은 위쪽 잉크 선만 오른쪽 끝까지 가고 빈 칸은 테두리가 없어 표가 덜 그려진 것처럼 보인다 — pc/components-02 · 03 · 04. 제안: 위 잉크 선을 카드 폭에만 두거나(`.ds-cards { border-top:0 } .ds-cards li { border-top:1px solid var(--ds-ink) }`), 빈 칸을 회색 빗금 칸으로 채우기.
3. [7-1 내용 불일치] 「부품 페이지 구성」 표가 1 정의 / 2 미리보기 / 3 구조 / 4 변형과 상태 / 5 쓰는 법 / 6 토큰 / 7 코드인데, 실제 부품 페이지는 구조 / 속성 / 쓰는 법 / 스펙 / 접근성 / 발견한 점 + 「디자인 / 코드」 탭이다 — pc/components-01, mo/components-01. 제안: 표를 실제 순서대로 고치기.

## components-button — 필수 0 / 권장 2 (공통 1 · 2 · 3 · 8 · 10 · 12 해당)

1. [4-7 · 4-1] 상태 판 왼쪽의 줄 이름이 「l ine」, 「f ill」, 「l ight」처럼 글자 사이가 벌어져 보인다 — pc/components-button-03. `.dsf-state-k` 의 `ui-monospace` 대체 글꼴 탓으로 보임. 제안: 줄 이름은 본문 글꼴 12px 굵게(500)로.
2. [1-4] 「폭」, 「어두운 바탕에서는 light」, 「같은 행동은 같은 버튼」 구간은 글만 있고 위아래 구간(미리보기 + 카드)보다 훨씬 얇아 「쓰는 법」 안 리듬이 들쭉날쭉하다 — pc/components-button-05 · 06. 제안: light 항목은 사진 위 line / light 비교 쌍 카드, 「같은 행동」은 두 칸 버튼 vs 글자 링크 쌍 카드로.

## components-button-code — 필수 0 / 권장 1 (공통 1 · 10 · 14 해당)

1. [7-1] 같은 자리 제목이 버튼은 「CSS 클래스」, 체크박스는 「CSS」이고, 정의 위치 문장도 버튼은 코드 칩(`app/(site)/r-base.css`), 체크박스는 일반 글(「정의: app/opk-components.css」)이다 — pc/components-button-code-04, components-checkbox-code-03. 제안: 「CSS 클래스」 + 코드 칩으로 통일.

## components-accordion — 필수 1 / 권장 2 (공통 1 · 8 · 9 · 12 해당)

### 수정 필수
1. [7-1 · 1-2 구조 번호] 구조 판에서 ⑤(구분선)가 둘째 질문 줄 오른쪽 「+」 바로 위에 붙어 열고 닫기 표시(③)를 가리키는 것처럼 보이고, ②(질문 글)는 질문 글 끝에서 한참 떨어진 줄 가운데 빈 곳에, ④(답)는 ①(Q) 바로 아래 왼쪽 여백에 떠 있다 — pc/components-accordion-01. 번호와 부분의 짝을 잘못 읽게 됨. 제안: ② `at:"r"` 를 질문 글 span 기준(줄 전체 말고)으로, ④는 답 글 시작 왼쪽 위(`tl`), ⑤는 첫 줄 아래 구분선 왼쪽 끝(`bl`)으로 옮기기.

### 수정 권장
1. [1-4] 「질문은 2개 이상」 쌍에서 오른쪽(하지 않아요) 카드의 미리보기가 짧아 설명 아래로 회색 빈 면이 약 420px 남는다 — pc/components-accordion-07(공통 8의 가장 심한 예).
2. [7-1 순서] 스펙 표의 부분 번호가 5 → 5 → 2 순으로 나와 구조 번호 순서와 다르다 — pc/components-accordion-08. 제안: 상태 안에서 부분 번호 오름차순 정렬(`scripts/ds/spec.mjs`).

## components-chip-tabs — 필수 0 / 권장 1 (공통 1 · 6 · 12 · 13 해당)

1. [1-5 · 7-4] 상태 판에서 「초점」 칩의 2px 테두리(+2px 띄움)가 6px 간격의 옆 칩 「누름」, 「고름」에 닿아 칩 사이에 굵은 검은 막대가 생긴 것처럼 보인다 — pc/components-chip-tabs-02. 제안: 상태 판에서만 칩 간격을 12px 이상(`.dsf-row` gap 16px 그대로 쓰도록 ChipTabs 묶음을 상태별로 나누기).

## components-tabs — 필수 0 / 권장 0 (공통 1 · 6 · 7 · 13 해당)

이 페이지만의 문제는 없음. 공통 항목만 고치면 됨.

## components-text-field — 필수 0 / 권장 2 (공통 1 · 6 · 7 · 10 · 11 · 13 해당)

1. [7-1] 상태 판 이름표 중 「오류」에만 필수 별표(*)가 붙어 데모 이름표가 실제 라벨로 읽힌다 — pc/components-text-field-03(공통 11).
2. [2-3] 종류 / 상태 판의 입력칸이 판 폭의 절반(520px)에서 끝나 오른쪽 절반이 비고, 같은 판 안 구조 판(380~800px)과 시작선도 다르다 — pc/components-text-field-01 · 02 · 03. 제안: 판 안 부품 시작 x 를 `--gm` 하나로 맞추고(구조 판 `.dsf-anat` 48px → 24px), 상태 판은 2열 격자(`grid-template-columns: repeat(2, minmax(0, 1fr))`)로 높이를 반으로.

## components-checkbox — 필수 0 / 권장 1 (공통 1 · 3 · 5 · 13 해당)

1. [1-2] 폰 구조 판에서 글이 두 줄로 꺾이며 ③이 글 끝이 아니라 오른쪽 빈 곳(x≈315)에 떠 있다 — mo/components-checkbox-01. 제안: ③을 글 첫 줄 오른쪽 위(`tr`)가 아니라 글 시작 위(`t`)로.

## components-checkbox-code — 필수 0 / 권장 1 (공통 1 해당)

1. [5-3 · 7-1 링크 모양] 「SEED 문서: seed-design.io/react/components/checkbox」가 회색 코드 칩으로만 보여 누를 수 있는 링크인지 알 수 없다 — pc/components-checkbox-code-03. 제안: 밑줄 링크 + ↗(새 창)로.

## components-select — 필수 0 / 권장 1 (공통 1 · 6 · 11 · 12 · 13 해당)

1. [1-4 · 9-4] 「목록」 판이 닫힌 선택칸 높이(약 160px)에 맞춰져 있어 「눌러서 목록을 열어 보세요」대로 열면 목록이 판 아래에서 잘릴 것으로 보인다 — pc/components-select-03. 제안: 열린 목록 상태를 고정해 따로 보여 주거나(ForceOn), 판 최소 높이를 목록 높이만큼(약 360px).

---

## 확인 필요

- **Next.js 개발 표시(N 동그라미)**: 바깥 페이지 왼쪽 아래와 **미리보기 iframe마다** 하나씩 떠서 미리보기 내용을 가린다(pc/components-button-04 「문 방식 보기」 아래, accordion-04 「유리 두께」 글자 위, checkbox-02 「사용 안 함」 위, mo/components-button-01 · 07 에서 두 개 겹침). 개발 서버 캡처라서 생긴 것으로 보여 판정에서 뺐다. 배포 빌드로 다시 찍거나 `next.config` `devIndicators: false` 로 찍기를 권함.
- **pc/components-button-04 「요소」 제목 밑줄**: 같은 높이의 다른 H3(「화살표」, 「폭」)에는 없는 밑줄이 보인다. 마우스가 올라간 상태로 찍힌 것인지, 제목에 링크 밑줄이 붙은 것인지 확인.
- **mo/components-button-08 하지 않아요 예시**: 「여기를 눌러서 무료 상담을 신청하고 일정…」 버튼이 오른쪽에서 잘리고 화살표 칸이 사라진다. 카드 설명은 「폰에서 두 줄이 돼요」라서, 잘림이 아니라 두 줄 꺾임을 보여 줘야 하는지 확인.
- **스펙 표 상태 묶음 구분선**: `ds.css` 에 `.ds-spec tr:has(td:first-child b) td { border-top: 1px solid stroke-neutral-strong }` 이 있는데, 캡처에서는 상태가 바뀌는 줄(올림 / 초점 / 고름)의 위 선이 다른 줄과 같은 연한 회색으로 보인다(pc/components-checkbox-04, button-07). 실제로 적용되는지 확인. 적용되지 않으면 상태 묶음이 눈으로 나뉘지 않음.
- **캡처 중복**: pc/components-tabs-05 와 06 이 같은 화면이다. 판정에는 영향 없음. 캡처 스크립트의 마지막 조각 처리 확인.
- **메타 줄 줄바꿈**: 아코디언 / 칩 탭은 SEED 값이 길어 「쓰는 곳 · 스펙 추출」이 둘째 줄로 내려가고, 버튼 / 탭 / 선택칸은 한 줄이다(pc/components-accordion-01, chip-tabs-01). 의도한 흐름 배치라면 통과.

## 잘 된 점

- 직각 · 1px 선 · 잉크 + 작은 초록 포인트가 사이드바, 탭, 표, 카드, 번호 표식까지 한 벌로 지켜져 있다. 흑백으로 봐도 위계가 선다.
- 미리보기가 실제 사이트 부품이라 상태(초점 테두리, 오류 빨간 선, 고름 잉크 채움)가 문서와 실제가 어긋나지 않고, 상태 표 / 스펙 표 / 접근성 표가 같은 순서로 이어져 부품끼리 비교하기 쉽다.
- 「디자인 / 코드」 탭 막대, 이전 / 다음 페이지 카드, 「발견한 점」 초록 / 빨강 상자가 모든 부품 페이지에서 같은 자리 · 같은 모양이다.
