import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "비교함 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Compare tray", title: "비교함", desc: "담기는 CompareToggle, 화면 아래 비교함은 CompareTray(레이아웃에 한 번), 목록은 compareStore.", where: "components/c/CompareToggle.tsx, CompareTray.tsx, compareStore.ts",
  base: "/ds/components/compare",
  importCode: `import CompareToggle from "@/components/c/CompareToggle";
import CompareTray from "@/components/c/CompareTray";   // app/(site)/layout.tsx 에 한 번
import { useCompare, COMPARE_MAX } from "@/components/c/compareStore";`,
  examples: [
    { id: "ex-toggle", title: "카드에 담기 버튼", code: `<CompareToggle id={\`\${d.method}/\${d.slug}\`} name={d.name} />            // 카드 위(작게)
<CompareToggle id={id} name={d.name} inline />                             // 글 옆(디자인 상세)` },
    { id: "ex-store", title: "목록 다루기", code: `const { list, has, toggle, remove, clear } = useCompare();   // list: ["pocket/d2", …] 최대 3` },
  ],
  demo: "compare",
  props: [
    { name: "CompareToggle id", type: "string", desc: "방식/디자인(pocket/d2)" },
    { name: "CompareToggle name", type: "string", desc: "읽을 이름(aria-label)" },
    { name: "CompareToggle inline", type: "boolean", def: "false", desc: "카드 위 작은 버튼 대신 글 옆 버튼" },
  ],
  css: [[".ctg / .ctg.inline / .ctg.on", "담기 버튼"], [".ctray", "화면 아래 비교함"], [".ctray-go", "비교하기"]],
  cssNote: "정의: app/(site)/method-1123.css 「6단계 디자인 비교」(기획에서 옮김)",
}} />;
}
