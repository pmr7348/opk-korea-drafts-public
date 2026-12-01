import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import QuoteCTA from "@/components/QuoteCTA";
import DoorArt from "@/components/DoorArt";
import { Arrow, Container, SectionHead } from "@/components/ui";
import { audiences } from "@/content/misc";
import { products } from "@/content/products";

export function generateStaticParams() {
  return audiences.map((a) => ({ audience: a.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ audience: string }> }): Promise<Metadata> {
  const { audience: key } = await params;
  const a = audiences.find((x) => x.slug === key);
  return a ? { title: `${a.name}를 위한 OPK` } : {};
}

export default async function AudiencePage({ params }: { params: Promise<{ audience: string }> }) {
  const { audience: key } = await params;
  const a = audiences.find((x) => x.slug === key);
  if (!a) notFound();
  return (
    <>
      <PageHero crumbs={[{ label: `${a.name} 안내` }]} eyebrow={`For ${a.slug}`} title={[`${a.name}를 위한`, "OPK 시스템"]} lead={`${a.name}가 가장 먼저 찾는 정보: ${a.needs}`}>
        <div className="mt-10 flex flex-wrap gap-2">
          {audiences.map((x) => (
            <Link key={x.slug} href={`/for/${x.slug}`} className={`h-10 border px-4 text-[16px] leading-10 ${x.slug === a.slug ? "border-ink bg-ink text-paper" : "hairline hover:border-ink"}`}>{x.name}</Link>
          ))}
        </div>
      </PageHero>
      <Container className="pb-24">
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {a.links.map(([href, label], i) => (
            <Link key={href} href={href} className="group flex flex-col justify-between gap-16 bg-paper p-7 hover:bg-paper-2">
              <span className="num text-[15px] text-mountain">0{i + 1}</span>
              <span className="flex items-center justify-between text-[20px] font-semibold">{label}<Arrow /></span>
            </Link>
          ))}
        </div>
      </Container>
      <section className="section-y bg-paper-2">
        <Container>
          <SectionHead eyebrow="Recommended" title={["추천 시스템"]} />
          <div className="grid gap-6 md:grid-cols-3">
            {products.filter((p) => ["perfect-sliding", "hanger-hidden", "pocket"].includes(p.slug)).map((p) => (
              <Link key={p.slug} href={`/systems/${p.slug}`} className="group block bg-paper p-8">
                <DoorArt kind={p.door} open={0.35} className="mx-auto h-52" />
                <p className="mt-8 text-[20px] font-semibold">{p.name}</p>
                <p className="text-[15px] text-stone">{p.model} · {p.use}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <QuoteCTA />
    </>
  );
}
