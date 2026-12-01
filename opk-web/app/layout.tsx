import type { Metadata } from "next";
import Link from "next/link";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://opk.co.kr"),
  title: { default: "OPK KOREA · 중문 하드웨어 시스템", template: "%s · OPK KOREA" },
  description: "OPK의 한국 사업 브랜드 조직 OPK KOREA와 브랜드 OPK DE. 하나의 디자인, 여덟 가지 열림. Perfect System 중문 8종.",
  openGraph: { type: "website", locale: "ko_KR", siteName: "OPK KOREA" },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "OPK 코리아",
  alternateName: "OPK DE",
  url: "https://opk.co.kr",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="pb-[72px] md:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-paper focus:px-4 focus:py-2">본문 바로가기</a>
        <Header />
        <main id="main" className="min-h-screen">{children}</main>
        <Footer />
        {/* Mobile fixed quote bar */}
        <div className="fixed inset-x-0 bottom-0 z-40 border-t hairline bg-paper/95 p-3 backdrop-blur md:hidden">
          <Link href="/quote" className="flex h-14 items-center justify-center bg-signal text-[18px] font-semibold text-paper">견적 문의</Link>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </body>
    </html>
  );
}
