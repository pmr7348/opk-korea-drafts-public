import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "카드 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Card", title: "카드", desc: "SubCards 로 구간 머리와 카드 줄을 함께 그려요.", where: "components/site/sub.tsx",
  base: "/ds/components/card",
  importCode: `import { SubCards } from "@/components/site/sub";`,
  examples: [
    { id: "ex-design", title: "디자인 카드 (비교함, 3D, 아침 / 저녁)", text: "cmp 를 주면 비교함 담기, motion 을 주면 3D 열림 카드, 저녁 사진이 있으면 아침 / 저녁 토글이 자동으로 붙어요.", code: `<SubCards title="거실 디자인" link={{ href: "/doors/spaces/living", label: "거실 문 모두 보기" }}
  items={ds.map((d) => ({ img: d.image.src, title: d.name, sub: d.mood, href: \`/doors/\${d.method}/\${d.slug}\`,
    badge: methodName, cmp: \`\${d.method}/\${d.slug}\`, motion: d.method, motionName }))} />` },
    { id: "ex-info", title: "안내 카드", code: `<SubCards title="본사 공장부터 A/S까지 다섯 단계" items={[{ badge: "01 중산", title: "부품은 본사에서 만들어요", sub: "…", img: "/media/chron/c2000.webp" }]} />` },
  ],
  demo: "card",
  props: [
    { name: "title", type: "string", desc: "구간 제목" },
    { name: "link", type: "{ href; label }", desc: "구간 머리 오른쪽 버튼" },
    { name: "items[].img / title / sub", type: "string", desc: "사진, 제목, 설명" },
    { name: "items[].href", type: "string", desc: "있으면 카드 전체가 링크 + 화살표" },
    { name: "items[].badge", type: "string", desc: "라벨(없으면 01, 02 …)" },
    { name: "items[].cmp", type: "string", desc: "비교함 id(방식/디자인)" },
    { name: "items[].motion / motionName", type: "string", desc: "3D 열림 영상 방식, 표시 이름" },
    { name: "items[].sketch", type: "string", desc: "사진 대신 손그림(방식 이름)" },
  ],
  css: [[".sg-cards", "카드 줄(4칸 격자)"], [".sg-card-k / h3 / .sg-card-s", "라벨, 제목, 설명"], [".sg-note", "연출 표시"]],
  cssNote: "정의: app/(site)/sub-g.css 「카드」 + qa-1123.css(폰 홀수 카드) + visual-1124.css(V20 같은 시작선)",
}} />;
}
