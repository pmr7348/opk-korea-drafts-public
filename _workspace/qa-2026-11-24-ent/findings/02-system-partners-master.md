# /enterprise/system · partners · master 시각 디테일 검수 (2026-11-24, before)

- 대상: PC 1440×900 `before/pc/-enterprise-{system 01~14, partners 01~10, master 01~14}.jpg`, 폰 390×844 `before/mo/-enterprise-{system 01~24, partners 01~18, master 01~18}.jpg` (98장 모두 열어 봄)
- 기준: 4칸 격자(.g4, --gm / --gp), 직각, 1px 선, 글 단계 토큰, 두 칸 버튼 [글 | →], 구간 머리(제목 1~2칸 / 설명 3칸 / 버튼 4칸), 화면 문구 「 / 」, AI 사진 「AI 연출 이미지」, 하십시오체
- 측정값(PC 1440): 격자선 x = 144 / 428 / 713 / 997 / 1280, 칸 안쪽 시작(+gp) ≈ 161 / 446 / 730 / 1014. 폰 390: 격자선 x = 20 / 195 / 370
- 이미 알려진 공통 문제(헤더, 푸터 가운뎃점 / method-1123.css:487·488 의 6px 들여쓰기 / 01-enterprise.md 의 C-01 시작선 두 가지)는 다시 적지 않았습니다.

## 판정 요약

| 페이지 | 필수 | 권장 |
|---|---|---|
| /enterprise/system | **4** | 12 |
| /enterprise/partners | **3** | 8 |
| /enterprise/master | **5** | 7 |
| 합계 | **12** | 27 |

필수 목록

| # | 페이지 / 구간 | 한 줄 |
|---|---|---|
| S-02 | system / 고정 탭 줄 | 흰 띠가 격자 안쪽에만 깔림 + 위 56px(폰 20px) 틈으로 뒤 내용 비침 + 글이 띠 아래로 치우침 + 시작선 168px(격자 144 / 161 아님) + 마지막 탭 뒤 텅 빔 |
| S-03 | system / 고정 탭 줄 (폰) | 지금 보는 탭(04~09)이 화면 밖에 있어 어느 구간인지 안 보임 |
| S-04 | system / 2단 구간 전부 | fr 비율 나눔이라 오른쪽 단 시작이 797 / 617 / 700 / 723 / 961 등 격자선 밖 |
| S-06 | system / 부품 목록, 교체 부품 목록 (폰) | 오른쪽 이름표가 넓어 설명 칸이 90~140px 로 좁아짐, 이름표가 설명에 붙고 화면 끝(370)에 딱 붙음 |
| P-01 | partners / 파트너 유형, 다섯 단계 | 5칸 카드가 4칸 격자 위에서 371 / 599 / 826 / 1054 로 어긋남 |
| P-05 | partners / 파트너가 받는 자료 | 사진 위 글(특히 폰 「교육」 170px 칸 4줄)과 초록 번호 02 / 03 / 05 가 사진에 묻혀 안 읽힘 |
| P-07 | partners / 상담 고객 흐름, 함께하는 기준 | 오른쪽 단이 x=708 에서 시작 → 격자선 713 을 5px 넘어 아이콘 상자가 선에 걸침 |
| M-01 | master / 페이지 전체 | 바깥 여백이 --gm(144) 이 아니라 5vw(72px) / 폰 24px → 모든 구간이 격자 밖, 왼쪽 아래 고정 「↑」 버튼이 내용 위에 얹힘 |
| M-04 | master / 주문 받기, 배정 규칙 | 떠 있는 유리 카드가 폰 화면 금액을 가려 「85,000원」이 「5,000원」「35,000원」「00원」으로 읽힘 |
| M-05 | master / 앱 화면 목업 전부 | 폰 「다이내믹 아일랜드」가 직각 검은 막대라 앱 화면 머리글을 덮음(「실측 · 6단…」 잘림) |
| M-06 | master / 주문 받기 고정 화면 (폰) | 단계 설명 마지막 줄이 고정 「↑」 버튼 밑에 깔려 잘림 |
| M-08 | master / 주문 하나가 지나는 길 (폰) | 길 위 흰 네모 표시가 「교육은 매월 첫째 주, 1일 과정」 글 위에 겹침 |

---

## /enterprise/system

### S-01 (권장) 머리 숫자 줄 4번째 칸이 비어 있음
- 문제: 「방식 8가지 / 조합 11가지 / 샘플 박스 3종」 3개만 있어 4칸 줄의 마지막 칸이 빈 상자로 남습니다.
- 근거: pc/-enterprise-system-01, mo/-enterprise-system-01~02
- 원인: `app/(site)/enterprise/system/page.tsx:24` meta 3개
- 고침: 4번째 값을 넣거나(예: 「교체 부품 공급 / 단종 뒤 7년」) 3개일 때 `grid-template-columns: repeat(3, 1fr)` 로 바꾸지 말고 마지막 칸에 「규격표 / 도면 요청」 두 칸 버튼을 둡니다.

### S-02 (필수) 따라오는 탭 줄 — 비침, 글 치우침, 시작선, 오른쪽 빈 공간 (사용자 지적 사례)
- 문제
  1. **양옆 비침**: 흰 바탕이 격자 안쪽(144~1280, 폰 20~370)에만 깔려, 양옆 바깥 여백으로 뒤 구간 바탕(회색)과 문 그림, 사진이 그대로 보입니다.
  2. **위 비침**: 헤더가 스크롤 중 사라지는데(`.gh.hide`) 탭 줄은 여전히 헤더 높이(96px, 폰 60px) 아래에 붙어 있어, 화면 맨 위 0~56px(폰 0~20px)로 뒤 내용이 반쯤 잘린 채 비칩니다(예: 「줄을 누르면 그 조합의」, 「대피 …」 글이 띠 위에서 반토막).
  3. **글 치우침**: 띠로 보이는 면적은 y 56~146(90px)인데 글은 y 121 → 위 65px / 아래 25px 로 아래로 쏠립니다.
  4. **시작선**: 「01」이 x=168(폰 44)에서 시작 → 격자선(144)도 칸 안쪽(161)도 아닙니다.
  5. **오른쪽 빈 공간**: 마지막 「09 샘플」이 x≈1192 에서 끝나고 1280 까지 텅 빕니다.
  6. (덧) 샘플 구간이 끝난 뒤 푸터 전 빈 흰 띠 위에서도 탭 줄이 남아 있습니다.
