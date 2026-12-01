import type { Metadata } from "next";
import SubHero from "@/components/sub/SubHero";
import { NotifyForm, VisitForm } from "@/components/sub/ShowroomForms";
import { Btn, DARK_BG, GRADS, Head, Source, Steps } from "@/components/sub/parts";
import Reveal from "@/components/Reveal";
import { Container, Keep } from "@/components/ui";
import { contact, TBA } from "@/content/company";
import { seeItems, showroom, visitFlow } from "@/content/showroom";

export const metadata: Metadata = { title: "파주 쇼룸", description: "직접 열고 닫으며 확인하는 움직임. 파주 쇼룸에서 연동, 감속, 마감을 확인하고, 바로 방문을 신청하세요." };

/**
 * 쇼룸 (prd-06) — 안내와 방문 신청을 한 페이지에. 안내를 본 직후가 신청 의사가 가장 높다.
 * 1차는 "예약" 대신 "방문 신청". 예약 시스템(빈 시간 직접 고르기)은 다음 버전 — 붙일 때 #visit 의 폼을 달력으로 바꾼다.
 */
export default function ShowroomPage() {
  const pre = showroom.status === "preopen";
  return (
    <>
      <SubHero eyebrow="Showroom · Paju" title={["직접 열고 닫으며", "확인하는 움직임"]}
        lead="부드러운 감속과 마감은 화면으로 다 전해지지 않습니다. 파주 쇼룸에서 직접 밀어 보고 판단하세요."
        actions={<Btn href="#visit">방문 신청</Btn>}
        media={{ type: "image", src: "/media/showroom.jpg" }} />

      {/* 오픈 안내 */}
      <section className="py-16 md:py-24">
        <Container>
          {pre ? (
            <div className="relative grid gap-10 overflow-hidden rounded-[32px] px-6 py-12 text-white md:px-12 md:py-14 lg:grid-cols-12 lg:items-center" style={{ background: DARK_BG }}>
              <svg viewBox="0 0 400 400" className="pointer-events-none absolute -left-24 -top-24 h-[380px] w-[380px] text-mint opacity-[0.1]" aria-hidden>
                {[60, 110, 160].map((r) => <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" />)}
              </svg>
              <div className="relative lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8dd4bd] px-3 py-1 text-[13px] font-medium text-[#8dd4bd]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8dd4bd]" />오픈 준비 중</span>
                <p className="mt-6 text-[32px] font-semibold tracking-[-0.04em] md:text-[40px]">{showroom.openDate} 오픈 예정</p>
                <p className="mt-3 text-[16px] leading-[1.7] text-white/60">오픈 알림을 신청하면 문을 여는 날 가장 먼저 알려 드립니다. 지금 방문 신청을 남겨도 오픈 후 순서대로 연락드립니다.</p>
              </div>
              <div className="relative lg:col-span-6 lg:col-start-7"><NotifyForm /></div>
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-[24px] bg-[#e2f2ea] px-6 py-5 text-[17px] font-semibold text-mountain"><span className="h-2 w-2 rounded-full bg-mountain" />운영 중 · {showroom.hours ?? TBA}</div>
          )}
        </Container>
      </section>

      {/* 볼 수 있는 것 */}
      <section className="pb-24 md:pb-36">
        <Container>
          <Head eyebrow="What you'll see" title={["멀리 오실 이유,", "직접 확인할 다섯 가지"]} lead="화면으로는 다 전할 수 없는 것을 실물로 보여 드립니다." />
          <div className="grid gap-4 md:grid-cols-6">
            {seeItems.map((s, i) => (
              <Reveal key={s.key} delay={(i % 3) * 0.08} className={`group relative overflow-hidden rounded-[28px] ${i < 2 ? "md:col-span-3 aspect-[4/3]" : "md:col-span-2 aspect-[4/5]"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.photo} alt={s.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-door)] group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-7">
                  <p className="num text-[13px] text-mint">0{i + 1}</p>
                  <p className="mt-1 text-[22px] font-semibold tracking-[-0.03em]">{s.title}</p>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-white/75">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Source>전시 모델 구성은 확인 중입니다.</Source>
        </Container>
      </section>

      {/* 방문하면 하는 일 */}
      <section className="bg-paper-2 py-24 md:py-36">
        <Container>
          <Head eyebrow="On your visit" title={["한 번 방문으로,", "견적까지 끝냅니다"]} lead="시연을 보고, 그 자리에서 상담하고, 견적을 받아 가세요. 시공 교육도 이곳에서 합니다." />
          <div className="[&_li]:bg-white"><Steps items={visitFlow} /></div>
        </Container>
      </section>

      {/* 운영 방식 + 위치 */}
      <section className="section-y">
        <Container className="grid gap-4 lg:grid-cols-2">
          <div className="flex flex-col rounded-[32px] p-7 md:p-10" style={{ background: GRADS[0] }}>
            <span className="w-fit rounded-full bg-white/70 px-3 py-1 text-[14px] font-semibold text-[#4e5968]">운영 방식</span>
            <p className="mt-8 text-[28px] font-semibold leading-[1.35] tracking-[-0.035em] md:text-[34px]">한 번에 한 업체만,<br />방문 신청제로 운영합니다</p>
            <p className="mt-4 text-[16px] leading-[1.7] text-graphite">업체끼리 시간이 겹치지 않도록 방문 시간을 나눠 잡습니다. 다른 업체와 마주칠 걱정 없이 상담하세요.</p>
            <dl className="mt-auto grid gap-4 pt-10 sm:grid-cols-[1.5fr_1fr]">
              {[["운영 시간", showroom.hours], ["소요 시간", showroom.duration]].map(([k, v]) => (
                <div key={k} className="rounded-[18px] bg-white/70 p-5 backdrop-blur-md"><dt className="text-[14px] text-[#6b7684]">{k}</dt><dd className={`mt-1 text-[18px] font-semibold ${v ? "" : "text-[#b0b8c1]"}`}>{v ? <Keep text={v} /> : TBA}</dd></div>
              ))}
            </dl>
          </div>
          <div id="location" className="flex scroll-mt-[140px] flex-col rounded-[32px] bg-paper-2 p-7 md:p-10">
            <span className="w-fit rounded-full bg-white px-3 py-1 text-[14px] font-semibold text-[#4e5968]">위치</span>
            <p className="mt-8 text-[28px] font-semibold leading-[1.35] tracking-[-0.035em] md:text-[34px]">{showroom.address ?? TBA}</p>
            <p className="mt-2 text-[14px] text-[#8b95a1]">주소는 확인 중입니다. 오픈 전 다시 안내드립니다.</p>
            <a href={showroom.map} target="_blank" rel="noreferrer" className="group relative mt-8 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-[20px] bg-white slot-grid text-[#8b95a1]">
              <span className="flex flex-col items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mountain text-white shadow-[0_0_0_10px_rgba(0,82,60,.12)]"><svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden><path d="M10 18s6-5.3 6-10a6 6 0 10-12 0c0 4.7 6 10 6 10z" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="10" cy="8" r="2" fill="currentColor" /></svg></span>
                <span className="text-[15px] font-semibold text-[#191f28] group-hover:underline">네이버 지도에서 보기 ↗</span>
              </span>
            </a>
            <dl className="mt-6 grid gap-3 text-[15.5px] sm:grid-cols-2">
              <div><dt className="text-[#6b7684]">주차</dt><dd className="mt-0.5 font-medium text-[#b0b8c1]">{TBA}</dd></div>
              <div><dt className="text-[#6b7684]">대중교통</dt><dd className="mt-0.5 font-medium text-[#b0b8c1]">{TBA}</dd></div>
            </dl>
          </div>
        </Container>
      </section>

      {/* 방문 신청 — 왼쪽(모바일은 위) 대표 전화 크게, 오른쪽 신청 폼 */}
      <section id="visit" className="scroll-mt-[90px] pb-24 md:pb-36">
        <Container>
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[32px] p-7 text-white md:p-10 lg:col-span-5" style={{ background: DARK_BG }}>
              <div>
                <p className="eyebrow text-mint">Visit</p>
                <h2 className="mt-5 text-[32px] font-semibold leading-[1.25] tracking-[-0.035em] md:text-[44px]">쇼룸 방문 신청</h2>
                <p className="mt-4 text-[16px] leading-[1.7] text-white/60">전화로 바로 신청하거나 신청서를 남겨 주세요. 담당자가 연락해 일정을 확정합니다.</p>
              </div>
              <div className="mt-12">
                <p className="text-[14px] text-white/50">대표 전화로 바로 신청</p>
                {contact.phone
                  ? <a href={`tel:${contact.phone}`} className="num mt-2 block text-[40px] font-bold tracking-[-0.04em] md:text-[48px]">{contact.phone}</a>
                  : <p className="mt-2 text-[28px] font-semibold tracking-[-0.03em] text-white/40">{TBA}</p>}
                <p className="mt-6 text-[13px] text-white/40">지금은 전화나 신청서로 방문 일정을 잡습니다.</p>
              </div>
            </div>
            <div className="rounded-[32px] border border-line p-6 md:p-10 lg:col-span-7"><VisitForm /></div>
          </div>
        </Container>
      </section>
    </>
  );
}
