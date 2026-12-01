import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "3D 열림 카드 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Door motion card", title: "3D 열림 카드", desc: "CardMotion 을 카드 사진(figure) 안에 넣어요. SubCards 는 motion 만 주면 돼요.", where: "components/c/CardMotion.tsx",
  base: "/ds/components/door-card",
  importCode: `import CardMotion from "@/components/c/CardMotion";`,
  examples: [
    { id: "ex-sub", title: "SubCards 에서", code: `items={ds.map((d) => ({ ..., motion: d.method, motionName: getMethod(d.method)?.name }))}` },
    { id: "ex-raw", title: "직접 넣기", code: `<figure>
  <img src={thumb(d.image.src)} alt="" />
  <figcaption className="sg-note">AI 연출 이미지</figcaption>
  <CardMotion method={d.method} methodName={methodName} />
</figure>` },
  ],
  demo: "doorcard-states",
  props: [
    { name: "method", type: "string", desc: "방식 slug — content/motion.ts 의 영상" },
    { name: "methodName", type: "string", desc: "표시 이름(「포켓 여는 모습」), 도어는 자동으로 뺌" },
  ],
  css: [[".cm-video", "영상 — 평소 투명, figure.is-motion 이면 보임"], [".cm-note", "3D 표시"], [".cm-host", "figure 가 아닌 곳에 붙일 때(비교판)"]],
  cssNote: "정의: app/(site)/visual-1124.css 「CardMotion」",
}} />;
}
