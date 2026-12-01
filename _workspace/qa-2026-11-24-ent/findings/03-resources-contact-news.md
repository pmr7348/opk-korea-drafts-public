# /enterprise/resources · /enterprise/contact · /enterprise/news 시각 디테일 검수 (2026-11-24, before)

- 대상: PC 1440×900 `before/pc/-enterprise-{resources-01~07, contact-01~04, news-01~04}.jpg`, 폰 390×844 `before/mo/-enterprise-{resources-01~11, contact-01~07, news-01~07}.jpg` (40장 모두 열어 봄)
- 측정값: PC 격자선 x = 144 / 428 / 713 / 997 / 1280, --gp ≈ 17px (칸 안 시작 ≈ 161 / 446 / 730 / 1014). 폰 격자선 x = 20 / 195 / 370
- 이미 알려진 공통 문제(헤더·푸터 가운뎃점, `method-1123.css:487·488` 버튼 옆 글 6px 들여쓰기 = 머리 설명 x=736 / 폰 x=26, 01-enterprise.md C-01 「격자선 144 vs +gp 161 시작선 두 가지」)는 다시 적지 않았습니다.
- `/enterprise/news` 는 `app/(site)/enterprise/news/page.tsx` 에서 `/brand/news` 로 넘깁니다(redirect). 캡처도 브랜드 › OPK 소식 화면입니다. 그래서 말투(해요체)는 B2C 기준으로 봤습니다.
- 따라오는 요소: 세 페이지 중 스크롤하면 붙어 따라오는 것은 **파트너 문의의 오른쪽 「문의 요약」(sticky)** 과 **자료실의 「담은 자료」 아래 고정 바(fixed, 담았을 때만)** 두 가지입니다. 자료실 필터 줄과 소식 검색칸은 따라오지 않습니다(PC-04, PC-05 에 필터가 없음을 확인). 시스템 페이지와 같은 「탭 줄 흰 바탕 비침」 문제는 이 세 페이지에는 없습니다.

## 판정 요약

| 페이지 | 필수 | 권장 |
|---|---|---|
| 자료실 /enterprise/resources | 2 | 9 |
| 파트너 문의 /enterprise/contact | 0 | 8 |
| OPK 소식 /enterprise/news (→ /brand/news) | 1 | 6 |
| **합계** | **3** | **23** |

| # | 등급 | 구간 | 한 줄 |
|---|---|---|---|
| R-01 | 필수 | 자료실 › 새 자료 공개 알림 (폰) | 메일 입력칸 높이가 약 17px 로 찌그러져 누르기·읽기 어려움 |
| R-02 | 필수 | 자료실 › 담은 자료 바 (폰, 고정) | 아래 고정 바의 「요청서 쓰기 →」 오른쪽 끝을 ↑ 버튼(44px)이 덮음 (코드 기준) |
| N-01 | 필수 | 소식 › 검색칸 | 입력칸이 늘지 않아 placeholder 와 건수가 「전시소식 6건」 으로 붙어 읽히고, 아이콘이 위로 뜸 |

---

## 1. 자료실 /enterprise/resources

### 머리 (SubHead)
공통 문제(설명 6px 들여쓰기, h1 144 / 정보 줄 161)만 있고 새 문제는 없습니다.

### 하시는 일로 자료 고르기

**R-03 (권장) 폰에서 카드 두 장 폭이 다르고 오른쪽 끝이 격자선에 닿지 않음**
- 문제: 2열 카드의 사진 폭이 왼쪽 167px / 오른쪽 159px 로 달라, 사진 높이와 그 아래 영문 라벨·제목 높이가 어긋납니다(ARCHITECT y=531 vs DOOR FACTORY y=526). 오른쪽 카드는 x=362 에서 끝나 격자선 370 에 못 미칩니다.
- 근거: mo/-enterprise-resources-02
- 원인: `app/(site)/enterprise-1123.css:215` 모든 카드에 `padding-right: x2(8px)`, `:216` 짝수 카드에 `padding-left: x2` 를 더해 짝수 카드만 16px 줄어듦
- 고침: 짝수 카드는 오른쪽 여백을 0 으로.
  ```css
  @media (max-width: 900px) {
    .lb-roles > li:nth-child(odd) button { padding: var(--opk-dimension-x4) var(--opk-dimension-x2) var(--opk-dimension-x5) 0; }
    .lb-roles > li:nth-child(even) button { padding: var(--opk-dimension-x4) 0 var(--opk-dimension-x5) var(--opk-dimension-x2); }
  }
  ```

