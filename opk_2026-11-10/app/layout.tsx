import type { Metadata, Viewport } from "next";
import { Noto_Sans_SC } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@/design-system/seed"; // 11-25: SEED + OPK 디자인 토큰 (design-system/) — globals 보다 먼저
import "./globals.css";

/**
 * 11-16 글꼴: 영문 글자 = Jost(public/fonts/jost, globals.css 의 "OPK Latin" — 알파벳만),
 * 한글 · 숫자 · 문장부호 = Pretendard (숫자가 한글 사이에서 튀지 않게), 중문 = Noto Sans SC.
 * 글꼴 순서는 globals.css --opk-font. Noto Sans SC 는 next/font 가 빌드 때 받아 직접 내보냄(중문 글자가 있을 때만 받음).
 */
const notoSC = Noto_Sans_SC({ weight: ["300", "400", "500"], variable: "--font-noto-sc", display: "swap", preload: false });

export const metadata: Metadata = {
  title: "OPK | 한 번 달면, 더는 신경 쓰지 않는 문",
  description: "우리 집 문 자리에 맞춰 만드는 중문과 실내문. 중문 종류 8가지, OPK 파주 쇼룸 상담.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#111111" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning className={notoSC.variable}>
      <head>
        {/* 11-16 번역: English · 中文 을 고른 사람은 한국어가 깜빡이지 않게 바꿀 때까지 잠깐 가림 (components/site/I18n) */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var l=new URLSearchParams(location.search).get(lang)||localStorage.getItem(opk-lang);if(l===en||l===zh){var h=document.documentElement;h.classList.add(i18n-wait,lang-+l);h.lang=l===zh?zh-CN:en;setTimeout(function(){h.classList.remove(i18n-wait)},2500)}}catch(e){}",
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
