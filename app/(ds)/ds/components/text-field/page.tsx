import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "입력칸" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Text field", title: "입력칸", desc: "이름, 연락처, 하고 싶은 말을 받는 칸이에요. 56px 직각 칸에 3:1 이상 보이는 경계선, 잘못 입력하면 빨간 선과 고치는 법을 함께 보여 줘요.",
  seed: "TextField / TextFieldInput / TextFieldTextarea", where: "상담 신청, 파트너 문의",
  base: "/ds/components/text-field", spec: "text-field", specDate: DATE,
  anatomy: { demo: "tf-anatomy", parts: [
    { n: 1, name: "라벨", en: "field-label", desc: "16px 굵게(600) 잉크" },
    { n: 2, name: "필수 표시", en: "indicatorIcon", desc: "꼭 써야 하는 칸이면 *" },
    { n: 3, name: "칸", en: "text-input root", desc: "높이 56px, 좌우 16px, 안쪽 1px 경계(stroke-field 3.42:1), 직각" },
    { n: 4, name: "입력 글 / 안내 문구", en: "value / ::placeholder", desc: "16px. 안내 문구는 예) 로 시작, fg-neutral-faint(4.9:1)" },
    { n: 5, name: "설명", en: "description", desc: "왜 필요한지 한 줄. 오류가 나면 이 자리에 오류 문구" },
  ] },
  properties: [
    { id: "kind", title: "종류", demo: "text-field", demoLabel: "한 줄 / 오류 / 여러 줄", table: { head: ["종류", "부품", "높이"], rows: [
      ["한 줄", <code key="a">TextFieldInput</code>, "56px"],
      ["여러 줄", <code key="b">TextFieldTextarea</code>, "160px부터 늘어남"],
    ] } },
    { id: "state", title: "상태 state", text: "칸 안쪽 1px 선의 색이 바뀌어요 — 초점이면 잉크, 오류면 빨강. 바탕은 사용 안 함일 때만 회색이에요. 아래는 SEED data 속성과 사이트 CSS 의 초점 규칙을 그대로 고정한 모습이에요.", demo: "text-field-states", demoLabel: "기본 / 올림 / 초점 / 입력됨 / 오류 / 사용 안 함", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "흰 바탕, 1px 회색 경계(stroke-field 3.42:1), 안내 문구 fg-neutral-faint"],
      ["올림 hover", "바뀌는 것 없음 — SEED 입력칸에 올림 규칙이 없어요"],
      ["초점 focus", "경계가 잉크(stroke-neutral-strong)로 진해져요(입력 중). 따로 띄운 테두리는 없어요"],
      ["누름 active", "바뀌는 것 없음 — 누르면 바로 초점"],
      ["입력됨", "글이 16px 잉크, 경계는 기본과 같음"],
      ["오류", "빨간 경계(stroke-critical) + 아래 ! 아이콘과 14px 빨간 오류 문구(설명 자리)"],
      ["사용 안 함", "회색 바탕(bg-disabled), 연한 글. 사이트 폼에서는 쓰지 않아요 — 받지 않는 칸은 아예 빼요"],
    ] } },
    { id: "layout", title: "폭 / 놓는 법", text: "칸은 놓인 칸 폭을 꽉 채워요(width 100%). 라벨은 칸 위, 설명과 오류 문구는 칸 아래에 둬요.", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "상담 신청, 파트너 문의의 짧은 칸(이름, 휴대폰 번호 …)은 두 칸씩 나란히(ct-grid, 사이 가로 20 / 세로 24px). 하고 싶은 말(여러 줄)은 한 줄 전체"],
      ["폰(900px 이하)", "한 줄에 하나씩 쌓아요(ct-grid 1열)"],
    ] } },
  ],
  guidelines: [
    { id: "example", title: "안내 문구는 예시로", dodont: [
      { ok: true, title: "라벨 + 예) 010-1234-5678", text: "무엇을 쓰는 칸인지는 라벨에, 실제로 넣을 모양은 안내 문구에 보여 줘요.", demo: "text-field-do-example", h: 140 },
      { ok: false, title: "안내 문구를 라벨 대신", text: "입력하면 사라지므로 쓰는 도중에 무엇을 쓰던 칸인지 알 수 없어요.", demo: "text-field-dont-example", h: 110 },
    ] },
    { id: "error", title: "오류는 고치는 법까지", dodont: [
      { ok: true, title: "무엇을 어떻게", text: "휴대폰 번호를 다시 확인해 주세요. 예) 010-1234-5678", demo: "text-field-do-error", h: 160 },
      { ok: false, title: "탓하는 말", text: "잘못 입력하셨습니다 만 쓰면 무엇을 고칠지 모르고 불쾌해요.", demo: "text-field-dont-error", h: 160 },
    ] },
    { id: "few", title: "꼭 필요한 것만", text: "상담 신청은 이름, 휴대폰 번호, 사는 지역(시와 구)만 받아요. 칸이 늘수록 신청이 줄어요." },
    { id: "when", title: "오류를 보여 주는 때", text: "제출을 누른 뒤에 보여 주고, 고치면 바로 지워요. 입력하는 도중에는 빨갛게 만들지 않아요." },
  ],
  specParts: { label: "1 라벨", field: "3 칸", value: "4 입력 글", placeholder: "4 안내 문구", error: "5 오류 문구" },
  a11y: [
    ["라벨 연결", "SEED Field 가 label 과 칸, 설명, 오류 문구를 연결해요(화면 읽기가 함께 읽음)"],
    ["오류", "invalid → aria-invalid, 오류 문구 연결. 폼 위에는 오류 요약(안내 상자, role=alert)"],
    ["자동 채우기", "autoComplete(name, tel, address-level2), inputMode(tel)"],
    ["대비", "경계 3.42:1, 안내 문구 4.9:1, 오류 글 4.8:1"],
  ],
}} />;
}