**R-04 (권장) 구간 사이 빈 공간이 약 250px 로 큼**
- 문제: 카드 줄 끝(y≈620)과 다음 구간 제목(y≈870) 사이, 준비 중 목록 끝과 「사양서」 제목 사이, 사양서 끝과 「파트너 전용」 제목 사이가 매번 230~260px 비어 화면 하나가 거의 흰 채로 지나갑니다.
- 근거: pc/-enterprise-resources-02(아래쪽), pc/-enterprise-resources-05(위쪽), pc/-enterprise-resources-06(위쪽), mo/-enterprise-resources-07·08
- 원인: `app/(site)/ent-port-1123.css:1206` 구간 위·아래 모두 `--sec-y`(120px) + `app/(site)/enterprise-1123.css:61` `padding-top: clamp(88px, 14vh, 160px)` 가 겹침
- 고침: 자료실 구간은 아래 여백을 지우고 위 여백만 둡니다. `html body .lb-page > .pp-sec { padding-bottom: 0 !important; }` (마지막 구간만 `padding-bottom: var(--sec-y)`). 여백 측정은 등장 효과가 끝난 뒤 공통값으로.

### 자료 찾기 (필터 · 목록)

**R-05 (권장) 필터 줄의 끝선과 정렬 메뉴 자리가 격자와 무관**
- 문제: 검색칸이 x=144~663 에서 끝나 격자선(713)과 맞지 않고, 「분류순」 정렬 버튼이 x≈907 3칸 가운데쯤에 떠 있어 오른쪽 보기 전환(1205~1280)과 떨어져 보입니다. 폰에서는 「분류순」만 x=32 로 들어가 칩(20)과 시작선이 다릅니다.
- 근거: pc/-enterprise-resources-03, mo/-enterprise-resources-03
- 원인: `app/(site)/enterprise-1123.css:86` `.lb-search { max-width: 520px }`, `:96` `.lb-row2 { justify-content: space-between }` 에 칩 · 정렬 · 보기 세 덩이가 나뉘어 퍼짐, `:102` `.lb-sort-btn` 왼쪽 padding x3
- 고침: 검색칸 폭을 2칸에 맞춤 `max-width: none; width: calc(50% - var(--gp));` (또는 `grid-column: 1 / 3`). 정렬과 보기 전환을 한 덩이로 묶어 오른쪽 끝에 둠 — `.lb-row2 > .lb-sortmenu { margin-left: auto; }` + 칩은 `flex: 1 1 auto`. 폰에서는 `.lb-sort-btn { padding-left: 0 }`.

**R-06 (권장) 목록 2열의 오른쪽 열 시작선이 x=725 (격자 +gp 는 730)**
- 문제: 왼쪽 열은 x=702 에서 끝나고 오른쪽 열은 725 에서 시작해, 오른쪽 열 사진·「PDF 열기」가 위 구간 머리 설명(730)과 5px 어긋납니다.
- 근거: pc/-enterprise-resources-03, pc/-enterprise-resources-04
- 원인: `app/(site)/enterprise-1123.css:135` `.sub .lb-list { gap: 0 x6(24px) }`, `:125` `.lb-grid.lb-rows { gap: 0 x6 }`
- 고침: 틈을 격자선 양쪽 --gp 로. `.sub .lb-list, .sub .lb-grid.lb-rows { column-gap: calc(var(--gp) * 2); }` → 왼쪽 끝 696 / 오른쪽 시작 730.

