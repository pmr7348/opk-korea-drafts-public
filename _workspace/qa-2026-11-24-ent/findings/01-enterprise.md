# /enterprise 시각 디테일 검수 (2026-11-24, before)

- 대상: PC 1440×900 `before/pc/-enterprise-01~21.jpg`, 폰 390×844 `before/mo/-enterprise-01~31.jpg` (52장 모두 열어 봄)
- 기준: 4칸 격자(.g4, --gm / --gp), 직각, 1px 선, 글 단계 토큰, 두 칸 버튼, 구간 머리(제목 1~2칸 / 설명 3칸 / 버튼 4칸), 「 · 」 금지, 하십시오체
- 측정값(PC 1440): 격자선 x = 144 / 428 / 713 / 997 / 1280, --gp ≈ 17px (칸 안쪽 시작 ≈ 161 / 446 / 730 / 1014). 폰 390: 격자선 x = 20 / 195 / 370

## 판정 요약

**필수 5 / 권장 30** (공통 C-01~C-08, 구간별 E-10~E-31)

| # | 등급 | 구간 | 한 줄 |
|---|---|---|---|
| E-01 | 필수 | 어떤 파트너이신가요? | 카드 5칸이 4칸 격자선과 어긋남 |
| E-02 | 필수 | OPK를 쓰기 전과 후 | 표 칸 비율 1 : 1.5 : 1.5 → 초록 칸이 3칸 중간(x=855)에서 시작 |
| E-03 | 필수 | 30년 동안 문 하드웨어를 만든 회사 | 영상 21:9 자르기로 오른쪽 위 OPK 로고 잘림 |
| E-04 | 필수 | 문의부터 첫 납품까지, 다섯 단계 (폰) | 사진이 구간 전체를 덮어 제목, 단계 목록이 안 보임 |
| E-05 | 필수 | 다섯 단계 | 「파트너 문의」 검정 버튼 글자가 회색(대비 부족) |

---

## 공통 (페이지 전체)

### C-01 (권장) 시작선이 두 가지 — 격자선에 붙는 것 / --gp 만큼 들어간 것
- 문제: 같은 1칸 안에서 시작선이 x=144(격자선)와 x=161(+gp) 두 가지로 섞입니다. 격자선에 붙는 것: 구간 제목 h2, 머리 제목 h1, 전과 후 표 라벨(항목 / 발주…), 연혁 1칸(1993 / 2005 / 2016), `ent-fine` 안내 글. 들어간 것: 카드, 숫자, 정보 줄(meta), 표(SubBox) 글.
- 근거: pc/-enterprise-01 (h1 144 / meta 161), pc/-enterprise-04 (h2 144 / 숫자 161), pc/-enterprise-08, pc/-enterprise-13~14, pc/-enterprise-07 (안내 글 144)
- 원인: `app/(site)/sub-g.css:69`(h2 padding 없음), `app/(site)/brand-1123.css:35`(`.bp-row > *` 왼쪽 padding 0), `app/(site)/enterprise-1123.css:235`(연혁 4n+1 padding-left 0), `app/(site)/enterprise-1123.css:5`(`.ent-fine` margin 만 --gm)
- 고침: 규칙을 하나로 정합니다. 권장안 = 「큰 제목만 격자선에 붙이고(현재 홈과 같음), 칸 안의 글과 표, 안내 글은 모두 +gp」. 즉 `.bp-row > *`, `.eg-his-list > li:nth-child(4n+1)`, `.ent-fine, .ep-fine` 에 `padding-left: var(--gp)` (V20 `visual-1124.css:88-95` 와 같은 방식).

### C-02 (권장) 버튼 옆 글이 6px 들여써짐
- 문제: 버튼과 같은 상자에 있는 글이 버튼보다 6px 안으로 들어가 시작선이 어긋납니다. 머리 설명 「OPK 시스템을…」 x=736 vs 버튼 730, 폰 x=27 vs 20.
- 근거: pc/-enterprise-01, mo/-enterprise-01
- 원인: `app/(site)/method-1123.css:487` `:where(div, section, article, li):has(> .btn2) > :not(...) { padding-inline: 6px }` 이 `.sg-head-r` 의 `.sg-desc` 에도 걸림
- 고침: 이 규칙을 이식 페이지 범위로 좁히거나 `.sub` 에서 끕니다. 예: `html body .sub .sg-head-r > .sg-desc { padding-inline: 0; }` (또는 487행 선택자에 `:not(.sg-head-r)` 추가).

