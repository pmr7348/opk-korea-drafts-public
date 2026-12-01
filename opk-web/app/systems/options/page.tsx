import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import QuoteCTA from "@/components/QuoteCTA";
import { Container, SectionHead } from "@/components/ui";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "옵션 가이드" };

const finishes = [
  { name: "분체도장", desc: "단단한 컬러 코팅. 블랙·화이트처럼 선명한 단색에 어울립니다.", colors: [["블랙", "#1a1a1a"], ["화이트", "#f2f1ec"]] },
  { name: "아노다이징", desc: "알루미늄 표면 자체를 처리해 금속 질감이 살아납니다.", colors: [["샴페인골드", "#c9b48a"], ["실버", "#c4c6c8"], ["브론즈", "#6b5844"]] },
];
const glass = ["투명", "모루", "브론즈 투명", "아쿠아", "샤틴(불투명)"];

export default function OptionsPage() {
  return (
    <>
      <PageHero section="1" current="/systems/options" crumbs={[{ href: "/systems", label: "중문 시스템" }, { label: "옵션 가이드" }]} eyebrow="Options" title={["패널 · 색 · 유리 ·", "손잡이를 고르세요"]} lead="옵션은 계속 늘려 갈 예정입니다. 정확한 구성과 가격은 상담 시 안내드립니다." />
      <Container className="space-y-32 pb-32 pt-20">
        <section>
          <SectionHead eyebrow="Panel" title={["패널 5종"]} />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {["유리", "격자", "복층 FD", "솔리드", "혼합"].map((n, i) => (
              <Reveal key={n} delay={i * 0.05}>
                <div className="flex aspect-[3/5] items-stretch border-[6px] border-ink bg-paper-2 p-0">
                  <div className="flex-1" style={{ background: i === 0 ? "rgba(0,102,70,.06)" : i === 1 ? "repeating-linear-gradient(0deg,transparent 0 46px,#0e0f10 46px 48px)" : i === 2 ? "linear-gradient(#ebedef,#f5f6f7)" : i === 3 ? "#dfe2e5" : "linear-gradient(#dfe2e5 0 40%,rgba(0,102,70,.06) 40%)" }} />
                </div>
                <p className="mt-3 font-semibold">{n} 패널</p>
              </Reveal>
            ))}
          </div>
        </section>
        <section>
          <SectionHead eyebrow="Frame color" title={["프레임 색"]} lead="마감 방식에 따라 가격이 달라집니다. 원하는 색을 고르면 그에 맞춰 견적을 보내 드립니다." />
          <div className="grid gap-12 md:grid-cols-2">
            {finishes.map((f) => (
              <div key={f.name} className="border-t border-ink pt-6">
                <p className="text-[22px] font-semibold">{f.name}</p>
                <p className="mt-2 text-[17px] text-graphite">{f.desc}</p>
                <div className="mt-6 grid grid-cols-3 gap-4">
                  {f.colors.map(([n, c]) => (
                    <div key={n}><div className="aspect-square border hairline" style={{ background: c }} /><p className="mt-3 font-semibold">{n}</p></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[17px] text-stone">아노다이징 색은 더 늘어날 수 있습니다.</p>
        </section>
        <section>
          <SectionHead eyebrow="Glass" title={["유리"]} lead="지금은 5종으로 시작해 10종 이상으로 늘려 갈 예정입니다. 유리 두께(5mm · 8mm)는 확인 중입니다." />
          <div className="border-t border-ink">
            {glass.map((n, i) => (
              <div key={n} className="grid grid-cols-12 items-center border-b hairline py-5">
                <span className="num col-span-1 text-[14px] text-stone">0{i + 1}</span>
                <span className="col-span-11 text-[18px] font-medium">{n}</span>
              </div>
            ))}
            <div className="grid grid-cols-12 items-center border-b hairline py-5 text-stone">
              <span className="num col-span-1 text-[14px]">+</span>
              <span className="col-span-11 text-[18px]">추가 유리 · 확대 예정</span>
            </div>
          </div>
        </section>
        <section>
          <SectionHead eyebrow="Handle" title={["손잡이"]} lead="국내에서는 롱바, 슬림 매립 손잡이를 선호합니다." />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[["롱바", "h-40 w-2"], ["슬림 매립", "h-24 w-1"], ["U형", "h-20 w-8 border-4 border-l-0 bg-transparent"], ["배형", "h-16 w-6 rounded-full"]].map(([n, cls]) => (
              <div key={n} className="flex aspect-square flex-col items-center justify-center bg-paper-2">
                <span className={`block bg-ink ${cls} ${n === "U형" ? "!bg-transparent border-ink" : ""}`} />
                <p className="mt-6 font-semibold">{n}</p>
              </div>
            ))}
          </div>
        </section>
      </Container>
      <QuoteCTA />
    </>
  );
}
