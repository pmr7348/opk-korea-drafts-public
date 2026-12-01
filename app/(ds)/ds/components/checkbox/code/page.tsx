import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "체크박스 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Checkbox", title: "체크박스", desc: "SEED Checkbox 를 tone brand, size large 로 써요.", seed: "Checkbox", where: "seed-design/ui/checkbox.tsx",
  base: "/ds/components/checkbox",
  importCode: `import { Checkbox } from "seed-design/ui/checkbox";`,
  examples: [{ id: "ex-agree", title: "필수 동의", code: `<Checkbox label="개인정보 수집과 이용에 동의해요 (필수)" tone="brand" size="large"
  invalid={!!errors.agree} inputProps={{ id: "c-agree", name: "agree", value: "yes" }} />` }],
  demo: "checkbox",
  props: [
    { name: "label", type: "ReactNode", desc: "무엇에 동의하는지" },
    { name: "tone", type: "\"brand\"", def: "\"brand\"", desc: "고르면 OPK 초록" },
    { name: "size", type: "\"large\"", def: "\"large\"", desc: "24px 네모" },
    { name: "checked / defaultChecked / onCheckedChange", type: "boolean", desc: "체크 상태" },
    { name: "invalid", type: "boolean", desc: "필수 미체크 — 빨간 경계" },
    { name: "inputProps", type: "InputHTMLAttributes", desc: "폼 이름, 값, id" },
  ],
  seedDoc: "seed-design.io/react/components/checkbox",
  css: [[".seed-checkmark__root", "직각(radius 0)"], [".seed-checkbox__root.seed-checkbox__root--size_large", "min-height 44px(누르는 영역)"]],
  cssNote: "정의: app/opk-components.css 「체크박스」",
}} />;
}