### C-03 (권장) 버튼 폭과 놓는 자리가 구간마다 다름
- 문제: 두 칸 버튼 폭이 글 길이에 따라 177 / 208 / 231 / 300px 로 제각각이고, 놓는 자리도 ① 구간 머리 4칸 오른쪽 끝(파트너, 30년) ② 설명 아래 3칸 왼쪽(하는 일, 머리) ③ 표 아래(연락처) 로 섞입니다. 폰에서는 끝 띠만 300px 폭, 다른 곳은 208px.
- 근거: pc/-enterprise-04, pc/-enterprise-05(규격표 받기 3칸 / OPK 회사 소개 4칸 끝), pc/-enterprise-19~20(자료실 177px), mo/-enterprise-09(231px), mo/-enterprise-29~30
- 원인: `app/(site)/g.css:101` `.btn2` 폭 지정 없음, `app/(site)/sub-g.css:71` vs `sub-g.css:93`, `app/(site)/qa-1123.css:164`(띠 버튼만 300px)
- 고침: `.btn2 { min-width: 208px; }` (칸 폭 이하) 로 짧은 버튼을 맞추고, 폰에서는 모두 `width: min(100%, 300px)` 로 통일. 놓는 자리는 「머리에 있으면 4칸 끝, 본문 안이면 글 시작선」 둘 중 하나로 정리.

### C-04 (권장) 왼쪽 「제목 + 1칸 사진」, 오른쪽 「짧은 글」 구간의 큰 빈 공간
- 문제: SubSplit 사진이 2칸 상자의 50%(=1칸)만 쓰고 2칸은 늘 비어 있습니다. 오른쪽 내용이 짧으면 사진 높이(약 380px)만큼 3~4칸도 비어 1칸만 차 있는 화면이 됩니다. 반대로 「방식별 규격」은 사진이 없어 1~2칸이 표 길이(약 900px) 내내 비어 있습니다.
- 근거: pc/-enterprise-05(하는 일), pc/-enterprise-10~11(롤러 연구원), pc/-enterprise-13(담당자), pc/-enterprise-15~16(방식별 규격), pc/-enterprise-19(연락처)
- 원인: `app/(site)/sub-g.css:89` `.sg-split-l figure { width: 50% }`, `sub-g.css:88` 제목 sticky
- 고침(구간별 아래 항목 참고): 사진을 1~2칸 꽉(`width: 100%; aspect-ratio: 4/3`) 쓰거나, 내용이 짧은 구간은 사진을 3~4칸 글 아래로 옮겨 높이를 맞춥니다. 사진 없는 구간(방식별 규격, 연락처)은 표를 2~4칸(`grid-column: 2 / 5`)으로 넓혀 빈 칸을 줄입니다.

### C-05 (권장) 4칸 카드 줄의 마지막 줄 외톨이
- 문제: 카드 수가 4의 배수가 아니라 마지막 줄에 2장 / 1장 / 1장만 남습니다(사례 6장, 시스템 라인 5장, 현장 5장).
- 근거: pc/-enterprise-07, pc/-enterprise-09~10, pc/-enterprise-18~19
- 원인: 데이터 수(`app/(site)/enterprise/page.tsx:34-41, 50-56`, `components/c/EntGroup.tsx:10-16`) + `app/(site)/sub-g.css:120` 4칸 고정
- 고침: 카드 수를 4 / 8 로 맞추거나(예: 현장에 「상업 공간 / 쇼룸」 추가, 시스템 라인은 「OEM」 카드를 5번째 대신 6~8번째와 묶어 4+4), 남는 줄은 마지막 카드가 남은 칸을 채우는 안내 카드(「모든 사례 보기 →」, 「OEM 문의 →」)로 바꿉니다.

