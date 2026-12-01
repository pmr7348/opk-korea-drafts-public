import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CompanyHero from "@/components/company/CompanyHero";
import { DarkCards, Head } from "@/components/company/parts";
import DoorGroups from "@/components/DoorGroups";
import { Button, Container } from "@/components/ui";
import { brands, getBrand } from "@/content/misc";

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBrand((await params).slug);
  return b ? { title: `${b.name} · 브랜드 소개`, description: b.lead } : {};
}

/** 회사 > 브랜드 소개 > 브랜드 상세 */
export default async function BrandDetail({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBrand((await params).slug);
  if (!b) notFound();
  return (
    <>
      <CompanyHero current="/company/brand" eyebrow={b.tier} title={[b.name]} lead={b.lead} media={{ type: "video", src: "/media/de/eight-applications.mp4", poster: "/media/de/eight-applications-poster.jpg" }} />
      <section className="section-y">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {b.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.logo} alt={b.name} className="mb-10 w-[160px]" />
            )}
            <Head title={[b.headline[0], ...(b.headline[1] ? [b.headline[1]] : [])]} />
          </div>
          <div className="space-y-5 text-[18px] leading-[1.8] text-graphite lg:col-span-5 lg:col-start-8 lg:pt-12">
            {b.body.map((t) => <p key={t}>{t}</p>)}
          </div>
        </Container>
        <Container className="mt-16"><DarkCards cols={3} items={b.points.map(([t, d]) => ({ title: t, desc: d }))} /></Container>
      </section>
      {b.showDoors && (
        <section className="pb-24 md:pb-32">
          <Container>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <Head eyebrow={`${b.name} Doors`} title={["어떻게 열리는 문이", "필요하세요?"]} />
              <div className="mb-12 md:mb-16"><Button href="/systems" variant="text">도어 전체 보기</Button></div>
            </div>
            <DoorGroups />
          </Container>
        </section>
      )}
    </>
  );
}
