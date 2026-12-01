import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/content/products";
import { cases, downloads } from "@/content/misc";
import { Breadcrumb, Button, Container, Pending, SectionHead, Arrow } from "@/components/ui";
import MediaSlot from "@/components/MediaSlot";
import SpecPanel from "@/components/SpecPanel";
import PlanDiagram, { SectionDiagram } from "@/components/PlanDiagram";
import { StickyQuote, Tabs } from "@/components/Interactive";
import QuoteCTA from "@/components/QuoteCTA";
import Reveal from "@/components/Reveal";
import DoorArt from "@/components/DoorArt";
import { hardwareFor } from "@/content/hardware";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: `${p.model} · ${p.summary}` } : {};
}

const OPTIONS = [
  { name: "패널", items: ["유리 패널", "격자 패널", "복층 FD 패널", "솔리드 패널", "혼합 패널"] },
  { name: "프레임 색", items: ["화이트(분체도장)", "블랙(분체도장)", "샴페인골드(아노다이징)", "실버(아노다이징)", "브론즈(아노다이징)"], swatch: ["#f2f1ec", "#1a1a1a", "#c9b48a", "#c4c6c8", "#6b5844"] },
  { name: "유리", items: ["투명", "모루", "브론즈 투명", "아쿠아", "샤틴(불투명)"] },
  { name: "손잡이", items: ["롱바", "슬림 매립", "U형", "배형"] },
];

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const panels = p.door === "three" ? 3 : p.door === "two" || p.door === "synchro" ? 2 : 1; // 도면 예시용
  const docs = downloads.filter((d) => d.product === p.name || d.product === "전체");
  const related = products.filter((x) => x.slug !== p.slug).slice(0, 3);
  const relatedCases = [...cases.filter((c) => c.product === p.slug), ...cases.filter((c) => c.product !== p.slug)].slice(0, 3);
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, model: p.model, brand: "OPK", description: p.summary };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {/* ① Hero + motion video, ② badges, ⑤ benefits */}
      <section className="pt-[72px]">
        <Container className="pt-10">
          <Breadcrumb items={[{ href: "/systems", label: "중문 시스템" }, { label: p.name }]} />
        </Container>
        <Container className="grid gap-12 pb-20 pt-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <MediaSlot kind="video" door={p.door} open={0.45} src={p.media?.video} poster={p.media?.poster} label={`① ${p.name} 동작 영상 · 닫힘 → 열림 반복`} className="aspect-[4/3] w-full" />
          </div>
          <Reveal className="flex flex-col lg:col-span-5">
            <p className="eyebrow text-mountain">OPK Perfect System 적용 도어 · {p.model}</p>
            <h1 className="mt-5 text-[40px] font-semibold leading-[1.1] tracking-[-0.04em] md:text-[56px]">{p.name}</h1>
            <p className="mt-6 text-[18px] leading-[1.75] text-graphite">{p.summary}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 bg-mountain/10 px-3 py-1 text-[14px] font-medium text-mountain">OPK Perfect System</span>
              <Pending>도어 이름 · 사양 확인 중</Pending>
              <Pending>KC 인증 진행 중</Pending>
            </div>
            <ol className="mt-10 border-t hairline">
              {p.features.map((f, i) => (
                <li key={f} className="flex gap-5 border-b hairline py-4 text-[17px]">
                  <span className="num text-[14px] text-mountain">0{i + 1}</span>{f}
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={`/quote?product=${p.slug}`}>이 도어 견적 문의</Button>
              <Button href="/downloads/catalog" variant="line">카탈로그 받기</Button>
            </div>
            <p className="mt-6 text-[15px] text-stone">{p.use}</p>
          </Reveal>
        </Container>
      </section>

      {/* ② Applied hardware — 하드웨어 회사이므로 도어 페이지에서 적용 하드웨어를 크게 노출 */}
      <section className="section-y bg-ink text-paper !pt-24">
        <Container>
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-mint">OPK Perfect System Hardware</p>
              <h2 className="mt-5 text-[32px] font-semibold tracking-[-0.035em] md:text-[48px]">{p.name}에<br />들어가는 하드웨어</h2>
            </div>
            <Link href="/hardware" className="group flex items-center gap-2 text-[17px] text-paper/80 hover:text-mint">하드웨어 전체 보기 <Arrow /></Link>
          </div>
          <div className="grid gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
            {hardwareFor(p.slug).map((h, i) => (
              <Link key={h.slug} href={`/hardware#${h.slug}`} className="group flex flex-col justify-between gap-8 bg-ink p-6 transition-colors hover:bg-ink-2 md:p-8">
                <span className="num text-[15px] text-mint">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-[21px] font-semibold">{h.name}</span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-paper/60">{h.desc}</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-[15px] text-paper/50">일반적인 부품 구성 기준입니다. 실제 품번·사양은 확인 중입니다.</p>
        </Container>
      </section>

      {/* ③ Spec */}
      <section className="section-y bg-paper-2 !pt-24">
        <Container>
          <SectionHead eyebrow="Specification" title={["핵심 사양"]} lead={p.confirmed ? "2025 카탈로그 기준 수치입니다." : "한국 출시 사양은 확인 중입니다."} />
          <SpecPanel spec={p.spec} />
        </Container>
      </section>

      {/* ④ Drawings */}
      <section className="section-y">
        <Container>
          <SectionHead eyebrow="Drawings" title={["평면 · 단면과", "간격 수치"]} lead="상부 레일이 하중을 받고, 바닥에는 핀 가이드만 고정합니다." action={<Button href="/downloads/cad" variant="text">CAD 받기</Button>} />
          <div className="grid gap-6 md:grid-cols-2">
            <figure className="border hairline bg-paper p-6 md:p-10"><PlanDiagram panels={panels} /><figcaption className="mt-4 text-[15px] text-stone">평면도 · {p.variants.map((v) => v.name).join(" / ")}</figcaption></figure>
            <figure className="border hairline bg-paper p-6 md:p-10"><SectionDiagram /><figcaption className="mt-4 text-[15px] text-stone">단면도 · 상부 매달기 구조</figcaption></figure>
          </div>
        </Container>
      </section>

      {/* ⑥ Variants */}
      <section className="pb-24 md:pb-36">
        <Container>
          <SectionHead eyebrow="Configurations" title={["구성 변형과", "적용 범위"]} lead="원하는 구성 옆 [견적]을 누르면 도어와 구성이 채워진 문의서가 열립니다." action={<Button href="/systems/calculator" variant="text">문 폭 계산기</Button>} />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-t border-ink text-left text-[17px]">
              <thead className="text-[14px] text-stone">
                <tr className="border-b hairline"><th className="py-4 font-normal">구성</th><th className="font-normal">문짝 폭</th><th className="font-normal">문 높이</th><th className="font-normal">문짝 하중</th><th className="font-normal">비고</th><th /></tr>
              </thead>
              <tbody>
                {p.variants.map((v) => (
                  <tr key={v.name} className="border-b hairline">
                    <td className="py-5 font-semibold">{v.name}</td>
                    <td className="text-graphite">{v.width}</td>
                    <td className="text-graphite">{v.height}</td>
                    <td className="num">{p.load}</td>
                    <td className="text-stone">{v.note ?? "—"}</td>
                    <td className="text-right"><Link href={`/quote?product=${p.slug}&variant=${encodeURIComponent(v.name)}`} className="inline-flex h-10 items-center border border-ink px-4 text-[15px] font-semibold hover:bg-ink hover:text-paper">견적</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* ⑦ Options */}
      <section className="section-y bg-ink text-paper">
        <Container>
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-mint">Options</p>
              <h2 className="mt-5 text-[32px] font-semibold tracking-[-0.035em] md:text-[48px]">패널 · 색 · 유리 · 손잡이</h2>
            </div>
            <Link href="/systems/options" className="group flex items-center gap-2 text-[17px] text-paper/80 hover:text-mint">옵션 가이드 <Arrow /></Link>
          </div>
          <div className="grid gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
            {OPTIONS.map((o) => (
              <div key={o.name} className="bg-ink p-6 md:p-8">
                <p className="text-[18px] font-semibold">{o.name}</p>
                <ul className="mt-6 space-y-3">
                  {o.items.map((it, i) => (
                    <li key={it} className="flex items-center gap-3 text-[16px] text-paper/70">
                      {o.swatch ? <span className="h-4 w-4 border border-paper/30" style={{ background: o.swatch[i] }} /> : <span className="h-px w-3 bg-paper/30" />}
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[15px] text-paper/50">프레임 색(분체도장·아노다이징)에 따라 가격이 달라집니다. 유리는 5종으로 시작해 10종 이상으로 늘려 갈 예정입니다.</p>
        </Container>
      </section>

      {/* ⑧ Resources */}
      <section className="section-y">
        <Container>
          <SectionHead eyebrow="Resources" title={["자료"]} />
          <Tabs
            tabs={["카탈로그", "시공 설명서", "도면 / CAD", "영상"].map((label, k) => {
              const type = ["catalog", "manual", "cad", "video"][k];
              const rows = docs.filter((d) => d.type === type);
              return {
                label,
                content: (
                  <div className="border-t hairline">
                    {(rows.length ? rows : [{ title: `${p.name} ${label}`, format: "준비 중", size: "—" }]).map((d) => (
                      <div key={d.title} className="flex items-center gap-4 border-b hairline py-5">
                        <span className="num w-14 text-[14px] text-stone">{d.format}</span>
                        <span className="flex-1 font-medium">{d.title}</span>
                        <span className="hidden text-[15px] text-stone md:inline">{d.size}</span>
                        {d.format === "준비 중"
                          ? <Link href={`/quote?type=resource&product=${p.slug}`} className="text-[15px] font-semibold text-mountain">요청하기</Link>
                          : <Link href={`/downloads/${type}`} className="text-[15px] font-semibold text-mountain">받기 ↓</Link>}
                      </div>
                    ))}
                  </div>
                ),
              };
            })}
          />
        </Container>
      </section>

      {/* ⑨ Cases + related */}
      <section className="section-y bg-paper-2">
        <Container>
          <SectionHead eyebrow="Projects" title={["시공 사례"]} action={<Button href="/cases" variant="text">사례 더 보기</Button>} />
          <div className="grid gap-6 md:grid-cols-3">
            {relatedCases.map((c) => (
              <Link key={c.id} href={`/cases/${c.id}`} className="group block">
                <MediaSlot label={`시공 사진 · ${c.size}`} door={products.find((x) => x.slug === c.product)?.door} open={0.3} className="aspect-[4/3]" />
                <p className="mt-4 font-semibold">{c.title}</p>
                <p className="text-[15px] text-stone">{c.region} · {c.finish}</p>
              </Link>
            ))}
          </div>
          <div className="mt-24">
            <p className="eyebrow mb-6 text-stone">Related systems</p>
            <div className="grid gap-px bg-line md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={`/systems/${r.slug}`} className="group flex items-center gap-6 bg-paper-2 p-6 hover:bg-paper">
                  <DoorArt kind={r.door} open={0.3} className="h-20 w-16 shrink-0" />
                  <span className="flex-1"><span className="block font-semibold">{r.name}</span><span className="text-[15px] text-stone">{r.model} · {r.use}</span></span>
                  <Arrow />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
      <QuoteCTA product={p.slug} />
      <StickyQuote href={`/quote?product=${p.slug}`} label={p.name} />
    </>
  );
}