### C-06 (권장) 두 칸에 걸친 설명 글을 격자선이 가로지름
- 문제: 3~4칸에 걸친 한 문단이 x=997 격자선 위로 지나가 글자 사이로 선이 보입니다(배경 선은 `mix-blend-mode: difference` 로 모든 것 위에 그려짐, `g.css:24`). 구간 머리 설명(3칸)은 선 안에 들어오는데 SubSplit 글, 머리 설명은 640 / 560px 이라 선을 넘습니다.
- 근거: pc/-enterprise-01, pc/-enterprise-05, pc/-enterprise-10, pc/-enterprise-13, pc/-enterprise-15, pc/-enterprise-17, pc/-enterprise-19
- 원인: `app/(site)/sub-g.css:32`(`.sg-desc max-width: 560px`), `sub-g.css:92`(`.sg-split-r > p max-width: 640px`)
- 고침: 「설명 3칸」 규칙대로 `max-width: calc((100vw - 2*var(--gm)) / 4 - 2*var(--gp))` (1칸) 로 줄이거나, 2칸을 쓸 거면 넘는 선을 받아들이고 문단 길이를 2줄 이내로. 표처럼 칸을 나눈 것은 그대로 둡니다.

### C-07 (권장, copy-lint 기준 오류) 헤더와 푸터 문구의 가운뎃점
- 문제: 「OPK Korea · Since 1996」, 「OPK 파주 쇼룸 · 경기 파주시…」, 「031-000-0000 · hello@…」
- 근거: pc/-enterprise-01, pc/-enterprise-21, mo/-enterprise-31
- 원인: `components/g/GHeader.tsx:67`, `components/g/GFooter.tsx:48`, `components/g/GFooter.tsx:52`
- 고침: 「 / 」 로 바꿉니다(「OPK Korea / Since 1996」). 엔터프라이즈만의 문제는 아니고 모든 페이지 공통.

### C-08 (권장) 작은 안내 글(ent-fine / ep-fine) 자리
- 문제: 카드 바로 아래 16px 에 붙고, 시작선이 격자선(x=144) 그대로라 첫 글자에 선이 닿습니다. 폰에서는 카드 설명과 20px 차이라 카드 글의 일부처럼 읽힙니다.
- 근거: pc/-enterprise-04(아래 끝), pc/-enterprise-07, pc/-enterprise-10, pc/-enterprise-19, mo/-enterprise-07, mo/-enterprise-11, mo/-enterprise-14, mo/-enterprise-28
- 원인: `app/(site)/enterprise-1123.css:5` `margin: x4 var(--gm) 0`
- 고침: `margin: var(--opk-dimension-x8) var(--gm) 0; padding: var(--opk-dimension-x3) var(--gp) 0; border-top: 1px solid var(--opk-color-stroke-neutral-weak);` 처럼 선 하나로 카드와 나누고 시작선을 카드 글과 맞춥니다.

---

## 구간별

### 머리 (Enterprise / 문 브랜드와 공장, 건설 현장에…)
**E-10 (권장)** 정보 줄(meta) 3개라 4칸이 비고, 다음 사진 구간까지 약 140px 이 빕니다.
- 근거: pc/-enterprise-01, pc/-enterprise-02(위 140px 흰 공간), mo/-enterprise-02(「영업일 1일 안」 아래 약 250px 빈 공간)
- 원인: `app/(site)/enterprise/page.tsx:62-66` meta 3개, `app/(site)/sub-g.css:33`
- 고침: 4번째 정보 「시공 교육 / 첫 현장」 을 넣어 4칸을 채우거나, 3개면 `grid-column` 을 2~4칸으로 옮겨 오른쪽 끝을 맞춥니다. 폰은 meta 홀수 마지막이 2칸을 차지하는 규칙(`qa-1123.css:171`)이 있으므로 아래 여백만 `--opk-space-head-content` 로 줄입니다.

**E-11 (권장)** 넓어지는 사진의 시작 상자(x=330~1095)가 격자 2~3칸(428~997)과 맞지 않습니다.
- 근거: pc/-enterprise-02 (스크롤 진행 중 캡처일 수 있음, 확인 필요)
- 원인: `components/c/SubHero.tsx` `--p` 계산 + `.sg-hero-frame` 크기(c.css 쪽)
- 고침: --p=0 일 때 상자 `left: calc(var(--gm) + 칸폭); width: 2칸` 이 되는지 확인하고, 시작 지점을 화면에 들어온 뒤로 늦춥니다.

### OPK 본사 한눈에 (숫자)
**E-12 (권장)** 「1,000 +」 의 「+」 가 8px 떨어진 14px 굵은 글자라 단위가 아니라 따로 노는 기호처럼 보입니다(「㎡」, 「만 회」 도 같음).
- 근거: pc/-enterprise-04, mo/-enterprise-04
- 원인: `app/(site)/sub-g.css:81` gap `x1 x2`, `sub-g.css:83` `small { font-size: t4; font-weight: 700 }`
- 고침: 「+」 는 숫자와 붙여(`gap: 0 2px`) 숫자와 같은 굵기(400), 크기 0.5em 정도로 위쪽 정렬(`align-self: flex-start; margin-top: .1em`). 한글 단위(만 회)는 지금처럼 아래 정렬 유지.

