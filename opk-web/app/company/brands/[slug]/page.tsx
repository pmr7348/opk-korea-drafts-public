import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubHero from "@/components/sub/SubHero";
import DoorCard from "@/components/sub/DoorCard";
import { ConsultBanner, Head, Source, TextLink } from "@/components/sub/parts";
import Reveal from "@/components/Reveal";
import { Container } from "@/components/ui";
import { brands, getBrandEntry } from "@/content/company";
import { doors } from "@/content/doors";

/**
 * 회사 > 브랜드 소개 > 브랜드 (prd-02 4-5). 1차는 OPK DE 하나 — brands 배열에 추가하면 페이지가 생긴다.
 * OPK DE의 색(그린 · 레드)은 이 페이지 안에서만 쓴다. 계단형 상승선 모티프는 뜻이 정해지지 않아 뺐다.
 * "DE" 뜻 설명 방식 · 포지션 문구는 결정 대기 → 쓰지 않음
 */
export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.key }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBrandEntry((await params).slug);
  return b ? { title: `${b.name} · 브랜드 소개`, description: `${b.name}는 OPK의 브랜드입니다. ${b.line}` } : {};
}

const GREEN = "#00523c", RED = "#c4261d";

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBrandEntry((await params).slug);
  if (!b) notFound();
  const list = b.doors.map((k) => doors.find((d) => d.key === k)!).filter(Boolean);
  return (
    <>
      <SubHero section="5" current="/company/brands/opk-de" eyebrow={`Brand · ${b.name}`} title={[b.line]}
        lead={`${b.name}는 OPK의 브랜드입니다. 영상과 자료에서 보신 ${b.name}, 같은 회사가 만듭니다.`}
        media={b.video ? { type: "video", ...b.video } : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={b.logo} alt={b.name} className="mt-10 w-[150px] md:w-[180px]" />
      </SubHero>

      {/* OPK와의 관계 — "다른 회사인가" 혼동을 막는다 */}
      <section className="section-y">
        <Container>
          <Head eyebrow="Relationship" title={["다른 회사가 아니라,", "OPK의 브랜드입니다"]} lead={`${b.name}는 OPK가 만든 브랜드입니다. 같은 본사가 설계하고 생산한 Perfect System을 씁니다.`} />
          <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
            <Reveal className="flex min-h-[220px] flex-col justify-between rounded-[28px] bg-paper-2 p-7 md:p-10">
              <span className="w-fit rounded-full bg-white px-3 py-1 text-[14px] font-semibold text-[#4e5968]">회사</span>
              <div className="mt-10">
                <p className="text-[32px] font-bold tracking-[-0.04em] md:text-[40px]">OPK</p>
                <p className="mt-2 text-[16px] text-graphite">하드웨어 시스템 설계 · 생산(1996~)</p>
              </div>
            </Reveal>
            <div className="flex justify-center" aria-hidden>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e5e8eb] bg-white" style={{ color: RED }}>
                <svg viewBox="0 0 24 24" className="h-5 w-5 rotate-90 md:rotate-0"><path d="M4 12h15M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </div>
            <Reveal delay={0.12} className="relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[28px] p-7 text-white md:p-10" >
              <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${GREEN} 0%, ${GREEN} 58%, ${RED} 58%, ${RED} 100%)` }} />
              <span className="relative w-fit rounded-full bg-white/15 px-3 py-1 text-[14px] font-semibold">브랜드</span>
              <div className="relative mt-10">
                <p className="text-[32px] font-bold tracking-[-0.04em] md:text-[40px]">{b.name}</p>
                <p className="mt-2 text-[16px] text-white/75">OPK Perfect System 기반 도어 브랜드</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 브랜드 콘셉트 */}
      <section className="pb-24 md:pb-36">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Head eyebrow="Concept" title={["정밀한 하드웨어를,", "간결한 디자인으로"]} className="!mb-10" />
            <ol className="space-y-3">
              {b.keywords.map((k, i) => (
                <Reveal key={k.title} delay={i * 0.08} className="flex gap-5 rounded-[20px] bg-paper-2 p-5 md:p-6">
                  <span className="num flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[14px] font-semibold text-white" style={{ background: GREEN }}>{i + 1}</span>
                  <span><span className="block text-[19px] font-semibold tracking-[-0.02em]">{k.title}</span><span className="mt-1 block text-[15.5px] text-graphite">{k.desc}</span></span>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <div className="aspect-[4/5] overflow-hidden rounded-[32px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/de/scene-3.jpg" alt={`${b.name} 대표 이미지`} className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 주요 제품 */}
      <section className="bg-paper-2 py-24 md:py-36">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Head eyebrow={`${b.name} Doors`} title={[`${b.name}로 만나는`, "도어 시스템"]} />
            <div className="mb-12 md:mb-16"><TextLink href="/doors">도어 시스템 전체</TextLink></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((d, i) => <DoorCard key={d.key} door={d} i={i} />)}
          </div>
          <Source>이 브랜드로 판매하는 도어 구성은 확인 중입니다.</Source>
        </Container>
      </section>

      <ConsultBanner eyebrow="Business" title={[`${b.name} 도입을`, "검토하고 계신가요?"]} lead="브랜드 소개서와 거래 방법을 담당자가 안내해 드립니다."
        actions={[{ href: `/quote?type=quote&msg=${encodeURIComponent(`${b.name} 브랜드 자료 요청`)}`, label: "자료 요청" }, { href: "/company/opk-korea", label: "OPK 코리아 보기" }]} />
    </>
  );
}
