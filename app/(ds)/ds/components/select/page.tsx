import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "선택칸" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Select", title: "선택칸", desc: "정해진 목록에서 하나를 고르는 칸이에요. 입력칸과 같은 56px 직각 칸이고, 누르면 목록이 열려요.",
  seed: "Select", where: "상담 신청 「관심 있는 문 방식」, 디자인 비교",
  base: "/ds/components/select", spec: "select", specDate: DATE,
  anatomy: { demo: "select-anatomy", parts: [
    { n: 1, name: "라벨", en: "field-label", desc: "16px 굵게" },
    { n: 2, name: "칸", en: "trigger", desc: "56px, 좌우 16px, 안쪽 1px 경계(stroke-field), 투명 바탕" },
    { n: 3, name: "글", en: "placeholder / value", desc: "고르기 전 안내 문구, 고르면 고른 이름" },
    { n: 4, name: "화살표", en: "suffixIcon", desc: "보조 글 색(fg-neutral-subtle)" },
  ] },
  properties: [
    { id: "state", title: "상태 state", text: "올리면 칸 바탕이 0.2초에 걸쳐 아주 연한 회색으로, 열리면 화살표가 위로 뒤집혀요. 아래는 SEED data 속성과 사이트 CSS 규칙을 그대로 고정한 모습이에요.", demo: "select-state-grid", demoLabel: "기본 / 올림 / 초점 / 열림 / 고름 / 사용 안 함", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "투명 바탕, 1px 회색 경계(stroke-field), 안내 문구(「아직 모르겠어요」)"],
      ["올림 hover", "바탕이 검정 3% 덮개(SEED bg-transparent-pressed)로. 마우스 화면에서만"],
      ["초점 focus", "2px 잉크 테두리, 2px 띄움(키보드 이동). 11-24 부터 파랑 → 잉크"],
      ["누름 active", "터치 화면에서는 올림과 같은 덮개. 눌림 크기 줄임은 OPK 에서 1(줄지 않음)"],
      ["열림", "칸 아래로 목록(잉크 1px 선 + 옅은 그림자), 화살표가 위로"],
      ["고름", "고른 이름이 잉크 글로 칸에"],
      ["사용 안 함", "회색 바탕(bg-disabled), 연한 글과 화살표. 사이트 폼에서는 쓰지 않아요"],
    ] } },
    { id: "list", title: "목록", demo: "select", demoLabel: "눌러서 목록을 열어 보세요", text: "누르면 칸 아래로 목록이 열리고, 화살표 키로 옮겨 Enter 로 골라요." },
    { id: "layout", title: "폭 / 놓는 법", text: "칸은 놓인 칸 폭을 꽉 채워요. 상담 신청에서는 반쪽 칸(ct-half, 최대 420px)에 두고, 폰(390)에서는 화면 폭에 맞춰 꽉 차요. 목록은 칸과 같은 폭으로 칸 바로 아래에 열려요." },
  ],
  guidelines: [
    { id: "unknown", title: "모를 수 있는 질문엔 빠져나갈 길", dodont: [
      { ok: true, title: "「아직 모르겠어요」, 골라도 안 골라도", text: "관심 방식처럼 고객이 모를 수 있으면 「아직 모르겠어요」를 안내 문구로 두고, 고르지 않아도 제출되게 해요.", demo: "select-do-unknown", h: 140 },
      { ok: false, title: "필수 + 「선택하세요」", text: "모르는 고객이 아무거나 고르거나 신청을 그만둬요.", demo: "select-dont-required", h: 170 },
    ] },
    { id: "count", title: "선택지 수", dodont: [
      { ok: true, title: "4개 이상", text: "문 방식처럼 칩으로 늘어놓기 긴 목록에 써요.", demo: "select-do-many", h: 420 },
      { ok: false, title: "3개 이하", text: "3개를 목록 안에 숨기면 한 번 더 눌러야 보여요. 칩이나 라디오가 한눈에 보여 더 빨라요.", demo: "select-dont-few", h: 300 },
    ] },
  ],
  specParts: { trigger: "2 칸", text: "3 글", arrow: "4 화살표" },
  a11y: [
    ["역할", "SEED Select — 버튼 + 목록(listbox), 열림 상태를 알려요"],
    ["키보드", "Enter / Space 로 열고 ↑↓ 로 옮겨 Enter 로 골라요, Esc 로 닫기"],
    ["폼", "name 으로 숨은 값이 함께 제출돼요"],
    ["대비", "경계 3.42:1, 화살표 6.6:1"],
  ],
  findings: [
    { title: "11-24 고침: 초점 테두리를 잉크로", text: "SEED 기본 초점 색(파랑 #5e98fe)을 OPK 잉크로 바꿨어요(opk-tokens.css --seed-color-stroke-focus-ring, custom-registry T15). 이제 버튼과 SEED 부품의 키보드 초점이 같은 색이에요." },
  ],
}} />;
}
