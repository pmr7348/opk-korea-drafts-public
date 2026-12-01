import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "헤더와 메뉴 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Header", title: "헤더와 메뉴", desc: "GHeader 하나가 PC 헤더, 펼침 메뉴, 폰 전체 메뉴를 모두 그려요.", where: "components/g/GHeader.tsx",
  base: "/ds/components/header",
  importCode: `import GHeader from "@/components/g/GHeader";   // app/(site)/layout.tsx`,
  examples: [{ id: "ex-menu", title: "메뉴 고치기", text: "메뉴 목록은 컴포넌트가 아니라 데이터에서 바꿔요.", code: `// components/m/sections.ts — SECTIONS(도어 / 브랜드 / 쇼룸 / 엔터프라이즈)와 하위 메뉴
// components/g/doorsMenu.ts — 도어 칸 묶음 재료(공간, 고르기 도움, 쇼룸 카드). 묶음 순서는 GHeader 의 DOOR_GROUPS
// GHeader HEAD — 칸마다 대표 링크(없으면 첫 하위 메뉴)
// content/site.ts — enterpriseNav(엔터프라이즈 하위 6개)` }],
  demo: "header",
  props: [{ name: "(없음)", type: "—", desc: "주소(usePathname)로 지금 갈래를 정하고, 메뉴는 데이터 파일에서 읽어요" }],
  css: [[".gh", "헤더 — 4칸 격자, 높이 96px(폰 60px)"], [".gh.drop::before", "펼침 띠(--drop-h, 가장 긴 칸을 잰 값)"], [".gh-sub", "칸 — 대표 링크 .gh-mega-all + 목록 .gh-sub-ul / .gh-mega-ul"], [".gh-cta", "상담 신청 칸"]],
  cssNote: "정의: app/(site)/g.css + qa-1123.css + visual-1124.css",
}} />;
}
