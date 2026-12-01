# 검수 01 — 오버뷰 · 브랜드 (/ds)

- 범위: home, overview-get-started, overview-updates, brand, brand-logo, brand-color, brand-typeface, brand-graphic, brand-imagery, brand-voice
- 본 이미지: `before/pc/` 34장 전부, `before/mo/` home 5장, brand-logo 5장, brand-graphic 5장 (모바일은 이 세 쪽만 캡처돼 있음)
- 기준: `.claude/skills/ui-visual-detail/references/rules.md`, `checklist.md`, 토큰 `app/opk-tokens.css`, 문서 CSS `app/(ds)/ds.css`
- 대비 메모: 흰 바탕 위 초록 글자는 `--opk-color-fg-brand` = green-900 #437d17 (약 5.0:1)이라 통과. 라벨·eyebrow의 초록 글자는 문제 없음.
- 판정: 수정 필수 3건 / 수정 권장 30건 (공통 12 + 페이지별 18. 페이지별 숫자는 그 페이지에만 해당하는 항목이고, brand-logo 권장 1·2와 brand-graphic 권장 4는 공통 11·12의 구체 사례라 일부 겹친다)

전체 인상: 실눈으로 봐도 위 막대, 왼쪽 메뉴, 본문, 목차 네 영역이 또렷하고, 잉크 + 작은 초록 + 1px 선 + 직각이 모든 쪽에서 지켜진다. 문제는 대부분 「쪽 사이 일관성」(이름표, 토큰 표기, 표 칸 폭)과 「틀의 동작」(목차 현재 위치, 짧은 쪽 아래 빈 스크롤, 모바일 메뉴 그림자)에서 나온다.

---

## 공통

### 수정 필수

1. [5-5 · 7-4] 본문 속 링크가 일반 글과 똑같이 보인다 — 색, 밑줄, 굵기 차이가 전혀 없어서 링크인지 알 수 없다.
   - 위치: brand-color 「토큰 값과 대비는 **파운데이션 / 색**에서 볼 수 있어요」(brand-color-02.jpg), brand-typeface 「**파운데이션 / 글자**에서 볼 수 있어요」(brand-typeface-02.jpg). 코드에서 `<Link>` 확인(`app/(ds)/ds/brand/color/page.tsx:49`, `typeface/page.tsx:39`)
   - 원인: `app/(ds)/ds.css`에 `.ds-p a`, `.ds-ul a`, `.ds-callout a` 규칙이 없다
   - 제안: `.ds-p a, .ds-ul a, .ds-callout a, .ds-note a { color: var(--ds-ink); text-decoration: underline; text-decoration-color: var(--opk-color-fg-brand); text-underline-offset: 3px; }` + `:hover { text-decoration-thickness: 2px; }`. 색만 바꾸지 말고 밑줄을 함께 쓴다(두 번째 신호)

2. [2-3 · 9-4] 내용이 짧은 쪽에서 본문 아래로 빈 화면이 길게 스크롤된다. 틀(`.ds-body`)이 먼저 끝나서 왼쪽 메뉴 선과 목차 선이 중간에서 끊기고, sticky 메뉴가 위로 밀려 올라간다.
   - 위치: brand-03.jpg (한 화면 전체가 빈 흰 면, 위쪽에 메뉴, 목차 선 끝만 보임), brand-02.jpg (메뉴가 「서체」부터 보이게 밀려 올라감, 선이 y≈718에서 끊김), overview-updates-03.jpg (y≈740에서 선 끊김, 「업데이트」 메뉴가 헤더 밑으로 밀림), brand-color-03.jpg (y≈795에서 끊김)
   - 스크롤 막대 위치를 보면 실제 문서 높이가 내용보다 길다(캡처 탓이 아님). 루트 `app/layout.tsx`의 body에는 `.ds` 말고 다른 요소가 없으므로 `.ds` 안쪽(검색 상자 `DsSearch`, 숨긴 미리보기 iframe, `.ds-sr`, 위치를 잡은 요소)에서 문서 높이를 늘리는 요소를 찾아야 한다
   - 제안: ① 높이를 늘리는 요소를 찾아 `display:none` 또는 `position:fixed`로 바꾼다 ② `.ds-body { min-height: 100vh; }`, `.ds-main { display:flex; flex-direction:column; }` + `.ds-foot { margin-top:auto }`로 틀이 항상 화면 끝까지 차게 해서 선이 끊기지 않게 한다

