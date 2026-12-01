import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono, Noto_Sans_SC } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../globals.css";
import { LANG, LANG_LIST } from "@/lib/lang";
import RevealIn from "@/components/fx/RevealIn";
import Parallax from "@/components/fx/Parallax";
import RevealImgs from "@/components/fx/RevealImgs";
import SketchTilt from "@/components/fx/SketchTilt";
import ShellChrome from "@/components/shell/ShellChrome";
import ShellEnd from "@/components/shell/ShellEnd";
import SubFx from "@/components/fx/SubFx";
import SmoothScroll from "@/components/fx/SmoothScroll";
import LineBars from "@/components/fx/LineBars";
/* 모양 — 앞의 것을 뒤의 것이 덮는 순서. 홈만 쓰는 모양은 app/(site)/home-rail.css(page.tsx 에서 불러옴) */
import "./c.css"; // 공통 바탕 · 서브페이지 부품(문 목록 · 상담 폼 · 표)
import "./pencil.css"; // 문 스케치 선 (생성됨: _assets/scripts/make_pencil_css.js)
import "./r-base.css"; // 1px 선 · 알약 버튼
import "./line-box.css"; // 1px 칸 · 사진 카드 호버
import "./sub-line-box.css";
import "./g.css"; // 4칸 격자 변수
import "./sub-g.css";
import "./e.css"; // 세리프 · 산세리프 섞어 쓰기
import "./sub-e.css";
import "./l2.css"; // 서브 사진 점 무늬 · 첫 화면 페이드인
import "./bars.css"; // 문장 등장 막대(LineBars) · 원 화살표
import "./sub-base.css"; // 서브페이지 블록(.sub.sm) 기본
import "./sub-parts.css"; // 문 목록 · 상담 폼 · 표
import "./sub-dark.css"; // 서브페이지 어두운 값
import "./sub-tone.css"; // 서브페이지 머리 · 띠 · 버튼
import "./sub-grid.css"; // 세로 격자선 · 가변 굵기 글자
import "./sub-shell.css"; // 짙은 초록 공통 틀(위 막대 · 끝 메뉴 · 모바일 메뉴) — 마지막에 덮음

/** 세리프 — Instrument Serif (보통 · 이탤릭), --f-is 로 (site)/e.css 의 --serif 가 받는다. 산세리프 Satoshi는 public/fonts */
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-is", display: "swap" });
/** 제목 영문 Bricolage Grotesque(--f-bg) · 작은 라벨 JetBrains Mono(--f-mono) */
const bg = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-bg", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono", display: "swap" });
/** 중국어(간체) 글자 — Pretendard 에 없는 한자는 이 글꼴로(언어팩). 중국어 페이지에서만 실제로 내려받음 */
const sc = Noto_Sans_SC({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-sc", display: "swap", preload: false });

export const metadata: Metadata = {
  title: "OPK | 한 번 달면, 더는 신경 쓰지 않는 문",
  description: "하이엔드 중문을, 우리 집에. 맞춤 고급 중문 OPK 시스템 · 파주 쇼룸 · 엔터프라이즈.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

/**
 * 최상위(root) 레이아웃. 영어 · 중국어는 scripts/i18n-gen.cjs 가 app/en · app/zh 에 이 파일을 복사해 각자 root 레이아웃이 됨(<html lang> 이 언어마다 다르게).
 * 공통 틀: ShellChrome(서브페이지 위 막대 · 흐린 유리 판 배경 · 모바일 메뉴 · 언어 바꾸기) · ShellEnd(서브페이지 끝 메뉴). 홈은 자기 위 막대 · 끝 화면이 있음.
 * 스크롤 연출: SubFx(서브 사진 커짐 · 글자 섞임) · SmoothScroll(Lenis) · LineBars(문장 등장 막대) · RevealIn · Parallax · RevealImgs · SketchTilt
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={LANG_LIST.find((l) => l.lang === LANG)!.html} className={`${serif.variable} ${sc.variable} ${bg.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
      <ShellChrome />
      <main className="site-main c-main">{children}</main>
      <ShellEnd />
      <SubFx />
      <SmoothScroll />
      <LineBars />
      <RevealIn />
      <Parallax />
      <RevealImgs />
      <SketchTilt />
      </body>
    </html>
  );
}