**E-13 (권장)** 숫자 줄 아래 빈 공간 약 140px 에 선이 없어, 숫자 칸이 어디서 끝나는지 흐립니다.
- 근거: pc/-enterprise-04 (y 130~270)
- 원인: `app/(site)/sub-g.css:67` 다음 구간 `padding-top: clamp(88px, 14vh, 160px)` + `.sg-stats li` 아래 여백 8px
- 고침: 숫자 칸 아래 여백을 `var(--opk-dimension-x8)` 로 늘리고 `.sg-stats ul { border-bottom: 1px solid var(--ln) }` 로 닫거나, 이 구간만 다음 구간 위 여백을 한 단계 줄입니다(공통값 유지가 원칙이면 선만 추가).

### 어떤 파트너이신가요?
**E-01 (필수) 카드 5칸이 4칸 격자선과 어긋남**
- 문제: 5칸(각 227px, 경계 x=371 / 599 / 826 / 1054)이 배경 격자선(428 / 713 / 997)과 하나도 맞지 않아, 격자선이 사진과 글 한가운데를 지나갑니다.
- 근거: pc/-enterprise-04
- 원인: `app/(site)/enterprise-1123.css:9` `grid-template-columns: repeat(5, minmax(0, 1fr))`
- 고침(둘 중 하나):
  1. 4칸 + 1: 「시공 기사」 를 별도 줄(4칸 전체 가로 띠: 사진 1칸 | 글 2~3칸 | 링크 4칸)로 빼고 위 4장은 `.g4` 에 놓습니다. 시공 기사는 OPK 마스터로 가는 다른 흐름이라 나눠도 뜻이 맞습니다.
  2. 가로로 미는 줄: `grid-auto-flow: column; grid-auto-columns: calc((100% ) / 4)` 로 한 칸 = 격자 한 칸, 5번째는 밀어서 보기(화살표 버튼).

**E-14 (권장)** 「○○ 문의 →」 링크가 카드 글보다 24px 안쪽(x=185 vs 161)에서 시작합니다. 폰도 x=44 vs 20.
- 근거: pc/-enterprise-04, mo/-enterprise-05~07
- 원인: `app/(site)/method-1123.css:488` 버튼 공통 규칙에 `.ep-go` 가 들어 있어 `height: 48px; padding: 0 24px !important`
- 고침: 488행 목록에서 `.ep-go` 를 빼거나 `html body .ep-list .ep-go:not(#_) { padding: 0 !important; height: auto !important; min-height: 44px !important; }`. 글 링크로 둘지 두 칸 버튼으로 바꿀지 정하고, 버튼이면 `<Btn>` 을 씁니다.

**E-15 (권장)** 「건설 / 설계」 설명만 2줄이라 그 카드의 체크 목록 위 선이 다른 카드보다 21px 아래에 있습니다. 「하드웨어 구매」 는 「…OPK DE / 공급」, 「시공 기사」 는 「(2027년 상반기 / 출시 예정)」 처럼 줄 끝 한두 낱말이 넘어갑니다.
- 근거: pc/-enterprise-04
- 원인: 좁은 5칸 + `app/(site)/enterprise-1123.css:20-21`
- 고침: E-01 로 칸이 넓어지면 대부분 풀립니다. 남으면 `.ep-list > li { display: grid; grid-template-rows: subgrid; grid-row: span 6 }` 로 줄 높이를 맞추거나 `.ep-who { min-height: calc(2 * 1.55em) }`.

### OPK 코리아가 하는 일
**E-16 (권장)** 사진 1칸 + 2칸 빔, 3~4칸은 글 2줄과 버튼 뒤 약 360px 빔 → 화면 대부분이 빈 공간.
- 근거: pc/-enterprise-05
- 원인: C-04 (`app/(site)/sub-g.css:89`)
- 고침: 이 구간은 사진을 1~2칸 가로(4:3)로 넓히고 오른쪽 글을 사진 위 끝에 맞추거나, 하는 일을 3~4칸 SubBox(「국내 재고 / 샘플 박스 / 규격 검토 / 시공 교육」 4줄)로 펼쳐 사진 높이만큼 채웁니다.

