import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "숫자 카드 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Stats", title: "숫자 카드", desc: "SubStats 로 구간 머리와 숫자 줄을 함께 그려요.", where: "components/site/sub.tsx",
  base: "/ds/components/stats",
  importCode: `import { SubStats } from "@/components/site/sub";`,
  examples: [{ id: "ex-basic", title: "기본", code: `<SubStats title="숫자로 보는 OPK 본사" note="숫자마다 우리 집에 무엇이 좋은지 한 줄씩 적었어요"
  items={[{ label: "단종 뒤 부품 공급", value: "7", unit: "년", sub: "모델이 바뀌어도 7년 동안 같은 부품을 구할 수 있어요." }]} />` }],
  demo: "stats",
  props: [
    { name: "title / note / link", type: "string / string / { href; label }", desc: "구간 머리" },
    { name: "items[].label", type: "string", desc: "무엇의 숫자인지" },
    { name: "items[].value", type: "string", desc: "숫자. 정수만이면 세어 올라감(GCount)" },
    { name: "items[].unit", type: "string", desc: "단위" },
    { name: "items[].sub", type: "string", desc: "한 줄 뜻" },
  ],
  css: [[".sg-stats ul", "4칸, 위 잉크 선"], [".sg-stat-l / .sg-stat-v / .sg-stat-s", "라벨, 숫자, 뜻"]],
  cssNote: "정의: app/(site)/sub-g.css 「숫자」 + visual-1124.css(V10 크기 상한)",
}} />;
}