### 수정 권장

1. [3-2 · 7-4] 오른쪽 「이 페이지」 목차의 현재 위치 표시가 틀린다. 쪽 맨 위인데 마지막 구간이 켜져 있거나, 아무것도 안 켜진다.
   - 위치: home-01 (맨 위인데 「원칙」), home-03 (맨 아래인데 여전히 「원칙」), overview-get-started-01 (맨 위인데 「새 부품이 필요할 때」), brand-logo-01 / -03 (「여백과 크기」 고정), brand-color-01, brand-typeface-01, brand-graphic-01, brand-imagery-01, brand-voice-01 (모두 맨 위인데 「쓰는 법」 등 마지막 항목), overview-updates-01~03, brand-01/02 (아무것도 안 켜짐)
   - 원인(`components/ds/DsToc.tsx`): 처음 값이 `""`이고, IntersectionObserver가 「띠(-80px ~ -65%) 안으로 들어온 제목」만 반영한다. 띠 안에 제목이 없을 때(쪽 맨 위, 긴 구간, `#앵커`·Home 키로 바로 이동)는 예전 값이 남는다
   - 제안: 스크롤할 때 「화면 위 기준선(top + 96px)보다 위에 있는 마지막 제목」을 계산하고, 하나도 없으면 첫 제목, 맨 아래에 닿으면 마지막 제목을 켠다

2. [3-5 · 10 모바일] 모바일에서 화면 왼쪽 끝에 회색 그림자 띠(약 0~20px)가 모든 화면에 깔려 있다.
   - 위치: mo/home-01~05, mo/brand-logo-01~05, mo/brand-graphic-01~05 전부 (왼쪽 가장자리)
   - 원인: `@media (max-width:1000px) .ds-side { transform: translateX(-101%); box-shadow: 8px 0 24px rgba(17,17,17,.08); }` — 닫힌 메뉴의 그림자가 화면 안으로 새어 나온다
   - 제안: 그림자를 `.ds-side.open`에만 주거나, 닫힌 상태에 `visibility:hidden`(전환 뒤)을 준다. OPK 결(그림자 대신 1px 선)에 맞추려면 그림자를 빼고 `border-right: 1px solid var(--ds-ink)`로 바꾼다

3. [10 모바일 · 7-1] 모바일 위 막대에서 「컴포넌트」 탭이 아예 보이지 않고, 가로로 넘길 수 있다는 표시도 없다.
   - 위치: mo/home-01 등 모든 모바일 화면 (오버뷰 / 브랜드 / 파운데이션 다음에 검색 아이콘)
   - 제안: `.ds-tabs` 오른쪽 끝에 흰색 페이드(`mask-image: linear-gradient(90deg,#000 85%,transparent)`)를 넣어 잘린 탭이 반쯤 보이게 하거나, 600px 아래에서는 탭을 메뉴 서랍(`.ds-side`) 위쪽으로 옮긴다

4. [9-4] 본문 속 인라인 코드가 줄 끝에서 하이픈 기준으로 쪼개진다.
   - 위치: overview-get-started-01 「`color-` / `fg-neutral-subtle`」 두 줄로 나뉨, overview-get-started-03 3단계 카드 「`docs/design-` / `system/custom-registry.md`」
   - 제안: 토큰 이름처럼 짧은 코드는 `.ds-p code, .ds-ul code, .ds-flow code { white-space: nowrap; }`. 파일 경로처럼 긴 것은 `/` 뒤에서만 끊기게 `<wbr>`을 넣는다

