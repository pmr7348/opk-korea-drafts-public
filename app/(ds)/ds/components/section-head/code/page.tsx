import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "구간 머리 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Section head", title: "구간 머리", desc: "SubSecHead — SubCards, SubStats 같은 구간 부품 안에서도 쓰여요.", where: "components/site/sub.tsx",
  base: "/ds/components/section-head",
  importCode: `import { SubSecHead } from "@/components/site/sub";`,
  examples: [{ id: "ex-basic", title: "제목 + 설명 + 버튼", code: `<SubSecHead title="이런 점은 미리 보세요" note="달고 나서 아쉬울 수 있는 점부터 적었어요"
  link={{ href: "/doors", label: "문 방식 보기" }} />` }, { id: "ex-extra", title: "오른쪽에 토글", code: `<SubSecHead title="거실 디자인" link={link} extra={<DayEveToggle />} />` }],
  demo: "head-variants",
  props: [
    { name: "title", type: "ReactNode", desc: "구간 제목" },
    { name: "note", type: "string", desc: "한 줄 설명" },
    { name: "link", type: "{ href; label }", desc: "오른쪽 두 칸 버튼" },
    { name: "extra", type: "ReactNode", desc: "버튼 왼쪽에 둘 것(아침 / 저녁 토글)" },
  ],
  css: [[".sg-sec-head", "4칸 격자, 아래 간격 36 ~ 64px"], [".sg-sec-note", "설명"], [".sg-sec-link", "버튼 칸"]],
  cssNote: "정의: app/(site)/sub-g.css 「구간 머리」 + visual-1124.css(V22 설명 크기)",
}} />;
}
