import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import QuoteCTA from "@/components/QuoteCTA";
import { Button, Container, SectionHead } from "@/components/ui";
import { HARDWARE_GROUPS, hardware } from "@/content/hardware";
import { products } from "@/content/products";

export const metadata: Metadata = { title: "시스템 구성", description: "OPK Perfect System 하드웨어와 적용 가능한 도어 종류" };

const doorName = (slug: string) => products.find((p) => p.slug === slug)?.name ?? slug;

export default function HardwarePage() {
  return (
    <>
      <PageHero section="2" current="/hardware" crumbs={[{ href: "/technology", label: "기술" }, { label: "시스템 구성" }]} eyebrow="System composition" title={["도어마다 다른", "시스템 구성"]} lead="OPK DE는 문짝이 아니라 문을 움직이는 하드웨어를 공급합니다. 도어 종류마다 들어가는 하드웨어가 다르니, 부품별로 적용 가능한 도어를 확인하세요.">
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/systems" variant="line">도어 종류로 찾기</Button>
          <Button href="/quote" variant="text">견적 문의</Button>
        </div>
      </PageHero>
      <Container className="space-y-24 pb-32 pt-10">
        {HARDWARE_GROUPS.map((g) => {
          const items = hardware.filter((h) => h.group === g.id);
          return (
            <section key={g.id} id={g.id} className="scroll-mt-28">
              <SectionHead eyebrow={`Hardware · ${g.id}`} title={[g.title]} lead={g.desc} />
              <div className="border-t border-ink">
                {items.map((h) => (
                  <div key={h.slug} id={h.slug} className="grid scroll-mt-28 gap-4 border-b hairline py-7 md:grid-cols-12 md:items-center">
                    <div className="md:col-span-4">
                      <p className="text-[21px] font-semibold">{h.name}</p>
                      <p className="eyebrow mt-1 text-[12px] text-stone">{h.en}</p>
                    </div>
                    <p className="text-[16px] text-graphite md:col-span-4">{h.desc}</p>
                    <div className="md:col-span-4">
                      <p className="mb-2 text-[13px] text-stone">적용 도어</p>
                      <div className="flex flex-wrap gap-2">
                        {h.doors.map((d) => (
                          <Link key={d} href={`/systems/${d}`} className="border hairline px-3 py-1.5 text-[14px] text-graphite hover:border-mountain hover:text-mountain">{doorName(d)}</Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
        <p className="text-[15px] text-stone">일반적인 부품 구성 기준입니다. 실제 품번, 사양, 도어별 구성은 확인 중입니다.</p>
      </Container>
      <QuoteCTA />
    </>
  );
}