5. [4-1] 어두운 코드 상자 안의 한글이 고정폭 대체 글꼴로 그려져 글자 사이가 크게 벌어진다.
   - 위치: overview-get-started-01 / -02 파일 구조 상자 (「SEED 토 큰 원 본 (엔 진)」, 「규 칙 원 문 , 커 스 텀 기 록」처럼 보임)
   - 제안: `.ds code`의 글꼴 목록에 한글 대체를 넣는다. 예: `font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Pretendard Variable", Pretendard, monospace;`

6. [7-1] 토큰과 경로를 쓰는 방식이 쪽마다 다르다.
   - brand-01 표: 토큰 칸이 회색 바탕 없는 고정폭 글자이고, 같은 칸의 `docs/ux-writing`만 본문 글꼴
   - brand-color-02 표: 같은 토큰이 회색 복사 칩(`.ds-copy-btn`, 높이 약 28px)
   - overview-get-started-02 하지 말 것 카드: `color: var(--opk-color-fg-neutral-subtle);`, `--opk-*`, `--seed-*`가 코드 꾸밈 없는 일반 글
   - brand-voice-01 머리 설명: `docs/ux-writing/guide.md`가 일반 글
   - 제안: 토큰은 어디서나 `CopyText`(복사 칩), 경로와 명령은 `<code>`로 통일한다. `.ds-dodont p code`에도 `.ds-p code`와 같은 회색 바탕을 준다

7. [7-1] 쪽 머리와 카드의 작은 라벨(eyebrow) 이름 체계가 섞여 있다.
   - 쪽 머리: 다른 쪽은 「OVERVIEW / GET STARTED」, 「BRAND / LOGO」처럼 「섹션 / 쪽」인데 brand-01만 「02 BRAND」
   - 카드 라벨: home-02 구성 카드 「02 Brand / 03 Foundations / 04 Components / **Start**」(마지막만 번호 없음), 원칙 카드 「01 Quiet」, brand-02 카드 「Graphic / Imagery / Voice and tone」(번호 없음)
   - 제안: 쪽 머리는 「BRAND / OVERVIEW」로 맞추고, 카드 라벨은 번호를 모두 붙이거나 모두 빼는 쪽으로 하나만 정한다 (`components/ds/blocks.tsx`의 cards 데이터)

8. [2-4] 표에서 여러 줄로 넘어가는 행의 첫 칸(날짜, 분류, 라벨)이 세로 가운데에 놓여, 오른쪽 내용 첫 줄과 높이가 어긋난다.
   - 위치: overview-updates-01 (3번째, 5번째, 7번째 행: 날짜·분류가 두 줄 내용의 가운데), mo/brand-logo-02 (파일 이름이 5줄 셀의 가운데)
   - 제안: `.ds-table td { vertical-align: top; }` (한 줄 행은 보기에 차이가 없다). 날짜처럼 고정폭 글자가 더 작게 나오는 칸은 `line-height`를 본문 셀과 맞춰 기준선이 같게 한다

9. [2-1] 한 쪽 안에서 이어지는 표들의 칸 시작선이 표마다 다르다.
   - 위치: brand-voice-01 / -02 — 「B2C와 B2B」 표의 B2C 칸은 x≈432에서 시작하는데, 바로 아래 「같은 내용, 두 가지 말」 표는 x≈376, 「쓰지 않는 것」 표는 x≈484. overview-updates-02 「바뀐 것」(내용 x≈464)과 「다음 단계」(x≈383)도 다르다
   - 원인: `.ds-table`이 자동 칸 폭(`table-layout:auto`)이라 글 길이에 따라 칸 폭이 바뀐다
   - 제안: 「라벨 + 두 칸」 표는 `table-layout: fixed` + `<colgroup>`으로 첫 칸 폭(예: 120px)을 고정해서 쪽 안 표들의 시작선을 맞춘다

10. [4-6] 안내 상자(callout) 글의 폭에 제한이 없어 한 줄이 본문보다 길다.
    - 위치: brand-imagery-03 「만든 사진은 꼭 밝혀요」 (한 줄 약 60자, 853px), overview-get-started-03 「문서에도 올려요」
    - 제안: 본문 `.ds-p`처럼 `.ds-callout > * { max-width: 44em; }`. 상자 바탕은 지금처럼 전체 폭으로 둔다

