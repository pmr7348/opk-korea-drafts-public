import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "홈 슬라이드" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Patterns / Home slides", title: "홈 슬라이드", desc: "홈에서 문 방식 8가지를 한 장씩 넘겨 보여 주는 꽉 찬 사진 슬라이드예요. 화면에 고정된 채 스크롤로 넘어가요.",
  where: "홈 「여는 방식」 구간",
  base: "/ds/components/home-slides",
  specNote: "스크롤로 장이 바뀌는 구간이라 자동 추출한 스펙 표가 없어요. 장 안의 「더 보기」는 버튼 스펙, 크기는 위 「크기와 폰」 실측 표를 따라요.", specDate: DATE,
  anatomy: { demo: "slides-anatomy", wide: 1280, parts: [
    { n: 1, name: "사진 판", en: "gs-frame / gs-img", desc: "화면 가득, 위에 검정 38% 막. 다음 장은 아래에서 위로 덮으며 들어옴(1.1초)" },
    { n: 2, name: "큰 영문 두 줄", en: "gs-en", desc: "Twin / Sliding 처럼 두 줄, 2칸과 3칸에서 계단식으로 시작. 52 ~ 120px" },
    { n: 3, name: "한글 이름", en: "gs-name", desc: "2연동 슬라이딩 도어. 16px 굵게, 2칸" },
    { n: 4, name: "설명", en: "gs-desc p", desc: "방식 한 줄 설명. 16px, 3 ~ 4칸, 최대 440px" },
    { n: 5, name: "더 보기", en: "g-more", desc: "VIEW MORE + 화살표 — 그 방식 페이지로" },
    { n: 6, name: "점 목록", en: "gs-dots", desc: "오른쪽 여백 칸. 지금 장은 테두리 동그라미 + 초록 점. 누르면 그 장으로 스크롤" },
  ] },
  properties: [
    { id: "scroll", title: "스크롤로 넘기기", demo: "slides", wide: 1280, demoLabel: "미리보기는 둘째 장에 멈춰 있어요", table: { head: ["때", "모습"], rows: [
      ["들어올 때", "첫 사진이 격자 2 ~ 3칸 크기 상자에서 화면 끝까지 넓어짐(화면 높이 0.6배 스크롤)"],
      ["한 장", "화면 높이 0.62배 스크롤마다 다음 장. 사진은 아래에서 위로 덮고, 글은 30px 아래에서 올라오며 나타남"],
      ["끝", "마지막 장 뒤로 다음 구간이 이어짐"],
    ] } },
    { id: "state", title: "상태 state", text: "장이 바뀔 때 다음 사진이 아래에서 위로 1.1초에 덮고(clip-path), 글은 30px 아래에서 0.35초 뒤에 올라오며 나타나요. 점은 지금 장만 흰 테두리 동그라미 + 초록 점이고, 더 보기는 올리면 화살표가 오른쪽으로 4px 움직여요(0.35초).", demo: "home-slides-states", demoLabel: "장 / 점 / 더 보기 — 사이트 CSS 그대로", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "사진 위 검정 38% 막(폰은 위아래 42 ~ 58% 그러데이션), 흰 글. 점은 흰 6px 점"],
      ["지금 장", "점이 1px 흰 테두리 14px 동그라미 + 초록 점. 지금 장의 글과 더 보기만 보이고 읽힘"],
      ["넘어가는 중", "다음 사진이 아래에서 위로 덮음(1.1초), 사진은 1.12배에서 제 크기로(1.8초). 글은 30px 아래에서 올라옴"],
      ["올림 hover", "더 보기 화살표가 오른쪽으로 4px. 점은 올려도 바뀌지 않음"],
      ["초점 focus", "2px 흰 테두리, 3px 띄움 — 11-27 고침(어두운 사진 위 잉크 테두리, T31)"],
      ["누름 active", "따로 정하지 않음 — 점을 누르면 그 장으로 스크롤"],
      ["사용 안 함", "없음 — 누르는 것은 점과 더 보기뿐이고 막지 않아요. 움직임 줄이기면 덮기와 올라옴 없이 바로 바뀌어요"],
    ] } },
    { id: "width", title: "폭 / 놓는 법", text: "화면 높이(100svh)만큼 붙어 있는(sticky) 판이라 PC 와 폰 모두 화면을 꽉 채워요. 글 자리와 크기만 바뀌어요.", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "영문 52 ~ 120px, 2 ~ 4칸에서 계단식. 한글 이름 2칸, 설명 3 ~ 4칸(최대 440px). 점은 오른쪽 여백 칸 가운데"],
      ["폰 (900px 이하)", "영문 44 ~ 76px, 1 ~ 2칸 전체. 이름과 설명이 아래로 쌓임. 점 칸 폭 36px"],
    ] } },
    { id: "data", title: "내용", text: "장마다 문 방식 데이터(liveMethods)에서 이름, 영문, 한 줄 설명, 배너 사진(bannerImage)을 가져와요. 방식이 늘면 장도 함께 늘어요." },
  ],
  guidelines: [
    { id: "text", title: "사진 위 글은 짧게", text: "큰 영문 두 줄, 한글 이름, 설명 한 문장. 사진 위라 글이 길면 읽기 어려워요. 검정 38% 막으로 흰 글 대비를 지켜요.", dodont: [
      { ok: true, title: "영문 두 줄 + 이름 + 한 문장", text: "한눈에 방식 이름과 쓰임이 읽혀요.", demo: "home-slides-do-short", h: 200 },
      { ok: false, title: "설명을 여러 문장", text: "사진을 덮어 사진도 글도 읽기 어려워요.", demo: "home-slides-dont-long", h: 200 },
    ] },
    { id: "reduce", title: "움직임 줄이기", text: "움직임 줄이기를 켠 사용자에게는 덮는 효과, 사진 확대, 글 올라옴을 빼고 장을 바로 바꿔요(파운데이션 / 움직임)." },
    { id: "where", title: "홈에만", dodont: [
      { ok: true, title: "브랜드 첫인상", text: "홈처럼 여러 방식을 한 번에 훑어보게 할 때만 써요.", demo: "home-slides-do-brand", h: 200 },
      { ok: false, title: "정보 페이지", text: "규격, 비교처럼 읽고 비교해야 하는 곳에서는 스크롤을 붙잡지 않아요. 사진 위 표는 읽기도 어려워요.", demo: "home-slides-dont-spec", h: 200 },
    ] },
  ],
  a11y: [
    ["영역", "section aria-label=\"여는 방식\""],
    ["지금 장만", "다른 장의 글은 aria-hidden, 더 보기 링크도 지금 장만 tabIndex 0"],
    ["점 버튼", "「2연동 슬라이딩 도어 보기」처럼 이름이 있어요. 키보드로 원하는 장으로 바로 가요"],
    ["사진", "글과 같은 내용이라 alt=\"\"(꾸밈)"],
  ],
  findings: [
    { title: "11-24 고침: 움직임 줄이기", text: "home-g.css 의 움직임 줄이기 규칙이 「만드는 과정」 구간에만 있어 홈 슬라이드는 그대로 움직였어요. 슬라이드에도 규칙을 더했어요(T24)." },
    { title: "미리보기는 둘째 장에 고정", text: "스크롤로 움직이는 부품이라 문서 미리보기에서는 같은 마크업으로 둘째 장을 고정해 보여 줘요. 실제 움직임은 홈에서 보세요." },
  ],
}} />;
}
