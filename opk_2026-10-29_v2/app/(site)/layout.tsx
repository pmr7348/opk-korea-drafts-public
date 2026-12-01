import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Noto_Sans_SC } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../globals.css";
import { LANG, LANG_LIST } from "@/lib/lang";
import GReveal from "@/components/g/GReveal";
import GParallax from "@/components/g/GParallax";
import RevealImgs from "@/components/c/RevealImgs";
import SketchTilt from "@/components/c/SketchTilt";
import MoHeader from "@/components/mo/MoHeader";
import MoFooter from "@/components/mo/MoFooter";
import CompareTray from "@/components/site/CompareTray";
import MoLenis from "@/components/mo/MoLenis";
import "./c.css";
import "./pencil.css";
import "./r-base.css";
import "./m.css";
import "./sub-m.css";
import "./g.css";
import "./sub-g.css";
import "./e.css";
import "./sub-e.css";
import "./l.css";
import "./l2.css";
import "./fp.css";
import "./home-mo.css";
import "./sub-mo.css";
import "./sub-mo-parts.css";

/** v4 세리프 — Instrument Serif (보통 · 이탤릭), --f-is 로 (site)/e.css 의 --serif 가 받는다. 산세리프 Satoshi는 public/fonts */
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-is", display: "swap" });
/** 중국어(간체) 글자 — Pretendard 에 없는 한자는 이 글꼴로 (언어팩, 10-29 PM). 중국어 페이지에서만 실제로 내려받음 */
const sc = Noto_Sans_SC({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-sc", display: "swap", preload: false });

export const metadata: Metadata = {
  title: "OPK | 한 번 달면, 더는 신경 쓰지 않는 문",
  description: "한 번 달면, 더는 신경 쓰지 않는 문. 맞춤 고급 중문 「OPK 시스템」과 파주 직영 쇼룸을 안내합니다.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

/**
 * 10-29 PM 언어팩: 이 파일이 최상위(root) 레이아웃 — 예전 app/layout.tsx(_assets/legacy-pages/v6/root-layout-1029.tsx.txt)를 합침.
 *  영어 · 중국어는 scripts/i18n-gen.cjs 가 app/en · app/zh 에 이 파일을 복사해 각자 root 레이아웃이 됨(<html lang> 이 언어마다 다르게).
 * 10-29 v2: 홈(motoya 결)과 같은 헤더 · 푸터를 모든 페이지에 — MoHeader(가운데 로고 · Menu 원) · MoFooter(초록 그라데이션 + 점 세계지도).
 * 서브페이지 블록은 sub-mo.css(components/site/SubHead · sub). 예전 선과 점 틀(LHeader · LFooter · 좌표 커서 · 낟알 · 제목 점 모이기 · 큐브 전환)은 뺌.
 * 예전 CSS(c · g · e · l …)는 아직 다른 부품(문 목록 · 상담 폼 등)이 써서 남겨 둠. 예전 레이아웃: _assets/legacy-pages/v6/layout-1029.tsx.txt
 * 10-29 PM: 전체 페이지 부드러운 스크롤 Lenis(MoLenis)
 * 10-29 v2: 첫 방문 로딩 화면(LLoader) 뺌 → 페이지가 은은하게 페이드인 (l2.css .site-main 의 site-in)
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={LANG_LIST.find((l) => l.lang === LANG)!.html} className={`${serif.variable} ${sc.variable}`} suppressHydrationWarning>
      <body>
      <MoHeader />
      <main className="site-main c-main">{children}</main>
      <MoFooter />
      <CompareTray />
      <MoLenis />
      <GReveal />
      <GParallax />
      <RevealImgs />
      <SketchTilt />
      </body>
    </html>
  );
}
