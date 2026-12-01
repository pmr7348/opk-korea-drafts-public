import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "칩 탭 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Chip tabs", title: "칩 탭", desc: "SEED ChipTabs 를 OPK 모양(className dl-chiptabs)으로 써요.", seed: "ChipTabs", where: "seed-design/ui/chip-tabs.tsx",
  base: "/ds/components/chip-tabs",
  importCode: `import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";`,
  examples: [
    { id: "ex-basic", title: "거르기 (주소와 함께)", text: "문 고르기(DoorsAll) 느낌 칩처럼 고른 값을 주소(?style= 등)에 남겨요. 11-25 부터 공간은 드롭다운, 여는 방식은 왼쪽 목록이에요.", code: `const space = sp.get("space") ?? "전체";

<ChipTabsRoot className="dl-chiptabs" value={space} onValueChange={(v) => set("space", v)} variant="neutralSolid" size="medium">
  <ChipTabsList aria-label="공간">
    {["전체", ...SPACES].map((s) => <ChipTabsTrigger key={s} value={s}>{s}</ChipTabsTrigger>)}
  </ChipTabsList>
</ChipTabsRoot>` },
    { id: "ex-two", title: "두 개짜리 (아침 / 저녁)", code: `<ChipTabsRoot className="dl-chiptabs" value={t} onValueChange={setTime} variant="neutralSolid" size="medium">
  <ChipTabsList aria-label="사진 시간">
    <ChipTabsTrigger value="day">아침</ChipTabsTrigger>
    <ChipTabsTrigger value="eve">저녁</ChipTabsTrigger>
  </ChipTabsList>
</ChipTabsRoot>` },
  ],
  demo: "chip-tabs",
  props: [
    { name: "className", type: "string", def: "", desc: "OPK 모양은 dl-chiptabs (opk-components.css)" },
    { name: "value / onValueChange", type: "string / (v: string) => void", desc: "고른 칩 — 주소나 상태와 함께 제어" },
    { name: "defaultValue", type: "string", desc: "제어하지 않을 때 처음 고를 칩" },
    { name: "variant", type: "\"neutralSolid\"", def: "\"neutralSolid\"", desc: "OPK 는 이것만" },
    { name: "size", type: "\"medium\"", def: "\"medium\"", desc: "44px" },
    { name: "ChipTabsList aria-label", type: "string", desc: "무엇을 거르는지 — 꼭 붙여요" },
    { name: "ChipTabsTrigger value / disabled", type: "string / boolean", desc: "칩 값, 사용 안 함" },
  ],
  seedDoc: "seed-design.io/react/components/chip-tabs",
  css: [[".dl-chiptabs .seed-chip-tabs__list", "줄 — 6px 간격, 넘치면 다음 줄"], [".dl-chiptabs .seed-chip-tabs__trigger", "칩 — 44px, 직각, 연한 선"], ["…__trigger[data-selected]", "고른 칩 — 잉크 바탕, 흰 글"]],
  cssNote: "정의: app/opk-components.css 「칩 탭」",
}} />;
}
