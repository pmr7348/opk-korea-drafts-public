import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "안내 상자 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Callout", title: "안내 상자", desc: "SEED Callout 을 opk-form 안에서 써요.", seed: "Callout", where: "seed-design/ui/callout.tsx",
  base: "/ds/components/callout",
  importCode: `import { Callout } from "seed-design/ui/callout";`,
  examples: [{ id: "ex-err", title: "오류 요약", code: `{errCount > 0 && (
  <Callout tone="critical" role="alert" className="cf-err-sum"
    description={\`입력이 빠진 칸이 \${errCount}개 있어요. 빨간 칸을 채워 주세요.\`} />
)}` }],
  demo: "callout",
  props: [
    { name: "tone", type: "\"critical\" | \"neutral\"", desc: "오류 / 안내" },
    { name: "description", type: "ReactNode", desc: "글(필수)" },
    { name: "title", type: "ReactNode", desc: "굵은 제목(쓰지 않음)" },
    { name: "role", type: "\"alert\"", desc: "오류 요약일 때" },
  ],
  seedDoc: "seed-design.io/react/components/callout",
  css: [[".seed-callout__root", "직각(opk-components.css), 폼 안에서 위 간격 32px"]],
}} />;
}
