import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bannerImage, cardImage, designsOf, getMethod, liveMethods } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";
import MethodMedia from "@/components/site/MethodMedia";
import CompareDesigns from "@/components/site/CompareDesigns";

export function generateStaticParams() {
  return liveMethods.map((m) => ({ method: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ method: string }> }): Promise<Metadata> {
  const m = getMethod((await params).method);
  return { title: m ? `${m.name} | OPK` : "OPK" };
}

/** 문 방식 — 머리 → 실제 움직임 영상(넓게) → 사양 숫자 → 왼쪽 제목 · 오른쪽 성질 상자 → 디자인 카드 → 비교 → 다른 방식 → 띠. */
export default async function MethodPage({ params }: { params: Promise<{ method: string }> }) {
  const m = getMethod((await params).method);
  if (!m) notFound();
  const ds = designsOf(m.slug);
  const others = liveMethods.filter((x) => x.slug !== m.slug);
  const specNum = (v: string) => {
    const mt = v.match(/^([\d,~.]+)\s*([a-zA-Z]+)?\s*(.*)$/);
    return mt ? { value: mt[1], unit: [mt[2], mt[3]].filter(Boolean).join(" ") } : { value: v, unit: undefined };
  };

  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }, { label: m.name, href: `/doors/${m.slug}` }]}
        tabs={liveMethods.slice(0, 5).map((x) => ({ label: x.name.replace(" 도어", ""), href: `/doors/${x.slug}` }))}
        current={`/doors/${m.slug}`}
        en={m.en}
        title={m.name}
        desc={m.lead}
        meta={[{ k: "다른 이름", v: m.alias }, { k: "움직임", v: m.how }]}
      />
      <SubPhoto word={m.en} src={bannerImage[m.slug] ?? ds[0].image.src} alt={m.name} />

      <SubStats
        title="이 문의 사양"
        note="출처: OPK 2025 카탈로그 · 옵션에 따라 다를 수 있습니다"
        link={{ href: "/enterprise#system", label: "방식별 규격 전체" }}
        items={m.specs.slice(0, 4).map(([k, v]) => ({ label: k, ...specNum(v) }))}
      />

      {m.media && (
        <section className="sbx-cards">
          <div className="sbx-head"><h2>실제 움직임</h2></div>
          <figure className="sbx-movie"><MethodMedia media={m.media} autoPlay /></figure>
        </section>
      )}

      <SubSplit title={m.lead} img={cardImage[m.slug]}>
        <p>{m.smooth}</p>
        <SubBox title="이런 문입니다">
          {m.nature.map((t) => (
            <p key={t}>· {t}</p>
          ))}
        </SubBox>
        <SubBox
          title="맞춤 범위"
          rows={[
            { k: "어울리는 공간", v: m.fits.join(" · ") },
            { k: "맞춤", v: "프레임 색 · 유리 · 손잡이 · 간살 · 스마트 기능" },
            { k: "유리 두께", v: "8~11mm" },
            { k: "가격", v: "공간 · 사양에 따라 상담 후 안내" },
          ]}
        />
        <p>
          <Link href="/brand#smooth" className="sbx-more">
            왜 이렇게 부드럽지? <span aria-hidden="true">→</span>
          </Link>
        </p>
      </SubSplit>

      <SubCards title={`${m.name}, 우리 집에는 이렇게`} items={ds.map((d) => ({ img: d.image.src, title: d.name, sub: d.mood, href: `/doors/${m.slug}/${d.slug}`, badge: d.space }))} />

      <section className="sbx-cards sbx-compare">
        <div className="sbx-head">
          <h2>두 디자인을 나란히</h2>
        </div>
        <CompareDesigns designs={ds} />
      </section>

      <SubCards title="다른 방식도 보기" link={{ href: "/doors", label: "문 방식 전체" }} items={others.slice(0, 4).map((o) => ({ img: cardImage[o.slug] ?? "", title: o.name, sub: o.how, href: `/doors/${o.slug}`, badge: o.alias, sketch: o.slug }))} />

      <SubBand title={`${m.name}, 직접 열어 보세요`} desc="쇼룸에서 실물을 보고, 공간에 맞는 디자인을 함께 정합니다." img={ds[0]?.image.src} cta={[{ href: "/showroom/consult", label: "쇼룸 방문 · 상담 신청" }, { href: "/brand/care", label: "끝까지 책임지는 문" }]} />
    </div>
  );
}