**R-07 (권장) 보기 전환 버튼 36px — 폰 누르는 곳 44px 미만**
- 근거: mo/-enterprise-resources-03 (x=294~370, 36×36)
- 원인: `app/(site)/enterprise-1123.css:98` `.lb-view button { width: 36px; height: 36px }` (칩은 `ent-port-1123.css:106-107` 의 `::after inset -10px` 로 넓혔지만 보기 버튼은 빠짐)
- 고침: `@media (max-width: 900px) { .lb-view button { width: 44px; height: 44px; } }` 또는 106~107행 선택자에 `.lb-view button` 추가.

### 사양서에 붙여 넣는 표준 문구

**R-08 (권장) 문구 줄이 1 : 2 : auto 비율이라 격자선과 무관**
- 문제: 문구 회색 상자가 x=502~1177 로 428 / 713 / 997 어느 선과도 맞지 않고, 「문구 복사」 버튼만 4칸 끝에 붙습니다. 위 구간 머리(제목 1~2칸 / 설명 3칸)와 시작선이 다릅니다.
- 근거: pc/-enterprise-resources-05
- 원인: `app/(site)/enterprise-1123.css:169` `.lb-spec > li { grid-template-columns: 1fr 2fr auto }`
- 고침: 4칸 격자로. `.lb-spec > li { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; }` `.lb-spec-k { grid-column: 1 / 2; padding-right: var(--gp); }` `.lb-spec-t { grid-column: 2 / 4; margin: 0 var(--gp); }` `.lb-spec button { grid-column: 4; justify-self: end; }` (제목이 1칸에서 2줄이 되면 `grid-column: 1 / 2` 대신 제목 1칸 · 문구 2~3칸 · 버튼 4칸 그대로 두고 제목 글 크기 유지)

### 계약한 파트너에게만 드리는 자료

**R-09 (권장) 머리 제목과 설명이 거의 붙고, 시작선이 144 / 161 로 다름**
- 문제: 제목 「계약한 파트너에게만 드리는 자료」 아래 설명이 약 12px 만 띄워져 글자 아랫부분이 닿을 듯하고, 제목은 x=144, 설명은 x=161 에서 시작합니다. 폰에서도 제목과 설명이 붙어 보입니다.
- 근거: pc/-enterprise-resources-06, mo/-enterprise-resources-08
- 원인: `app/(site)/enterprise-1123.css:180-181` 머리를 1열로 쌓으면서 `app/(site)/sub-g.css:70` `.sg-sec-note { padding: 0 var(--gp) }` 와 `sub-g.css:68` `align-items: end` 가 그대로 남음
- 고침: `.lb-partner-grid .sg-sec-note { padding: 0; margin-top: var(--opk-dimension-x4); }`

**R-10 (권장) 버튼 모양이 두 칸 버튼 규칙과 다르고, 알림 버튼이 꺼진 회색으로 보임**
- 문제: 「파트너 자료 신청 →」(초록 채움), 「기사 교육 안내 →」(선) 이 [글 | →] 두 칸 버튼이 아니라 한 덩이 버튼이라 머리의 「파트너 문의 | →」와 모양이 다릅니다. 알림 카드의 「알림 신청서 쓰기」는 메일을 넣기 전 40% 회색이라 고장 난 버튼처럼 보입니다.
- 근거: pc/-enterprise-resources-06·07, mo/-enterprise-resources-09
- 원인: `components/c/LibraryPlus.tsx:368-373` `.pp-btn light / ghost`, `app/(site)/enterprise-1123.css:159-162`, `:197` `.lb-alert button:disabled { opacity: .4 }`
- 고침: 두 버튼을 사이트 공통 `Btn`(`components/r/Btn`, `.btn2`)으로 바꾸고 주 버튼만 채움(`btn2-fill`). 알림 버튼은 늘 켜 두고 누를 때 형식을 검사해 입력칸 아래에 오류 문구를 띄웁니다(`disabled` 대신 `aria-invalid`).

**R-01 (필수) 폰에서 「새 자료 공개 알림」 메일 입력칸이 약 17px 로 찌그러짐**
- 문제: 폰에서 입력칸과 버튼을 위아래로 쌓으면서 입력칸 높이가 약 17px(y=754~771)로 줄어 placeholder 가 겨우 보이고 누르기 어렵습니다(44px 미만).
- 근거: mo/-enterprise-resources-09
- 원인: `app/(site)/enterprise-1123.css:226` `.lb-alert > div { flex-direction: column }` 인데 `:195` `.lb-alert input { flex: 1 }` 이 남아, 세로 방향에서 `flex-basis: 0` 이 `height: 48px` 를 이김
- 고침:
  ```css
  @media (max-width: 900px) {
    .lb-alert input { flex: none; height: var(--opk-dimension-x12); }
    .lb-alert button { width: 100%; }
  }
  ```

