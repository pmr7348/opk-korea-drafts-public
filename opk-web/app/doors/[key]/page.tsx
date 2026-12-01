import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SubHero from "@/components/sub/SubHero";
import DoorCard from "@/components/sub/DoorCard";
import Door3D from "@/components/Door3D";
import SpecTable from "@/components/sub/SpecTable";
import StickyCTA from "@/components/sub/StickyCTA";
import ResourceAction from "@/components/sub/ResourceAction";
import { CeilingSection, TopView } from "@/components/sub/diagrams";
import { Glyph } from "@/components/sub/glyphs";
import { ConsultBanner, DARK_BG, GRADS, Head, Rail, SoftCard, TextLink } from "@/components/sub/parts";
import Reveal from "@/components/Reveal";
import { Container } from "@/components/ui";
import { doors, getDoor, SPACE_PHOTOS, SPEC_SOURCE, type InstallMode } from "@/content/doors";
import { hasVideo, LANG_LABEL, publicResources, requestHref, RES_TYPES } from "@/content/resources";

/**
 * 도어 상세 템플릿 (prd-03 4-2) — 8종이 같은 템플릿, 데이터만 다르다.
 * 주인공은 문이 아니라 하드웨어. 데이터가 없는 섹션은 렌더링하지 않는다 (최소 구성: 상단 · 특징 · 사양 · 자료 · 문의).
 */
export function generateStaticParams() {
  return doors.map((d) => ({ key: d.key }));
}
export async function generateMetadata({ params }: { params: Promise<{ key: string }> }): Promise<Metadata> {
  const d = getDoor((await params).key);
  return d ? { title: d.name, description: `${d.alias} · ${d.lead}` } : {};
}

const INSTALL: Record<InstallMode, { name: string; desc: string }> = {
  exposed: { name: "천장 노출", desc: "레일을 천장 아래에 달고 마감재로 감쌉니다. 이미 마감된 천장에도 설치할 수 있습니다." },
  recessed: { name: "천장 매립", desc: "천장 안으로 레일을 넣어, 문 위에 레일이 보이지 않습니다." },
  frame: { name: "문틀 설치", desc: "문틀에 힌지로 다는 방식입니다. 천장 공사가 필요 없습니다." },
};

