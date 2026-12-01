import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubHero from "@/components/sub/SubHero";
import { Btn, ConsultBanner, CountUp, DarkCards, Head, InfoPanel, SoftCard, Source, Steps, Timeline } from "@/components/sub/parts";
import StickyProcess from "@/components/sub/StickyProcess";
import GlobalNetwork from "@/components/GlobalNetwork";
import Reveal from "@/components/Reveal";
import { Container } from "@/components/ui";
import { SHOW_DRAFT, visible } from "@/content/draft";
import { companyTab, contact, corp, FOUNDED, history, keyNumbers, onboarding, process, TBA } from "@/content/company";
import { showroom } from "@/content/showroom";

/**
 * 회사 하위 페이지 (prd-02 4-2 ~ 4-6) — 모두 같은 틀:
 * 회사 하위 메뉴 탭 → 본문 → 기업 상담 배너(문의 유형: 견적). 페이지 간 이동은 상단 스티키 탭이 맡는다
 */
type Slug = "history" | "manufacturing" | "global" | "opk-korea";
const SLUGS: Slug[] = ["history", "manufacturing", "global", "opk-korea"];
export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug as Slug;
  return SLUGS.includes(slug) ? { title: companyTab(slug).title } : {};
}

const sec = "section-y";
const quoteHref = (msg: string) => `/quote?type=quote&msg=${encodeURIComponent(msg)}`;
const Consult = () => (
  <ConsultBanner eyebrow="Business" title={["거래를 검토 중이신가요?", "담당자가 바로 연락드립니다"]} lead="회사 소개 자료, 거래 방법, 견적을 함께 안내해 드립니다."
    actions={[{ href: quoteHref("회사 자료 요청"), label: "자료 요청" }, { href: "/company/opk-korea#contact", label: "연락처 보기" }]} />
);

/* ---------- 4-2. 연혁 ---------- */
function History() {
  const items = history.filter((h) => visible(h.status === "confirmed"));
  return (
    <>
      <section className={sec}>
        <Container>
          <Head eyebrow="Timeline" title={["롤러에서 시스템으로,", "해외에서 한국으로"]} lead={SHOW_DRAFT ? "1996년 롤러 부품 회사에서 시작해 한국 법인까지, OPK가 걸어온 길입니다." : "확인된 연도만 싣습니다. 본사 확인이 끝나는 대로 연도를 더해 갑니다."} />
          <Timeline items={items} />
        </Container>
      </section>
      <Consult />
    </>
  );
}

