import type { Metadata } from "next";
import SubHero from "@/components/sub/SubHero";
import { ConsultBanner, CountUp, Head, LinkCards, Source } from "@/components/sub/parts";
import Reveal from "@/components/Reveal";
import EvolutionPanel from "@/components/company/EvolutionPanel";
import { Container } from "@/components/ui";
import { confirmedNumbers, FOUNDED } from "@/content/company";
import { SHOW_DRAFT } from "@/content/draft";

export const metadata: Metadata = { title: "OPK 소개", description: "문이 아니라, 문을 움직이는 시스템을 만듭니다. 1996년 롤러 · 댐퍼에서 시작한 슬라이딩 하드웨어 회사 OPK." };

/**
 * 회사 > OPK 소개 (prd-02 4-1) — "어떤 회사인가"에 대한 첫 답.
 * 흐름: 한 문장 정의 → 출발점 → 확인된 숫자 → 회사가 믿는 것 → 궁금한 페이지로 → 기업 상담
 */
const EVOLUTION = [
  { y: "1996", t: "롤러 · 댐퍼", d: "슬라이딩 도어 부품에서 출발" },
  { y: "→", t: "레일 · 행거 · 댐퍼 · 가이드", d: "문을 움직이는 부품 전부를" },
  { y: "Now", t: "Perfect System", d: "하나의 시스템으로 설계 · 생산" },
];
// 사진은 위쪽 검은 띠 · 오른쪽 위 로고가 잘리도록 아래 · 왼쪽 기준으로 키워서 깐다 (crop)
const BELIEFS: { title: string; desc: string; media: { type: "image" | "video"; src: string; poster?: string; crop?: string } }[] = [
  { title: "시스템", desc: "부품을 모은 것이 아니라, 처음부터 하나로 설계합니다.", media: { type: "image", src: "/media/factory-6.jpg", crop: "object-[30%_100%]" } },
  { title: "정밀", desc: "mm 단위의 간격과 마감까지 직접 맞춥니다.", media: { type: "image", src: "/media/factory-4.jpg", crop: "object-[35%_100%]" } },
  { title: "부드러운 움직임", desc: "매일 여닫는 문이 끝에서 천천히 멈추도록.", media: { type: "video", src: "/media/sys-1-door.mp4", poster: "/media/sys-1-door.jpg" } },
];

