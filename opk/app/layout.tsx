import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OPK KOREA | 슬라이딩 도어 하드웨어 시스템",
  description:
    "1996년부터 롤러·댐퍼를 만들어 온 OPK의 한국 법인. 상부 레일, 행거·롤러, 댐퍼, 연동 벨트, 하부 가이드를 하나로 묶은 중문 하드웨어 시스템과 견적 상담.",
};

export const viewport: Viewport = {
  themeColor: "#0b0d0c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        {/* Pretendard (한국어 본문) */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