/* ---------- 4-3. 제조 · 연구 ---------- */
function Manufacturing() {
  const zones = keyNumbers.find((n) => n.key === "factoryZones");
  return (
    <>
      <section className={sec}>
        <Container>
          <Head eyebrow="Process" title={["외주 없이,", "처음부터 끝까지"]} lead="부품을 밖에 맡기지 않습니다. 설계, 금형, 가공, 조립, 검수를 한곳에서 하니 품질 기준도 하나입니다." />
          <StickyProcess steps={process} />
        </Container>
      </section>

      {/* 롤러 연구 */}
      <section className="pb-24 md:pb-36">
        <Container>
          <div className="relative grid gap-10 overflow-hidden rounded-[32px] px-6 py-14 md:px-14 md:py-20 lg:grid-cols-12 lg:items-center" style={{ background: "radial-gradient(70% 80% at 85% 110%, rgba(141,212,189,.14), transparent 60%), radial-gradient(90% 70% at 10% 0%, rgba(255,255,255,.07), transparent 60%), #050505" }}>
            <div className="lg:col-span-6">
              <Head dark eyebrow="Roller Research" title={["롤러에서 시작한 회사,", "롤러를 연구합니다"]} lead="OPK는 롤러·댐퍼에서 시작했습니다. 본사는 롤러 연구원을 따로 두고, 부드럽게 움직이고 끝에서 천천히 멈추는 롤러를 연구합니다." className="!mb-8" />
              <p className="text-[22px] font-semibold tracking-[-0.03em] text-white md:text-[26px]">“감쇠가 좋은 롤러만 만듭니다”</p>
              <Source dark>본사 슬로건, 한국어 번역문과 연구원 규모는 확인 중입니다.</Source>
            </div>
            <Reveal className="lg:col-span-5 lg:col-start-8">
              <div className="aspect-[4/5] overflow-hidden rounded-[24px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/card-hardware.jpg" alt="OPK 롤러 · 레일 클로즈업" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 생산 규모 — 확인된 값만(status confirmed일 때만 표시) */}
      {zones?.value && visible(zones.status === "confirmed") && (
        <section className="pb-24 md:pb-36">
          <Container>
            <div className="grid gap-10 rounded-[32px] bg-paper-2 p-7 md:p-14 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6"><Head eyebrow="Scale" title={["대량 납품을", "감당할 수 있는 규모"]} className="!mb-0" /></div>
              <Reveal className="rounded-[24px] bg-white p-7 md:p-10 lg:col-span-5 lg:col-start-8">
                <p className="text-[15px] text-[#6b7684]">{zones.label}</p>
                <p className="mt-3 flex items-baseline gap-1.5 text-ink">
                  <span className="num text-[56px] font-bold leading-none tracking-[-0.05em] md:text-[72px]"><CountUp value={zones.value} /></span>
                  {zones.unit && <span className="text-[20px] font-medium text-[#4e5968]">{zones.unit}</span>}
                </p>
                <p className="mt-5 border-t border-[#e5e8eb] pt-5 text-[16px] leading-[1.7] text-graphite">{SHOW_DRAFT ? "본사 생산 기지의 공장 구역 수입니다." : "본사 생산 기지의 공장 구역 수입니다. 면적·직원 수는 확인 중입니다."}</p>
                <Source>출처: {zones.source}</Source>
              </Reveal>
            </div>
          </Container>
        </section>
      )}
      {/* 품질 · 인증 — 확인된 인증 · 특허가 생기면 이 자리에 섹션을 둔다 (KC 인증은 완료 후) */}
      <Consult />
    </>
  );
}

