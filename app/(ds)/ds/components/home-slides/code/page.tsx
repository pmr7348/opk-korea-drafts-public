import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "홈 슬라이드 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Patterns / Home slides", title: "홈 슬라이드", desc: "GSlides 에 장 목록(slides)만 넘겨요. 스크롤 위치로 --e(넓어짐 정도)와 지금 장을 계산해요.", where: "components/g/GSlides.tsx",
  base: "/ds/components/home-slides",
  importCode: `import GSlides, { type Slide } from "@/components/g/GSlides";`,
  examples: [
    { id: "ex-home", title: "홈에서", code: `const slides: Slide[] = liveMethods.map((m) => ({
  href: \`/doors/\${m.slug}\`,
  img: bannerImage[m.slug],
  en: enLines(m.en), // "Twin Sliding" → ["Twin", "Sliding"]
  name: m.name,
  desc: m.lead,
}));

<GSlides slides={slides} />` },
    { id: "ex-scroll", title: "스크롤 값", text: "구간 높이 = (1 + 0.6 + (장 수 − 0.4) × 0.62) × 화면 높이. 안쪽 무대(gs-stage)는 sticky 로 화면에 고정돼요.", code: `const INTRO = 0.6; // 넓어지는 데 쓰는 스크롤 (화면 높이 배수)
const STEP = 0.62; // 한 장에 머무는 스크롤` },
  ],
  props: [{ name: "slides", type: "{ href; img; en: [string, string]; name; desc }[]", desc: "장 목록" }],
  css: [[".gs / .gs-stage", "구간과 고정 무대"], [".gs-img / .gs-img.on", "사진, 덮으며 들어옴(clip-path)"], [".gs-txt / .gs-en / .gs-name / .gs-desc", "글"], [".gs-dots", "점 목록"]],
  cssNote: "app/(site)/home-g.css 에 있어요(홈에서만 불러옴).",
}} />;
}
