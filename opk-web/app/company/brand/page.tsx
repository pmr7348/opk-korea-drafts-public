import type { Metadata } from "next";
import Link from "next/link";
import CompanyHero from "@/components/company/CompanyHero";
import { Head } from "@/components/company/parts";
import { Container } from "@/components/ui";
import { brands, pendingBrands } from "@/content/misc";

export const metadata: Metadata = { title: "브랜드 소개", description: "OPK KOREA가 전개하는 브랜드" };

/** 회사 > 브랜드 소개 — 메인 도어 카드와 같은 그라데이션 카드 */
export default function BrandIndex() {
  return (
    <>
      <CompanyHero current="/company/brand" eyebrow="Brands" title={["OPK KOREA가", "전개하는 브랜드"]}
        lead="OPK KOREA는 OPK의 한국 사업 브랜드 조직으로, 아래 브랜드로 OPK의 하드웨어 시스템을 소개합니다."
        media={{ type: "image", src: "/media/de/system-opk.jpg" }} />
      <section className="section-y">
        <Container>
          <Head eyebrow="Our brand" title={["보이는 디자인,", "보이지 않는 기술"]} />
          <div className="grid gap-5 md:grid-cols-2">
            {brands.map((b) => (
              <Link key={b.slug} href={`/company/brand/${b.slug}`} className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] p-7 md:col-span-2 md:min-h-[460px] md:p-10"
                style={{ background: "radial-gradient(120% 90% at 0% 0%, #e2f2ea 0%, transparent 55%), radial-gradient(110% 90% at 100% 100%, #d5e4ee 0%, transparent 60%), linear-gradient(160deg, #f3f7f6, #e9eff2)" }}>
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-white/70 px-4 py-2 text-[15px] font-semibold text-ink backdrop-blur-md">{b.tier}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-ink backdrop-blur-md transition-colors group-hover:bg-white">
                    <svg viewBox="0 0 20 20" className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-0.5" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
                  </span>
                </div>
                <div className="grid items-end gap-8 md:grid-cols-12">
                  <div className="md:col-span-5">
                    {b.logo
                      // eslint-disable-next-line @next/next/no-img-element
                      ? <img src={b.logo} alt={b.name} className="w-[180px] transition-transform duration-[1.2s] ease-[var(--ease-door)] group-hover:scale-[1.04] md:w-[220px]" />
                      : <span className="text-[48px] font-bold">{b.name}</span>}
                  </div>
                  <div className="rounded-[22px] bg-white/55 p-6 backdrop-blur-xl md:col-span-6 md:col-start-7">
                    <p className="text-[22px] font-semibold tracking-[-0.03em]">{b.headline[0]} {b.headline[1]}</p>
                    <p className="mt-3 text-[16px] leading-relaxed text-graphite">{b.lead}</p>
                  </div>
                </div>
              </Link>
            ))}
            {pendingBrands.map((n) => (
              <div key={n} className="flex min-h-[160px] items-end justify-between rounded-[24px] bg-paper-2 p-7">
                <span className="text-[26px] font-bold tracking-[-0.03em] text-[#191f28]/25">{n}</span>
                <span className="rounded-full border border-line px-3 py-1 text-[13px] text-stone">준비 중</span>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