### 30년 동안 문 하드웨어를 만든 회사 (OPK Europe 영상)
**E-03 (필수) 영상 오른쪽 위 OPK 로고 잘림**
- 문제: 16:9 영상을 21:9 상자에 `object-fit: cover` 로 넣어 위아래가 잘리고, 영상 속 오른쪽 위 로고가 반쯤 잘려 보입니다.
- 근거: pc/-enterprise-06 (y=16~40)
- 원인: `app/(site)/enterprise-1123.css:231` `.eg-film { aspect-ratio: 21 / 9 }`, `:232` `object-fit: cover`
- 고침: `aspect-ratio: 16 / 9` 로 원본 비율을 쓰거나, 21:9 를 지키려면 `object-position: 50% 0%` 대신 로고가 들어오는 값(`50% 20%`)을 찾아 맞추고 확인. 가장 확실한 것은 16:9.

**E-17 (권장)** 머리 제목이 2줄 크게(1~2칸), 설명은 3칸에 5줄로 좁게, 버튼은 4칸 아래 끝이라 앞 구간(하는 일: 설명 3~4칸 넓게, 버튼 설명 아래)과 배치가 다릅니다. 영상 위아래 여백도 위 30px(머리와 붙음) / 아래 약 120px 로 차이 큼.
- 근거: pc/-enterprise-05~06, mo/-enterprise-08~09
- 원인: `components/c/EntGroup.tsx:66-72`(SubSecHead) vs `page.tsx:84`(SubSplit)
- 고침: C-03 결정에 따라 두 구간의 버튼 자리를 하나로. 설명이 5줄이면 「OPK 본사(중국)와 OPK Europe(독일)에서 만듭니다.」 처럼 2줄 이내로 줄입니다.

### OPK 하드웨어를 쓰는 곳 (사례)
**E-18 (권장)** 넷째 카드(Fall-out Tattoo-Studio) 사진이 두 장 붙은 원본(가운데 흰 틈)이라 4:5 로 자르면 둘로 쪼개져 보입니다.
- 근거: pc/-enterprise-06~07, mo/-enterprise-10
- 원인: 원본 `public/media/ent/news/contactless.webp`(뉴스용 2장 합성), `app/(site)/sub-g.css:123` `aspect-ratio: 4 / 5`
- 고침: 한 장짜리 사진으로 바꾸거나 이 카드만 `object-position` 으로 한쪽(오른쪽 손짓 장면)만 보이게 자릅니다(`style={{ objectPosition: "80% 50%" }}` 를 받을 수 있게 SubCards items 에 `pos` 추가).

**E-19 (권장)** 6장 → 둘째 줄 2장(C-05), 첫 줄 설명 길이가 2~4줄로 달라 둘째 줄 시작이 들쭉날쭉하진 않지만 아래 빈 공간이 큽니다. 「모집」 카드만 → 표시가 있어 누를 수 있다는 건 잘 보이나, 둘째 줄 3~4칸이 비어 그 카드가 묻힙니다.
- 근거: pc/-enterprise-07
- 고침: 「한국 파트너 브랜드」 모집 카드를 줄 끝(4칸)으로 옮기거나 2칸 폭 강조 카드로, 남은 칸은 C-05 방식.

### OPK를 쓰기 전과 후
**E-02 (필수) 초록 칸이 격자선이 아닌 곳에서 시작**
- 문제: 표 칸 비율이 1 : 1.5 : 1.5 라 「도입 전」 은 x=428(격자선)에 맞지만 「OPK 도입 후」 와 초록 바탕은 x=855(3칸 가운데)에서 시작합니다. 「도입 전」 글(× …때로 주문)과 초록 칸 글이 x=713, 997 격자선에 잘려 보입니다. 머리 라벨(항목 / 도입 전)도 격자선에 붙어 있음(C-01).
- 근거: pc/-enterprise-08
- 원인: `app/(site)/brand-1123.css:34` `grid-template-columns: 1fr 1.5fr 1.5fr`, `brand-1123.css:35` 왼쪽 padding 0
- 고침: `.bp-row { grid-template-columns: repeat(4, minmax(0, 1fr)); }` + `.bp-row > b { grid-column: 1 }`, `.bp-b { grid-column: 2 }`, `.bp-a { grid-column: 3 / 5 }` (전 1칸 / 후 2칸 = OPK 쪽 강조). `.bp-row > * { padding-left: var(--gp) }`. 브랜드 페이지 표도 같은 CSS 라 함께 바뀌니 /brand 도 확인.