/* ---------- 4-4. 글로벌 ---------- */
function Global() {
  return (
    <>
      <GlobalNetwork variant="company" eyebrow="Where we are" title={["본사에서 유럽 · 한국으로,", "법인이 직접 판매합니다"]}>
        <Container className="relative z-[2] pb-24 pt-6 md:pb-32">
          <p className="mx-auto max-w-xl text-center text-[17px] leading-[1.75] text-graphite">중국 중산의 본사에서 설계·생산하고, 유럽과 한국은 각 법인이 직접 판매합니다. 주요 판매 지역은 확인 중입니다.</p>
        </Container>
      </GlobalNetwork>

      <section className={sec}>
        <Container>
          <Head eyebrow="Entities" title={["누가 어디에서", "판매하나"]} lead="원산지와 판매 법인을 정확히 알려 드립니다." />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { tag: "HQ", name: "OPK 본사", place: "중국 광둥성 중산", body: "Perfect System을 설계하고 생산합니다." },
              { tag: "Europe", name: "OPK Europe", place: "독일", body: "독일 법인 OPK Europe을 통해 유럽에 판매합니다." },
              { tag: "Korea", name: "OPK 코리아", place: "한국", body: "OPK 본사의 한국 법인입니다. 국내 상담, 견적, 납품을 맡습니다." },
            ].map((e, i) => (
              <Reveal key={e.name} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-[28px] bg-paper-2 p-7 md:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-white px-3 py-1 text-[14px] font-semibold text-[#4e5968]">{e.tag}</span>
                    <span className="text-[14px] text-[#6b7684]">{e.place}</span>
                  </div>
                  <p className="mt-10 text-[26px] font-semibold tracking-[-0.03em]">{e.name}</p>
                  <p className="mt-4 border-t border-[#e5e8eb] pt-4 text-[16px] leading-[1.7] text-graphite">{e.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Source>법인별 설립 연도, 판매 국가 수, 해외 진출 연표, 납품 브랜드는 확인 중입니다.</Source>
        </Container>
      </section>
      <Consult />
    </>
  );
}

/* ---------- 4-6. OPK 코리아 ---------- */
function Korea() {
  const FLOW = [
    { who: "OPK 본사", what: "설계 · 생산", dark: false },
    { who: "OPK 코리아", what: "국내 상담 · 견적 · 주문 · 납품", dark: true },
    { who: "시공사 · 건설사", what: "현장 설치", dark: false },
  ];
  return (
    <>
      {/* 공급 구조 */}
      <section className={sec}>
        <Container>
          <Head eyebrow="Supply" title={["한국 창구는", "OPK 코리아 하나입니다"]} lead="본사가 만들고, OPK 코리아가 국내 상담부터 납품까지 맡습니다. 문의는 OPK 코리아로 하시면 됩니다." />
          <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1.3fr_auto_1fr]">
            {FLOW.flatMap((f, i) => [
              <Reveal key={f.who} delay={i * 0.1} className={`flex flex-col justify-between rounded-[28px] p-7 md:min-h-[220px] md:p-8 ${f.dark ? "bg-[#191f28] text-white" : "bg-paper-2"}`}>
                <span className={`num text-[14px] ${f.dark ? "text-mint" : "text-mountain"}`}>0{i + 1}</span>
                <div className="mt-10">
                  <p className="text-[24px] font-semibold tracking-[-0.03em] md:text-[28px]">{f.who}</p>
                  <p className={`mt-2 text-[16px] ${f.dark ? "text-white/60" : "text-graphite"}`}>{f.what}</p>
                </div>
              </Reveal>,
              ...(i < FLOW.length - 1 ? [
                <div key={`a${i}`} className="flex items-center justify-center py-1 text-[#b0b8c1]" aria-hidden>
                  <svg viewBox="0 0 24 24" className="h-7 w-7 rotate-90 md:rotate-0"><path d="M4 12h15M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
                </div>,
              ] : []),
            ])}
          </div>
        </Container>
      </section>

      {/* OPK 코리아가 하는 일 — 보증 · A/S는 확정 전 비노출 */}
      <section className="pb-24 md:pb-36">
        <Container>
          <Head eyebrow="What we do" title={["직거래해도,", "지원은 그대로 받습니다"]} />
          <DarkCards items={[
            { title: "기술 상담", desc: "현장에 맞는 도어 방식과 하드웨어를 함께 고릅니다.", tag: "Consult" },
            { title: "한국어 시공 자료", desc: "시공 설명서와 설치 영상을 한국어로 준비합니다.", tag: "Docs" },
            { title: "납품 · 시공 교육", desc: "처음 다루는 시공팀에 시공 방법을 교육합니다.", tag: "Training" },
            { title: "파주 쇼룸 운영", desc: "실물을 열고 닫아 보며 상담할 수 있습니다.", tag: "Showroom" },
          ]} />
        </Container>
      </section>

      {/* 거래 시작 방법 — 홈 '도입 과정'과 같은 데이터 */}
      <section className="bg-paper-2 py-24 md:py-36">
        <Container>
          <Head eyebrow="How to start" title={["첫 거래는", "이렇게 시작합니다"]} />
          <div className="[&_li]:bg-white"><Steps items={onboarding} /></div>
          <div className="mt-10"><Btn href={quoteHref("첫 거래 상담")}>현장 정보 보내기</Btn></div>
        </Container>
      </section>

      {/* 오시는 길 · 연락처 */}
      <section id="contact" className={`${sec} scroll-mt-[140px]`}>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div id="location" className="scroll-mt-[140px] lg:col-span-6">
            <Head eyebrow="Location" title={["오시는 길 ·", "연락처"]} lead="사무실과 쇼룸 주소, 상담 가능 시간을 확인하세요." />
            <div className="grid gap-4 sm:grid-cols-2">
              <SoftCard title="사무실" desc={contact.office ?? TBA} />
              <SoftCard title="파주 쇼룸" desc={`${contact.showroom ?? TBA} · ${showroom.status === "preopen" ? `${showroom.openDate} 오픈 예정` : "운영 중"}`} />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Btn href={showroom.map} tone="soft">네이버 지도에서 보기 ↗</Btn>
              <Btn href="/showroom#visit" tone="soft">쇼룸 방문 신청</Btn>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <InfoPanel title={`${corp.name} · ${corp.role}`} rows={[["대표 전화", contact.phone], ["이메일", contact.email], ["카카오톡", contact.kakao], ["상담 가능 시간", contact.hours]]} note={SHOW_DRAFT ? undefined : "연락처는 법인 개설 후 바로 채워집니다."} />
          </div>
        </Container>
      </section>

      {/* 일반 소비자 안내 */}
      <section className="pb-8">
        <Container>
          <div className="flex flex-col justify-between gap-8 rounded-[28px] bg-paper-2 p-7 md:flex-row md:items-center md:p-12">
            <div>
              <span className="rounded-full bg-white px-3 py-1 text-[14px] font-semibold text-[#4e5968]">개인 고객이신가요?</span>
              <p className="mt-5 text-[24px] font-semibold leading-[1.4] tracking-[-0.03em] md:text-[28px]">개인 고객에게는 가까운 연계 시공업체를<br className="hidden md:block" /> 연결해 드립니다.</p>
              <p className="mt-3 text-[16px] text-graphite">연결 방식은 준비 중입니다. 우선 문의를 남겨 주시면 안내드립니다.</p>
            </div>
            <Btn href="/quote?type=quote" tone="dark">문의 남기기</Btn>
          </div>
        </Container>
      </section>

      <ConsultBanner id="inquiry" eyebrow="Inquiry" title={["거래 방법을 확인하셨다면,", "견적부터 받아 보세요"]} lead="현장 정보만 남겨 주시면 담당자가 사양과 견적을 보내 드립니다."
        actions={[{ href: "/quote?type=quote", label: "견적 문의" }, { href: "/showroom#visit", label: "쇼룸 방문 신청" }]} />
    </>
  );
}

const PAGES: Record<Slug, { eyebrow: string; title: string[]; lead: string; media?: { type: "video" | "image"; src: string; poster?: string }; Body: () => React.JSX.Element }> = {
  history: { eyebrow: "History", title: ["1996년,", "롤러 하나에서 시작했습니다"], lead: `슬라이딩 도어 롤러 한 가지로 시작해 ${new Date().getFullYear() - FOUNDED}년. 롤러에서 시스템으로, 해외로, 그리고 한국 법인까지.`, media: { type: "image", src: "/media/factory-1.jpg" }, Body: History },
  manufacturing: { eyebrow: "Manufacturing & R&D", title: ["설계부터 조립 · 검수까지,", "직접 만듭니다"], lead: "OPK는 유통사가 아니라 제조사입니다. 하드웨어를 직접 설계하고, 금형을 만들고, 가공하고, 조립·검수합니다.", media: { type: "image", src: "/media/factory-2.jpg" }, Body: Manufacturing },
  global: { eyebrow: "Global", title: ["중국 내수용이 아니라,", "세계에서 쓰이는 시스템"], lead: "본사, 유럽 법인, 한국 법인이 각자의 시장에서 Perfect System을 판매합니다.", Body: Global },
  "opk-korea": { eyebrow: "OPK Korea", title: ["OPK 본사의", "한국 법인입니다"], lead: `${corp.name}. 본사 법인이 한국에서 직접 상담, 견적, 납품을 맡습니다.`, media: { type: "image", src: "/media/showroom.jpg" }, Body: Korea },
};

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug as Slug;
  if (!SLUGS.includes(slug)) notFound();
  const m = PAGES[slug];
  return (
    <>
      <SubHero section="5" current={companyTab(slug).path} eyebrow={m.eyebrow} title={m.title} lead={m.lead} media={m.media} />
      <m.Body />
    </>
  );
}
