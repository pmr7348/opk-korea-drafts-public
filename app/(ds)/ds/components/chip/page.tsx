import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "선택 칩" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Chip", title: "선택 칩", desc: "폼에서 짧은 보기 중 하나나 여러 개를 고르는 칩이에요. 44px 높이 직각 칸에 1px 선, 고르면 잉크 바탕에 흰 글로 바뀌어요.",
  seed: "Chip (Toggle / RadioRoot + RadioItem, variant outlineWeak, size large)", where: "상담 신청(희망 시간대, 문을 달 공간, 공사 시기), 문 고르기, 파트너 문의, 맞춤 옵션",
  base: "/ds/components/chip", spec: "chip", specDate: DATE,
  anatomy: { demo: "selchip-anatomy", parts: [
    { n: 1, name: "묶음 이름", en: "ct-lb", desc: "무엇을 고르는지. 16px 굵게(600). 칩 묶음의 aria-labelledby 로 이어짐" },
    { n: 2, name: "칩", en: "seed-chip root", desc: "높이 44px 직각, 좌우 16px, 안쪽 1px 선(stroke-neutral-weak), 글 14px 중간 굵기" },
    { n: 3, name: "고른 칩", en: "[data-checked]", desc: "잉크 바탕(bg-neutral-solid) + 흰 글, 선 없음" },
  ] },
  properties: [
    { id: "kinds", title: "종류", demo: "selchip-kinds", demoLabel: "하나만 고름 / 여러 개 고름", table: { head: ["종류", "부품", "쓰는 곳"], rows: [
      ["하나만 고름", "Chip.RadioRoot + Chip.RadioItem", "희망 시간대, 공사 시기, 문 고르기 질문"],
      ["여러 개 고름", "Chip.Toggle (묶음은 role=\"group\")", "문을 달 공간, 맞춤 옵션"],
    ] } },
    { id: "state", title: "상태 state", text: "바탕과 글 색이 0.2초(SEED color-transition)에 걸쳐 바뀌고 칩 크기는 그대로예요. 아래는 SEED data 속성과 사이트 CSS 규칙을 그대로 고정한 모습이에요.", demo: "chip-state-grid", demoLabel: "기본 / 올림 / 누름 / 초점 / 고름 / 고름 + 올림 / 사용 안 함", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "흰 바탕, 1px 연한 선, 14px 중간 굵기 잉크 글"],
      ["올림 hover", "바탕이 검정 3% 덮개(SEED bg-transparent-pressed)로 살짝 어두워짐. 마우스 화면에서만"],
      ["초점 focus", "2px 잉크 테두리, 2px 띄움(키보드 이동)"],
      ["누름 active", "터치 화면에서는 올림과 같은 덮개. 눌림 크기 줄임은 OPK 에서 1(줄지 않음)"],
      ["고름", "잉크 바탕 + 흰 글, 선 없음"],
      ["고름 + 올림", "잉크보다 한 단계 밝은 회색(gray-900), 흰 글 그대로 — 11-27 고침(SEED 연한 회색 바탕에 흰 글이 묻히던 것, T31)"],
      ["사용 안 함", "SEED 기본은 흐린 글. 사이트에서는 쓰지 않아요 — 고를 수 없는 보기는 빼요"],
    ] } },
    { id: "layout", title: "폭 / 놓는 법", text: "칩 폭은 글 길이만큼(좌우 16px), 칩 사이는 8px 예요. 줄이 넘치면 다음 줄로 넘기고(flex-wrap), 폰에서도 같아요. 묶음 이름(16px 굵게)은 칩 줄 위 12px 에 둬요." },
  ],
  guidelines: [
    { id: "when", title: "보기가 짧고 적을 때", dodont: [
      { ok: true, title: "2 ~ 6개, 한눈에 보이게", text: "오전, 오후, 상관없음처럼 보기가 짧고 적으면 칩으로 펼쳐 둬요. 누르는 횟수가 한 번으로 줄어요.", demo: "chip-do-few", h: 130 },
      { ok: false, title: "보기가 많거나 길면 칩으로 늘어놓지 않기", text: "문 방식처럼 길고 많으면 칩이 여러 줄로 쌓여 훑기 어려워요. 선택칸(Select)이 맞아요.", demo: "chip-dont-many", h: 260 },
    ] },
    { id: "default", title: "모를 수 있는 질문은 「상관없음」을 기본으로", text: "희망 시간대는 상관없음, 공사 시기는 아직 정하지 않았어요를 처음부터 골라 둬요. 고객이 답을 몰라도 신청이 막히지 않아요." },
    { id: "label", title: "칩 글은 명사나 짧은 말", dodont: [
      { ok: true, title: "2 ~ 8자", text: "현관, 거실, 주방처럼 보기 이름만 써요.", demo: "chip-do-short", h: 130 },
      { ok: false, title: "칩마다 같은 말 반복", text: "「~에 달 문」이 칩마다 붙어 다른 부분이 묻혀요. 반복되는 말은 묶음 이름으로 올려요.", demo: "chip-dont-long", h: 180 },
    ] },
  ],
  specParts: { chip: "2, 3 칩", label: "2 칩 글" },
  a11y: [
    ["역할", "하나만 고름은 라디오 묶음(화살표 키로 이동), 여러 개 고름은 체크박스. 숨은 input 이 폼 값으로 함께 보내져요"],
    ["이름", "묶음은 aria-labelledby 로 보이는 묶음 이름과 이어요"],
    ["누르는 곳", "높이 44px(size-tap)"],
    ["색만으로 알리지 않기", "고름은 바탕과 글 색이 함께 바뀌어요(잉크 바탕 18.9:1)"],
  ],
  findings: [
    { title: "11-24 고침: 칩 좌우 여백", text: "opk-components.css 의 좌우 16px(dimension-x4)이 SEED 크기 규칙(10px)에 지고 있었어요. 규칙 무게를 올려 16px 로 맞췄어요(T22)." },
  ],
}} />;
}
