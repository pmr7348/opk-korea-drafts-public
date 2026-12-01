import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "칩 탭" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Chip tabs", title: "칩 탭",
  desc: "여러 갈래 중 하나를 골라 목록을 거르는 칩 줄이에요. 고른 칩은 잉크로 채워지고, 나머지는 연한 선 칩이에요.",
  seed: "ChipTabs (variant neutralSolid, size medium)",
  where: "문 고르기 공간 / 여는 방식 / 느낌, /doors 공간, 홈 공간마다, 자료실 분류, 아침 / 저녁",
  base: "/ds/components/chip-tabs", spec: "chip-tabs", specDate: DATE,
  anatomy: { demo: "chip-anatomy", parts: [
    { n: 1, name: "줄", en: "list", desc: "칩을 6px 간격으로 늘어놓고, 넘치면 다음 줄로. 폰의 공간 칩은 한 줄로 두고 옆으로 밀어요" },
    { n: 2, name: "칩", en: "trigger", desc: "높이 44px 직각, 좌우 16px, 안쪽 1px 연한 선, 14px 보조 글" },
    { n: 3, name: "고른 칩", en: "trigger[data-selected]", desc: "잉크 바탕 + 흰 글, 선 없음" },
  ] },
  properties: [
    { id: "variant", title: "모양", text: "OPK는 neutralSolid 한 가지만 써요(고르면 잉크로 채움). 크기도 medium 한 가지(44px)예요.", demo: "chip-tabs", demoLabel: "공간 거르기, 아침 / 저녁" },
    { id: "state", title: "상태 state", text: "바탕색만 0.2초(SEED color-transition)에 걸쳐 바뀌고, 칩 크기와 선 두께는 그대로예요. 아래는 SEED data 속성과 사이트 CSS 의 올림 / 초점 규칙을 그대로 고정한 모습이에요.", demo: "chip-tabs-states", demoLabel: "기본 / 올림 / 누름 / 초점 / 고름 / 고름 + 올림 / 사용 안 함", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "흰 바탕, 1px 연한 선(stroke-neutral-weak), 14px 보조 글(fg-neutral-subtle)"],
      ["올림 hover", "바탕이 연한 회색(SEED bg-neutral-weak-alpha-pressed)으로. 마우스 화면에서만"],
      ["초점 focus", "2px 잉크 테두리, 2px 띄움(키보드 이동). 11-24 부터 파랑 → 잉크"],
      ["누름 active", "터치 화면에서는 올림과 같은 회색. 눌림 크기 줄임은 OPK 에서 1(줄지 않음)"],
      ["고름", "잉크 바탕(bg-neutral-solid), 흰 글, 선 없음"],
      ["고름 + 올림", "잉크보다 한 단계 밝은 회색(gray-900), 흰 글 그대로 — 선택 칩과 같은 값(11-27, T31)"],
      ["사용 안 함", "불투명도 50% — 지금 사이트에서는 쓰지 않아요. 고를 결과가 없는 갈래는 칩을 아예 빼요"],
    ] } },
    { id: "layout", title: "폭 / 놓는 법", text: "칩 폭은 글 길이만큼(좌우 16px)이고 칩 사이는 6px 예요. 줄 위 12px, 왼쪽 끝은 격자선에 맞춰요(줄 안쪽 여백 0).", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "한 줄에 다 안 들어가면 다음 줄로 넘겨요(flex-wrap)"],
      ["폰(900px 이하)", "문 고르기(.da2-chips)와 홈 공간(.gsp-tabs) 칩 줄은 한 줄로 두고 옆으로 밀어요. 스크롤 막대는 숨기고 오른쪽 끝 48px 를 흐리게 해 더 있음을 보여요(오른쪽 여백 40px)"],
    ] } },
  ],
  guidelines: [
    { id: "all-first", title: "첫 칩은 「전체」", text: "거르기를 풀 수 있게 맨 앞에 전체를 둬요. 처음 열면 전체가 골라져 있어요." },
    { id: "one", title: "하나만 고르기", dodont: [
      { ok: true, title: "하나를 골라 거르기", text: "공간, 방식, 느낌처럼 한 번에 하나만 고르는 거르기에 써요.", demo: "chip-tabs-do-one" },
      { ok: false, title: "여러 개 고르기", text: "잉크 칩이 둘이면 무엇으로 걸렀는지 헷갈려요. 여러 개를 함께 고를 때는 체크 칩(Chip.Toggle)을 써요(상담 신청의 공간 고르기).", demo: "chip-tabs-dont-multi" },
    ] },
    { id: "url", title: "고르면 주소에 남기기", text: "?space=거실 처럼 주소에 남겨 공유, 새로 고침, 뒤로 가기에도 그대로 보이게 해요(문 고르기)." },
    { id: "label", title: "칩 글은 짧게", dodont: [
      { ok: true, title: "2 ~ 6자", text: "「도어」처럼 모든 칩에 반복되는 말은 빼요(포켓도어 → 포켓).", demo: "chip-tabs-do-short" },
      { ok: false, title: "「~로 보기」와 개수를 칩 안에", text: "칩이 길어져 한 줄에 몇 개 안 들어가고, 폰에서는 옆으로 한참 밀어야 해요. 개수는 칩 밖(결과 줄)에 적어요.", demo: "chip-tabs-dont-long", h: 150 },
    ] },
    { id: "overflow", title: "넘칠 때", text: "PC는 다음 줄로 넘기고, 폰의 공간 칩처럼 한 줄이어야 할 때는 옆으로 밀게 해요(스크롤 막대 숨김)." },
  ],
  specParts: { chip: "칩" },
  specGroups: [{ key: "base", title: "상태별 값", desc: "기본이 아닌 상태는 기본과 달라진 값만 적었어요." }],
  a11y: [
    ["역할", "SEED ChipTabs — tablist / tab, 고른 칩은 aria-selected"],
    ["키보드", "← → 로 칩 사이를 옮기고 Enter / Space 로 골라요"],
    ["이름", "ChipTabsList 에 aria-label(「공간」 「사진 시간」)을 꼭 붙여요"],
    ["누르는 영역", "44px — 기준 충족"],
    ["대비", "기본 글 6.6:1, 고른 칩 흰 / 잉크 18.9:1, 칩 선 1.35:1(장식 — 글과 바탕으로 구분)"],
  ],
  findings: [
    { title: "11-24 고침: 초점 테두리를 잉크로", text: "SEED 기본 초점 색(파랑 #5e98fe)을 OPK 잉크로 바꿨어요(opk-tokens.css --seed-color-stroke-focus-ring, custom-registry T15). 이제 버튼과 SEED 부품의 키보드 초점이 같은 색이에요." },
  ],
}} />;
}