11. [1-2] 이렇게 / 하지 않아요 카드에서, 그림이 있는 카드와 없는 카드가 같은 줄에 놓이면 아래가 크게 빈다. 그림 칸 높이가 그림마다 달라 라벨 줄도 어긋난다.
    - 위치: brand-logo-02 (왼쪽 그림 칸 y 728~870, 오른쪽 728~862 → 「이렇게」와 「이렇게 하지 않아요」 라벨이 약 5~8px 어긋남), brand-logo-03 (「색 바꾸기」에는 그림이 있고 「복잡한 사진 위」에는 없어서 오른쪽 카드 아래쪽 약 170px이 빔)
    - 제안: `.ds-dd-demo { min-height: 160px; }`처럼 그림 칸 높이를 고정한다. 한 묶음 안에서는 모든 카드에 그림을 넣거나 모두 빼서 맞춘다 (페이지 항목은 brand-logo에)

12. [7-1] 미리보기 틀 아래 설명줄(figcaption)이 있는 곳과 없는 곳이 섞여 있다.
    - 위치: brand-graphic-01 격자선 미리보기에는 회색 설명줄이 있는데, brand-graphic-02 초록 점, 두 칸 버튼(흰 틀, 검정 틀 두 개)과 brand-logo-02 여백 그림에는 없다
    - 제안: `.ds-preview`에는 항상 한 줄 설명을 달거나 모두 뺀다. 같은 내용의 흰 / 검정 틀을 나란히 둘 때는 「흰 바탕」, 「검정 바탕」 설명줄로 구분한다

---

## home — 필수 0 / 권장 2

1. [2-3 · 1-4] 「구성」 카드 4장이 3열 격자에 들어가 「시작하기」 한 장만 둘째 줄에 남고, 오른쪽 2/3가 빈 칸이 된다 — home-02, home-03.
   - 원인: `.ds-cards { grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }` — 853px 폭에서 3열
   - 제안: 카드가 4장일 때는 4열(`minmax(200px,1fr)`이면 4열이 됨) 또는 2×2로 바꾼다. 「시작하기」는 오버뷰 안의 쪽이라 이 묶음에서 빼고 본문 링크로 옮기는 것도 방법이다
2. [7-1] 「이 시스템은」 표의 첫 칸 머리가 비어 있다(빈 칸 / OPK / SEED 에서 빌린 것) — home-01. 다른 표는 모두 첫 칸에도 「항목」, 「요소」 같은 머리가 있다. 제안: 「항목」.

## overview-get-started — 필수 0 / 권장 2

(공통 4 인라인 코드 줄바꿈, 5 코드 상자 한글 자간, 6 하지 말 것 카드의 코드 표기가 이 쪽에 해당)

1. [5-5] 「참고: SEED 디자인 시스템 seed-design.io, 원티드 Montage montage.wanted.co.kr」 주소가 일반 글이라 누를 수 없고, 주소인지도 눈에 띄지 않는다 — overview-get-started-03 / -04. 제안: 외부 링크(`↗` + 밑줄)로 바꾼다.
2. [1-2] 「개발자」 H2 바로 뒤에 H3 「파일 구조」가 오는데, H2와 H3 사이 간격(약 50px)이 H3와 코드 상자 사이 간격(약 20px)에 비해 크지 않아 두 제목이 따로 떠 보인다 — overview-get-started-01. 제안: H2 바로 뒤의 H3는 `.ds-h2 + .ds-h3 { margin-top: var(--opk-dimension-x5); }`로 붙인다.

## overview-updates — 필수 0 / 권장 2

(공통 1 목차가 아무것도 안 켜짐, 2 아래 빈 스크롤, 8 셀 세로 정렬, 9 표 칸 시작선이 이 쪽에 해당)

