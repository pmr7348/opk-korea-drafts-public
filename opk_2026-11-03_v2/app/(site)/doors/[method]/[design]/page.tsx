import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { careSteps, designs, designsOf, getDesign, getMethod, stageImage } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPager, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";
import CustomizePanel, { OpenCustomize } from "@/components/site/CustomizePanel";

type P = { params: Promise<{ method: string; design: string }> };

export function generateStaticParams() {
  return designs.map((d) => ({ method: d.method, design: d.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { method, design } = await params;
  const d = getDesign(method, design);
  const m = getMethod(method);
  return { title: d && m ? `${d.name} · ${m.name} | OPK` : "OPK" };
}

/** 디자인 상세 — 머리 → 넓은 사진 → 사진 둘 → 왼쪽 제목 · 오른쪽 구성 상자(맞춤 옵션 열기) → 왜 부드럽지 → 책임 단계 → 같은 방식 다른 디자인 → 띠. */
export default async function DesignPage({ params }: P) {
  const { method, design } = await params;
  const m = getMethod(method);
  const d = getDesign(method, design);
  if (!m || !d) notFound();
  const list = designsOf(m.slug);
  const idx = list.findIndex((x) => x.slug === d.slug);
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];
  const alt = list.filter((x) => x.slug !== d.slug);
  const stage = stageImage[m.slug]?.src ?? d.image.src;

  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }, { label: m.name, href: `/doors/${m.slug}` }, { label: d.name, href: `/doors/${m.slug}/${d.slug}` }]}
        tabs={list.map((x) => ({ label: x.name, href: `/doors/${m.slug}/${x.slug}` }))}
        current={`/doors/${m.slug}/${d.slug}`}
        en={d.en}
        title={d.name}
        desc={d.mood}
        meta={[{ k: "방식", v: m.name }, { k: "공간", v: d.space }, { k: "가격", v: "상담 후 안내" }]}
      />
      <SubPhoto word={d.en} src={d.image.src} alt={`${d.space}에 단 ${d.name}`} />
      <div className="sbx-pair">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={alt[0]?.image.src ?? stage} alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={stage} alt="" />
      </div>
      <p className="sbx-cap">연출 이미지 · 실제 제품과 다를 수 있습니다</p>

      <SubSplit title={<>모든 OPK 문은<br />맞춤입니다</>}>
        <p>색 · 유리 · 손잡이 · 간살 · 스마트 기능을 바꿔 보세요. 고른 구성은 상담 신청서에 그대로 담깁니다.</p>
        <SubBox
          title="이 디자인의 구성"
          rows={[
            { k: "프레임", v: d.base.frame },
            { k: "유리", v: d.base.glass },
            { k: "손잡이", v: d.base.handle },
            { k: "간살", v: d.base.pattern },
          ]}
        />
        <p>
          <OpenCustomize className="sbx-btn">나만의 문으로 바꾸기</OpenCustomize>
        </p>
      </SubSplit>

      <SubSplit title="왜 이렇게 부드럽지?" img="/media/generated/precision-detail.webp">
        <p>{m.smooth}</p>
        <p>
          <Link href="/brand#smooth" className="sbx-more">
            OPK 이야기 보기 <span aria-hidden="true">→</span>
          </Link>
        </p>
      </SubSplit>

      <SubStats title="달고 나서도, 끝까지" note="네 단계로 책임집니다" link={{ href: "/brand/care", label: "끝까지 책임" }} items={careSteps.map((c, i) => ({ label: c.title, value: String(i + 1).padStart(2, "0"), sub: c.desc }))} />

      <SubCards title={`${m.name}의 다른 디자인`} link={{ href: `/doors/${m.slug}`, label: `${m.name} 전체` }} items={alt.map((x) => ({ img: x.image.src, title: x.name, sub: x.mood, href: `/doors/${m.slug}/${x.slug}`, badge: x.space }))} />

      <SubPager prev={{ href: `/doors/${m.slug}/${prev.slug}`, label: prev.name }} next={{ href: `/doors/${m.slug}/${next.slug}`, label: next.name }} />
      <SubBand title="마음에 드는 디자인을 찾으셨나요?" desc="쇼룸에서 실물을 보고, 내 공간에 맞게 함께 정해 드립니다." img={d.image.src} cta={[{ href: "/showroom/consult", label: "쇼룸 방문 · 상담 신청" }, { href: `/doors/${m.slug}`, label: `${m.name} 전체` }]} />

      <CustomizePanel design={d} methodName={m.name} />
    </div>
  );
}
