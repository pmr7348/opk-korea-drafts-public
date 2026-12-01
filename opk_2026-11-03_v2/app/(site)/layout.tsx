import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../globals.css";
import { Inter_Tight, JetBrains_Mono, Noto_Sans_SC } from "next/font/google";
import { LANG, LANG_LIST } from "@/lib/lang";
import MainHeader from "@/components/main/MainHeader";
import MainFooter from "@/components/main/MainFooter";
import RiseIn from "@/components/main/RiseIn";
import RevealImgs from "@/components/main/RevealImgs";
import SketchTilt from "@/components/main/SketchTilt";
import ConsultFab from "@/components/site/ConsultFab";
import OCursor from "@/components/story/OCursor";
import SmoothScroll from "@/components/main/SmoothScroll";
import "lenis/dist/lenis.css";
import "./base.css";
import "./pencil.css";
import "./track.css";
import "./home-track.css";
import "./site-st.css";
import "./sub-st.css";

/** 큰 영문(--f-disp) · 모노 라벨(--f-mono) */
const disp = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-disp", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono", display: "swap" });
/** 중국어(간체) 글자 — Pretendard 에 없는 한자는 이 글꼴로(--f-sc). 중국어 페이지에서만 실제로 내려받음 */
const sc = Noto_Sans_SC({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-sc", display: "swap", preload: false });

export const metadata: Metadata = {
  title: "OPK | 한 번 달면, 더는 신경 쓰지 않는 문",
  description: "하이엔드 중문을, 우리 집에. 맞춤 고급 중문 OPK 시스템 · 파주 쇼룸 · 엔터프라이즈.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#070807" };

/**
 * 최상위(root) 레이아웃 — 언어팩 때문에 예전 app/layout.tsx 를 이 파일에 합침.
 *  영어 · 중국어는 scripts/i18n-gen.cjs 가 app/en · app/zh 에 이 파일을 복사해 각자 root 레이아웃이 됨(<html lang> 이 언어마다 다르게).
 * 사이트 공통 틀 — 메인 컨셉(2026-11-03 v2): 미색 · 먹색 · 로고 「o」 · 로고 초록. site-st.css(헤더 · 메뉴 · 버튼 · 푸터) + sub-st.css(서브 본문).
 *  예전 추적 카메라 서브 테마 sub-track.css · 추적 커서 TrackCursor 는 쓰지 않음(파일은 남겨 둠).
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={LANG_LIST.find((l) => l.lang === LANG)!.html} suppressHydrationWarning className={`${disp.variable} ${mono.variable} ${sc.variable}`}>
      <body>
        <MainHeader />
        <main className="site-main c-main">{children}</main>
        <MainFooter />
        <ConsultFab />
        <RiseIn />
        <RevealImgs />
        <SketchTilt />
        <OCursor />
        <SmoothScroll />
      </body>
    </html>
  );
}