1. [3-5 · 9-3] 「바뀐 것」 18행 중 16행이 같은 날짜(2026-11-24)라, 날짜 칸이 정보 없이 같은 글자를 되풀이한다 — overview-updates-01 / -02. 제안: 날짜별 소제목(H3 「2026. 11. 24」) 아래에 분류 + 내용 두 칸만 두거나, 같은 날짜가 이어지는 행은 날짜를 한 번만 쓴다.
2. [7-1] 날짜 표기가 두 가지다: 표는 「2026-11-24」(고정폭), 쪽 아래 「마지막 수정 2026. 11. 24」 — overview-updates-01 / -03. 제안: 한 형식으로 맞춘다(문서 쪽 아래와 같은 「2026. 11. 24」 권장). 고정폭으로 맞추려면 `font-variant-numeric: tabular-nums`로 충분하다.

## brand — 필수 0 / 권장 1

(공통 필수 2 빈 스크롤이 이 쪽에서 가장 심하다: brand-03이 통째로 빈 화면. 공통 6 토큰 표기, 7 「02 BRAND」 이름표가 이 쪽에 해당)

1. [4-6] 카드 설명 끝 한 글자가 혼자 줄을 넘어간다: 「말투」 카드 「B2C 해요체, B2B 하십시오체, 쓰지 않는 / **말**」 — brand-02. 제안: `.ds-cards p { word-break: keep-all; text-wrap: pretty; }` (home-03 「시작하기」 카드에도 같은 규칙을 적용).

## brand-logo — 필수 1 / 권장 3

### 수정 필수
1. [9-4 · 10 모바일] 모바일에서 파일 표의 첫 칸(`/media/opk-logo-dark.png`, 줄바꿈 금지 고정폭)이 폭의 절반을 차지해서, 「형식」, 「쓰는 곳」 칸이 약 80px로 눌린다. 「PNG / 353 × / 195 투명」처럼 한 셀이 5~6줄로 쪼개져 읽기 어렵다 — mo/brand-logo-02.
   - 원인: `.ds-table code, .ds-table .ds-copy-btn { white-space: nowrap; }`
   - 제안: 600px 아래에서는 이 표를 「파일 이름 한 줄 + 그 아래 형식 / 쓰는 곳」 쌓기 형태로 바꾸거나, 파일 칸에 `white-space: normal; word-break: break-all;`을 허용하고 `/media/` 앞부분을 표 머리 설명으로 옮긴다. 가로 스크롤로 두려면 `.ds-table-wrap`에 `min-width`를 주고 오른쪽 페이드로 넘길 수 있음을 알린다

### 수정 권장
1. [1-2 · 7-1] 「복잡한 사진 위」 하지 않아요 카드만 그림이 없어서, 옆 「색 바꾸기」 카드와 높이를 맞추느라 아래쪽 약 170px이 빈 회색 면이 된다 — brand-logo-03 (공통 11). 제안: 어두운 사진 띠 위에 dark 로고를 올린 작은 예시를 넣는다 (사진 대신 `#868b94`~`#d1d3d8` 줄무늬 면도 된다).
2. [2-4] 쓰는 법 첫 줄의 이렇게 / 하지 않아요 그림 칸 높이가 달라(약 142px, 134px) 아래 라벨과 제목이 5~8px 어긋난다 — brand-logo-02. 제안: `.ds-dd-demo { min-height: 160px; }`.
3. [9-2] 「여백과 크기」 그림에 초록 점선(바깥 여백)과 옅은 초록 선(로고 상자)만 있고, 「로고 높이의 1/2」를 뜻하는 치수 표시가 없다 — brand-logo-02. 제안: 점선과 로고 상자 사이 한쪽에 `½h` 같은 치수 화살표와 라벨을 넣는다 (`.ds-logo-space`).

## brand-color — 필수 0 / 권장 0

(공통 필수 1 링크 「파운데이션 / 색」, 공통 1 목차, 2 아래 빈 스크롤, 6 토큰 표기(복사 칩)가 이 쪽에 해당. 이 쪽에만 있는 문제는 찾지 못함)

## brand-typeface — 필수 0 / 권장 2

(공통 필수 1 링크 「파운데이션 / 글자」가 이 쪽에 해당)

