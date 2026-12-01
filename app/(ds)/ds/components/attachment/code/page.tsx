import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "파일 첨부 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Attachment field", title: "파일 첨부", desc: "SEED AttachmentField 에 AttachmentInput 하나를 넣어요.", seed: "AttachmentField", where: "seed-design/ui/attachment-field.tsx",
  base: "/ds/components/attachment",
  importCode: `import { AttachmentField, AttachmentInput } from "seed-design/ui/attachment-field";`,
  examples: [
    { id: "ex-card", title: "명함", code: `<AttachmentField name="card" label="명함" description="사진 또는 PDF (없어도 됩니다)" maxFiles={1} accept={["image/*", ".pdf"]}>
  <AttachmentInput />
</AttachmentField>` },
  ],
  demo: "attach-kinds",
  props: [
    { name: "name", type: "string", desc: "폼으로 보낼 이름" },
    { name: "label / description", type: "ReactNode", desc: "이름 / 받는 형식과 꼭 내야 하는지" },
    { name: "maxFiles", type: "number", desc: "OPK 는 1" },
    { name: "accept", type: "string[]", desc: "받는 형식(설명과 같게)" },
  ],
  seedDoc: "seed-design.io/react/components/attachment-field",
  css: [[".seed-attachment-input-trigger__root", "직각(opk-components.css)"]],
}} />;
}
