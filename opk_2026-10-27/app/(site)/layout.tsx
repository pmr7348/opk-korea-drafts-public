import CHeader from "@/components/c/CHeader";
import CFooter from "@/components/c/CFooter";
import RiseIn from "@/components/c/RiseIn";
import RevealImgs from "@/components/c/RevealImgs";
import SketchTilt from "@/components/c/SketchTilt";
import ConsultFab from "@/components/site/ConsultFab";
import CompareTray from "@/components/site/CompareTray";
import "./c.css";
import "./pencil.css";

/** 새 디자인(천만문화재단 참고) — 헤더 · 푸터를 새 것으로. 예전: components/site/Header · Footer */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CHeader />
      <main className="site-main c-main">{children}</main>
      <CFooter />
      <ConsultFab />
      <CompareTray />
      <RiseIn />
      <RevealImgs />
      <SketchTilt />
    </>
  );
}