1. [3-5 · 1-3] Satoshi 견본 아래에 회색 선(`.ds-type-spec` border-bottom, y≈632)과 굵기 표의 잉크 윗선(y≈657)이 25px 사이로 겹쳐, 같은 곳에 선이 두 번 그어진다 — brand-typeface-01. 제안: `.ds-type-spec + .ds-table-wrap`일 때 견본의 아랫선을 없애거나 `.ds-type-spec { border-bottom: 0 }`으로 표 윗선 하나만 남긴다.
2. [7-1] Satoshi 구간에는 굵기 표(400 / 500 / 700 + 보기 + 쓰는 곳)가 있는데, Pretendard 구간은 「한글 제목은 700, 본문은 400, 버튼과 라벨은 600」을 문장으로만 쓴다 — brand-typeface-02. 제안: Pretendard에도 같은 형식의 굵기 표(400 본문 / 600 버튼, 라벨 / 700 제목)를 두어 두 서체를 나란히 비교할 수 있게 한다.

## brand-graphic — 필수 0 / 권장 4

1. [9-2] 「4칸 격자선」 그림에서 세로선이 위쪽 흰 띠와 어두운 면의 위 절반까지만 내려오고, 「Doors that move quietly」 글자가 있는 아래 절반에서는 사라진다. 아래 설명줄 「격자선이 헤더, 사진, 글을 함께 지나감」과 맞지 않는다 — brand-graphic-01, mo/brand-graphic-01. 제안: `.ds-gl-demo i`가 그림 전체 높이(220px)를 덮게 하고(`grid-row: 1 / -1; height: 100%`), 글자가 선 위에서도 보이게 한다. 선이 끝까지 보이는지 확인한다.
2. [5-5] 「구조와 상태는 컴포넌트 / 버튼에서 다뤄요」, 「자세한 값은 파운데이션 / 모서리와 선에 있어요」가 링크가 아닌 일반 글이다 — brand-graphic-02, mo/brand-graphic-02 (`app/(ds)/ds/brand/graphic/page.tsx:54`). 서체, 색 쪽처럼 `<Link>`로 바꾼다 (공통 필수 1의 링크 스타일과 함께).
3. [7-1] 다섯 규칙 중 「2. 직각과 1px 선」에만 그림이 없다 — mo/brand-graphic-02 (PC는 캡처 이음매에 걸려 확인은 모바일로 함). 제안: 직각 + 1px 선 카드와 둥근 모서리 + 그림자 카드를 나란히 놓은 작은 미리보기를 넣는다.
4. [7-1] 미리보기 설명줄이 1번에만 있고 3, 4번에는 없다. 4번은 흰 틀과 검정 틀이 설명 없이 위아래로 붙어 있다 — brand-graphic-02 (공통 12).

## brand-imagery — 필수 0 / 권장 1

(공통 1 목차, 10 안내 상자 폭이 이 쪽에 해당)

1. [2-3 · 9-1] 「아침과 저녁」 두 장이 `max-width: 640px`라 사진 폭(약 314px)이 위 「문 사진」 3열(약 276px)과도 맞지 않고 본문 폭과도 맞지 않는다. 오른쪽에 약 213px 빈 칸이 남는다 — brand-imagery-02. 제안: `.ds-pic-row.two`를 3열 격자의 두 칸(`grid-template-columns: repeat(3,1fr)`에 두 장 배치)으로 맞추거나, 본문 전체 폭 2열로 바꾼다.

## brand-voice — 필수 0 / 권장 1

(공통 1 목차, 6 `docs/ux-writing/guide.md` 표기, 9 표 칸 시작선이 이 쪽에 해당)

1. [1-2] H3 「같은 내용, 두 가지 말」이 바로 위 표 끝(y≈193)과 약 50px로 붙어 있어, 새 소단락이 아니라 앞 표의 일부처럼 읽힌다 — brand-voice-02. 다른 쪽의 H3 앞 간격(40px + 표 아래 여백 32px)과 비교해도 좁다. 제안: `.ds-table-wrap + .ds-h3 { margin-top: var(--opk-dimension-x12); }`.

