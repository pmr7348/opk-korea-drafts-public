import Reveal from "./Reveal";
import { Container } from "./ui";
import { ArrowIcon, Btn, Head, Tag, TextLink } from "./sub/parts";
import { showroom } from "@/content/showroom";

/**
 * 홈 '파주 쇼룸' (prd-01 8번) — 무빙 시스템 섹션이 움직임을 보여 주므로 여기서는 '방문'에 집중:
 * 방문하면 하는 일(실물 비교 · 예약제 · 시공 교육) + 위치 + 방문 신청.
 * 사진은 파주 쇼룸 3D 시안(실제 완공 사진 아님) — 완공 후 public/media/showroom.jpg 교체하고 '3D 시안' 배지 제거.
 */
const POINTS = [
  { title: "도어 방식별 실물 전시", desc: "현장에 맞는 방식을 실물로 비교합니다." },
  { title: "한 번에 한 업체만", desc: "방문 신청제로 운영해 다른 업체와 시간이 겹치지 않습니다." },
  { title: "시공 교육도 이곳에서", desc: "처음 다루는 하드웨어도 시공 방법을 배워 갈 수 있습니다." },
];

export default function HomeShowroom() {
  const pre = showroom.status === "preopen";
  return (
    <section className="bg-paper-2 py-24 md:py-36" aria-label="파주 쇼룸">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <Tag tone="mint">{pre ? `${showroom.openDate} 오픈 예정` : "운영 중"}</Tag>
          <Head eyebrow="Showroom · Paju" title={["한 번 방문으로,", "견적까지 끝냅니다"]}
            lead="도어 실물을 보며 현장에 맞는 방식과 사양을 그 자리에서 정합니다." className="mt-6 mb-10! md:mb-10!" />

          <ol className="border-t border-line">
            {POINTS.map((p, i) => (
              <li key={p.title} className="flex gap-4 border-b border-line py-5">
                <span className="num pt-0.5 text-[14px] font-semibold text-mountain">0{i + 1}</span>
                <div>
                  <p className="text-[18px] font-semibold tracking-[-0.02em] text-ink">{p.title}</p>
                  <p className="mt-1 text-[15.5px] leading-[1.65] text-graphite">{p.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          {showroom.address && (
            <p className="mt-6 text-[15.5px] text-graphite"><span className="mr-3 font-semibold text-ink">위치</span>{showroom.address}</p>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Btn href="/showroom#visit">방문 신청하기 <ArrowIcon /></Btn>
            <TextLink href="/showroom">쇼룸 안내 보기</TextLink>
          </div>
          {pre && <p className="mt-4 text-[14px] text-[#8b95a1]">지금 신청하면 오픈 후 순서대로 연락드립니다.</p>}
        </div>

        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[#e9ecef] lg:col-span-6 lg:col-start-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/showroom.jpg" alt="OPK 파주 쇼룸 3D 시안" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute left-5 top-5 rounded-full bg-black/40 px-3 py-1 text-[13px] font-medium text-white backdrop-blur-md">3D 시안</span>
        </Reveal>
      </Container>
    </section>
  );
}