**R-11 (권장) AI 사진 표시가 「연출 이미지」 로 되어 있고, 하시는 일 카드에는 표시가 없음**
- 문제: 파트너 전용 사진 배지가 「연출 이미지」 입니다(규칙: 「AI 연출 이미지」). 하시는 일 카드 4장(설계 / 공장 / 시공 / 영업, 인물 연출 사진)에는 표시가 아예 없습니다.
- 근거: pc/-enterprise-resources-02·06, mo/-enterprise-resources-02·09
- 원인: `components/c/LibraryPlus.tsx:395` `<span className="pp-note">연출 이미지</span>`, 카드 figure(`LibraryPlus.tsx` 하시는 일 카드) 에 배지 없음
- 고침: 문구를 「AI 연출 이미지」로, 하시는 일 카드 figure 왼쪽 아래에도 같은 `.pp-note`(또는 `sg-note`) 배지. 오른쪽 위 「11종 / 바로 열람 10」 배지와 겹치지 않게 왼쪽 아래 `left: x2; bottom: x2`.

### 담은 자료 바 (아래 고정)

**R-02 (필수, 캡처 없음 · 코드로 확인) 폰에서 고정 바의 「요청서 쓰기 →」를 ↑ 버튼이 덮음**
- 문제: 준비 중 자료를 담으면 화면 아래에 검정 바가 붙어 나옵니다. 폰에서는 바가 x=16~374, 아래 12px 에 놓이고 안의 「요청서 쓰기」 버튼이 한 줄 전체(`flex: 1 1 100%`)라 오른쪽 끝(화살표)이 x≈330~362 에 옵니다. 그런데 ↑ 버튼(44×44, 오른쪽 16px · 아래 16px, z-index 75)이 바(z-index 60)보다 위라 버튼 끝을 덮습니다. 이번 캡처는 담지 않은 상태라 화면에는 없습니다.
- 근거: 코드 — `app/(site)/enterprise-1123.css:154`(`.lb-cart` fixed, bottom x5, z 60), `:227`(폰 bottom x3, wrap), `app/(site)/ent-port-1123.css:413`(폰 `.lb-cart .pp-btn { flex: 1 1 100% }`), `app/(site)/qa-1123.css:198`(폰 `.g-jump { right: 16px; bottom: 16px }`), `app/(site)/g.css:94`(z 75)
- 고침: 바가 보일 때 ↑ 버튼을 바 위로 올리거나 숨깁니다.
  ```css
  html:has(.lb-cart.show) .g-jump { bottom: calc(var(--lb-cart-h, 132px) + 24px); }
  /* 또는 폰에서만: */
  @media (max-width: 900px) { html:has(.lb-cart.show) .g-jump { display: none; } }
  ```
  고친 뒤 폰 390 에서 자료 두 개를 담은 상태를 꼭 캡처해 확인하십시오.

---

## 2. 파트너 문의 /enterprise/contact

따라오는 「문의 요약」 상자(PC)는 4칸(x=997~1280)을 꽉 채우고 `top: hh + 24 = 120px` 에 붙어, 헤더와 겹치거나 뒤 내용이 비치는 문제는 없습니다(pc/-enterprise-contact-02·03 화소 확인: 회색 바탕이 y=120 부터 시작). 폰에서는 붙지 않고 문의서 아래로 내려갑니다.

### 01 어떤 업체이십니까?

