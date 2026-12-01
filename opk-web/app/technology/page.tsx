import type { Metadata } from "next";
import Link from "next/link";
import SubHero from "@/components/sub/SubHero";
import TechNav from "@/components/sub/TechNav";
import SoftCloseDemo from "@/components/sub/SoftCloseDemo";
import { CeilingSection, GapDiagram } from "@/components/sub/diagrams";
import { Glyph, OpenGlyph } from "@/components/sub/glyphs";
import { ArrowIcon, Btn, ConsultBanner, DARK_BG, GRADS, Head, SoftCard, Source, Stats, TextLink } from "@/components/sub/parts";
import Reveal from "@/components/Reveal";
import { Container } from "@/components/ui";
import { getDoor } from "@/content/doors";
import { dampingTable, diffs, durability, frameColors, gaps, hiddenNumbers, systemSpecs, techNumbers, techParts } from "@/content/tech";
import { visible } from "@/content/draft";

export const metadata: Metadata = { title: "기술 · 왜 OPK인가", description: "매일 여닫는 문, 차이는 보이지 않는 곳에 있습니다. 시스템 구성 · 숨김 하드웨어 · 감속 · 마감 품질, 일반 저가형 하드웨어와 다른 네 가지." };

/**
 * 기술 (prd-04) — 한 페이지 긴 스크롤. "저가형과 무엇이 다른가" 하나의 이야기.
 * 첫 화면에서 답(차이 4개 카드) → 섹션마다 근거(숫자 · 단면) → 끝에서 쇼룸 · 기술 상담.
 * 저가형은 특정 업체 · 제품명 없이 "일반 저가형 하드웨어"로만 부른다. 가격 숫자는 쓰지 않는다.
 */

// "일반 저가형 → OPK" 한 줄 비교
function Vs({ k }: { k: (typeof diffs)[number]["key"] }) {
  const d = diffs.find((x) => x.key === k)!;
  return (
    <div className="mb-10 flex flex-wrap items-center gap-2 text-[15px]">
      <span className="rounded-full bg-[#f2f4f6] px-3 py-1.5 text-[#8b95a1]">일반 저가형 · {d.cheap}</span>
      <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#b0b8c1]" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
      <span className="rounded-full bg-[#e2f2ea] px-3 py-1.5 font-semibold text-mountain">OPK · {d.opk}</span>
    </div>
  );
}
const SEC = "scroll-mt-[140px] border-t border-line py-20 first:border-t-0 first:pt-0 md:py-28";

