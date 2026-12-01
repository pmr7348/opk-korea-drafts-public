import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "날짜 고르기" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Date picker", title: "날짜 고르기", desc: "상담 신청에서 방문 날짜를 고르는 2주 달력이에요. 오늘 이전 날은 고를 수 없게 막아요.",
  seed: "DatePicker (TwoWeekDatePicker, constraints dateOnOrAfter)", where: "상담 신청 02 방문 날짜",
  base: "/ds/components/date-picker", spec: "date-picker", specDate: DATE,
  anatomy: { demo: "date-anatomy", parts: [
    { n: 1, name: "이름", en: "ct-lb", desc: "방문하실 날짜. 달력의 aria-labelledby 로 이어짐" },
    { n: 2, name: "달 이름", en: "headerLabel", desc: "2026년 11월. 16px 굵게, 누르면 연도와 달을 돌려 고름" },
    { n: 3, name: "앞뒤 2주", en: "navigationButton", desc: "이전 2주 / 다음 2주 버튼" },
    { n: 4, name: "요일 줄", en: "weekdayRow", desc: "일 ~ 토, 14px fg-neutral-faint" },
    { n: 5, name: "날짜 줄", en: "weekRow", desc: "한 줄에 7일, 칸 높이 48px, 16px 글. 지난 날은 흐린 글에 줄, 오늘은 연한 회색 네모, 고른 날은 잉크 네모 + 흰 글" },
  ] },
  properties: [
    { id: "state", title: "상태 state", text: "날짜 칸 하나하나의 상태예요. 올리거나 누르면 42px 직각 네모에 연한 덮개(bg-transparent-pressed)가 깔리고, 고른 날은 잉크 네모에 흰 글로 바뀌어요. 키보드 초점은 네모 안쪽에 2px 잉크 테두리예요.", demo: "date-picker-states", demoLabel: "칸 번호: 1 지난 날 / 2 오늘 / 3 올림 / 4 초점 / 5 고름 / 6 누름 — 오늘 기준으로 고정", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "고를 수 있는 날. 바탕 없음, fg-neutral-muted 글"],
      ["올림 hover", "연한 덮개 네모(bg-transparent-pressed). 고른 날 위에서는 그대로 잉크. 터치 화면에는 없음"],
      ["초점 focus", "네모 안쪽 2px 잉크 테두리(stroke-focus-ring, 안으로 2px). 화살표로 날짜를 옮길 때"],
      ["누름 active", "올림과 같은 덮개"],
      ["오늘", "연한 회색 네모(bg-neutral-weak), aria-current=\"date\""],
      ["고름", "잉크 네모(bg-neutral-solid) + 흰 글. 한 번에 하루만"],
      ["사용 안 함", "지난 날 — fg-disabled 흐린 글 + 가로줄, 누를 수 없음(constraints dateOnOrAfter). 달력 전체를 막는 경우는 사이트에 없어요"],
    ] } },
    { id: "frame", title: "틀", text: "폼 안(.opk-form)에서는 1px 칸 선(stroke-field)과 12px 안쪽 여백으로 다른 입력칸과 같은 선을 써요." },
    { id: "layout", title: "폭 / 놓는 법", text: "폼 칸 폭을 꽉 채우고, 날짜 칸 폭은 달력 폭의 1/7 이에요. 높이는 폭과 상관없이 192px 예요.", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "상담 신청 02 오른쪽 칸 폭(835px), 날짜 칸 116 × 48px"],
      ["폰 390", "화면 여백 안 전체(350px), 날짜 칸 47 × 48px"],
    ] } },
  ],
  guidelines: [
    { id: "past", title: "지난 날은 막기", text: "오늘 이전은 달력 제한(constraints)으로 막아 고를 수 없게 해요. 고른 뒤에 오류를 띄우는 것보다 처음부터 막는 편이 덜 헷갈려요.", dodont: [
      { ok: true, title: "오늘부터 고를 수 있게", text: "지난 날은 흐린 글과 가로줄로 막혀 있어요.", demo: "date-picker-do-block", h: 300 },
      { ok: false, title: "지난 날도 고를 수 있게 두기", text: "어제를 고를 수 있어 신청을 보낸 뒤에야 날짜가 틀린 걸 알게 돼요.", demo: "date-picker-dont-open", h: 300 },
    ] },
    { id: "two-week", title: "가까운 날은 2주 달력", dodont: [
      { ok: true, title: "가까운 방문 날짜", text: "쇼룸 방문처럼 보통 2주 안을 고르는 곳은 2주 달력으로 짧게 보여 줘요.", demo: "date-picker-do-calendar", h: 300 },
      { ok: false, title: "날짜를 글로 적게 하기", text: "11/27 처럼 형식이 제각각이 돼 틀리기 쉬워요.", demo: "date-picker-dont-typed", h: 180 },
    ] },
    { id: "send", title: "값은 숨은 칸으로 함께 보내기", text: "고른 날짜는 YYYY-MM-DD 로 숨은 input(name=\"date\")에 담아 폼과 함께 보내요." },
  ],
  specParts: { root: "달력 틀", head: "2 달 이름", week: "4 요일 줄", date: "5 날짜" },
  a11y: [
    ["이름", "달력 전체를 aria-labelledby 로 보이는 이름과 이어요"],
    ["날짜", "날짜 칸마다 「2026년 11월 24일 화요일」처럼 전체 날짜를 읽어 줘요. 오늘은 aria-current=\"date\""],
    ["막힌 날", "지난 날은 aria-disabled, 흐린 글과 함께 가로줄로도 알려요"],
    ["키보드", "화살표로 날짜 이동, Enter 로 고름(SEED)"],
  ],
  findings: [
    { title: "11-24 고침: 날짜 표시 직각", text: "오늘과 고른 날 표시가 SEED 기본 동그라미(radius-full)라 다른 부품의 직각과 어긋났어요. 사이트 전체에서 직각으로 바꿨어요(T21, 상담 신청 폼 포함)." },
  ],
}} />;
}
