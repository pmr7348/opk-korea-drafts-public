import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import DownloadsTable from "@/components/DownloadsTable";
import QuoteCTA from "@/components/QuoteCTA";
import { Arrow, Container } from "@/components/ui";
import { downloadTypes } from "@/content/misc";

export const metadata: Metadata = { title: "다운로드", description: "카탈로그 · 시공 설명서 · 도면/CAD · 영상" };

export default function DownloadsPage() {
  return (
    <>
      <PageHero section="4" current="/downloads" crumbs={[{ label: "다운로드" }]} eyebrow="Downloads" title={["필요한 자료를", "바로 받으세요"]} lead="로그인 없이 받을 수 있습니다. 찾는 자료가 없으면 견적 문의로 요청해 주세요." />
      <Container className="pb-24 pt-16">
        <div className="mb-20 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {downloadTypes.map((d) => (
            <Link key={d.slug} href={`/downloads/${d.slug}`} className="group flex flex-col justify-between gap-12 bg-paper p-7 hover:bg-paper-2">
              <span className="eyebrow text-[13px] text-stone">{d.en}</span>
              <span>
                <span className="flex items-center justify-between text-[22px] font-semibold">{d.name}<Arrow /></span>
                <span className="mt-1 block text-[15px] text-graphite">{d.desc}</span>
              </span>
            </Link>
          ))}
        </div>
        <DownloadsTable />
      </Container>
      <QuoteCTA />
    </>
  );
}