**C-01 (권장) 업체 유형 카드 5장이 3칸 폭을 5등분 — 격자와 무관하고 카드 높이가 들쭉날쭉**
- 문제: 카드가 x=144~979 를 5등분(약 160px)해 428 / 713 격자선이 카드 사진 가운데를 지나가고, 카드 경계는 어느 격자선과도 맞지 않습니다. 「시공 기사 (OPK 마스터)」만 제목이 2줄이라 그 카드 설명이 다른 카드보다 26px 아래에서 시작합니다. 아래 「기타 협업 / 제휴」는 카드가 아니라 가로 막대라 모양이 다릅니다.
- 근거: pc/-enterprise-contact-02
- 원인: `app/(site)/enterprise-1123.css:47` `.ct-types { grid-template-columns: repeat(5, ...) }`, 데이터 `components/c/PartnerSteps.tsx:20-26`
- 고침: 3열(=문의서 3칸의 격자) × 2줄로, 6번째 칸을 「기타 협업 / 제휴」 카드로 넣어 3 + 3 을 맞춥니다. `.ct-types { grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: calc(var(--gp) * 2); }` → 카드 경계가 428 / 713 선 양쪽 --gp 에 놓입니다. 제목은 「시공 기사」 로 줄이고 「OPK 마스터」는 영문 라벨 줄(Installer / OPK Master)로 옮겨 1줄 유지.

**C-02 (권장) 선택 표시가 동그라미 — 직각 규칙과 다르고, 요약 상자의 네모 체크와도 다름**
- 근거: pc/-enterprise-contact-02, mo/-enterprise-contact-02 (사진 오른쪽 위 26px 원)
- 원인: `app/(site)/showroom-1123.css:244` `.ct-tick { border-radius: 50% }` (상담 신청과 같이 씀)
- 고침: `.ct-page .ct-tick { border-radius: 0; }` — 요약의 체크 네모(`visual-1124.css:44`)와 같은 모양.

**C-03 (권장) 영문 라벨 대소문자, AI 사진 표시**
- 문제: 「Brand / Factory / Builder / Architect」는 첫 글자만 대문자, 자료실 같은 사진의 카드는 「ARCHITECT / DOOR FACTORY」 대문자라 같은 엔터프라이즈 안에서 다릅니다. 카드 사진(자료실과 같은 AI 인물 사진)에 「AI 연출 이미지」 표시가 없습니다.
- 근거: pc/-enterprise-contact-02, mo/-enterprise-contact-02 ↔ pc/-enterprise-resources-02
- 원인: `app/(site)/showroom-1123.css:249` `.ct-way-en` (text-transform 없음), `components/c/PartnerSteps.tsx:21-26` `en` 값
- 고침: `.ct-page .ct-way-en { text-transform: uppercase; letter-spacing: .04em; }`. 사진 왼쪽 아래에 「AI 연출 이미지」 배지(R-11 과 같은 부품).

### 03 유형별 질문 · 04 담당자 정보

**C-04 (권장) 2열 입력칸의 경계가 x=551 / 572 — 격자선과 무관**
- 문제: 문의서가 3칸(144~979)이라 2열로 나누면 경계가 1.5칸(551 / 572)에 생겨, 배경 격자선 428 / 713 이 입력칸 한가운데를 지나가고 「명함 / 도면」 첨부 칸도 572 에서 시작합니다.
- 근거: pc/-enterprise-contact-03·04
- 원인: `app/(site)/showroom-1123.css:232` `.ct-grid { grid-template-columns: repeat(2, ...) }` + `:217` `.ct-form { grid-column: 1 / 4 }`
- 고침(둘 중 하나): ① 입력칸 줄을 3열로 — `회사 이름 | 담당자 / 직함 | 연락처`, 다음 줄 `이메일(1칸) | 자료 받을 주소 안내(2칸)` 로 `grid-template-columns: repeat(3, 1fr); column-gap: calc(var(--gp)*2)`. ② 2열을 유지하려면 입력칸 묶음 폭을 2칸(144~696)으로 줄여 `max-width: calc(200% / 3)` — 3칸째는 비움.

### 오른쪽 「문의 요약」 (따라오는 상자)

