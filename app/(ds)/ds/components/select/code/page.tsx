import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "선택칸 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Select", title: "선택칸", desc: "SEED Select 를 opk-form 안에서 써요.", seed: "Select", where: "seed-design/ui/select.tsx",
  base: "/ds/components/select",
  importCode: `import { SelectContent, SelectGroup, SelectItem, SelectRoot, SelectTrigger } from "seed-design/ui/select";`,
  examples: [{ id: "ex-basic", title: "관심 있는 문 방식", code: `<SelectRoot name="method" label="관심 있는 문 방식" onValueChange={() => read()}>
  <SelectTrigger placeholder="아직 모르겠어요" />
  <SelectContent>
    <SelectGroup>
      {liveMethods.map((m) => <SelectItem key={m.slug} value={m.name} label={m.name} />)}
    </SelectGroup>
  </SelectContent>
</SelectRoot>` }],
  demo: "select",
  props: [
    { name: "name / label", type: "string / ReactNode", desc: "폼 이름, 칸 이름" },
    { name: "defaultValue", type: "string[]", desc: "처음 고른 값 — 배열이에요(문자열을 주면 오류)" },
    { name: "onValueChange", type: "(v: string[]) => void", desc: "고를 때" },
    { name: "disabled", type: "boolean", desc: "사용 안 함" },
    { name: "SelectTrigger placeholder", type: "string", desc: "고르기 전 안내 문구" },
    { name: "SelectItem value / label", type: "string", desc: "목록 항목" },
  ],
  seedDoc: "seed-design.io/react/components/select",
  css: [[".opk-form .seed-select-trigger__root", "56px, 좌우 16px, 안쪽 1px stroke-field"]],
  cssNote: "정의: app/opk-components.css 「선택칸」",
}} />;
}
