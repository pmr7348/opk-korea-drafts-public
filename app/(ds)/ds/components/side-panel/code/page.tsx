import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "옆 패널 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Side panel", title: "옆 패널", desc: "SEED ResponsiveSidePanel 에 opk-czp 를 붙여 직각과 OPK 글 단계로 맞춰요.", seed: "ResponsiveSidePanel", where: "components/site/CustomizePanel.tsx",
  base: "/ds/components/side-panel",
  importCode: `import { ResponsiveSidePanelBody, ResponsiveSidePanelContent, ResponsiveSidePanelRoot } from "seed-design/ui/responsive-side-panel";`,
  examples: [
    { id: "ex-panel", title: "맞춤 옵션", code: `<ResponsiveSidePanelRoot open={open} onOpenChange={setOpen} sidePanelRootProps={{ size: "small" }}>
  <ResponsiveSidePanelContent className="opk-czp" layerIndex={93} title="나만의 문으로" description="프레임과 유리, 손잡이, 간살을 고르면 상담 신청서에 그대로 담깁니다." showHandle>
    <ResponsiveSidePanelBody>
      <Customize design={design} methodName={methodName} value={sel} onChange={setSel} />
    </ResponsiveSidePanelBody>
  </ResponsiveSidePanelContent>
</ResponsiveSidePanelRoot>` },
    { id: "ex-open", title: "본문 어디서나 열기", text: "본문의 다른 버튼은 OpenCustomize 로 같은 패널을 열어요(창 이벤트 opk:customize). 주소 끝이 #customize 여도 열려요.", code: `<OpenCustomize className="btn2">맞춤 옵션 고르기</OpenCustomize>` },
  ],
  props: [
    { name: "open / onOpenChange", type: "boolean", desc: "열림" },
    { name: "sidePanelRootProps.size", type: "\"small\"", desc: "넓은 화면 폭 480px" },
    { name: "layerIndex", type: "number", desc: "93 — 헤더(80)와 메뉴 위" },
    { name: "title / description", type: "ReactNode", desc: "대화 상자 이름과 설명" },
    { name: "showHandle", type: "boolean", desc: "폰 시트 위 손잡이" },
  ],
  seedDoc: "seed-design.io/react/components/responsive-side-panel",
  css: [[".opk-czp", "직각, 안쪽 구성(cz-*)"], [".opk-czp .seed-side-panel__closeButton", "직각 1px 선"], [".opk-czp .seed-side-panel__title", "20px 굵게"]],
  cssNote: "app/opk-components.css 의 「맞춤 옵션 패널」 묶음에 있어요.",
}} />;
}
