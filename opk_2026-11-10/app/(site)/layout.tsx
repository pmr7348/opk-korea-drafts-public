import CHeader from "@/components/c/CHeader";
import HeaderTone from "@/components/c/HeaderTone";
import CFooter from "@/components/c/CFooter";
import RiseIn from "@/components/c/RiseIn";
import RevealImgs from "@/components/c/RevealImgs";
import SketchTilt from "@/components/c/SketchTilt";
import ConsultFab from "@/components/site/ConsultFab";
import Preloader from "@/components/r/Preloader";
import CompareTray from "@/components/site/CompareTray";
import GReveal from "@/components/g/GReveal";
import SubFx from "@/components/g/SubFx";
import SmoothScroll from "@/components/r/SmoothScroll";
import ShiftWheel from "@/components/g/ShiftWheel"; // 11-19: Shift + 휠로 모든 가로 스크롤 넘기기
import HashScroll from "@/components/g/HashScroll"; // 11-19: 주소 #이름(메뉴 「맞는 문 찾기」 등)으로 오면 그 구간으로 이동
import I18n from "@/components/site/I18n";
import "./c.css";
import "./pencil.css";
import "./preloader.css";
import "./r-base.css";
import "./sub-port-parts.css";
import "./sub-port.css";
import "./sub-home.css";
import "./tokens.css"; // 11-19 QA 3차: 색 · 여백 · 누르는 영역 토큰 (다솜 기준)
import "./qa-1120-dark-header.css"; // 11-20 QA(2단계 D): 어두운 구간 헤더 유리

/** 새 디자인(천만문화재단 참고) — 헤더 · 푸터를 새 것으로. 예전: components/site/Header · Footer
 * 11-06 서브 개편 이식: 비교함(CompareTray) · [data-rv] 등장(GReveal) · 이식 부품 CSS(sub-port-parts.css · sub-port.css) */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <ShiftWheel />
      <HashScroll />
      <Preloader />
      <CHeader />
      <HeaderTone />
      <main className="site-main c-main">{children}</main>
      <CFooter />
      <ConsultFab />
      <CompareTray />
      <GReveal />
      <SubFx />
      <RiseIn />
      <RevealImgs />
      <SketchTilt />
      <I18n />
    </>
  );
}
