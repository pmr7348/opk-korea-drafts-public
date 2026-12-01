import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "푸터 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Footer", title: "푸터", desc: "GFooter 하나를 사이트 레이아웃에 넣어 모든 페이지에 붙여요.", where: "components/g/GFooter.tsx",
  base: "/ds/components/footer",
  importCode: `import GFooter from "@/components/g/GFooter";`,
  examples: [
    { id: "ex-layout", title: "레이아웃에 한 번", text: "app/(site)/layout.tsx 에서 본문 아래에 한 번만 넣어요. 사이트 지도는 components/m/sections.ts 의 SECTIONS, 회사 정보는 content/site.ts 의 contact 와 showroom 을 읽어요.", code: `<GHeader />
<main>{children}</main>
<GFooter />` },
  ],
  props: [{ name: "(없음)", type: "—", desc: "내용은 SECTIONS, contact, showroom 데이터에서" }],
  css: [[".gf", "검정 띠, 위아래 여백"], [".gf-brand / .gf-fam", "로고, 파트너 문의"], [".gf-map / .gf-row / .gf-g", "사이트 지도"], [".gf-info / .gf-legal", "회사 정보, 약관 링크"]],
  cssNote: "app/(site)/g.css 에 있어요.",
}} />;
}
