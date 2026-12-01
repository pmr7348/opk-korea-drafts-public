import GReveal from "@/components/g/GReveal";
import GParallax from "@/components/g/GParallax";
import RevealImgs from "@/components/c/RevealImgs";
import SketchTilt from "@/components/c/SketchTilt";
import GHeader from "@/components/g/GHeader";
import GFooter from "@/components/g/GFooter";
import Preloader from "@/components/r/Preloader";
import CompareTray from "@/components/c/CompareTray";
import "./c.css";
import "./pencil.css";
import "./preloader.css";
import "./r-base.css";
import "./m.css";
import "./sub-m.css";
import "./g.css";
import "./sub-g.css";
import "./qa-1123.css";
import "./method-1123.css";
import "./brand-1123.css";
import "./showroom-1123.css";
import "./ent-port-1123.css";
import "./enterprise-1123.css";
import "./visual-1124.css";

/**
 * v3 (nice.co.kr 참고, 2026-10-28) — 화면 전체 4칸 격자선(.g-lines) 위에 헤더(GHeader) · 본문 · 검정 푸터(GFooter).
 * 서브페이지 블록 모양은 sub-g.css(4칸 격자), 등장은 GReveal([data-rv]) — v2의 RiseIn 대신.
 * 세로 초록 띠(MShell) · 초록 푸터(MFooter)는 레이아웃에서만 뺌(파일 그대로). v2 레이아웃: _assets/legacy-pages/v3/layout-v2.tsx.txt
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Preloader />
      <div className="g-lines" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <GHeader />
      <main className="site-main c-main">{children}</main>
      <GFooter />
      <CompareTray />
      <GReveal />
      <GParallax />
      <RevealImgs />
      <SketchTilt />
    </>
  );
}
