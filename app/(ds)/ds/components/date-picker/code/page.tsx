import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "날짜 고르기 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Date picker", title: "날짜 고르기", desc: "SEED TwoWeekDatePicker 에 오늘 이전을 막는 constraints 를 줘요.", seed: "DatePicker", where: "seed-design/ui/date-picker.tsx",
  base: "/ds/components/date-picker",
  importCode: `import { TwoWeekDatePicker } from "seed-design/ui/date-picker";
import { dateOnOrAfter, type DatePickerDate } from "@seed-design/react";`,
  examples: [
    { id: "ex-basic", title: "상담 신청 방문 날짜", code: `const [date, setDate] = useState<DatePickerDate>();
const now = new Date();
const today = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };

<p className="ct-lb" id="c-date-lb">방문하실 날짜</p>
<TwoWeekDatePicker aria-labelledby="c-date-lb" locale="ko-KR" value={date} onValueChange={setDate} constraints={[dateOnOrAfter(today)]} />
<input type="hidden" name="date" value={date ? \`\${date.year}-\${pad(date.month)}-\${pad(date.day)}\` : ""} />` },
  ],
  demo: "date-states",
  props: [
    { name: "value / onValueChange", type: "DatePickerDate", desc: "{ year, month, day }" },
    { name: "constraints", type: "Constraint[]", desc: "dateOnOrAfter(today) — 지난 날 막기" },
    { name: "locale", type: "string", def: "\"ko-KR\"", desc: "요일, 달 이름" },
    { name: "aria-labelledby", type: "string", desc: "보이는 이름의 id" },
  ],
  seedDoc: "seed-design.io/react/components/date-picker",
  css: [[".opk-form .seed-date-picker__root", "1px 칸 선 + 12px 안쪽 여백"], [".seed-date-picker__dateButton", "직각"]],
  cssNote: "app/opk-components.css 의 「선택 목록 / 파일 첨부 / 2주 달력」 묶음에 있어요.",
}} />;
}