export default async function DoorPage({ params }: { params: Promise<{ key: string }> }) {
  const d = getDoor((await params).key);
  if (!d) notFound();
  const idx = doors.indexOf(d);
  const others = doors.filter((x) => x.key !== d.key);
  const quote = `/quote?type=quote&door=${d.key}`;
  const docs = RES_TYPES.map((t) => {
    const own = publicResources.filter((r) => r.type === t.key && (r.door === d.key || (t.key === "catalog" && r.door === "all")));
    return { t, rows: own.length ? own : [{ id: `${t.key}-${d.key}-req`, name: `${d.name} ${t.label}`, type: t.key, door: d.key, lang: null, format: "", file: null, public: true }] };
  });
  const video = d.install?.videoDoor && hasVideo(d.key);
  const ld = { "@context": "https://schema.org", "@type": "Product", name: d.name, brand: "OPK", description: d.lead, category: "Sliding door hardware system" };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {/* 1. 상단 — 찾던 문이 맞는지 확인 + 바로 문의 */}
      <SubHero eyebrow={`${d.main ? "메인 시스템 · " : ""}${d.alias}`} title={[d.name]} lead={d.lead}
        actions={<><Link href={quote} className="group inline-flex h-14 items-center gap-2 rounded-[14px] bg-[#191f28] px-7 text-[17px] font-semibold text-white transition-colors hover:bg-black">이 도어로 견적 문의</Link><Link href={`/resources?type=catalog&door=${d.key}`} className="inline-flex h-14 items-center rounded-[14px] bg-[#191f28]/[0.07] px-7 text-[17px] font-semibold text-[#191f28] transition-colors hover:bg-[#191f28]/[0.12]">카탈로그 받기</Link></>}
        media={d.media ? { type: "video", src: d.media.video, poster: d.media.poster } : undefined}
        visual={<div className="absolute inset-0" style={{ background: GRADS[0] }}><div className="absolute inset-x-0 top-[6%] h-[88%]"><Door3D slug={d.model3d} open={0.55} /></div></div>} />

      {/* 2. 핵심 특징 3개 */}
      <section className="section-y">
        <Container>
          <Head eyebrow="Key features" title={["사양표 전에,", "이 도어의 차이부터"]} />
          <div className="grid gap-4 md:grid-cols-3">
            {d.features.map((f, i) => <SoftCard key={f.title} i={i} icon={<Glyph name={f.icon} />} title={f.title} value={f.value} unit={f.unit} />)}
          </div>
        </Container>
      </section>

      {/* 3. 열리는 방식 (행거는 숨김 구조) */}
      {(d.motion || d.hiddenStructure) && (
        <section className="pb-24 md:pb-36">
          <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              {d.hiddenStructure ? (
                <>
                  <Head eyebrow="Hidden structure" title={["레일은 천장 속,", "보이는 것은 문뿐"]} lead="천장에 홈을 내고 레일을 넣습니다. 문 위로 레일·롤러가 드러나지 않습니다." className="!mb-8" />
                  <TextLink href="/technology#hidden">숨김 하드웨어 기술 보기</TextLink>
                </>
              ) : (
                <>
                  <Head eyebrow="How it opens" title={["이름보다,", "움직임으로 확인하세요"]} className="!mb-8" />
                  <div className="space-y-3 text-[17px] leading-[1.75] text-graphite md:text-[18px]">{d.motion!.desc.map((t) => <p key={t}>{t}</p>)}</div>
                </>
              )}
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              {d.hiddenStructure ? (
                <Reveal className="rounded-[32px] bg-paper-2 p-6 md:p-10"><CeilingSection mode="recessed" dims /></Reveal>
              ) : d.motion!.modes ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {d.motion!.modes.map((m, k) => (
                    <Reveal key={m.name} delay={k * 0.1}>
                      <div className="h-full rounded-[28px] p-6 md:p-7" style={{ background: GRADS[k % 3] }}>
                        <span className="rounded-full bg-white/70 px-3 py-1 text-[14px] font-semibold text-[#4e5968]">{m.name}</span>
                        <TopView kind={d.art} variant={k} className="mt-8 w-full" />
                        <p className="mt-6 text-[15.5px] text-graphite">{m.desc}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              ) : (
                <Reveal><div className="rounded-[32px] p-8 md:p-12" style={{ background: GRADS[1] }}>
                  <p className="text-[14px] font-semibold text-[#4e5968]">위에서 본 모습</p>
                  <TopView kind={d.art} className="mt-6 w-full" />
                </div></Reveal>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* 4. 대표 부품 */}
      <section className="bg-paper-2 py-24 md:py-36">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Head eyebrow="Hardware" title={[`${d.name}에`, "들어가는 하드웨어"]} lead="문이 아니라, 문을 움직이는 부품을 공급합니다." />
            <div className="mb-12 md:mb-16"><TextLink href={`/resources?type=catalog&door=${d.key}`}>전체 부품은 카탈로그에서</TextLink></div>
          </div>
          <div className={`grid gap-4 sm:grid-cols-2 ${d.parts.length >= 5 ? "lg:grid-cols-5" : d.parts.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {d.parts.map((p, i) => (
              <Reveal key={p.name + i} delay={i * 0.06} className="flex flex-col rounded-[24px] bg-white p-6">
                <div className="flex aspect-[4/3] items-center justify-center rounded-[18px] text-[#191f28]" style={{ background: GRADS[i % 3] }}><Glyph name={p.icon} className="h-14 w-14" /></div>
                <p className="num mt-5 text-[13px] text-mountain">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-1 text-[19px] font-semibold tracking-[-0.02em]">{p.name}</p>
                <p className="mt-2 text-[15px] leading-[1.65] text-graphite">{p.role}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. 시스템 사양표 */}
      <section className="section-y">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><Head eyebrow="Specification" title={["현장 조건을", "숫자로 확인"]} lead="견적 전에 문짝 하중, 폭, 두께를 먼저 확인하세요." /></div>
          <div className="lg:col-span-8"><SpecTable specs={d.specs} source={SPEC_SOURCE} /></div>
        </Container>
      </section>

      {/* 6. 설치 방식 / 설치 조건 */}
      {d.install && (d.install.modes.length > 0 || video) && (
        <section className="pb-24 md:pb-36">
          <Container>
            <Head eyebrow="Installation" title={["우리도 설치할 수 있을까,", "설치 방식부터"]} />
            <div className={`grid gap-4 ${d.install.modes.length + (video ? 1 : 0) >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
              {d.install.modes.map((m, i) => (
                <Reveal key={m} delay={i * 0.08} className="rounded-[28px] bg-paper-2 p-6 md:p-8">
                  <CeilingSection mode={m} />
                  <p className="mt-6 text-[21px] font-semibold tracking-[-0.03em]">{INSTALL[m].name}</p>
                  <p className="mt-2 text-[15.5px] leading-[1.7] text-graphite">{INSTALL[m].desc}</p>
                </Reveal>
              ))}
              {video && (
                <Link href={`/resources?type=video&door=${d.key}`} className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[28px] p-6 text-white md:p-8" style={{ background: DARK_BG }}>
                  <span className="w-fit rounded-full border border-[#8dd4bd] px-3 py-1 text-[13px] font-medium text-[#8dd4bd]">Install guide</span>
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20"><svg viewBox="0 0 10 10" className="ml-1 h-5 w-5" aria-hidden><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg></span>
                  <span><span className="block text-[21px] font-semibold">3D 설치 영상 보기</span><span className="mt-1 block text-[15px] text-white/55">자료실에서 바로 재생</span></span>
                </Link>
              )}
            </div>
          </Container>
        </section>
      )}
      {d.conditions && (
        <section className="pb-24 md:pb-36">
          <Container>
            <div className="grid gap-10 rounded-[32px] px-6 py-14 text-white md:px-14 md:py-16 lg:grid-cols-12" style={{ background: DARK_BG }}>
              <div className="lg:col-span-5">
                <Head dark eyebrow="Conditions" title={["설치 전에", "꼭 확인할 조건"]} lead="설계·시공 단계에서 미리 정해야 합니다." className="!mb-8" />
                <Link href={requestHref({ name: "도면", door: d.key }, d.name)} className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-white px-5 text-[15px] font-semibold text-[#191f28]">도면 요청</Link>
              </div>
              <ul className="space-y-3 lg:col-span-6 lg:col-start-7">
                {d.conditions.map((c) => (
                  <li key={c} className="flex gap-4 rounded-[18px] border border-white/[0.08] bg-white/[0.04] p-5 text-[16.5px] leading-[1.65] text-white/85">
                    <svg viewBox="0 0 20 20" className="mt-1 h-5 w-5 shrink-0 text-mint" aria-hidden><path d="M4 10l4 4 8-8" fill="none" stroke="currentColor" strokeWidth="2" /></svg>{c}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      )}

      {/* 7. 적용 공간 */}
      <section className="pb-24 md:pb-36">
        <Container>
          <Head eyebrow="Spaces" title={["이런 곳에", "쓰입니다"]} />
          <div className="grid gap-4 md:grid-cols-3">
            {d.spaces.slice(0, 3).map((s, i) => (
              <Reveal key={s} delay={i * 0.08} className="group relative aspect-[4/5] overflow-hidden rounded-[28px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={SPACE_PHOTOS[(idx * 2 + i) % SPACE_PHOTOS.length]} alt={s} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-door)] group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute bottom-6 left-6 text-[22px] font-semibold tracking-[-0.03em] text-white">{s}</span>
              </Reveal>
            ))}
          </div>
          {d.spaces.length > 3 && <p className="mt-5 text-[16px] text-graphite">그 밖에 · {d.spaces.slice(3).join(" · ")}</p>}
        </Container>
      </section>

      {/* 8. 자료 받기 */}
      <section className="bg-paper-2 py-24 md:py-36">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Head eyebrow="Downloads" title={["견적 전에", "자료부터 챙기세요"]} lead="로그인 없이 바로 받을 수 있습니다. 없는 자료는 요청해 주세요." />
            <div className="mb-12 md:mb-16"><TextLink href={`/resources?door=${d.key}`}>이 도어 자료 전체 보기</TextLink></div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {docs.map(({ t, rows }) => (
              <div key={t.key} className="min-w-0 rounded-[24px] bg-white p-6 md:p-7">
                <p className="text-[14px] font-semibold text-mountain">{t.label}</p>
                <ul className="mt-3 divide-y divide-[#191f28]/[0.06]">
                  {rows.slice(0, 3).map((r) => (
                    <li key={r.id} className="flex items-center justify-between gap-4 py-4">
                      <span className="min-w-0">
                        <span className="block truncate text-[16.5px] font-semibold">{r.name}</span>
                        <span className="mt-0.5 block text-[14px] text-[#8b95a1]">{[r.format, r.lang && LANG_LABEL[r.lang], "pages" in r && r.pages ? `${r.pages}쪽` : null, "duration" in r ? r.duration : null].filter(Boolean).join(" · ") || "준비 중"}</span>
                      </span>
                      {t.key === "video" && r.file
                        ? <Link href={`/resources?type=video&door=${d.key}`} className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[12px] bg-[#191f28] px-4 text-[14px] font-semibold text-white">재생</Link>
                        : <ResourceAction r={r} doorName={d.name} size="sm" />}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. 다른 도어 */}
      <section className="py-24 md:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Head eyebrow="Other doors" title={["다른 도어와", "비교해 보세요"]} />
            <div className="mb-12 md:mb-16"><TextLink href="/doors">도어 시스템 전체</TextLink></div>
          </div>
        </Container>
        <Rail>{others.map((o) => <DoorCard key={o.key} door={o} i={doors.indexOf(o)} size="sm" />)}</Rail>
      </section>

      {/* 10. 문의 */}
      <ConsultBanner eyebrow="Quote" title={["이 도어로", "견적을 받아 보세요"]} lead={`문의서에 ${d.name}가 미리 채워집니다. 현장 정보만 남겨 주세요.`}
        actions={[{ href: quote, label: "이 도어로 견적 문의" }, { href: `/quote?type=tech&door=${d.key}`, label: "기술 상담" }]} />
      <StickyCTA href={quote} label={d.name} cta="이 도어로 견적 문의" />
    </>
  );
}