---

## 확인 필요

- **캡처 이음매로 못 본 부분**: brand-color 「비율」 막대(`.ds-ratio-bar`)가 color-01 맨 아래(y≈877)에서 시작하는데, color-02에서는 헤더 밑에 가려져 막대 안 글자와 비율 라벨을 확인하지 못했다. brand-graphic 「2. 직각과 1px 선」 PC 화면도 이음매에 걸렸다(모바일로 그림 없음만 확인). brand-imagery 「표시」 표 둘째 행 배지(imagery-03 맨 아래에서 잘림)도 마찬가지다.
- **빈 스크롤 영역(공통 필수 2)의 원인 요소**: 이미지와 CSS만으로는 어떤 요소가 문서 높이를 늘리는지 특정하지 못했다. 브라우저에서 `document.body.scrollHeight`와 `.ds` 높이를 비교해 확인해야 한다.
- **목차 오표시(공통 권장 1)가 얼마나 자주 생기는지**: 캡처 스크립트가 순간 이동 스크롤을 써서 더 심하게 보였을 수 있다. 다만 「처음 값 없음 + 띠 밖 제목은 반영 안 함」 논리는 코드로 확인했으므로, 실제 사용에서도 앵커 이동과 맨 위에서는 생긴다.
- **왼쪽 아래 「N」 원형 배지**: 모든 캡처에 보이는데 Next.js 개발 서버 표시로 보인다. 배포 화면에는 없을 것으로 보고 판정에서 뺐다.
- **잉크 견본 설명 글 굵기**: brand-color-01에서 검정 칸 설명(「제목, 진한 선, 검정 버튼…」)이 초록 칸 설명보다 굵어 보인다. CSS상 같은 `.ds-brand-colors p`라서, 어두운 바탕 렌더링 차이인지 실제 굵기 차이인지 브라우저에서 확인해야 한다.
- **모바일 미검수 쪽**: overview-get-started, overview-updates, brand, brand-color, brand-typeface, brand-imagery, brand-voice는 모바일 캡처가 없다. 특히 brand-voice의 3칸 표, brand-color의 토큰 칩 표, imagery의 2열 사진은 390px에서 logo 표처럼 눌릴 수 있어서 따로 확인해야 한다.
- **호버, 포커스, 누름 상태**: 정지 화면이라 카드 링크(`.ds-cards a:hover`), 쪽 넘김, 복사 칩 「복사됨」 상태는 판정하지 않았다.
- **모바일 위 막대 탭**: 「컴포넌트」 탭이 가로 스크롤로 닿는지, 메뉴 서랍 안에 따로 있는지 확인이 필요하다(공통 권장 3의 심각도가 달라짐).

## 잘 된 점

- 브랜드 결이 모든 쪽에서 흔들리지 않는다. 직각, 1px 선, 잉크 윗선 표, 작은 초록 표시(현재 탭 밑줄, 메뉴 왼쪽 막대, 목차 막대, 히어로 점)가 같은 규칙으로 쓰였고, 초록이 차지하는 면적도 작다.
- 작은 초록 글자를 `fg-brand`(green-900 #437d17, 약 5.0:1)로 따로 두어, 라벨과 eyebrow가 흰 바탕에서도 대비 기준을 통과한다.
- 이렇게 / 하지 않아요 카드가 초록 / 빨강 윗선 + 글자 라벨, 두 신호로 구분되어 색을 못 보는 사람도 구분할 수 있다. 모바일에서는 한 줄로 차례대로 쌓인다.
- 사진 쪽의 「AI 연출 이미지」, 「3D 연출」 배지가 위치와 모양이 일정하고, 사진 비율(4:5)과 톤이 한 줄 안에서 고르다.
- 쪽 머리(eyebrow → H1 → 설명 → 잉크 선)와 쪽 아래(마지막 수정 → 이전 / 다음 → 저작 표시) 순서가 모든 쪽에서 같아서, 문서를 넘겨 볼 때 위치를 잃지 않는다.
