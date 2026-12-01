import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases } from "@/content/misc";
import { products } from "@/content/products";
import MediaSlot from "@/components/MediaSlot";
import QuoteCTA from "@/components/QuoteCTA";
import { Breadcrumb, Button, Container } from "@/components/ui";

export function generateStaticParams() {
  return cases.map((c) => ({ id: c.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id: key } = await params;
  const c = cases.find((x) => x.id === key);
  return c ? { title: `${c.title} 시공 사례` } : {};
}

export default async function CasePage({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const c = cases.find((x) => x.id === id);
  if (!c) notFound();
  const p = products.find((x) => x.slug === c.product)!;
  const i = cases.indexOf(c);
  const next = cases[(i + 1) % cases.length];
  return (
    <>
      <section className="pt-[72px]">
        <Container className="pt-10"><Breadcrumb items={[{ href: "/cases", label: "시공 사례" }, { label: c.title }]} /></Container>
        <Container className="grid gap-10 pb-12 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-mountain">Case {c.id.slice(1)}</p>
            <h1 className="mt-5 text-[38px] font-semibold leading-[1.1] tracking-[-0.04em] md:text-[60px]">{c.title}</h1>
          </div>
          <dl className="grid grid-cols-2 gap-6 self-end text-[16px] lg:col-span-4">
            {[["지역", c.region], ["유형 · 평형", `${c.type} ${c.size}`], ["도어", p.name], ["마감", c.finish]].map(([k, v]) => (
              <div key={k} className="border-t hairline pt-3"><dt className="text-[14px] text-stone">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>
            ))}
          </dl>
        </Container>
        <Container><MediaSlot label="메인 사진 / 시공 영상" door={p.door} open={0.35} className="aspect-[16/9] w-full" /></Container>
        <Container className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3">
          {[0.1, 0.5, 0.8].map((o, k) => <MediaSlot key={k} label={`디테일 사진 ${k + 1}`} door={p.door} open={o} className={`aspect-square ${k === 2 ? "hidden md:block" : ""}`} />)}
        </Container>
      </section>
      <Container className="flex flex-wrap items-center justify-between gap-6 py-20">
        <div className="flex flex-wrap gap-3">
          <Button href={`/systems/${p.slug}`} variant="line">{p.name} 보기</Button>
          <Button href={`/quote?product=${p.slug}`}>같은 도어 견적 문의</Button>
        </div>
        <Link href={`/cases/${next.id}`} className="text-[17px] text-graphite hover:text-ink">다음 사례 · {next.title} →</Link>
      </Container>
      <QuoteCTA product={p.slug} />
    </>
  );
}
