import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "탭" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Tabs", title: "탭", desc: "같은 목록을 다른 보기로 바꾸는 큰 글 탭이에요. 고른 탭 아래에 2px 잉크 줄이 생기고, 옆에 개수를 작게 붙여요.",
  seed: "Tabs", where: "/doors 「여는 방식 / 디자인」 보기 바꾸기",
  base: "/ds/components/tabs", spec: "tabs", specDate: DATE,
  anatomy: { demo: "tabs-anatomy", parts: [
    { n: 1, name: "고른 탭", en: "trigger[data-selected]", desc: "20px 굵게(700) 잉크 글" },
    { n: 2, name: "개수", en: "small", desc: "위첨자처럼 작게(13px)" },
    { n: 3, name: "밑줄", en: "box-shadow", desc: "고른 탭 아래 안쪽 2px 잉크 줄(SEED 지시 막대는 숨김)" },
    { n: 4, name: "고르지 않은 탭", en: "trigger", desc: "같은 크기, 연한 글(fg-neutral-faint)" },
  ] },
  properties: [
    { id: "state", title: "상태 state", text: "고르면 글이 연한 회색에서 잉크로 바뀌고 아래 2px 잉크 줄(트리거 안쪽 그림자)이 생겨요. 올림과 누름에는 바뀌는 것이 없어요. 아래는 SEED data 속성과 사이트 CSS 규칙을 그대로 고정한 모습이에요.", demo: "tabs-state-grid", demoLabel: "고름 / 기본 / 올림 / 누름 / 초점 / 사용 안 함", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "20px 굵게(700) 연한 글(fg-placeholder), 줄 없음"],
      ["올림 hover", "바뀌는 것 없음 — SEED 탭에 올림 규칙이 없어요"],
      ["초점 focus", "2px 잉크 테두리를 안쪽으로 2px(키보드 이동). 개수 글자와 겹쳐 보일 수 있어요"],
      ["누름 active", "바뀌는 것 없음 — 눌림 크기 줄임은 OPK 에서 1(줄지 않음)"],
      ["고름", "잉크 글 + 아래 2px 잉크 줄. SEED 지시 막대는 숨김"],
      ["사용 안 함", "SEED 기본은 더 연한 글(fg-disabled). 사이트에서는 쓰지 않아요 — 결과가 0 인 보기는 탭을 두지 않아요"],
    ] } },
    { id: "layout", title: "폭 / 놓는 법", text: "탭 사이 24px, 탭 폭은 글 길이만큼(안쪽 좌우 여백 0)이에요. 왼쪽 끝은 격자선에 맞추고, 오른쪽에는 칩 탭(거르기)을 함께 둘 수 있어요. 폰에서도 같은 크기로 한 줄이에요(탭이 2개라 넘치지 않음)." },
  ],
  guidelines: [
    { id: "same", title: "같은 내용의 다른 보기", dodont: [
      { ok: true, title: "보기 바꾸기", text: "여는 방식으로 보기와 디자인으로 보기처럼 같은 문 목록을 바꿔 볼 때 써요.", demo: "tabs-do-view" },
      { ok: false, title: "페이지 이동", text: "도어, 브랜드처럼 다른 페이지로 가는 메뉴는 탭이 아니라 링크(하위 메뉴)예요. 탭처럼 보이면 같은 화면 안에서 바뀔 거라 생각해요.", demo: "tabs-dont-nav" },
    ] },
    { id: "count", title: "개수 붙이기", text: "탭을 바꾸면 무엇이 몇 개 나오는지 미리 보여 줘요(여는 방식 8, 디자인 32)." },
    { id: "few", title: "2 ~ 4개", dodont: [
      { ok: true, title: "두 가지 보기", text: "큰 글 탭 두 개면 한눈에 들어와요.", demo: "tabs-do-view" },
      { ok: false, title: "여섯 개", text: "20px 큰 글이 줄을 넘겨 두 줄이 되고, 고른 줄이 어디인지 흐려져요. 다섯 개를 넘으면 칩 탭이나 선택칸이 더 맞아요.", demo: "tabs-dont-many", h: 150 },
    ] },
  ],
  specParts: { tab: "탭" },
  a11y: [
    ["역할", "SEED Tabs — tablist / tab, aria-selected"],
    ["키보드", "← → 로 옮기고 Enter 로 골라요"],
    ["이름", "TabsList 에 aria-label(「보기」)"],
    ["대비", "고른 탭 18.9:1, 고르지 않은 탭 4.9:1"],
  ],
  findings: [
    { title: "11-24 고침: 초점 테두리를 잉크로", text: "SEED 기본 초점 색(파랑 #5e98fe)을 OPK 잉크로 바꿨어요(opk-tokens.css --seed-color-stroke-focus-ring, custom-registry T15). 이제 버튼과 SEED 부품의 키보드 초점이 같은 색이에요." },
  ],
}} />;
}