- 근거: pc/-enterprise-system-02~14 전부(특히 03, 05, 06, 10, 14), mo/-enterprise-system-02~23(특히 03, 08, 10, 23)
- 원인
  - `app/(site)/enterprise-1123.css:253` `.sy-nav { overflow-x: clip; max-width: calc(100% - var(--gm)*2) }` → `app/(site)/ent-port-1123.css:1238·1239` 의 `::before / ::after { left:-100vw; right:-100vw }` 풀폭 바탕이 격자 폭으로 잘림
  - `ent-port-1123.css:1237` `top: var(--hh, 84px)` 고정 — 헤더가 숨어도(`app/(site)/g.css:49`) 내려오지 않음. 대신 `::before`(1238)가 위로 40px 만 흰 바탕을 깔아 「띠 + 틈」이 생김
  - 글 치우침 = 띠(::before 40px + nav 50px) 중 아래 50px 안에서만 가운데 정렬
  - 시작선 = `app/(site)/visual-1124.css:158` `padding-left: var(--opk-dimension-x6)`(24px)
  - 오른쪽 빈 공간 = `ent-port-1123.css:1240·1242` `justify-content: flex-start; li { flex: none }`
- 고침
  ```css
  /* 1·2·3 — 풀폭 바탕은 그림자로(가로 스크롤을 만들지 않음), 위 틈 없애고, 헤더가 숨으면 맨 위로 */
  html body .sub.sy-page > .sy-nav { overflow: visible; }                       /* enterprise-1123.css:253 의 clip 제거, 넘침은 ol 이 맡음 */
  html body .sy-page .sy-nav::before { content: none; }                          /* 1238 삭제 */
  html body .sy-page .sy-nav::after  { content: none; }                          /* 1239 삭제 */
  html body .sy-page .sy-nav {
    top: var(--hh); transition: top .3s;
    background: var(--opk-color-bg-layer);
    box-shadow: 0 0 0 100vmax var(--opk-color-bg-layer), 0 1px 0 100vmax var(--opk-color-stroke-neutral-weak);
    clip-path: inset(0 -100vmax -1px);                                             /* 위아래로는 번지지 않게 */
  }
  html:has(.gh.hide) .sy-page .sy-nav { top: 0; }                                 /* 헤더 숨김 = 탭 줄 맨 위 */
  html body .sy-page .sy-nav a { height: 56px !important; padding: 0 !important; align-items: center; } /* 글 가운데 */
  /* 4 — 시작선: 칸 안쪽(--gp) */
  html body .sy-page .sy-nav ol { padding-inline: var(--gp) !important; }        /* visual-1124.css:158 교체 */
  /* 5 — PC 에서는 탭을 4칸 폭에 고르게 */
  @media (min-width: 1200px) { html body .sy-page .sy-nav ol { justify-content: space-between; } html body .sy-page .sy-nav a { margin-right: 0; } }
  ```
  6 은 마지막 구간(#sample) 뒤에 탭 줄을 끝내도록 `.sy-nav` 를 구간들과 같은 감싸개 안에 넣으면(sticky 범위가 감싸개 끝에서 멈춤) 해결됩니다(`page.tsx:26~39`).

### S-03 (필수) 폰 — 지금 보는 탭이 화면 밖
- 문제: 폰 탭 줄은 「01~04 치」까지만 보이고, 04 이후 구간(치수 계산 → 샘플)에 있을 때 밝혀진 탭이 화면 밖에 있어 줄 안에 표시가 하나도 없습니다(현재 위치 안내 기능을 잃음).
- 근거: mo/-enterprise-system-09(04 가 오른쪽 끝에서 「치」로 잘림), mo/-enterprise-system-10~22(밝혀진 탭 안 보임)
- 원인: `components/c/SystemPlus.tsx:48~55` `on` 이 바뀌어도 탭 줄을 굴리지 않음
- 고침: `on` 이 바뀔 때 밝혀진 링크를 가운데로 굴립니다.
  ```tsx
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => { const a = ref.current?.querySelector<HTMLElement>("a.on"); if (a && ref.current) ref.current.scrollTo({ left: a.offsetLeft - ref.current.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" }); }, [on]);
  ```
  (`scrollIntoView` 는 페이지 세로 스크롤까지 움직이므로 쓰지 않습니다.)

### S-04 (필수) 2단 구간들의 오른쪽 단이 격자선 밖에서 시작
- 문제: 2단 나눔을 fr 비율 + 간격으로 잡아 시작선이 격자와 무관한 값이 됩니다. PC 측정값:
  | 구간 | 왼쪽 단 끝 / 오른쪽 단 시작 | 격자 기대값 |
  |---|---|---|
  | 부품 구성(.sy-parts) | 그림 ~713 / 목록 797 | 713 또는 730 |
  | 조합 표(.sy-combo) | 표 941 / 미리보기 961 | 997 |
  | 치수 계산(.sy-calc) | 입력 617 / 결과 617 (2칸 한가운데) | 713 |
  | 설치 조건 머리(.sy-ins-top) | 사진 797 | 713 |
  | 하드웨어(.sy-hw) | 702 / 723 | 713 |
  | 유지 / 교체(.sy-care) | 사진 628 / 글 700 | 713 / 730 |
- 근거: pc/-enterprise-system-02, 05, 07, 08, 11, 12
- 원인: `app/(site)/ent-port-1123.css:794`(6fr 5fr + gap 5vw), `:839`(1fr 320px), `:878 / 1259`(5fr 7fr), `:914 / 1299`(6fr 5fr), `:962`(1fr 1fr + gap), `:978`(5fr 6fr + gap)
- 고침: 4칸 격자에 맞춘 공통 2단 규칙으로 바꿉니다(간격 = 0, 칸 안 여백은 --gp).
  ```css
  html body .sy-page :is(.sy-parts, .sy-calc, .sy-ins-top, .sy-hw, .sy-care) { grid-template-columns: repeat(4, minmax(0, 1fr)); column-gap: 0; }
  .sy-parts > :first-child, .sy-calc-in, .sy-ins-top > :first-child, .sy-care figure { grid-column: 1 / 3; }
  .sy-parts > :last-child, .sy-calc-out, .sy-ins-ph, .sy-care > div { grid-column: 3 / 5; padding-left: var(--gp); }
  .sy-hw > li { grid-column: span 2; }
  .sy-combo { grid-template-columns: repeat(4, minmax(0, 1fr)); column-gap: 0; } .sy-ct-wrap { grid-column: 1 / 4; } .sy-combo > aside { grid-column: 4; margin-left: var(--gp); }
  ```

### S-05 (권장) 부품 목록 — 고른 줄만 10px 오른쪽으로 밀림
- 문제: 고른(.on) 줄은 번호, 글이 x=811 / 865, 나머지는 801 / 855 → 자동으로 부품이 바뀔 때마다 글이 좌우로 흔들립니다. 폰도 34 / 88 vs 24 / 78.
- 근거: pc/-enterprise-system-02, mo/-enterprise-system-03
- 원인: `ent-port-1123.css:808`(padding-left 4px) vs `:809`(.on padding-left 14px)
- 고침: 두 상태 모두 `padding-left: var(--gp)` 로 같게, 고른 표시는 바탕색과 `box-shadow: inset 2px 0 0 var(--opk-color-fg-neutral)` 로만.

### S-06 (필수) 폰 — 목록 오른쪽 이름표가 설명 칸을 눌러 좁힘
- 문제: `40px 1fr auto` 3단을 폰에서도 그대로 써서 긴 이름표(「양방향 댐핑 / 연동 (방식별)」 146px, 「교체 주기 약 10년 (하루 20회 사용)」 182px)가 설명 칸을 90~140px 로 줄입니다. 「롤러는 문 전체를 / 바꾸지 않고 따로 / 교체합니다.」 3줄, 「레일과 롤러, 댐핑 / 장치, 연동 장치가 / 문의 움직임을 / 만듭니다.」 4줄. 이름표가 설명 글과 맞닿고 오른쪽 끝(370)에 여백 없이 붙습니다. PC 교체 부품 목록도 이름표가 1280 에 딱 붙음.
- 근거: mo/-enterprise-system-03, mo/-enterprise-system-20, pc/-enterprise-system-12
- 원인: `ent-port-1123.css:808`(.sy-parts-list li), `:982`(.sy-care-list li) — 폰 규칙 없음(`:1014~1020` 에 빠짐)
- 고침:
  ```css
  @media (max-width: 900px) {
    :is(.sy-parts-list, .sy-care-list) li { grid-template-columns: 32px 1fr; row-gap: 8px; }
    :is(.sy-parts-list, .sy-care-list) li > i { grid-column: 2; justify-self: start; }
  }
  .sy-care-list li { padding-right: var(--gp) !important; }  /* PC 오른쪽 끝 여백 */
  ```

### S-07 (권장) 부품 선택지 — 5장 유리 줄, 손잡이 아래 큰 빈 공간
- 문제: 유리 5장이 168~1257 을 5등분해 격자와 무관(271 / 492 / 713 …). 손잡이 블록(3장)은 오른쪽 2칸에 있는데 왼쪽 마감 블록보다 짧아 아래로 약 290px 빈 공간이 남습니다.
- 근거: pc/-enterprise-system-03, pc/-enterprise-system-04
- 원인: `ent-port-1123.css:1050` `.sy-opt2` 2단 + 블록 높이 차, 유리 목록 5열(`.sy-glass`)
- 고침: 유리는 4열 + 5번째를 다음 줄 대신 「샘플 박스로 실물 확인」 안내 칸으로 바꾸거나, 5장 그대로면 격자 밖 띠로 빼서 가로 넘김. 손잡이 블록은 `align-self: start` 로 두고 남는 칸에 「유리 비침 단계 설명」 같은 보조 정보를 넣거나 `.sy-opt2` 를 "glass glass / frame frame / handle handle" 1단으로.

### S-08 (권장) 조합 표 — 칸이 좁아 한 칸 안 5줄 줄바꿈, 폰은 3열만 보임
- 문제: 「문짝 하중」 칸 약 90px 에 「고스트 60kg 이하, 포켓 80kg 이하」가 5줄, 「쓰는 방식」 「레일 폭」도 3~4줄. 폰은 코드 / 그림 / 쓰는 방식만 보이고 「쓰는 방식」이 단어마다 줄바꿈(「엇갈림 / 도어 / (퍼펙트 / 슬라이딩)」).
- 근거: pc/-enterprise-system-05~06, mo/-enterprise-system-06~07
- 원인: 표(941px)에 7열 + 오른쪽 미리보기 320px(`ent-port-1123.css:839`)
- 고침: PC 는 S-04 처럼 표 3칸 / 미리보기 1칸으로 넓히고 「위에서 본 모습」 칸을 120px 로 줄입니다. 폰은 `.sy-ct` 에 `min-width: 720px` 를 주고 「쓰는 방식」 칸 `min-width: 140px` 로 단어 단위 줄바꿈을 막습니다.

### S-09 (권장) 조합 표 안내 문구 — 가운뎃점, 해요체, 위치
- 문제: 폰 안내 「표를 옆으로 밀면 하중 · 폭 · 높이가 나와요 →」 — 가운뎃점(copy-lint AI-01 오류) + B2B 페이지인데 해요체. 위치도 표 아래가 아니라 검정 미리보기 카드 아래(표와 한 화면 떨어짐)에 나옵니다.
- 근거: mo/-enterprise-system-08
- 원인: `app/(site)/visual-1124.css:76` `.sy-combo::after { content: … }` (`.sy-combo` 전체 끝에 붙음)
- 고침: 「표를 옆으로 밀면 하중 / 폭 / 높이를 볼 수 있습니다 →」 로 바꾸고, `::after` 를 `.sy-ct-wrap` 다음(표 바로 아래)으로 옮깁니다(`.sy-ct-wrap + *` 앞 또는 마크업에 `<p className="sy-ct-hint">`, 파트너 페이지 `pp-cmp-hint` 와 같은 방식).

### S-10 (권장) 치수 계산기 — 왼쪽 아래 빈 공간, 버튼 모양
- 문제: 입력 단이 짧아 왼쪽 y 500~900 이 비고, 결과 단만 길게 이어집니다. 「이 치수로 규격 검토 요청 →」 은 한 칸 검정 버튼(두 칸 버튼 규칙과 다름). 폰 범례 「문짝 / 열렸을 때 문짝 자리 / 상부 레일」 이 두 줄로 어색하게 끊깁니다.
- 근거: pc/-enterprise-system-07, mo/-enterprise-system-09~10
- 원인: `ent-port-1123.css:1259`(5fr 7fr, 결과 단이 훨씬 김), `:913`(.sy-calc-cta), `visual-1124.css:78`(.sy-legend > * nowrap)
- 고침: 입력 단 `position: sticky; top: calc(var(--hh) + 72px); align-self: start` 로 결과를 따라 내려오게 하고, 버튼은 `.btn2`(두 칸)로 교체. 폰 범례는 `flex-direction: column; align-items: flex-start`.

### S-11 (권장) 설치 조건 — 머리 위 빈 공간, 도식 글 10px
- 문제: 사진(285~573)에 맞춰 제목을 아래로 붙이다 보니 구간 위가 약 200px 비어 있습니다(y 165~370). 「04 마감 순서」 도식 글(「천장 안」 「도배 / 도장」 등)이 약 10px.
- 근거: pc/-enterprise-system-08, mo/-enterprise-system-12
- 원인: `ent-port-1123.css:914` `align-items: end`, `:934` `.sy-ins-art .t { font: 600 10px }`
- 고침: `align-items: start`(사진은 오른쪽 2칸에 두고 제목과 위를 맞춤), 도식 글은 `font-size: 12px`(SVG viewBox 비율 감안해 실제 12px 이상 나오게 13~14 로).

### S-12 (권장) 대표 시스템 규격 — 머리 모양이 혼자 다름, 3장 카드 격자 밖, AI 표시 없음
- 문제: 이 구간만 `SubSecHead`(제목 1~2칸 / 설명 3칸, 영문 작은 제목 없음)라 앞뒤 구간(영문 작은 제목 + 제목 + 설명 세로 쌓기)과 머리 모양이 다릅니다. 카드 3장이 144~504 / 533~892 / 921~1280 으로 격자선(428 / 713 / 997)과 안 맞습니다. AI 사진 3장에 표시 배지가 없습니다(alt 에만 「연출 이미지」).
- 근거: pc/-enterprise-system-09, mo/-enterprise-system-13~15
- 원인: `app/(site)/enterprise/system/page.tsx:33`, `ent-port-1123.css:427` `.esp-cards { repeat(3, 1fr); gap: 2vw }`, `components/c/EntSpecs.tsx:12·31·49`
- 고침: 머리를 다른 구간과 같은 `Head`(pp-head)로 통일(또는 반대로 페이지 전체를 sg 머리로 — 한쪽으로). 카드는 `grid-template-columns: repeat(4, 1fr); column-gap: 0` 에서 3장 + 4번째 칸에 「규격표 / 도면 요청」 안내 칸, 또는 3장을 2칸 / 1칸 / 1칸으로. 사진마다 `<figcaption className="sg-note">AI 연출 이미지</figcaption>`.

### S-13 (권장) 라인별 시리즈 — 칩 시작선, 카탈로그 버튼
- 문제: 칩 줄이 x=368 에서 시작(격자 428 / 446 아님). 「카탈로그 PDF (…) ↗」 검정 버튼 폭이 글 길이에 따라 151~241px 로 제각각, 두 칸 버튼 아님.
- 근거: pc/-enterprise-system-10, mo/-enterprise-system-16~17
- 원인: `ent-port-1123.css:953` `.sy-series li { grid-template-columns: 200px 1fr auto }`
- 고침: `grid-template-columns: repeat(4, 1fr)` 에서 이름 1칸 / 칩 2칸 / 버튼 4칸(오른쪽 끝), 버튼은 `.btn2` + `min-width: 208px`.

### S-14 (권장) 하드웨어 공급 조건 줄 — 5칸, 외톨이 줄
- 문제: 공급 조건 5칸(144 / 371 / 599 / 826 / 1054)이 4칸 격자와 어긋나고 「재고품 3영업일, 맞춤품 / 4주」, 「부품 코드별 1박스 (포장 / 단위)」 처럼 한 단어만 다음 줄로 떨어집니다. 폰 2열은 마지막 「도면 검토」 혼자 남아 오른쪽 칸이 빕니다.
- 근거: pc/-enterprise-system-11, mo/-enterprise-system-19
- 원인: `ent-port-1123.css:199·201·204`(.sy-supply 5 / 3 / 2 열)
- 고침: 4개로 줄이거나(「문의 회신」은 파트너 페이지에 있으니 뺌) 4칸 + 1줄 더. 값 글은 `text-wrap: balance`. 폰은 1열 목록(라벨 왼쪽 / 값 오른쪽).

### S-15 (권장) 사진 표시 — 「연출 이미지」 / 위치
- 문제: 설치 조건, 유지 / 교체, 샘플 박스 사진의 배지가 「연출 이미지」(왼쪽 위). DS 규칙은 AI 사진 = 「AI 연출 이미지」(오른쪽 아래). 같은 사이트 다른 페이지(파트너 유형 카드)는 「AI 연출 이미지」 오른쪽 아래라 섞여 보입니다.
- 근거: pc/-enterprise-system-08, 12, 13, mo/-enterprise-system-10, 19, 21~22
- 원인: `components/c/SystemPlus.tsx:835 · 976 · 1010` `<span className="pp-note">연출 이미지</span>`, 위치 `ent-port-1123.css:96 / 144` 덮어쓰기
- 고침: 세 곳 모두 「AI 연출 이미지」, 위치는 DS(`app/(ds)/ds/brand/imagery/page.tsx:68`)대로 오른쪽 아래.

### S-16 (권장) 샘플 박스 — 버튼, 여백
- 문제: 폰 「첫 박스 무료, 두 번째 박스부터 실비」 글 바로 밑(약 10px)에 초록 버튼이 붙습니다. 「샘플 박스 신청 →」 은 한 칸 버튼. PC 카드 아래(y 690~800)와 구간 끝 ~ 푸터 사이(y 310~415)가 이중으로 빕니다.
- 근거: mo/-enterprise-system-22, pc/-enterprise-system-13~14
- 원인: `ent-port-1123.css:1002` `.sy-sample-how .pp-btn { margin-top: auto }`(폰에서 auto = 0), 구간 아래 여백 + 마지막 구간 뒤 여백 중복
- 고침: `.sy-sample-fee { margin-bottom: var(--opk-dimension-x6) }`(24px, `margin-top: auto` 는 PC 아래 붙임용으로 그대로), 버튼은 `.btn2`. 마지막 구간 `padding-bottom` 을 푸터 위 여백과 합쳐 한 번만.

---

## /enterprise/partners

### P-01 (필수) 5칸 카드 / 5단계가 4칸 격자 위에서 어긋남
- 문제: 「다섯 가지 파트너 유형」 카드와 「다섯 단계」가 1136px 를 5등분 → 경계 371 / 599 / 826 / 1054 가 격자선(428 / 713 / 997)을 가로지릅니다. 01-enterprise.md 의 E-01 과 같은 종류. 「05 납품 / 시공 교육」 글은 오른쪽 격자선(1280)까지 붙습니다(「맞춰」 끝 x≈1275).
- 근거: pc/-enterprise-partners-02, pc/-enterprise-partners-09
- 원인: `ent-port-1123.css:470` `.pp-types { repeat(5, 1fr) }`, `:586` `.pp-steps { repeat(5, 1fr) }`
- 고침: E-01 과 같은 방식으로 통일 — (가) 4칸 + 가로 넘김(5번째는 옆으로 밀어 봄), 또는 (나) 격자 밖 띠로 빼서 5칸이 바깥 여백까지 쓰도록. 단계는 세로 4칸 격자에 「01~04」 + 「05」를 아래 줄 전체 폭 띠로 두는 방법도 있습니다. 칸 안 글은 `padding-right: var(--gp)`.

### P-02 (권장) 유형 카드 안 링크 들여쓰기, 링크 모양
- 문제: 「문 브랜드 문의 →」 링크가 카드 글(x=161, 폰 20)보다 약 24px 안쪽(185, 폰 44)에서 시작합니다. 같은 페이지 다른 CTA 는 두 칸 버튼인데 여기만 굵은 글 링크.
- 근거: pc/-enterprise-partners-02, mo/-enterprise-partners-02~05
- 원인: `ent-port-1123.css:64 / 123` `.pp-types .pp-type-cta` 덮어쓰기(들여쓰기 출처는 개발자도구로 한 번 더 확인 필요 — 같은 파일 `:690` 의 원래 버튼 padding `0 18px 0 20px` 이 남아 있는지)
- 고침: `html body .pp-types .pp-type-cta { padding-left: 0 !important; margin-left: 0 !important; }`. 링크로 둘지 두 칸 버튼으로 둘지 엔터프라이즈 카드 규칙과 맞춥니다.

### P-03 (권장) 「다섯 가지 파트너 유형」 머리 — 영문 작은 제목 없음, 폰 위 빈 공간
- 문제: 다른 구간은 「TERMS AT A GLANCE」 같은 영문 작은 제목이 있는데 여기만 없습니다. 폰은 머리 숫자 줄과 제목 사이가 약 220px 비어 있습니다.
- 근거: pc/-enterprise-partners-02, mo/-enterprise-partners-02
- 원인: `components/c/PartnerPlus.tsx` 유형 구간이 `SubSecHead` 사용(다른 구간은 `Head`)
- 고침: 「PARTNER TYPES」 작은 제목 추가(머리 체계 하나로), 폰 구간 위 여백을 다른 구간과 같은 `--sec-y` 로.

### P-04 (권장) 유형별 조건 비교 표 — 칸 폭 들쭉날쭉, 머리 모서리
- 문제: 칸 폭이 약 200 / 177 / 158 / 158 / 242px 로 달라 같은 글(「시 / 군 단위, 계약일부터 2년」)이 어떤 칸은 1줄, 어떤 칸은 2줄. 왼쪽 위 「항목 / 유형」 대각 머리는 작은 회색 글 두 개가 따로 떠 보입니다. 머리 사진 44px 는 무엇인지 알아보기 어렵습니다.
- 근거: pc/-enterprise-partners-03~04, mo/-enterprise-partners-06
- 원인: `ent-port-1123.css:488` `.pp-cmp` 폭 자동(`table-layout` 지정 없음), `:492`(44px), `.pp-cmp-corner`
- 고침: `.pp-cmp { table-layout: fixed } .pp-cmp tbody th { width: 18% }` 로 유형 5칸을 같은 폭. 모서리는 「항목」 하나만. 사진은 64px 이상이거나 빼고 번호 + 이름만.

### P-05 (필수) 파트너가 받는 자료 — 사진 위 글이 안 읽힘
- 문제: 사진 위 글을 아래쪽 어둡게(40%부터)만 깔아, 사진이 밝거나 복잡한 칸에서 글이 묻힙니다. 특히 폰 「03 교육」은 170px 칸에 4줄 설명이 사람 얼굴 위에 얹혀 읽기 어렵고, 초록 번호 「02」「03」「05」(#a9dc7b, 12px)는 사진 위에서 거의 안 보입니다. PC 「교육」 칸도 설명이 작업복 위로 지나갑니다.
- 근거: pc/-enterprise-partners-04~05, mo/-enterprise-partners-07~08
- 원인: `ent-port-1123.css:517` `linear-gradient(transparent 40%, rgba(12,14,12,.72))`, `:521` 번호 색, 폰 2열 배치(`:513` 폰 규칙)
- 고침: 어둡게 깔기를 `linear-gradient(transparent 20%, rgba(12,14,12,.82))` 로 올리고, 폰에서는 작은 칸(교육, 시공 가이드)을 1열로(`.pp-kit { grid-template-columns: 1fr }`), 사진 칸은 글을 사진 아래 흰 바탕으로 내립니다. 번호는 흰 글 + 초록 밑줄 또는 `background: var(--g); color: #111` 작은 사각.

### P-06 (권장) 사진 표시 섞임 — 같은 페이지에 「AI 연출 이미지」와 「연출 이미지」
- 문제: 유형 카드는 「AI 연출 이미지」(오른쪽 아래), 상담 흐름 / 함께하는 기준 사진은 「연출 이미지」(왼쪽 위), 자료 칸 사진들은 배지 없이 설명 글에만 「사진은 연출 이미지입니다」.
- 근거: pc/-enterprise-partners-02, 04~07, mo/-enterprise-partners-09, 13
- 원인: `components/c/PartnerPlus.tsx:168 · 285 · 562`
- 고침: 모두 「AI 연출 이미지」 배지(오른쪽 아래)로 통일, `:168` 설명의 마지막 문장은 빼도 됩니다.

### P-07 (필수) 상담 고객 흐름, 함께하는 기준 — 오른쪽 단이 격자선 713 을 5px 넘음
- 문제: 오른쪽 단 시작 x=708. 격자선(713) 바로 왼쪽이라 단계 아이콘 상자(708~756)와 안내 상자 「시작 시기와 배정 기준은…」 왼쪽 선이 격자선과 5px 차로 겹쳐 보이고, 「이런 기준으로 함께합니다」 제목과 체크 표시도 선에 걸칩니다. 사진은 144~622 로 2칸 끝(713)에 못 미칩니다. 「필수 / 선택」 이름표는 오른쪽 끝(1280)에 여백 없이 붙습니다.
- 근거: pc/-enterprise-partners-05~08, mo/-enterprise-partners-13~14(이름표)
- 원인: `ent-port-1123.css:537` `.pp-flow-grid`, `:572` `.pp-check` — 둘 다 `5fr 6fr` + `gap: clamp(40px, 6vw, 110px)`; `:580` `.pp-checks li` 오른쪽 padding 0
- 고침: `grid-template-columns: repeat(4, 1fr); column-gap: 0` 에서 사진 1~2칸, 글 3~4칸 + `padding-left: var(--gp)`(→ x=730). `.pp-checks li { padding-right: var(--gp) !important }`.

### P-08 (권장) 세 가지 기준 — 3장 카드, 보조 이름표
- 문제: 카드 3장(144~510 / 530~895 / 915~1280)이 격자선과 안 맞습니다. 「권장 소비자가 기준으로 같은 가격 안내」 옆 작은 이름표가 폰에서 다음 줄로 떨어지며 16px 들여쓰기됩니다.
- 근거: pc/-enterprise-partners-06~07, mo/-enterprise-partners-12
- 원인: `ent-port-1123.css:559`(repeat(3)), `:571`(dd small inline-block + margin-left 8px)
- 고침: 4칸 격자에서 1~3칸 카드 + 4칸 비우지 말고 「계약서에 적는 기준값」 요약 칸, 또는 3장을 격자 밖 띠로. 이름표는 `display: block; margin: 6px 0 0`.

### P-09 (권장) 다섯 단계 — 외톨이 줄
- 문제: 「담당자 연락 (영업일 1일 / 안)」, 05 「발주 확정일부터 출고까지 재고품 3영업일, 맞춤품 4주」 3줄. 폰 단계 설명이 오른쪽 끝(약 368)까지 붙습니다.
- 근거: pc/-enterprise-partners-09, mo/-enterprise-partners-15~16
- 원인: `ent-port-1123.css:594` `dl div { grid-template-columns: 4.6em 1fr }`(값 칸 좁음), 폰 오른쪽 padding 없음
- 고침: P-01 고친 뒤 칸이 넓어지면 대부분 해결. `dd { text-wrap: balance }`, 폰 `.pp-steps li { padding-right: var(--gp) }`.

### P-10 (권장) 「다섯 단계」 버튼만 한 칸 버튼
- 문제: 머리 오른쪽 「파트너 문의 →」 가 검정 한 칸 버튼(138px). 같은 페이지 머리, 유형 구간 버튼은 두 칸 버튼 [글 | →].
- 근거: pc/-enterprise-partners-08, mo/-enterprise-partners-14
- 원인: `components/c/PartnerPlus.tsx` 단계 구간 `pp-btn`
- 고침: `.btn2` 로 교체.

### P-11 (권장) 자주 묻는 질문 — 목록 시작선 598
- 문제: 질문 목록이 x=598 에서 시작(격자 428 / 713 아님).
- 근거: pc/-enterprise-partners-09~10
- 원인: `ent-port-1123.css:149` `.pp-faq-grid { 4fr 7fr; column-gap: 64px }`
- 고침: `grid-template-columns: repeat(4, 1fr); column-gap: 0`, 머리 1칸, 목록 `grid-column: 2 / 5`(→ 428) 또는 `3 / 5`(→ 713). 마스터 FAQ(M-12)와 같은 값으로.

---

## /enterprise/master

### M-01 (필수) 페이지 전체가 4칸 격자 밖
- 문제: 이 페이지만 바깥 여백을 `--mf-x`(PC 5vw = 72px, 폰 24px)로 잡아, 배경 격자선(144 / 428 / 713 / 997 / 1280, 폰 20 / 370)과 내용이 전혀 맞지 않습니다. 첫 화면 글 x=78, 단계 표시 72, 카드 줄 72~1353, 숫자 칸 경계 499 / 926, FAQ 547, 배지 「2027년 상반기 출시 예정…」 과 폰 목업은 1280 을 넘어 1353~1365 까지. 왼쪽 여백이 72px 라 화면 고정 「↑」 버튼(80~124)이 내용 위에 얹힙니다(「→ 교육은 매월…」 띠, 「01 앱 등록」 카드).
- 근거: pc/-enterprise-master-01~03, 06~13 전부, mo/-enterprise-master-01~16(시작선 24 vs 격자 20)
- 원인: `app/(site)/ent-port-1123.css:1715` `.mf-page { --mf-x: max(clamp(24px, 5vw, 96px), …) }`(`:1461` 원래 값을 덮음), `:1568`(.mf-nums 3열), `:1720`(.mf-jsteps), `:1507`(배지 right: --mf-x)
- 고침:
  ```css
  .mf-page { --mf-x: var(--gm); }                                   /* 1715 교체 → PC 144, 폰 20 */
  .mf-white :is(.mf-rules, .mf-join) { grid-template-columns: repeat(4, 1fr); column-gap: 0; }
  .mf-nums ul { grid-template-columns: repeat(4, 1fr); } /* 3개 + 4칸째에 「출시 전 기준」 안내 */
  ```
  사진(전면 배경)은 지금처럼 화면 끝까지 두고, 글, 카드, 버튼, 폰 목업만 격자 안으로 들입니다.

### M-02 (권장) 첫 화면 — 떠 있는 카드가 헤더 밑에 깔림, 글 순서
- 문제: PC 오른쪽 위 「도착했어요」 카드는 헤더 밑에 반쯤 가려지고, 「새 주문 / 시공」 카드는 헤더 아래선(96)에 딱 붙어 잘린 듯 보입니다. 첫 화면 설명 글은 12~13px 회색이라 사진 위에서 약합니다. 폰은 「안내 → 설명 → 관심 등록 버튼 → OPK Master 큰 제목」 순서라 페이지 이름이 버튼 아래 맨 끝에 옵니다.
- 근거: pc/-enterprise-master-01, mo/-enterprise-master-01~02
- 원인: `ent-port-1123.css:1495~1496`(.mf-float inset 0, 카드 위치가 헤더 높이 무시), `:1615`(폰 버튼 위치 bottom: 22vw + 40px)
- 고침: `.mf-float { top: var(--hh) }`(카드가 헤더 아래에서만 놀게), 설명 글 `font-size: var(--opk-text-body)`(16px) + `color: rgba(255,255,255,.82)`. 폰은 큰 제목을 위로 올리거나 버튼을 제목 아래(`bottom: 24px`)로.

### M-03 (권장) AI 사진에 표시 없음
- 문제: 첫 화면 인물, 손에 쥔 폰, 운전석, 마무리 발코니 사진 모두 AI 연출 사진인데 「AI 연출 이미지」 배지가 없습니다(앱 화면에는 「개발 중인 앱 화면 예시」가 있음).
- 근거: pc/-enterprise-master-01, 03, 06, 13, mo/-enterprise-master-01, 06, 16
- 원인: `components/c/MasterFilm.tsx:106 · 234 · 300 · 515` 배지 마크업 없음
- 고침: 각 배경 사진 구간 오른쪽 아래에 `<span className="sg-note">AI 연출 이미지</span>`(고정 버튼과 안 겹치게 `right: var(--gm)`).

### M-04 (필수) 떠 있는 유리 카드가 앱 화면 금액을 가림
- 문제: 「받는 돈 85,000원」 카드가 폰 화면 왼쪽을 덮어 앱 속 큰 금액이 「5,000원」으로, 배정 규칙 구간의 「상세 주소 / 연락처」 카드는 「35,000원」, 폰에서는 「00원」만 보입니다. 금액이 틀리게 읽히는 겹침이라 필수. 「동 · 6.4km」「주문이 왔어요」 첫 글자도 잘립니다.
- 근거: pc/-enterprise-master-02~05, pc/-enterprise-master-09, mo/-enterprise-master-10
- 원인: `components/c/MasterFilm.tsx:177`(카드 x: -34 등 폰 쪽으로 당긴 위치), `ent-port-1123.css:1565` `.mf-rc.a { left: 6%; top: 34% }`
- 고침: 카드가 폰 화면 바깥 테두리까지만 걸치도록 위치 조정(예: `.mf-rc.a { left: auto; right: calc(100% - 26%); top: 18% }` — 폰 머리 영역 위), 또는 카드가 가리는 자리의 앱 화면 값과 같은 내용이면 카드를 금액 아래쪽 빈 영역(방문 날짜 목록 옆)으로 옮깁니다. 핵심: 금액 줄(앱 화면 y 22~35%)은 비워 둡니다.

### M-05 (필수) 폰 목업 「아일랜드」가 앱 머리글을 덮음
- 문제: 앱 화면 캡처에는 상태 표시줄이 없는데, 그 위에 직각 검은 막대(30% × 3.6%)를 얹어 머리글을 가립니다. 「실측 · 6단[■]」, 「새 주문 [■] 14분 32초」, 「가입 · 5단[■]」처럼 글이 잘린 검은 칸으로 보여 가린 정보처럼 읽힙니다.
- 근거: pc/-enterprise-master-06~09, 11, 13, mo/-enterprise-master-06~07, 10, 12~14, 16
- 원인: `app/(site)/ent-port-1123.css:1486` `.mf-dev-island { top: 3.4%; border-radius: 0; background: #050505 }`(직각 규칙에 맞춰 모서리 0 으로 바뀌며 더 「가림 막대」처럼 보임), `components/c/MasterFilm.tsx:75`
- 고침: 아일랜드를 지우거나(`.mf-dev-island { display: none }`), 남기려면 화면 위에 상태 표시줄 높이만큼 여백을 주고 그 안에 둡니다: `.mf-dev-scr { padding-top: 6% } .mf-dev-scr img { height: 94% }`.

### M-06 (필수) 폰 — 고정 단계 화면 설명이 「↑」 버튼 밑에 깔림
- 문제: 「주문 받기」 단계 설명 둘째 줄 「…다른 날짜를 제안할 수 있습」 끝이 고정 「↑」 버튼(330~374) 밑으로 들어가 잘립니다. 이 화면은 스크롤 중 고정(pin)되어 있어 계속 가려진 채입니다. 왼쪽은 개발 표시 「N」과도 겹칩니다.
- 근거: mo/-enterprise-master-03~04
- 원인: `ent-port-1123.css:1702` 폰 `.mf-step-text { bottom: 40px; left: var(--mf-x) }`, 오른쪽 끝 `:1619` right: --mf-x
- 고침: `@media (max-width: 900px) { .mf-step-text { bottom: calc(40px + 56px); } }`(고정 버튼 높이 + 여백) 또는 `right: calc(var(--gm) + 52px)`.

### M-07 (권장) 주문 하나가 지나는 길 — 같은 제목 두 번, 흐려진 제목 겹침
- 문제: 「새 주문 알림」이 왼쪽 큰 번호 아래와 폰 왼쪽 설명에 두 번 나옵니다. 04 단계로 넘어가면 「ORDER TO PAY / 다음 할 일은 앱이 알려 줍니다」가 사라지지 않고 흐린 회색으로 남아 아래 띠와 겹쳐 보입니다.
- 근거: pc/-enterprise-master-06~08
- 원인: `components/c/MasterFilm.tsx:272` 주변(DAY 제목을 두 곳에 출력), `ent-port-1123.css:1543` `.mf-road-cap` opacity 계산(0.82 이후에만 사라짐)
- 고침: 오른쪽 설명은 제목 없이 문장만, 왼쪽 큰 번호 아래 제목만 남깁니다. `.mf-road-cap` 은 단계 02 부터 `opacity: 0`(또는 `visibility: hidden`)으로 완전히.

### M-08 (필수) 폰 — 길 표시 네모가 안내 글 위에 겹침
- 문제: 흰 네모 표시(16px + 빛번짐)가 「교육은 매월 첫째 주, 1일 과정입니다」 띠 안 글 「1일」 위에 얹혀 글이 가려집니다. PC 에서도 이 네모가 화면 고정 「↑」 버튼 바로 옆을 지나갑니다.
- 근거: mo/-enterprise-master-08, pc/-enterprise-master-07
- 원인: `ent-port-1123.css:1534` `.mf-road-dot { left: 10%; top: 88%; z-index: 2 }`, `:1677` z-index 2(띠 위로)
- 고침: `.mf-road-cta { position: relative; z-index: 3 }`(띠를 표시보다 위로), 폰은 `.mf-road-dot { top: 70% }` 처럼 띠 위 구간에서만 움직이게.

### M-09 (권장) 페이지 문구 말투 — 해요체 유리 카드
- 문제: 앱 화면 캡처 밖, 페이지가 직접 띄운 유리 카드가 「내 일정과 안 겹쳐요」「동의했어요」「5 / 5 찍었어요」「수락한 뒤에 열려요」로 해요체입니다. B2B 페이지 규칙(하십시오체)과 섞입니다. 앱 말투를 흉내 낸 것이라면 「앱 알림 예시」 표시가 필요합니다.
- 근거: pc/-enterprise-master-01~05, 09, mo/-enterprise-master-10
- 원인: `components/c/MasterFilm.tsx:177` 주변 glass 내용, `:382`
- 고침: 「수락 뒤 공개」「일정과 겹치지 않음」「촬영 동의 완료」처럼 명사형으로(라이팅 가이드의 이름표 문체).

### M-10 (권장) 큰 숫자 — 라벨과 숫자 사이 빈 공간
- 문제: 「수락 마감」 라벨(y 120)과 「15분」(y 350) 사이가 약 200px 비어 숫자가 라벨과 떨어져 보입니다. 폰도 약 60px.
- 근거: pc/-enterprise-master-10, mo/-enterprise-master-10~11
- 원인: `ent-port-1123.css:1569` `.mf-nums li { min-height: clamp(260px, 38svh, 380px) }` + 숫자 아래 붙임
- 고침: `min-height` 제거, 라벨 → 숫자 간격 `var(--opk-dimension-x4)`.

### M-11 (권장) 가입 네 단계 — 카드 밑 작은 글, 외톨이 줄
- 문제: 「필요한 것: …」 12px 회색이 카드마다 1~2줄, 「사업자 등록 / 여부」, 「(2027년 상반기 / 출시 예정)」 처럼 한 단어씩 떨어집니다.
- 근거: pc/-enterprise-master-12, mo/-enterprise-master-13~14
- 원인: `ent-port-1123.css:1720` 주변 `.mf-jsteps` 캡션 크기
- 고침: 캡션 13px(`--opk-text-caption`), `text-wrap: balance`.

### M-12 (권장) 자주 묻는 질문 — 질문과 답 시작선 8px 차이
- 문제: 질문 글 x=603(폰 80), 열린 답 595(폰 72) — 답이 질문보다 왼쪽으로 나옵니다. 폰 답 칸은 오른쪽 48px 여백 때문에 4줄로 좁아집니다.
- 근거: pc/-enterprise-master-12, mo/-enterprise-master-15
- 원인: `ent-port-1123.css:1597` `.mf-faq details p { padding: 0 48px 22px 0 }` + 질문 앞 「Q」 칸 폭과 답 들여쓰기 불일치
- 고침: 답 `padding-left` 를 질문 글 시작과 같은 값(「Q」 칸 폭 + gap)으로, 폰은 `padding-right: 0`.

---

## 잘 된 점

- 시스템 페이지 구성 자체(구성도 → 선택지 → 조합 표 → 계산기 → 설치 → 규격 → 하드웨어 → 교체 → 샘플)가 발주 담당자 순서대로 흐르고, 고정 탭으로 바로 이동할 수 있습니다. 탭 줄 글 크기 14px, 밑줄로 지금 구간 표시도 깔끔합니다(바탕과 위치만 고치면 됨).
- 3D 분해도 + 번호 핀 + 목록이 서로 연동되어 「네 부품」 개념이 한눈에 들어옵니다. 치수 계산기의 결과 카드(833mm, 3,333mm, 54kg, 3짝)는 숫자 위계가 분명합니다.
- 폰 조합 표는 오른쪽 흐림 + 가로 넘김 막대로 「더 있음」을 알려 줍니다(문구만 고치면 됨). 파트너 비교 표도 「표를 옆으로 밀면…」 안내가 하십시오체로 잘 붙어 있습니다.
- 모서리 0, 1px 선, 그림자 거의 없음 규칙이 세 페이지 모두 잘 지켜졌고, 「필수 / 선택」「준비 중」 같은 상태 이름표 색 구분이 일관됩니다.
- 파트너 페이지 「세 가지 기준」의 3D 그림(고객 등록 + 2년 보호, 저울, 같은 부품 코드)은 원칙을 그림으로 바로 설명하는 좋은 예입니다.
- 마스터 페이지는 인물 사진 + 앱 화면 + 단계 고정 연출로 이야기 흐름이 강하고, 「개발 중인 앱 화면 예시」「2027년 상반기 출시 예정」 표시를 빠짐없이 단 점이 좋습니다.
- 세 페이지 모두 폰에서 페이지 가로 넘침은 없었습니다(표, 탭 줄, 칩 줄은 각자 안에서만 가로로 넘김).