**C-05 (권장) 요약 상자 아래 「상생 원칙」 시작선이 격자선에 붙음 (x=997)**
- 문제: 회색 요약 상자 안 글은 x=1017 에서 시작하는데 바로 아래 「상생 원칙」 글은 x=997(격자선 위)에서 시작하고 x=1265 까지 가, 같은 칸 안에서 시작선이 둘입니다.
- 근거: pc/-enterprise-contact-02·03·04
- 원인: `app/(site)/showroom-1123.css:298` `.ct-shop { padding: x4 0 }` (좌우 0)
- 고침: `.ct-shop { padding: var(--opk-dimension-x4) var(--opk-dimension-x5); }` (요약 상자 `:276` 의 x5 와 같게).

**C-06 (권장) 필수 체크 줄 「동의」 외톨이 줄바꿈, 12px**
- 문제: 「업체 유형 · 회사 · 담당자 · 연락처」 뒤 「동의」 하나만 둘째 줄로 떨어집니다. 글이 12px 이고 네모 12px 이라 읽기·확인이 작습니다.
- 근거: pc/-enterprise-contact-02·03·04
- 원인: `app/(site)/showroom-1123.css:289-290` `.ct-req { flex-wrap }`, `li { font-size: caption }`
- 고침: 두 줄 고정 격자로. `.ct-req { display: grid; grid-template-columns: repeat(3, auto); justify-content: start; }` (3 + 2) 또는 「업체 유형」을 「유형」으로 줄여 한 줄. 글은 `--opk-text-sub`(13~14px).

**C-07 (권장, 미캡처 상태) 유형을 고르면 따라오는 요약 상자가 900px 화면보다 길어질 수 있음**
- 문제: 유형을 고르면 요약에 16:9 사진 · 규모 줄 · 샘플 박스 줄 · 「준비하시면 빨라집니다」 목록(3줄)이 더해집니다. 붙는 위치가 위 120px 이라 상자가 약 780px 를 넘으면 아래쪽(안내 문구 · 상생 원칙)이 화면 밖에 남고, 문의서 끝까지 내려가기 전엔 볼 수 없습니다.
- 근거: 코드 `components/c/PartnerSteps.tsx:368-414`, `app/(site)/showroom-1123.css:275` `.ct-side { position: sticky; top: calc(var(--hh) + 24px) }`. 이번 캡처는 빈 상태라 확인 못 함
- 고침: `.ct-side { max-height: calc(100svh - var(--hh) - 48px); overflow: auto; }` 로 상자 안에서 스크롤되게 하거나, 「준비하시면 빨라집니다」 · 「상생 원칙」을 sticky 밖(문의서 03 단계 아래)으로 옮겨 요약 상자만 따라오게 합니다. 유형 + 샘플 박스를 고른 상태로 1440×900 캡처 확인 필요.

**C-08 (권장) 폰: 아무것도 안 고른 요약 상자에 빈 회색 칸 175px**
- 문제: 폰에서 요약 상자가 문의서 맨 아래로 내려오는데, 빈 사진 자리(회색 175px)에 12px 안내 한 줄만 있어 「문의 보내기」 버튼이 한 화면 아래로 밀립니다.
- 근거: mo/-enterprise-contact-05
- 원인: `app/(site)/showroom-1123.css:281` `.ct-sum-img { aspect-ratio: 16/9 }` + `app/(site)/enterprise-1123.css:56` `.ct-sum-empty`
- 고침: `@media (max-width: 900px) { .ct-sum-img:has(.ct-sum-empty) { display: none; } }` (PC 에서도 빈 상태는 높이 64px 정도로 줄이는 것을 권장).

---

## 3. OPK 소식 /enterprise/news (→ /brand/news)

### 머리
공통 문제(설명 6px 들여쓰기)만 있습니다.

**N-07 (권장) 엔터프라이즈 주소로 들어와도 브랜드 화면이 됨**
- 문제: `/enterprise/news` 가 `/brand/news` 로 넘어가 경로가 「홈 / 브랜드 / OPK 소식」, 헤더 표시도 「브랜드」, 말투도 해요체(「정리했어요」, 「있을까요?」)입니다. 엔터프라이즈 메뉴에서 온 B2B 방문자는 맥락이 바뀝니다. 글 자체는 B2C 브랜드 페이지 기준으로는 맞습니다.
- 근거: pc/-enterprise-news-01·03, mo/-enterprise-news-01·05
- 원인: `app/(site)/enterprise/news/page.tsx:5` `redirect("/brand/news")`, `app/(site)/brand/news/page.tsx:19,22`
- 고침: 기획 확인 필요. 엔터프라이즈 쪽 링크가 남아 있다면 링크를 `/brand/news` 로 직접 바꾸고(넘김 없이), 엔터프라이즈에서 보여 줄 소식이 필요하면 같은 `EntNews` 를 쓰는 별도 페이지에 하십시오체 요약을 둡니다.

