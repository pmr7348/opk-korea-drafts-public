import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { designs, designsOf, getDesign, getMethod, glassView, SPACE_INFO } from "@/content/site";
import { methodGuide, priceLine } from "@/content/methodGuide";
import { GLASS, HANDLE, designPriceNote } from "@/content/designGuide";
import { galleryMotion } from "@/content/motion";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubCards, SubPager } from "@/components/site/sub";
import CustomizePanel from "@/components/site/CustomizePanel";
import DesignGallery, { type GalleryItem } from "@/components/c/DesignGallery";
import { CareStrip, DesignCare, DesignFacts, DesignPair, DesignSpec } from "@/components/c/DesignDetail";
import FitCheck from "@/components/c/FitCheck";
import CompareToggle from "@/components/c/CompareToggle";
import ConsultPrep from "@/components/c/ConsultPrep";
import Btn from "@/components/r/Btn";

/** 안이 보이는 정도 — 다섯 칸 + 한 마디 */
function View({ glass }: { glass: string }) {
  const g = glassView[glass];
  if (!g) return <>{glass}</>;
  return (
    <span className="gv">
      {g.n !== undefined && (
        <span className="gv-dots" role="img" aria-label={`다섯 칸 중 ${g.n}칸`}>
          {[1, 2, 3, 4, 5].map((i) => (
            <i key={i} className={i <= g.n! ? "on" : undefined} />
          ))}
        </span>
      )}
      {g.t}
    </span>
  );
}

type P = { params: Promise<{ method: string; design: string }> };

export function generateStaticParams() {
  return designs.map((d) => ({ method: d.method, design: d.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { method, design } = await params;
  const d = getDesign(method, design);
  const m = getMethod(method);
  return { title: d && m ? `${d.name} / ${m.name} | OPK` : "OPK" };
}

/**
 * 디자인 상세 — 11-23 기획(dasom-v2) 구성 · 문구를 v3 결로.
 * 머리 → 자세히 보기(사진 · 3D 움직임 · 유리 · 손잡이 + 오른쪽 설명 · 가격 · 상담) → 이 디자인의 구성(맞춤) → 크기 / 기간 / 가격
 * → 우리 집에 맞을까요? → 이런 집에 어울려요 → 오래 쓰려면 → 보증 한 줄 → 같은 방식 다른 디자인 → 상담 전에 → 띠.
 * 예전 v3: 같은 사진 두 장 · 「왜 이렇게 부드럽지?」(3D 움직임으로) · 책임 네 단계(보증 한 줄로). 「+ 비교」 · 3D로 보기는 6단계 · 연결 뒤에
 */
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
  const consult = `/showroom/consult?${new URLSearchParams({
    door: `${m.name} / ${d.name}`,
    opts: `프레임: ${d.base.frame} / 유리: ${d.base.glass} / 손잡이: ${d.base.handle} / 간살 / 패턴: ${d.base.pattern} (기본 구성)`,
  })}`;

  const g = methodGuide[m.slug];
  const sp = SPACE_INFO[d.space];
  const mo = galleryMotion(m.slug);
  const gl = GLASS[d.base.glass];
  const hd = HANDLE[d.base.handle];
  const gallery: GalleryItem[] = [
    { kind: "img", src: d.image.src, label: "디자인", cap: "AI 연출 이미지 / 실제 제품과 다를 수 있어요", alt: `${d.space}에 단 ${m.name}, ${d.base.frame} 프레임과 ${d.base.glass} (AI 연출 이미지)` },
    ...(mo ? [{ kind: "video" as const, src: mo.src, poster: mo.poster, label: "움직임", cap: `${m.name}가 여닫히는 모습 (3D)` }] : []),
    ...(gl ? [{ kind: "img" as const, src: gl.img, label: "유리", cap: `${d.base.glass} 견본이에요. 프레임 색은 이 디자인과 다를 수 있어요` }] : []),
    ...(hd ? [{ kind: "img" as const, src: hd.img, label: "손잡이", cap: d.base.handle === "손잡이 없음" ? "손잡이 없는 문, 프레임 옆 홈 (견본)" : `${d.base.handle} 견본이에요. 프레임 색은 이 디자인과 다를 수 있어요` }] : []),
  ];

  return (
    <div className="sub dd">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }, { label: m.name, href: `/doors/${m.slug}` }, { label: d.name, href: `/doors/${m.slug}/${d.slug}` }]}
        tabs={list.map((x) => ({ label: x.name, href: `/doors/${m.slug}/${x.slug}` }))}
        current={`/doors/${m.slug}/${d.slug}`}
        en={d.en}
        title={d.name}
      />

      <section className="px-sec dd-gal">
        <DesignGallery
          title={`${d.name} / ${m.name}`}
          items={gallery}
          aside={
            <>
              <p className="dg-aside-k">{m.name}</p>
              <p className="dg-aside-d">{d.mood}</p>
              <dl className="dg-aside-meta">
                {[
                  { k: "방식", v: m.name },
                  { k: "사진 속 공간", v: d.space },
                  { k: "안이 보이는 정도", v: <View glass={d.base.glass} /> },
                  { k: "가격", v: g ? priceLine(g.price, designPriceNote(d.base) ? "유리와 간살에 따라 달라져요" : undefined) : "상담 때 알려 드려요" },
                ].map((x) => (
                  <div key={x.k}>
                    <dt>{x.k}</dt>
                    <dd>{x.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="dg-aside-cta">
                <Btn href={consult} look="fill">
                  상담 신청
                </Btn>
              </p>
            </>
          }
        />
      </section>

      <DesignSpec d={d} compare={<CompareToggle id={`${m.slug}/${d.slug}`} name={d.name} inline />} />
      {g && <DesignFacts g={g} methodName={m.name} slug={m.slug} note={designPriceNote(d.base)} />}
      <FitCheck slug={m.slug} title="이 방식, 우리 집에 맞을까요?" />
      <DesignPair d={d} spaceImg={`/media/space/${sp?.slug ?? "living"}.webp`} />
      <DesignCare d={d} faq={g?.faq ?? []} />
      <CareStrip warranty={g?.warranty ?? "부품 5년 / 설치 2년"} />

      <SubCards title={`${m.name}의 다른 디자인`} link={{ href: `/doors/${m.slug}`, label: `${m.name} 자세히` }} items={alt.map((x) => ({ img: x.image.src, title: x.name, sub: x.mood, href: `/doors/${m.slug}/${x.slug}`, badge: x.space, cmp: `${m.slug}/${x.slug}`, motion: m.slug, motionName: m.name }))} />
      <SubPager prev={{ href: `/doors/${m.slug}/${prev.slug}`, label: prev.name }} next={{ href: `/doors/${m.slug}/${next.slug}`, label: next.name }} />
      <ConsultPrep href={consult} />
      <SubBand title="마음에 드는 디자인을 찾으셨나요?" desc="쇼룸에서 실물을 보고 우리 집에 맞게 함께 정해요." img="/media/showroom.jpg" cta={[{ href: consult, label: "상담 신청" }, { href: `/doors/${m.slug}`, label: `${m.name} 자세히` }]} />

      <CustomizePanel design={d} methodName={m.name} />
    </div>
  );
}
