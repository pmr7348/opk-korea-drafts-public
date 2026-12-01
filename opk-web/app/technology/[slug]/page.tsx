import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import QuoteCTA from "@/components/QuoteCTA";
import MediaSlot from "@/components/MediaSlot";
import DoorArt from "@/components/DoorArt";
import { SectionDiagram } from "@/components/PlanDiagram";
import { CompareSlider } from "@/components/Interactive";
import { Arrow, Container, Prose, SectionHead } from "@/components/ui";
import { getTech, technologies } from "@/content/technologies";
import { products } from "@/content/products";
import { visible } from "@/content/draft";

const SHOW_APPLIED_DOORS = false as boolean;

export function generateStaticParams() {
  return technologies.map((t) => ({ slug: t.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = getTech((await params).slug);
  return t ? { title: t.name, description: t.lead } : {};
}

export default async function TechPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTech((await params).slug);
  if (!t) notFound();
  const idx = technologies.indexOf(t);
  const next = technologies[(idx + 1) % technologies.length];
  return (
    <>
      <PageHero section="2" current={`/technology/${t.slug}`} crumbs={[{ href: "/technology", label: "기술" }, { label: t.name }]} eyebrow={`${t.no} · ${t.en}`} title={[t.name]} lead={t.lead} />
      <Container>
        <MediaSlot kind="video" tone="dark" door="three" open={0.4} label={`${t.name} 동작 영상 · 클로즈업`} className="aspect-[16/9] w-full md:aspect-[21/9]" />
      </Container>
      <section className="section-y">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-mountain">How it works</p>
            <h2 className="mt-5 text-[30px] font-semibold tracking-[-0.03em] md:text-[40px]">원리</h2>
            <div className="mt-8"><Prose>{t.body.map((b) => <p key={b}>{b}</p>)}</Prose></div>
          </div>
          <div className="lg:col-span-6"><div className="border hairline p-8"><SectionDiagram /></div></div>
        </Container>
      </section>
      <section className="bg-paper-2 py-20">
        <Container className="grid grid-cols-1 gap-px bg-line md:grid-cols-3">
          {/* 근거 확인 전 수치(pending)는 숨김 — Docs/ux-writing-guide.md D8. 가데이터 표시 중에는 보임 */}
          {t.stats.filter((s) => visible(!s.pending)).map((s) => (
            <div key={s.label} className="bg-paper-2 p-8">
              <p className="text-[15px] text-stone">{s.label}</p>
              <p className="mt-4 flex items-baseline gap-1"><span className="num text-[44px] font-semibold leading-none">{s.value}</span>{s.unit && <span className="num text-graphite">{s.unit}</span>}</p>
            </div>
          ))}
        </Container>
      </section>
      <section className="section-y">
        <Container>
          <SectionHead eyebrow="Before / After" title={["일반 저가형 하드웨어와", "OPK 비교"]} lead="가운데 손잡이를 좌우로 끌어 비교하세요." />
          <CompareSlider
            before={<div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-paper-3"><DoorArt kind="two" open={0.2} className="h-[70%] opacity-60 grayscale" /><span className="text-[15px] text-stone">{t.before}</span></div>}
            after={<div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-paper-2"><DoorArt kind="three" open={0.5} className="h-[70%]" /><span className="text-[15px] font-medium text-mountain">{t.after}</span></div>}
          />
        </Container>
      </section>
      <section className="pb-24">
        <Container>
          {/* 기술별 적용 도어 데이터가 확인되기 전까지 숨김(지금은 모든 기술에 같은 3종이 나옴) */}
          {SHOW_APPLIED_DOORS && (
            <>
              <p className="eyebrow mb-6 text-stone">이 기술이 적용된 도어</p>
              <div className="grid gap-px bg-line md:grid-cols-3">
                {products.slice(0, 3).map((p) => (
                  <Link key={p.slug} href={`/systems/${p.slug}`} className="group flex items-center gap-6 bg-paper p-6 hover:bg-paper-2">
                    <DoorArt kind={p.door} open={0.3} className="h-20 w-16" />
                    <span className="flex-1 font-semibold">{p.name}</span><Arrow />
                  </Link>
                ))}
              </div>
            </>
          )}
          <Link href={`/technology/${next.slug}`} className="group mt-20 flex items-end justify-between border-t border-ink pt-8">
            <span><span className="eyebrow text-[13px] text-stone">Next · {next.no}</span><span className="mt-3 block text-[28px] font-semibold tracking-tight md:text-[40px]">{next.name}</span></span>
            <Arrow className="mb-3 h-6 w-6" />
          </Link>
        </Container>
      </section>
      <QuoteCTA />
    </>
  );
}