### 검색칸

**N-01 (필수) 검색칸이 한 줄 배치가 안 돼 「전시소식 6건」 으로 붙어 읽힘**
- 문제: 입력칸이 기본 폭(약 200px)에서 늘지 않아 placeholder 「예) 인터줌, E-Space, 전시」 바로 뒤에 건수 「소식 6건」이 붙어 「전시소식 6건」 한 덩이로 읽힙니다. 돋보기 아이콘은 글줄보다 위로 떠 있고 x=148 로 격자선에 걸칩니다. PC · 폰 모두 같습니다.
- 근거: pc/-enterprise-news-01 (y≈756), mo/-enterprise-news-01 (y≈752)
- 원인: `app/(site)/ent-port-1123.css:8-10` `.enw-search` 에 `display: flex` 가 없음(높이 · 밑줄만 지정), `components/c/EntNews.tsx:59-66` svg · input · span 이 인라인으로 이어짐
- 고침:
  ```css
  html body .enw-search:not(#_) { display: flex; align-items: center; gap: var(--opk-dimension-x3); }
  html body .enw-search input { flex: 1; min-width: 0; height: 100%; font-size: var(--opk-text-body); }
  html body .enw-search svg { flex: none; }
  html body .enw-count { flex: none; margin-left: auto; }
  ```

**N-02 (권장) 검색칸 폭 · 자리가 격자와 무관하고 위아래가 비어 떠 보임**
- 문제: 검색칸이 x=144~663(520px)이라 2칸 끝(713)과 안 맞고, 머리 버튼(y≈598)과 검색칸(y≈756) 사이 약 150px 이 비어 검색칸만 덩그러니 놓입니다. 자료실 필터 줄처럼 위 1px 선으로 묶인 도구 줄이 아닙니다.
- 근거: pc/-enterprise-news-01, mo/-enterprise-news-01
- 원인: `app/(site)/ent-port-1123.css:10` `max-width: 520px`, `:317` `.enw-search { margin-top: clamp(28px, 4vh, 40px) }` + 머리 아래 여백
- 고침: `html body .nw-page .enw-search { max-width: none; width: calc(50% - var(--gp)); }` (2칸), 건수는 4칸 끝으로 빼려면 검색 줄을 `.g4` 로 만들어 `input 1~2칸 | 건수 4칸 오른쪽 끝`. 머리와 사이는 다른 구간 머리 간격(`--head-gap`)으로.

### 소식 카드

**N-03 (권장) 카드 4열 틈이 --gp(17px)라 카드 시작선이 격자선과 어긋남**
- 문제: 카드가 144 / 432 / 721 / 1010 에서 시작해 격자선 428 / 713 / 997 과 4~13px 씩 어긋나고, 틈도 격자선 기준 좌우가 다릅니다(415~432 틈에 선 428, 992~1010 틈에 선 997).
- 근거: pc/-enterprise-news-01(아래), pc/-enterprise-news-02
- 원인: `app/(site)/visual-1124.css:12` `.nw-page .enw-list { gap: x10 var(--gp) }`
- 고침: 칸 폭을 격자와 같게 하고 안쪽 여백으로 띄웁니다. `html body .nw-page .enw-list { column-gap: 0; } html body .nw-page .enw-list > li { padding: 0 var(--gp); } html body .nw-page .enw-list > li:nth-child(4n+1) { padding-left: 0; } html body .nw-page .enw-list > li:nth-child(4n) { padding-right: 0; }` → 카드 경계가 격자선 ± gp 에 놓입니다(자료실 하시는 일 카드와 같은 방식).