### 시스템 라인 5가지와 OEM
**E-20 (권장)** 5장 → 둘째 줄 1장(창호). 폰에서는 마지막 홀수 카드만 「사진 왼쪽 | 글 오른쪽」 가로형이라 다른 카드와 모양이 다릅니다(현장 「가구 OEM」 도 같음).
- 근거: pc/-enterprise-09~10, mo/-enterprise-14, mo/-enterprise-28
- 원인: C-05, `app/(site)/qa-1123.css:172-175`
- 고침: C-05. 폰 가로형을 유지한다면 사진 높이를 다른 카드와 같게(`aspect-ratio: 4/5` 유지)하고 글 위 끝을 사진 위 끝에 맞추는 지금 방식은 괜찮으나, 「OEM」 이 제목에 있으니 5번째 자리를 「OEM 라인」 카드로 바꿔 4+… 가 아니라 6~8장을 권합니다.

**E-21 (권장)** 카드 설명 끝에 시리즈 이름이 영문 슬래시 목록으로 붙어 4줄까지 길어지고, 「/ Aircraft / Rotary」 처럼 줄이 「/」 로 시작합니다.
- 근거: pc/-enterprise-09, mo/-enterprise-13
- 원인: `components/c/EntGroup.tsx:43` `sub: \`${l.d} ${l.series}\``
- 고침: 시리즈는 별도 줄(`sg-card-k` 아래 12px 회색)로 나누고 `/` 앞뒤를 ` / ` 로 묶어 줄 첫머리에 오지 않게.

### 롤러 연구원과 인증, 시험
**E-22 (권장)** 1칸 사진 + 2칸 빔 + 3~4칸 긴 표(약 1,100px) → 표가 끝난 뒤 왼쪽 sticky 제목, 사진이 다시 보이며 표 아래 약 130px 빈 칸.
- 근거: pc/-enterprise-10~11, mo/-enterprise-14~16
- 원인: C-04
- 고침: C-04. 표 칸(dt | dd)은 격자 3칸 / 4칸에 잘 맞아 그대로 둡니다.

### 공간마다 쓰는 OPK 시스템
**E-23 (권장)** 8장 4×2 로 격자는 맞음. 둘째 줄 아래 약 200px 비고 다음 구간 제목이 다시 2줄로 시작해 구간 경계가 흐립니다.
- 근거: pc/-enterprise-12~13
- 고침: 구간 사이 여백은 공통값이라 유지하되, 카드 목록 끝에 `border-bottom: 1px solid var(--ln)` 이나 다음 구간 위 1px 선(`.sg-sec + .sg-sec::before`)으로 경계를 줍니다.

### 문의부터 납품까지 담당자 한 사람이 맡습니다
**E-24 (권장)** C-04 와 같은 1칸 사진 + 빈 칸. 오른쪽 설명 「…시나 / 군 단위로…」 가 3~4칸을 넘어 997 선 위를 지납니다(C-06).
- 근거: pc/-enterprise-13, mo/-enterprise-18~19

### 걸어온 길
**E-25 (권장)** 1칸(1993 / 2005 / 2016)만 격자선에 붙고 2~4칸은 +gp(446 / 730 / 1014). 폰도 1칸 x=20(선에 닿음), 2칸 x=204. 마지막 줄은 3개라 4칸에 아래 선이 없어 표가 뜯긴 것처럼 보입니다.
- 근거: pc/-enterprise-13~14, mo/-enterprise-20~21
- 원인: `app/(site)/enterprise-1123.css:235`(4n+1 padding-left 0), `enterprise-1123.css:242`(폰 홀수 padding-left 0)
- 고침: 235행을 지우고 모든 칸 `padding: x5 var(--gp) x6`. 폰은 `padding: x4 var(--opk-dimension-x3) x5` 양쪽 같게. 빈 마지막 칸은 `li:last-child { grid-column: span 2 }` 대신 빈 `li` 에 같은 아래 선을 그리거나 `ol::after` 로 4칸 끝까지 선을 잇습니다.

