import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "입력칸 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Text field", title: "입력칸", desc: "SEED TextField 를 opk-form 안에서 써요(모양은 opk-components.css).", seed: "TextField", where: "seed-design/ui/text-field.tsx",
  base: "/ds/components/text-field",
  importCode: `import { TextField, TextFieldInput, TextFieldTextarea } from "seed-design/ui/text-field";`,
  examples: [
    { id: "ex-input", title: "한 줄 + 오류", code: `<form className="opk-form">
  <TextField label="휴대폰 번호" description="일정 안내를 문자로 보내 드려요" showRequiredIndicator
    invalid={!!errors.phone} errorMessage={errors.phone} name="phone">
    <TextFieldInput type="tel" inputMode="tel" autoComplete="tel" placeholder="예) 010-1234-5678" />
  </TextField>
</form>` },
    { id: "ex-area", title: "여러 줄", code: `<TextField label="하고 싶은 말" name="memo" defaultValue={topic ? \`\${topic} 신청합니다.\` : undefined}>
  <TextFieldTextarea placeholder="예) 거실과 주방 사이에 중문을 달고 싶어요." />
</TextField>` },
  ],
  demo: "text-field",
  props: [
    { name: "label", type: "ReactNode", desc: "칸 이름" },
    { name: "description", type: "ReactNode", desc: "왜 필요한지 한 줄" },
    { name: "showRequiredIndicator", type: "boolean", desc: "* 표시" },
    { name: "invalid / errorMessage", type: "boolean / ReactNode", desc: "오류 상태와 고치는 법" },
    { name: "name / defaultValue", type: "string", desc: "폼 이름, 처음 값(값은 루트에 — 입력 요소에 주지 않음)" },
    { name: "TextFieldInput", type: "input props", desc: "type, inputMode, autoComplete, placeholder" },
  ],
  seedDoc: "seed-design.io/react/components/text-field",
  css: [[".opk-form .seed-text-input__root", "56px, 안쪽 1px stroke-field, 초점과 오류 경계"], [".opk-form .seed-field-label__root", "라벨 16px / 600"]],
  cssNote: "정의: app/opk-components.css 「입력칸」. 폼에는 꼭 className=\"opk-form\"",
}} />;
}