export default function AboutPage() {
  const years = new Date().getFullYear() - FOUNDED;
  // 설립 연도와 업력은 같은 정보 — 숫자가 충분하면 설립 칸에 업력을 덧붙이고, 적으면 업력을 따로 세운다
  const rest = confirmedNumbers.filter((n) => n.key !== "founded");
  const merge = rest.length >= 2;
  const facts: { key: string; label: string; value: string; unit?: string; note?: string }[] = [
    { key: "founded", label: "설립", value: String(FOUNDED), unit: "년", note: merge ? `업력 ${years}년` : undefined },
    ...rest.map((n) => ({ key: n.key, label: n.label, value: n.value!, unit: n.unit })),
    ...(merge ? [] : [{ key: "years", label: "업력", value: String(years), unit: "년" }]),
  ];
  return (
    <>
      <SubHero section="5" current="/company" eyebrow="About OPK" title={["문이 아니라,", "문을 움직이는 시스템을 만듭니다"]}
        lead="OPK는 문짝이 아니라, 문을 움직이는 레일, 롤러, 댐퍼를 만드는 하드웨어 시스템 회사입니다."
        media={{ type: "video", src: "/media/de/perfect-europe.mp4", poster: "/media/de/perfect-europe-poster.jpg" }} />

      {/* 2. 회사 한 단락 — 출발점 */}
      <section className="section-y">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6"><Head eyebrow="Since 1996" title={["롤러 하나에서", "시스템으로"]} /></div>
          <div className="space-y-5 text-[18px] leading-[1.8] text-graphite lg:col-span-5 lg:col-start-8 lg:pt-12">
            <p>OPK는 1996년 슬라이딩 도어의 롤러와 댐퍼를 만드는 회사로 시작했습니다.</p>
            <p>지금은 레일 · 행거 · 댐퍼 · 가이드를 따로 만들지 않습니다. 문을 움직이는 부품 전부를 하나의 시스템, <strong className="font-semibold text-ink">Perfect System</strong>으로 설계하고 생산합니다.</p>
          </div>
        </Container>
        <Container className="mt-16">
          <EvolutionPanel steps={EVOLUTION} image="/media/card-hardware.jpg" />
        </Container>
      </section>

      {/* 3. 핵심 숫자 — 페이지 중간을 가로로 꽉 채워 무게를 싣는 구간. 확정된 숫자만. 하위 페이지 이동은 상단 스티키 탭이 맡는다 */}
      <section className="relative isolate overflow-hidden bg-[#050505] py-24 md:py-36">
        {/* 사진 위쪽의 검은 띠 · 로고가 보이지 않도록 아래 기준으로 키워서 깐다 */}
        <img src="/media/factory-3.jpg" alt="" aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[112%] w-full object-cover object-bottom opacity-60" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,5,5,.92)_0%,rgba(5,5,5,.55)_45%,rgba(5,5,5,.85)_100%)]" />
        <Container>
          <Head center dark eyebrow="Facts" title={["확인된 사실로", "말씀드립니다"]} lead={SHOW_DRAFT ? "거래 검토에 쓰실 수 있도록, OPK의 규모를 숫자로 정리했습니다." : "거래 검토에 쓰실 수 있도록, 본사가 확인한 숫자만 싣습니다."} />
          <dl className="flex flex-wrap justify-center gap-3">
            {facts.map((f, i) => (
              <Reveal key={f.key} delay={i * 0.06} className="flex w-[calc(50%-6px)] flex-col items-center rounded-[20px] border border-white/15 bg-white/[0.08] px-4 py-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-md md:py-10 lg:w-[calc(20%-9.6px)]">
                <dt className="text-[15px] font-medium text-white/70">{f.label}</dt>
                <dd className="num mt-4 whitespace-nowrap text-[36px] font-bold leading-none tracking-[-0.05em] text-white md:text-[48px]"><CountUp value={f.value} /></dd>
                {f.unit && <dd className="mt-3 text-[15px] text-white/60">{f.unit}</dd>}
                {f.note && <dd className="mt-1 text-[13px] text-mint">{f.note}</dd>}
              </Reveal>
            ))}
          </dl>
          <div className="text-center"><Source dark>출처: {confirmedNumbers[0]?.source}.{!SHOW_DRAFT && " 직원 수, 판매 국가, 공장 면적은 확인 중입니다."}</Source></div>
        </Container>
      </section>

      {/* 4. 회사가 믿는 것 — 카드가 이어지는 페이지라 여기만 번호 · 구분선 · 사진의 세로 목록으로 리듬을 바꾼다. 위 숫자 띠가 어두우므로 흰 바탕 */}
      <section className="section-y">
        <Container>
          <Head eyebrow="What we believe" title={["“감쇠가 좋은 롤러만", "만듭니다”"]} lead="OPK 본사의 슬로건입니다. 롤러 하나에 집중해 온 회사라는 뜻을 담았습니다." />
          <ol>
            {BELIEFS.map((b, i) => (
              <li key={b.title} className="border-t border-[#e5e8eb]">
                <Reveal className="grid gap-5 py-10 md:py-12 lg:grid-cols-12 lg:gap-8">
                  <p className="num text-[15px] font-medium text-[#8b95a1] lg:col-span-2">0{i + 1}</p>
                  <div className="lg:col-span-5">
                    <p className="text-[24px] font-semibold tracking-[-0.03em] text-ink md:text-[28px]">{b.title}</p>
                    <p className="mt-3 text-[16px] leading-[1.75] text-graphite md:text-[17px]">{b.desc}</p>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-paper-2 lg:col-span-5 lg:aspect-auto lg:h-[300px]">
                    {b.media.type === "video"
                      ? <video className="absolute inset-0 h-full w-full object-cover" src={b.media.src} poster={b.media.poster} autoPlay muted loop playsInline aria-hidden />
                      : <img src={b.media.src} alt="" aria-hidden className={`absolute inset-x-0 bottom-0 h-[125%] w-full object-cover ${b.media.crop ?? ""}`} />}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="border-t border-[#e5e8eb]"><Source>슬로건 한국어 번역문은 본사 확인 중입니다.</Source></div>
        </Container>
      </section>

      {/* 5. 회사 메뉴 안내 — 궁금한 것이 사람마다 다르다 */}
      <section className="pb-8">
        <Container>
          <Head eyebrow="More about OPK" title={["궁금한 것부터", "확인해 보세요"]} />
          <LinkCards items={[
            { href: "/company/history", label: "연혁", title: ["얼마나 오래됐나", "1996년부터의 기록"], image: "/media/factory-1.jpg" },
            { href: "/company/manufacturing", label: "제조 · 연구", title: ["직접 만드는가", "설계부터 조립 · 검수까지"], image: "/media/factory-2.jpg" },
            { href: "/company/global", label: "글로벌", title: ["해외에서도 쓰이나", "본사 · 유럽 법인 · 한국 법인"], image: "/media/de/perfect-europe-poster.jpg" },
            { href: "/company/brands/opk-de", label: "브랜드 소개", title: ["OPK DE는 누구인가", "OPK의 브랜드"], image: "/media/de/eight-applications-poster.jpg" },
            { href: "/company/opk-korea", label: "OPK 코리아", title: ["한국에서는 누구와", "거래하나"], image: "/media/showroom.jpg" },
          ]} />
        </Container>
      </section>

      {/* 6. 기업 상담 */}
      <ConsultBanner eyebrow="Business" title={["거래 검토를 위한", "회사 자료가 필요하신가요?"]}
        lead="회사 소개 자료와 거래 방법을 담당자가 직접 보내 드립니다."
        actions={[{ href: "/quote?type=quote&msg=" + encodeURIComponent("회사 자료 요청"), label: "자료 요청" }, { href: "/company/opk-korea", label: "OPK 코리아 보기" }]} />
    </>
  );
}
