import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import DownloadsTable from "@/components/DownloadsTable";
import MediaSlot from "@/components/MediaSlot";
import QuoteCTA from "@/components/QuoteCTA";
import { Container } from "@/components/ui";
import { downloads, downloadTypes, glossary } from "@/content/misc";
import { visible } from "@/content/draft";

export function generateStaticParams() {
  return downloadTypes.map((d) => ({ type: d.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> {
  const { type: key } = await params;
  const d = downloadTypes.find((x) => x.slug === key);
  return d ? { title: d.name } : {};
}

export default async function DownloadTypePage({ params }: { params: Promise<{ type: string }> }) {
  const type = (await params).type;
  const d = downloadTypes.find((x) => x.slug === type);
  if (!d) notFound();
  let body: React.ReactNode = <DownloadsTable type={type} />;

  if (type === "catalog") {
    body = (
      <>
        <div className="mb-16 grid gap-8 md:grid-cols-3">
          {downloads.filter((x) => x.type === "catalog").map((c) => (
            <div key={c.title}>
              <MediaSlot label="카탈로그 표지" className="aspect-[3/4] shadow-[24px_24px_0_-12px_#ebedef]" />
              <p className="mt-6 font-semibold">{c.title}</p>
              <p className="text-[15px] text-stone">{c.format} · {c.size}</p>
            </div>
          ))}
        </div>
        <DownloadsTable type={type} />
      </>
    );
  }
  if (type === "video") {
    body = (
      <div className="grid gap-8 md:grid-cols-3">
        {downloads.filter((x) => x.type === "video").map((v) => (
          <div key={v.title}><MediaSlot kind="video" tone="dark" label={v.size} door="three" open={0.4} className="aspect-video" /><p className="mt-4 font-semibold">{v.title}</p><p className="text-[15px] text-stone">{v.product}</p></div>
        ))}
      </div>
    );
  }
  if (type === "glossary") {
    body = (
      <table className="w-full border-t border-ink text-left text-[17px]">
        <thead><tr className="border-b hairline text-[14px] text-stone"><th className="py-4 font-normal">용어</th><th className="font-normal">영문</th><th className="font-normal">설명</th></tr></thead>
        <tbody>{glossary.map(([k, e, v]) => <tr key={k} className="border-b hairline"><td className="py-5 font-semibold">{k}</td><td className="num text-stone">{e}</td><td className="text-graphite">{v}</td></tr>)}</tbody>
      </table>
    );
  }
  if (type === "certificate") {
    body = (
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {/* 근거가 확인된 인증만 표시. KS · ISO · CE는 가데이터 표시 중에만 보임 */}
        {([["KC", "진행 중", "confirmed"], ["KS", "진행 중", "checking"], ["ISO", "준비 중", "checking"], ["CE", "준비 중", "checking"]] as const)
          .filter(([, , status]) => visible(status === "confirmed"))
          .map(([c, badge]) => (
            <div key={c} className="flex aspect-[3/4] flex-col items-center justify-center border border-dashed border-stone/50">
              <span className="num text-[32px] font-semibold text-stone">{c}</span>
              <span className="mt-3 text-[14px] text-stone">{badge}</span>
            </div>
          ))}
      </div>
    );
  }

  return (
    <>
      <PageHero section="4" current={`/downloads/${type}`} crumbs={[{ href: "/downloads", label: "다운로드" }, { label: d.name }]} eyebrow={d.en} title={[d.name]} lead={d.desc} />
      <Container className="pb-32 pt-16">{body}</Container>
      <QuoteCTA />
    </>
  );
}
