import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "배지 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Badge", title: "배지", desc: "SEED Badge, 사진 위 표시는 figcaption.sg-note 로 써요.", seed: "Badge", where: "seed-design/ui/badge.tsx",
  base: "/ds/components/badge",
  importCode: `import { Badge } from "seed-design/ui/badge";`,
  examples: [
    { id: "ex-badge", title: "SEED 배지", code: `<Badge tone="brand" variant="weak">상담 무료</Badge>
<Badge tone="neutral" variant="weak">오픈 준비 중</Badge>` },
    { id: "ex-note", title: "사진 위 연출 표시", code: `<figure>
  <img src={thumb(src)} alt="" />
  <figcaption className="sg-note">AI 연출 이미지</figcaption>
</figure>` },
  ],
  demo: "badge",
  props: [
    { name: "tone", type: "\"neutral\" | \"brand\"", desc: "OPK 는 두 가지만" },
    { name: "variant", type: "\"weak\" | \"solid\"", desc: "연한 바탕 / 진한 바탕" },
    { name: "children", type: "ReactNode", desc: "2 ~ 6자" },
  ],
  seedDoc: "seed-design.io/react/components/badge",
  css: [[".seed-badge__root", "직각(opk-components.css)"], [".sg-note", "사진 위 표시(sub-g.css + visual-1124.css V24 바탕 62%)"]],
}} />;
}