### OPK 하드웨어로 만드는 문 8가지
**E-26 (권장)** 카드 머리 라벨 「문짝 80kg 이하」 가 설명 끝 「문짝 80kg 이하 / 문 폭 600mm 이상」 에 그대로 반복되고, 설명 마지막 줄이 「이상」 한 낱말만 남습니다(엇갈림, 연동).
- 근거: pc/-enterprise-15, mo/-enterprise-21~23
- 원인: `app/(site)/enterprise/page.tsx:102` `sub: \`${s.sub} ${s.spec}\``, `badge: s.spec.split(" / ")[0]`
- 고침: 라벨은 하중만, 설명에서는 하중을 빼고 「문 폭 600mm 이상」 만 남기거나, 규격 전체를 라벨 한 줄로(`문짝 80kg / 폭 600mm+`) 옮기고 설명은 한 문장만. 숫자와 단위, 「이상」 은 `&nbsp;` 로 묶습니다.

### 방식별 규격
**E-27 (권장)** 사진 없는 SubSplit 이라 1~2칸이 표 길이(약 900px) 내내 비고, 폰에서는 dd 칸이 160px 로 좁아 「…/ 문 / 폭 600mm…」, 「8~11mm」 한 줄 외톨이, 「/ 댐핑 닫힐 때」 처럼 「/」 로 시작하는 줄이 반복됩니다.
- 근거: pc/-enterprise-15~16, mo/-enterprise-23~25
- 원인: C-04, `app/(site)/sub-g.css:115`(dt | dd 1:1 고정, 폰도 동일), `page.tsx:105` 규격을 「 / 」 로 이어 붙임
- 고침: PC 는 표를 `grid-column: 2 / 5`(dt 2칸 / dd 3~4칸)로 넓힙니다. 폰(≤900px)은 `.sg-box dl div { grid-template-columns: 1fr; row-gap: 6px }` 로 dt 위 / dd 아래. 규격은 문자열 대신 줄 목록(`<ul>`)으로 내려 「/」 줄머리를 없앱니다.

### 문의부터 첫 납품까지, 다섯 단계
**E-04 (필수) 폰에서 사진이 구간 전체를 덮어 제목과 단계 목록이 안 보임**
- 문제: 390px 에서 사진이 화면 끝에서 끝까지(격자 밖 0~390), 높이 약 1,500px 로 커지고, 구간 제목 「문의부터 첫 납품까지, 다섯 단계」 와 01~05 단계 글이 그 아래 깔려 보이지 않습니다. 「파트너 문의」 버튼만 사진 위에 떠 있습니다.
- 근거: mo/-enterprise-25, mo/-enterprise-26 (규격 표 바로 다음이 사진, 그다음 「이런 현장에 들어갑니다」)
- 원인: `app/(site)/enterprise-1123.css:209` 폰에서 `.es-ph { position: static }` 로 바꾸는데, `enterprise-1123.css:31` `.es-ph img { position: absolute; inset: 0 }` 는 그대로라 이미지가 가장 가까운 위치 기준인 `.sg-sec`(`app/(site)/sub-g.css:67` `position: relative`) 전체를 채움. 「AI 연출 이미지」 배지도 같은 이유로 구간 오른쪽 아래로 감.
- 고침: 209행을 `.es-ph { position: relative; top: auto; margin-bottom: var(--opk-dimension-x5); }` 로 (sticky 만 끄고 relative 유지). PC 는 영향 없음.

**E-05 (필수) 「파트너 문의」 검정 버튼 글자가 회색**
- 문제: 검정 바탕 버튼의 글자가 13px 용 회색(fg-neutral-faint)으로 칠해져 대비가 낮습니다(눈대중 약 3:1 미만). 다른 곳의 같은 버튼(연락처 아래)은 흰 글자.
- 근거: pc/-enterprise-18 (맨 위), mo/-enterprise-26
- 원인: `app/(site)/enterprise-1123.css:44` `.es-go span { font-size: caption; color: faint }` 가 버튼 안 `span.btn2-t`, `span.btn2-a` 까지 잡음(`components/r/Btn.tsx` 구조)
- 고침: `.es-go > span { … }` 로 자식 하나만 잡거나, 옆 안내 글에 `className="es-go-note"` 를 줘서 그것만 칠합니다.

