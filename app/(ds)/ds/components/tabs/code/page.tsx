import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "탭 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Tabs", title: "탭", desc: "SEED Tabs 를 OPK 모양(className dl-tabs-seed)으로 써요.", seed: "Tabs", where: "seed-design/ui/tabs.tsx",
  base: "/ds/components/tabs",
  importCode: `import { TabsList, TabsRoot, TabsTrigger } from "seed-design/ui/tabs";`,
  examples: [{ id: "ex-basic", title: "보기 바꾸기", code: `<TabsRoot className="dl-tabs-seed" value={view} onValueChange={(v) => setView(v as "methods" | "designs")}>
  <TabsList aria-label="보기">
    <TabsTrigger value="methods">여는 방식 <small>{methods.length}</small></TabsTrigger>
    <TabsTrigger value="designs">디자인 <small>{designs.length}</small></TabsTrigger>
  </TabsList>
</TabsRoot>` }],
  demo: "tabs",
  props: [
    { name: "className", type: "string", desc: "OPK 모양은 dl-tabs-seed" },
    { name: "value / onValueChange", type: "string / (v: string) => void", desc: "고른 탭" },
    { name: "TabsList aria-label", type: "string", desc: "무엇을 바꾸는지" },
    { name: "TabsTrigger value", type: "string", desc: "탭 값. 안에 <small>개수</small>" },
  ],
  seedDoc: "seed-design.io/react/components/tabs",
  css: [[".dl-tabs-seed .seed-tabs__trigger", "20px 굵게, 안쪽 여백 0"], ["…[aria-selected=true]", "아래 2px 잉크 줄"], [".dl-tabs-seed .seed-tabs__indicator", "SEED 지시 막대 숨김"]],
  cssNote: "정의: app/opk-components.css 「탭」",
}} />;
}
