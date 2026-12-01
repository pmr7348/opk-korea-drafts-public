import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "아침 / 저녁 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Day and evening", title: "아침 / 저녁", desc: "DayEveToggle 과 DayEveImg 두 부품이 한 값(opk-time)을 나눠 써요.", where: "components/c/DayEve.tsx",
  base: "/ds/components/day-eve",
  importCode: `import { DayEveImg, DayEveToggle, useDayEve } from "@/components/c/DayEve";`,
  examples: [
    { id: "ex-basic", title: "토글 + 사진", code: `<DayEveToggle />                         // 어디에 두어도 모든 토글이 같은 값
<figure><DayEveImg src={d.image.src} /></figure>   // 저녁 사진이 있으면 겹침` },
    { id: "ex-hook", title: "지금 값 읽기", code: `const t = useDayEve();   // "day" | "eve"` },
  ],
  demo: "dayeve-states",
  props: [
    { name: "DayEveImg src", type: "string", desc: "낮 사진 — 저녁 사진은 content/evening.ts 의 eveningOf 로 찾음" },
    { name: "DayEveImg alt", type: "string", def: "\"\"", desc: "대체 글" },
    { name: "DayEveImg small", type: "boolean", def: "true", desc: "카드용 작은 사진(thumb)" },
    { name: "DayEveToggle className", type: "string", desc: "배치용" },
  ],
  css: [["figure > img.de-eve", "저녁 사진 — 겹침, opacity 0"], ["img.de-eve.on", "저녁일 때 opacity 1(0.6초)"], [".de-toggle", "토글(칩 탭)"]],
  cssNote: "정의: app/(site)/visual-1124.css 「DayEve」",
}} />;
}