**E-28 (권장)** PC: 단계 목록 선과 번호가 x=730(+gp)에서 시작해 3칸 격자선(713)과 17px 어긋나고, 버튼 옆 안내 「작성 약 3분 / 회신…」 이 997 선 위를 지납니다. 사진(1~2칸)은 격자에 꼭 맞아 좋습니다.
- 근거: pc/-enterprise-17~18
- 원인: `app/(site)/enterprise-1123.css:32` `.es-r { padding-left: var(--gp) }` → 34행 li 아래 선도 들어감
- 고침: `.es-r { padding-left: 0 }` + `.es-list > li { padding-left: var(--gp) }` 로 선은 격자선부터, 글은 +gp. 안내 글은 버튼 아래 줄로(`flex-direction: column; align-items: flex-start`).

### 이런 현장에 들어갑니다
**E-29 (권장)** 5장 → 둘째 줄 1장(C-05). 설명이 「…. 주로 쓰는 시스템: …」 로 한 문단에 이어져 라벨처럼 안 읽힙니다.
- 근거: pc/-enterprise-18~19, mo/-enterprise-27~28
- 원인: `app/(site)/enterprise/page.tsx:113`
- 고침: 「주로 쓰는 시스템」 을 카드 아래 작은 줄(12px 라벨 + 값)로 나눕니다.

### 샘플과 견적, 자료 요청을 파트너 문의 하나로 (연락처)
**E-30 (권장)** 두 버튼 폭이 달라(208 / 177px) 오른쪽 끝이 들쭉날쭉하고, 「자료실」 버튼이 x=948~1125 로 997 격자선 위에 걸칩니다. 폰에서는 위아래로 쌓이며 폭이 달라 더 눈에 띕니다. 연락처 표 아래와 끝 띠 사이 약 150px(폰) 빈 공간.
- 근거: pc/-enterprise-19~20, mo/-enterprise-29
- 원인: `app/(site)/enterprise-1123.css:6` `.ent-acts { display: flex; gap: x2_5 }` + C-03
- 고침: PC 는 `.ent-acts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }` 로 3칸 / 4칸에 한 버튼씩(각 `padding-left: var(--gp)`), 폰은 `grid-template-columns: 1fr; width: min(100%, 300px)` 로 같은 폭.

### 같은 규격으로, 함께 만듭니다 (끝 띠)
**E-31 (권장)** 첫 사진(SubHero)은 화면 양 끝까지인데 끝 띠는 왼쪽 0 ~ 4칸 끝(1280)이라 오른쪽 145px 가 흰 채로 남아, 푸터 검정과 이어질 때 오른쪽 위에 흰 모서리가 생깁니다. 띠 안 「자료실」 버튼도 997 선 위에 걸칩니다.
- 근거: pc/-enterprise-20~21
- 원인: `app/(site)/sub-g.css:155` `.sg-band-pane { right: var(--gm) }` (주석상 의도된 모양)
- 고침: 의도를 유지한다면 푸터와 만나는 쪽 흰 모서리가 어색하지 않게 띠 아래 여백을 두거나, 첫 사진과 짝을 맞춰 `right: 0`. 디자이너 확인 필요. 버튼은 E-30 과 같이 2칸 격자로.

---

## 잘 된 점
- 폰에서 가로 스크롤, 화면 밖 넘침은 한 장도 없었습니다. 2칸 격자(20 / 195 / 370)도 대부분 지켜집니다.
- AI 로 만든 사진(파트너 카드 5장, 다섯 단계 사진)에 「AI 연출 이미지」 배지가 빠짐없이 붙어 있고, 배지 바탕이 진해져 밝은 사진 위에서도 읽힙니다.
- 직각, 1px 선, 잉크 + 초록 두 색 원칙이 페이지 전체에서 일관됩니다. 그림자, 둥근 모서리 없음.
- 문구는 B2B 하십시오체로 고르게 맞춰져 있고, 본문 화면 문구에서 가운뎃점은 찾지 못했습니다(헤더와 푸터만, C-07).
- 정보 줄(SubBox)의 dt | dd 가 격자 3칸 / 4칸에 정확히 맞고, 열고 닫는 +/− 와 44px 누르는 높이가 지켜집니다.
- 「공간마다 쓰는 OPK 시스템」, 「문 8가지」 카드 4×2 는 격자, 사진 비율(4:5), 글 단계가 모두 맞아 이 페이지의 기준 모양으로 삼을 만합니다.
- 다섯 단계 PC 화면의 사진(1~2칸 꽉)과 단계 목록 구성, 걸리는 때 / 받는 것 두 줄 정리는 읽기 좋습니다.