**N-04 (권장) 제품 이름 「E-Space」가 「E-」 / 「Space」 로 줄바꿈**
- 근거: pc/-enterprise-news-02 (「전동 슬라이딩 도어 E- / Space 개선 소식」)
- 원인: `app/(site)/ent-port-1123.css:305,315` `.enw-list h3` 에 줄바꿈 제어 없음 → 브라우저가 하이픈 뒤에서 끊음. 데이터 `content/news.ts`
- 고침: 데이터에서 제품명 하이픈을 끊기지 않는 하이픈(U+2011)으로 바꾸거나 `<span style="white-space:nowrap">E-Space</span>`. 함께 `.enw-list h3 { word-break: keep-all; }`.

**N-05 (권장) 카드 정보 · 사진이 들쭉날쭉**
- 문제: ① 3번째 카드(쾰른 인터줌 2023)만 날짜가 없음. ② 6번째 카드 사진이 두 장을 붙인 콜라주에 흰 여백이 있어 다른 카드(꽉 찬 16:10)와 다름. ③ 1번째 카드만 요약이 3줄에서 「…」로 잘림 — 요약 길이를 2~3줄로 맞추면 카드 높이도 맞습니다.
- 근거: pc/-enterprise-news-02, mo/-enterprise-news-03·04
- 원인: 데이터 `content/news.ts` (date, img, summary), `app/(site)/ent-port-1123.css:316` 3줄 말줄임
- 고침: 날짜 채우기(모르면 연도만 「2023.」), 콜라주 대신 한 장 사진을 `object-fit: cover` 로, 요약 글자 수 기준(약 60자) 맞춤.

### 끝 띠

**N-06 (권장) 끝 띠 오른쪽 145px 가 흰 채로 남아 푸터와 만나는 곳에 흰 모서리**
- 문제: 검정 띠가 화면 왼쪽 끝(0)부터 4칸 끝(1280)까지만 깔려 오른쪽(1280~1425)이 흰색으로 남고, 바로 아래 검정 푸터와 이어지며 오른쪽 위 흰 모서리가 생깁니다. 01-enterprise.md E-31 과 같은 부품입니다(폰은 꽉 차서 문제 없음).
- 근거: pc/-enterprise-news-03·04
- 원인: `app/(site)/sub-g.css:155` `.sg-band-pane { left: 0; right: var(--gm) }`
- 고침: E-31 과 함께 결정 — 의도라면 띠 아래에 흰 여백을 두어 푸터와 떼고, 아니면 `right: 0`.

---

## 잘 된 점
- **따라오는 요소가 깔끔함**: 파트너 문의 「문의 요약」 상자는 4칸 격자 폭(997~1280)을 정확히 채우고 헤더 높이 + 24px 에 붙어, 헤더와 겹침이나 양옆 비침이 없습니다. 문의서는 3칸 안(144~979, 오른쪽 --gp 여백)에 머물러 요약 상자와 부딪치지 않습니다.
- **폰에서 요약 상자를 붙이지 않고 아래로 내린 판단**이 맞습니다(작은 화면 가림 없음).
- 자료실 「바로 열람 / 준비 중」 두 묶음, 숫자 강조(13 / 8), PDF · 영상 길이 · 언어 배지로 자료 성격이 한눈에 보입니다. 목록 행 전체가 눌리는 버튼이라 22px 체크 네모도 실제 누르는 곳은 충분합니다.
- 자료실 칩 · 사양서 「문구 복사」 · 파트너 문의 「무엇이 필요하십니까」 칩은 44px 이상이거나 `::after` 로 누르는 곳을 넓혀 두었습니다.
- 사양서 문구 회색 상자 + 번호(01~04) + 「문구 복사」 구성이 B2B 쓰임에 잘 맞고, 하십시오체가 고르게 지켜졌습니다(자료실 · 파트너 문의).
- 소식 카드의 「분류(초록) + 날짜 → 제목 → 요약 → 원문 보기 (영어) ↗」 순서가 일정하고, 새 창 링크임을 글과 화살표로 알립니다.
- 세 페이지 모두 폰 390 에서 가로 넘침(가로 스크롤)은 보이지 않았습니다.
