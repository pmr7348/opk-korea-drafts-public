import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "OPK | 한 번 달면, 더는 신경 쓰지 않는 문",
  description: "하이엔드 중문을, 우리 집에. 맞춤 고급 중문 OPK 시스템 · 파주 쇼룸 · 엔터프라이즈.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#111111" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
