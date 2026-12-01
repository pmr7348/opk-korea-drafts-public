import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import QuoteCTA from "@/components/QuoteCTA";
import DoorArt from "@/components/DoorArt";
import { Container } from "@/components/ui";
import { products } from "@/content/products";

export const metadata: Metadata = { title: "사양 비교표" };

export default function ComparePage() {
  const rows: [string, (p: (typeof products)[number]) => React.ReactNode][] = [
    ["모델", (p) => p.model],
    ["최대 문짝 하중", (p) => <span className="num font-semibold">{p.load}</span>],
    ["동작", (p) => p.motion],
    ["용도", (p) => p.use],
    ["문 두께", (p) => p.spec.thickness],
    ["유리", (p) => p.spec.glass],
    ["감속(댐핑)", (p) => p.spec.damping],
    ["구성", (p) => p.variants.map((v) => v.name).join(" · ")],
  ];
  return (
    <>
      <PageHero section="1" current="/systems/compare" crumbs={[{ href: "/systems", label: "중문 시스템" }, { label: "사양 비교표" }]} eyebrow="Compare" title={["8가지 시스템을", "한눈에 비교"]} lead="도어 이름과 사양은 확인 중입니다. 확인 전 항목은 '확인 중'으로 표시합니다." />
      <Container className="pb-32 pt-16">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] border-t border-ink text-left text-[16px]">
            <thead>
              <tr className="border-b hairline">
                <th className="w-32 py-6 align-bottom text-[14px] font-normal text-stone">항목</th>
                {products.map((p) => (
                  <th key={p.slug} className="px-3 py-6 align-bottom font-normal">
                    <Link href={`/systems/${p.slug}`} className="group block">
                      <DoorArt kind={p.door} open={0.3} className="mb-4 h-24" />
                      <span className={`block text-[17px] font-semibold group-hover:text-mountain ${p.main ? "text-mountain" : ""}`}>{p.name}</span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, fn]) => (
                <tr key={label} className="border-b hairline">
                  <td className="py-5 text-[14px] text-stone">{label}</td>
                  {products.map((p) => {
                    const v = fn(p);
                    return <td key={p.slug} className={`px-3 py-5 ${typeof v === "string" && v.includes("확인 중") ? "text-stone" : "text-graphite"}`}>{v}</td>;
                  })}
                </tr>
              ))}
              <tr>
                <td />
                {products.map((p) => (
                  <td key={p.slug} className="px-3 py-6"><Link href={`/quote?product=${p.slug}`} className="inline-flex h-10 items-center border border-ink px-4 text-[15px] font-semibold hover:bg-ink hover:text-paper">견적</Link></td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </Container>
      <QuoteCTA />
    </>
  );
}