export default function TechnologyPage() {
  const nums = techNumbers.filter((n) => visible(n.confirmed));
  return (
    <>
      {/* 4-1. 왜 OPK인가 — 첫 화면에 답 */}
      <SubHero eyebrow="Technology · 왜 OPK인가" title={["매일 여닫는 문,", "차이는 보이지 않는 곳에 있습니다"]}
        lead="일반 저가형 하드웨어와 무엇이 다른지, 네 가지로 정리했습니다. 궁금한 차이를 눌러 바로 확인하세요."
        media={{ type: "video", src: "/media/sys-2-doors.mp4", poster: "/media/sys-2-doors.jpg" }}>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {diffs.map((d, i) => (
            <a key={d.key} href={`#${d.key}`} className="group flex flex-col justify-between rounded-[24px] p-5 transition-transform duration-500 ease-[var(--ease-door)] hover:-translate-y-1 md:p-6" style={{ background: GRADS[i % 3] }}>
              <span className="flex items-center justify-between">
                <span className="num text-[13px] font-semibold text-mountain">0{i + 1}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/70 text-ink group-hover:bg-white"><svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M10 4v12M5 11l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></span>
              </span>
              <span className="mt-8 block text-[19px] font-semibold tracking-[-0.03em] text-ink">{d.title}</span>
              <span className="mt-3 block text-[14px] text-[#8b95a1] line-through decoration-[#b0b8c1]">{d.cheap}</span>
              <span className="mt-1 block text-[15.5px] font-medium leading-[1.5] text-[#191f28]">{d.opk}</span>
            </a>
          ))}
        </div>
      </SubHero>

      {/* 숫자 띠 — 가격이 아니라 하드웨어 사양만 */}
      <section className="py-20 md:py-28">
        <Container>
          <Stats cols={nums.length as 3 | 4} items={nums.map((n) => [n.value, n.label, n.unit])} />
          <Source>{nums.map((n, i) => <span key={n.label} className="inline-block">{i > 0 && "· "}{n.label} 출처: {n.source}&nbsp;</span>)}</Source>
        </Container>
      </section>

      <TechNav variant="top" />
      <Container className="grid gap-10 pb-8 lg:grid-cols-12">
        <aside className="lg:col-span-3"><TechNav variant="side" /></aside>
        <div className="lg:col-span-9">
          {/* 4-2. 시스템 구성 */}
          <section id="system" className={SEC}>
            <Head eyebrow="01 · System" title={["레일부터 가이드까지,", "처음부터 하나로 설계했습니다"]} className="!mb-6" />
            <Vs k="system" />
            <Reveal className="relative aspect-[16/9] overflow-hidden rounded-[28px] bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/card-hardware.jpg" alt="Perfect System 하드웨어" className="h-full w-full object-cover opacity-90" />
              <span className="absolute left-5 top-5 rounded-full bg-white/70 px-3 py-1.5 text-[13px] font-semibold text-ink backdrop-blur-md">부품이 모여 조립되는 3D 영상 · 준비 중</span>
            </Reveal>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {techParts.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.05} className="rounded-[20px] bg-paper-2 p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-white text-[#191f28]"><Glyph name={p.icon} /></span>
                  <p className="mt-5 text-[17px] font-semibold tracking-[-0.02em]">{p.name}</p>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-graphite">{p.role}</p>
                </Reveal>
              ))}
            </div>
            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              {systemSpecs.map(([k, v]) => (
                <div key={k} className="rounded-[20px] border border-line p-5"><dt className="text-[14px] text-[#6b7684]">{k}</dt><dd className="num mt-1 text-[22px] font-semibold tracking-[-0.03em]">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Btn href="/resources?type=catalog" tone="soft">카탈로그 받기</Btn>
              <span className="text-[15px] text-[#8b95a1]">전체 부품은 카탈로그에서 확인하세요.</span>
            </div>
          </section>

          {/* 4-3. 숨김 하드웨어 */}
          <section id="hidden" className={SEC}>
            <Head eyebrow="02 · Hidden hardware" title={["레일은 천장 안으로,", "보이는 것은 문뿐입니다"]} className="!mb-6" />
            <Vs k="hidden" />
            <div className="grid gap-4 md:grid-cols-2">
              {(["exposed", "recessed"] as const).map((m, i) => (
                <Reveal key={m} delay={i * 0.08} className="rounded-[28px] bg-paper-2 p-6 md:p-8">
                  <span className="rounded-full bg-white px-3 py-1 text-[14px] font-semibold text-[#4e5968]">{m === "exposed" ? "천장 노출" : "천장 매립"}</span>
                  <CeilingSection mode={m} dims={m === "recessed"} className="mt-6 w-full" />
                  <p className="mt-5 text-[15.5px] leading-[1.7] text-graphite">{m === "exposed" ? "레일을 천장 아래에 달고 마감재로 감쌉니다." : "천장에 홈을 내고 레일을 넣어 보이지 않게 합니다."}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {hiddenNumbers.map((n, i) => <SoftCard key={n.label} i={i} title={n.label} value={n.value} unit={n.unit} />)}
            </div>
            <Source>히든형 숫자 출처: 히든형 제품 소개 2026</Source>
            <div className="mt-10 grid gap-4 md:grid-cols-12">
              <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[28px] md:col-span-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/card-hardware.jpg" alt="상부 레일 · 천장 마감 클로즈업" loading="lazy" className="h-full w-full object-cover" />
              </Reveal>
              <div className="flex flex-col gap-3 md:col-span-5">
                {(["hidden-hanger", "pocket"] as const).map((k) => {
                  const d = getDoor(k)!;
                  return (
                    <Link key={k} href={`/doors/${k}`} className="group flex items-center gap-4 rounded-[22px] bg-paper-2 p-5 transition-colors hover:bg-[#ebedef]">
                      <span className="flex h-12 w-14 items-center justify-center rounded-[12px] bg-white text-[#191f28]"><OpenGlyph kind={d.art} className="h-5 w-9" /></span>
                      <span className="flex-1"><span className="block text-[17px] font-semibold">{d.name}</span><span className="text-[14px] text-[#6b7684]">{d.how}</span></span>
                      <ArrowIcon />
                    </Link>
                  );
                })}
                <Link href="/resources?type=drawing" className="group flex flex-1 flex-col justify-between rounded-[22px] p-6 text-white" style={{ background: DARK_BG }}>
                  <span className="text-[14px] text-mint">설계 회사라면</span>
                  <span className="mt-6 flex items-end justify-between gap-3"><span className="text-[20px] font-semibold leading-[1.4]">도면이 필요하신가요?<br /><span className="text-[15px] font-normal text-white/55">자료실 도면 · 없으면 도면 요청</span></span><ArrowIcon className="h-5 w-5" /></span>
                </Link>
              </div>
            </div>
          </section>

          {/* 4-4. 댐핑 · 내구성 */}
          <section id="damping" className={SEC}>
            <Head eyebrow="03 · Damping" title={["매일 여닫아도,", "끝에서 천천히 멈춥니다"]} className="!mb-6" />
            <Vs k="damping" />
            <SoftCloseDemo />
            <div className="mt-10 grid gap-4 md:grid-cols-12">
              <div className="flex flex-col justify-between rounded-[28px] p-7 text-white md:col-span-5 md:p-8" style={{ background: DARK_BG }}>
                <span className="text-[14px] text-mint">롤러에서 시작한 회사</span>
                <div className="mt-16">
                  <p className="text-[24px] font-semibold leading-[1.4] tracking-[-0.03em]">“감쇠가 좋은 롤러만<br />만듭니다”</p>
                  <p className="mt-3 text-[15px] leading-[1.7] text-white/55">OPK 본사 슬로건. 1996년 롤러·댐퍼에서 시작해, 롤러 연구원을 따로 두고 있습니다.</p>
                </div>
              </div>
              <div className="rounded-[28px] bg-paper-2 p-6 md:col-span-7 md:p-8">
                <p className="text-[17px] font-semibold">도어별 감속 방식</p>
                <p className="mt-1 text-[14px] text-[#8b95a1]">양방향 감속은 모든 도어 공통이 아닙니다. 도어별로 확인하세요.</p>
                <ul className="mt-4 divide-y divide-white">
                  {dampingTable.map((r) => {
                    const d = getDoor(r.door)!;
                    return (
                      <li key={r.door} className="flex items-center justify-between gap-4 py-3.5 text-[15.5px]">
                        <Link href={`/doors/${r.door}`} className="font-medium text-ink hover:text-mountain">{d.name}</Link>
                        <span className={`text-right ${r.method ? "font-semibold text-ink" : "text-[#b0b8c1]"}`}>{r.method ?? "확인 중"}{r.note && <span className="block text-[13px] font-normal text-[#8b95a1]">{r.note}</span>}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
            {durability.length > 0 && <div className="mt-4"><Stats cols={2} items={durability.map((x) => [x.value, x.label, x.unit])} /></div>}
          </section>

          {/* 4-5. 마감 품질 */}
          <section id="finish" className={SEC}>
            <Head eyebrow="04 · Finish" title={["최고급 대신,", `문 사이 간격 ${gaps.between}mm`]} className="!mb-6" />
            <Vs k="finish" />
            <Reveal className="rounded-[28px] bg-paper-2 p-6 md:p-10"><GapDiagram gaps={gaps} /></Reveal>
            {!gaps.confirmed && <Source>간격 수치 출처: OPK 공식 제품 사이트(Linkage door). 도어별 적용 여부는 확인 중입니다.</Source>}
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/sys-2-doors.jpg" alt="프로파일 도장 클로즈업" loading="lazy" className="h-full w-full scale-125 object-cover" />
                <span className="absolute left-5 top-5 rounded-full bg-white/70 px-3 py-1.5 text-[13px] font-semibold text-ink backdrop-blur-md">프로파일 도장</span>
              </Reveal>
              <div className="flex flex-col gap-4">
                <div className="flex-1 rounded-[28px] bg-paper-2 p-7">
                  <p className="text-[14px] text-[#6b7684]">도장</p>
                  <p className="mt-2 text-[22px] font-semibold leading-[1.4] tracking-[-0.03em]">분체 도장이 아니라, 프로파일 도장</p>
                  <p className="mt-2 text-[15.5px] leading-[1.7] text-graphite">손으로 만져 보면 표면이 다릅니다. 도장 방식의 정식 명칭은 확인 중입니다.</p>
                </div>
                <div className="rounded-[28px] bg-paper-2 p-7">
                  <p className="text-[14px] text-[#6b7684]">프레임 색</p>
                  <div className="mt-4 flex gap-5">
                    {frameColors.map((c) => (
                      <span key={c.name} className="flex items-center gap-2.5 text-[16px] font-medium"><span className="h-8 w-8 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} />{c.name}</span>
                    ))}
                  </div>
                  <p className="mt-4 text-[13px] text-[#8b95a1]">그 밖의 색은 확인 중입니다.</p>
                </div>
              </div>
            </div>
            <div className="mt-8"><TextLink href="/doors">도어별 사양 보기</TextLink></div>
          </section>
        </div>
      </Container>

      {/* 페이지의 마지막 행동 — 직접 만져 보세요 */}
      <ConsultBanner eyebrow="Showroom" title={["화면으로는 다 전할 수 없습니다", "직접 만져 보세요"]} lead="파주 쇼룸에서 문을 직접 열고 닫으며 감속과 마감을 확인할 수 있습니다."
        actions={[{ href: "/showroom#visit", label: "쇼룸 방문 신청" }, { href: "/quote?type=tech", label: "기술 상담" }]} />
    </>
  );
}
