import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bannerImage, cardImage, designs, getMethod, liveMethods, SPACE_INFO, SPACES, spaceBySlug } from "@/content/site";
import { methodGuide, priceLine } from "@/content/methodGuide";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPhoto, SubSplit } from "@/components/site/sub";
import ConsultPrep from "@/components/c/ConsultPrep";

export function generateStaticParams() {
  return SPACES.map((s) => ({ space: SPACE_INFO[s].slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ space: string }> }): Promise<Metadata> {
  const sp = spaceBySlug((await params).space);
  return { title: sp ? `${sp} 문 | OPK` : "OPK" };
}

/**
 * 공간별 상세 — 11-24 기획(dasom-v2) 구성 · 문구를 v3 결로. 방식 상세와 같은 짜임.
 * 머리(가장 낮은 가격 · 어울리는 방식 수 · 디자인 수) + 공간 탭 → 넓은 사진 → 먼저 볼 것 → 이 공간 디자인 → 어울리는 방식 → 상담 전에 → 띠
 */
export default async function SpacePage({ params }: { params: Promise<{ space: string }> }) {
  const sp = spaceBySlug((await params).space);
  if (!sp) notFound();
  const info = SPACE_INFO[sp];
  const ms = liveMethods.filter((m) => m.fits.includes(sp));
  const inSpace = designs.filter((d) => d.space === sp);
  const fit = inSpace.filter((d) => ms.some((m) => m.slug === d.method));
  const ds = fit.length ? fit : inSpace;
  const consult = `/showroom/consult?${new URLSearchParams({ door: `${sp} 문` })}`;
  const path = `/doors/spaces/${info.slug}`;
  const won = (p: string) => Number(p.match(/약 (\d+)만원대/)?.[1] ?? Infinity);
  const low = ms.filter((m) => methodGuide[m.slug]).sort((a, b) => won(methodGuide[a.slug].price) - won(methodGuide[b.slug].price))[0];
  const lowPrice = low ? priceLine(methodGuide[low.slug].price).replace(/^약 /, "").replace(" (", ` (${low.name} `) : undefined;
  const hero = `/media/space/${info.slug}.webp`;

  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }, { label: "문 고르기", href: "/doors/all" }, { label: sp, href: path }]}
        tabs={SPACES.map((s) => ({ label: s, href: `/doors/spaces/${SPACE_INFO[s].slug}` }))}
        current={path}
        en={info.en}
        title={`${sp}에 다는 문`}
        desc={info.lead}
        meta={[...(lowPrice ? [{ k: "가격", v: lowPrice }] : []), { k: "어울리는 방식", v: ms.length ? `${ms.length}가지` : "상담 때 알려 드려요" }, { k: "디자인", v: `${ds.length}개` }]}
      />
      <SubPhoto word={info.en} src={hero} alt={`${sp} 분위기 예시 (AI 연출 이미지)`} />

      <SubSplit title={<>{sp} 문을 고를 때<br />먼저 볼 것</>} img={ds[1]?.image.src ?? ds[0]?.image.src}>
        <SubBox title={`우리 집 ${sp}에서 확인할 것`} rows={info.tips.map((t) => ({ k: t.k, v: t.v }))} />
      </SubSplit>

      <SubCards
        title={`${sp} 디자인`}
        link={{ href: `/doors/all?${new URLSearchParams({ space: sp })}`, label: `${sp} 문 모두 보기` }}
        items={ds.map((d) => ({ img: d.image.src, title: d.name, sub: d.mood, href: `/doors/${d.method}/${d.slug}`, badge: getMethod(d.method)?.name.replace(/\s*도어$/, ""), cmp: `${d.method}/${d.slug}`, motion: d.method, motionName: getMethod(d.method)?.name }))}
      />

      {ms.length > 0 && (
        <SubCards
          title={`${sp}에 어울리는 방식`}
          link={{ href: "/doors", label: "문 방식 전체 보기" }}
          items={ms.map((m) => ({ img: bannerImage[m.slug] ?? cardImage[m.slug] ?? "", title: m.name, sub: m.how, href: `/doors/${m.slug}`, badge: m.alias }))}
        />
      )}

      <ConsultPrep href={consult} />
      <SubBand title={`${sp} 문, 직접 열어 보세요`} desc="쇼룸에서 실물을 보고 우리 집에 맞게 함께 정해요." img={hero} cta={[{ href: consult, label: "상담 신청" }, { href: "/doors/all", label: "문 고르기" }]} />
    </div>
  );
}
