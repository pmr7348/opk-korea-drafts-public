import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "드롭다운" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Dropdown", title: "드롭다운", desc: "짧은 숫자나 값 몇 개 중 하나를 고르는 작은 목록이에요. 칸을 누르면 아래로 흰 목록이 열리고, 고른 것은 굵게 + 초록 체크로 보여요.",
  where: "엔터프라이즈 시스템 「크기로 계산해 보기」의 유리 두께",
  base: "/ds/components/dropdown", spec: "dropdown", specDate: DATE,
  anatomy: { demo: "dd-anatomy", parts: [
    { n: 1, name: "이름", en: "label > span", desc: "유리 두께. 12px 굵게 fg-neutral-faint(옆 입력칸과 같음)" },
    { n: 2, name: "칸", en: "opk-dd-btn", desc: "높이 52px, 회색 바탕 + 1px 선 — 계산기 옆 입력칸과 같은 모양" },
    { n: 3, name: "고른 값", en: "opk-dd-v", desc: "18px 굵게, 길면 말줄임" },
    { n: 4, name: "꺾쇠", en: "svg", desc: "열리면 위로 뒤집힘(0.25초)" },
    { n: 5, name: "단위", en: "em", desc: "mm. 12px fg-neutral-faint" },
  ] },
  properties: [
    { id: "open", title: "펼친 모습", demo: "dd-open", demoLabel: "누르면 아래로 목록", table: { head: ["부분", "모양"], rows: [
      ["목록", "칸 6px 아래, 흰 바탕 + 1px 연한 선, 최대 높이 420px(넘으면 목록 안에서 스크롤)"],
      ["항목", "높이 44px, 14px fg-neutral-subtle"],
      ["올림 / 키보드로 가리킴", "회색 바탕 + 잉크 글"],
      ["고른 것", "굵게(600) + 오른쪽 초록 체크"],
    ] } },
    { id: "state", title: "상태 state", text: "계산기 칸에서는 선 색과 두께만 바뀌어요 — 올리면 잉크 1px, 키보드 초점이면 초록 2px + 흰 바탕. 열리면 꺾쇠가 0.25초에 위로 뒤집히고 목록이 0.18초에 내려와요. 아래는 사이트 CSS 의 .ds-hover / .ds-focus 규칙과 실제로 눌러 연 모습이에요.", demo: "dropdown-states", demoLabel: "기본 / 올림 / 초점 / 열림 / 항목 가리킴", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "회색 바탕(bg-neutral-weak) + 1px 연한 선, 18px 굵게 값"],
      ["올림 hover", "선이 잉크(stroke-neutral-strong) 1px 로"],
      ["초점 focus", "초록(green-600) 2px 안쪽 선 + 흰 바탕 — 옆 입력칸과 같아요"],
      ["누름 active", "따로 정하지 않음 — 누르면 바로 열림"],
      ["열림", "잉크 1px 선, 꺾쇠 위로, 아래 목록. 지금 값이 처음부터 가리켜져 있어요. 바깥을 누르거나 Esc 로 닫혀요"],
      ["고른 항목", "굵게(600) + 오른쪽 초록 체크"],
      ["사용 안 함", "없음 — 부품에 막는 속성이 없어요. 고를 수 없는 두께는 목록에서 빼요"],
    ] } },
    { id: "where", title: "기본 모양과 계산기 모양", table: { head: ["놓인 곳", "모양"], rows: [
      ["기본(.opk-dd)", "밑줄 칸 52px, 안내 글 fg-placeholder, 고르면 잉크 글"],
      ["작게(.opk-dd-sm)", "높이 40px, 14px. 목록은 글 길이만큼 넓어지고(최대 320px) 줄바꿈 없음"],
      ["계산기 칸(.sy-fields)", "옆 입력칸과 같은 52px 회색 칸 + 1px 선, 18px 굵게"],
    ] } },
    { id: "layout", title: "폭 / 놓는 법", text: "기본은 놓인 칸 폭을 꽉 채워요(width 100%). 계산기에서는 3칸 줄(1fr 1fr 0.8fr, 사이 10px)의 셋째 칸이고, 폰(900px 이하)에서는 2칸 줄이라 다음 줄 왼쪽으로 내려가요. 목록은 칸 폭에 맞춰 열리고 단위 mm 는 칸 오른쪽 14px 안에 둬요." },
  ],
  guidelines: [
    { id: "vs-select", title: "선택칸과 나눠 쓰기", dodont: [
      { ok: true, title: "숫자 몇 개, 계산기 안", text: "유리 두께 8 / 10 / 11 처럼 짧은 값이 옆 입력칸과 나란히 있을 때 드롭다운을 써요.", demo: "dropdown-do-calc", h: 200 },
      { ok: false, title: "상담 신청 같은 폼", text: "56px 입력칸 아래 밑줄 칸이 놓여 높이와 모양이 어긋나고 오류 문구 자리도 없어요. 폼에서는 SEED 선택칸(Select)을 써요.", demo: "dropdown-dont-form", h: 220 },
    ] },
    { id: "unit", title: "단위는 칸 밖에 따로", dodont: [
      { ok: true, title: "값은 숫자만, mm 는 칸 오른쪽", text: "옆 입력칸의 mm 와 같은 자리라 줄이 맞아요.", demo: "dropdown-do-unit", h: 130 },
      { ok: false, title: "값에 단위까지", text: "「10mm」가 굵게 커져 옆 칸과 어긋나고, 목록에도 mm 가 반복돼요.", demo: "dropdown-dont-unit", h: 130 },
    ] },
  ],
  specParts: { btn: "2 칸", list: "목록", item: "항목", on: "고른 항목" },
  a11y: [
    ["역할", "버튼(aria-haspopup=\"listbox\") + 목록(role=\"listbox\")"],
    ["키보드", "↑ ↓ 로 이동, Enter 로 고름, Esc 로 닫음. 바깥을 누르면 닫혀요"],
    ["이름", "label 로 보이는 이름과 이어요"],
  ],
  findings: [
    { title: "11-24 고침: 모양이 빠져 있던 것", text: "11-10 c.css 에 있던 드롭다운 모양이 v3 로 합칠 때 빠져, 사이트에서 글자만 세로로 늘어서 있었어요(높이 21px). 같은 모양을 OPK 토큰으로 opk-components.css 에 되살리고, 계산기 칸에서는 옆 입력칸과 같게 맞췄어요(T20)." },
  ],
}} />;
}
