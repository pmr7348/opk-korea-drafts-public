import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { designs, designsOf, getDesign, getMethod, glassView, SPACE_INFO } from "@/content/gk/site";
import SubHead from "@/components/site/SubHead";
import { SubCta } from "@/components/site/SubBtn"; // 11-19: 도어 메인과 같은 머리(사진이 흰색으로 풀림) · 낮게(compact)
import { SubBand, SubCards, SubPager } from "@/components/gk/site/sub";
import CustomizePanel from "@/components/gk/site/CustomizePanel";
import CompareToggle from "@/components/gk/site/CompareToggle";
import FitCheck from "@/components/gk/site/FitCheck";
import ConsultPrep from "@/components/gk/site/ConsultPrep";
import DetailBar from "@/components/gk/site/DetailBar";
import DesignGallery, { type GalleryItem } from "@/components/gk/site/DesignGallery";
import SectionNav from "@/components/gk/site/SectionNav";

// 11-20 QA(2단계 B): 긴 상세의 구간 막대 — 페이지에 있는 구간만 보임
const SECTIONS = [
  { label: "구성", sel: ".dd-spec" },
  { label: "움직임", sel: ".mg-motion" },
  { label: "미리 볼 점", sel: ".mg-cons" },
  { label: "우리 집에 맞는지", sel: "section.fc" },
  { label: "크기 / 가격", sel: ".dd-facts" },
  { label: "방식 비교", sel: ".mcmp" },
  { label: "상담 준비", sel: ".cp-v2" },
];
import { CareStrip, DesignCare, DesignFacts, DesignPair, DesignSpec } from "@/components/gk/site/DesignDetail";
import { methodGuide, priceLine } from "@/content/gk/methodGuide";
import { GLASS, HANDLE, designPriceNote } from "@/content/gk/designGuide";
import { galleryMotion } from "@/content/gk/motion";
import { methodShots } from "@/content/gk/site";
import { MethodFeel, MethodIntro } from "@/components/gk/site/MethodStory"; // 시안 a-2: 예전 방식 페이지 설명을 이 아래로
import { MethodCons, MethodMotion } from "@/components/gk/site/MethodGuide";
import CompareMethods from "@/components/gk/site/CompareMethods";

/** 안이 보이는 정도 — 다섯 칸 점 + 한 마디 (11/02 엑셀 「중문 유리」) */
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

// 11-06 시안 13 서브 개편 이식 — 구성 · 문구 · 기능은 13번(fd64b33), 모양은 이 시안(sub.tsx · sub-port.css)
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
 * 디자인 상세 (11-17 개편 · 소비자 결정 흐름) — 머리(가격대 · 안이 보이는 정도) → 이 디자인 자세히 보기(사진 · 3D 움직임 · 유리 · 손잡이, 공유)
 * → 이 디자인의 구성(색 칩 · 유리 낮/밤 · 손잡이 느낌 · 간살 도식 + 맞춤 · 바꾸면 달라지는 점) → 크기 · 기간 · 가격 → 우리 집에 맞을까요?
 * → 오래 쓰려면(관리법 · 묻는 질문) → 보증 한 줄 → 같은 방식 다른 디자인 → 상담 전에 → 띠.
 * 뺀 것: 다른 디자인 사진이 섞인 사진 두 장 · 「왜 이렇게 부드럽지?」(3D 움직임으로) · 책임 네 단계(보증 한 줄로). 정보 데이터는 가안 (content/designGuide.ts)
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
    { kind: "img", src: d.image.src, label: "디자인", cap: "AI 연출 이미지 / 실제 제품과 다를 수 있어요", alt: `${d.space}에 단 ${m.name}, ${d.base.frame} 프레임과 ${d.base.glass} (연출 이미지)` } /* 04 #5 */,
    ...(mo ? [{ kind: "video" as const, src: mo.src, poster: mo.poster, label: "움직임", cap: `${m.name}가 여닫히는 모습 (3D)` }] : []),
    // 04 #4 · #41: 유리 · 손잡이 사진은 디자인 공용 견본 — 프레임 색이 다를 수 있음을 밝힘
    ...(gl ? [{ kind: "img" as const, src: gl.img, label: "유리", cap: `${d.base.glass} 견본이에요. 프레임 색은 이 디자인과 다를 수 있어요` }] : []),
    ...(hd ? [{ kind: "img" as const, src: hd.img, label: "손잡이", cap: d.base.handle === "손잡이 없음" ? "손잡이 없는 문, 프레임 옆 홈 (견본)" : `${d.base.handle} 견본이에요. 프레임 색은 이 디자인과 다를 수 있어요` }] : []),
  ];

  return (
    <div className="sub">
      <SubHead
        compact
        crumbs={[{ label: "도어", href: "/doors" }, { label: m.name, href: `/doors/${m.slug}` }, { label: d.name, href: `/doors/${m.slug}/${d.slug}` }]}
        tabs={list.map((x) => ({ label: x.name, href: `/doors/${m.slug}/${x.slug}` }))}
        current={`/doors/${m.slug}/${d.slug}`}
        en={d.en}
        bg={d.image.src} /* 11-16: 첫 화면 = 이 디자인 사진 (아래 같은 사진 구간은 뺌) */
        title={d.name}
        hideSide /* 11-19: 설명 · 정보 · 상담 신청은 아래 큰 사진 오른쪽으로 */
      />

      {/* 11-17: 이 디자인만의 사진 · 움직임 · 재료 (다른 디자인 사진이 섞이던 두 장 대신) */}
      <section className="px-sec dd-gal">
        {/* 11-19: 「사진과 움직임」 제목 뺌 · 큰 사진 오른쪽에 이 디자인 설명 · 정보 · 상담 신청(첫 화면에서 옮김), 썸네일은 사진 아래 */}
        <DesignGallery
          title={`${d.name} / ${m.name}`}
          items={gallery}
          aside={
            <>
              <p className="dg-aside-d">{d.mood}</p>
              <dl className="dg-aside-meta">
                {[
                  { k: "방식", v: m.name },
                  { k: "사진 속 공간", v: d.space },
                  { k: "안이 보이는 정도", v: <View glass={d.base.glass} /> },
                  { k: "가격", v: g ? priceLine(g.price, designPriceNote(d.base) ? "유리와 간살에 따라 달라져요" : undefined) : "상담 때 알려 드려요" } /* 04 #2 (가) PH-016 · PH-040 */,
                ].map((x) => (
                  <div key={x.k}>
                    <dt>{x.k}</dt>
                    <dd>{x.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="dg-aside-cta">
                <SubCta href={consult}>상담 신청</SubCta>
              </p>
            </>
          }
        />
      </section>

      <SectionNav items={SECTIONS} />

      <DesignSpec d={d} compare={<CompareToggle id={`${m.slug}/${d.slug}`} name={d.name} inline />} />

      <DesignPair d={d} spaceImg={`/media/space/${sp?.slug ?? "living"}.webp`} spaceHref={sp ? `/doors/spaces/${sp.slug}` : "/doors/designs"} />

      {/* 시안 a-2 (11-19): 디자인 → 방식 순서 — 이 디자인의 구성 다음에, 이 문이 어떤 방식인지(예전 방식 페이지 설명)를 이어서.
          고르는 사람 순서: 어떤 문인지 → 매일 쓰면 → 움직임 → 미리 볼 점 → 우리 집에 맞는지 → 크기 · 기간 · 가격 → 다른 방식과 비교 */}
      <MethodIntro slug={m.slug} />
      <MethodFeel slug={m.slug} />
      <MethodMotion slug={m.slug} name={m.name} shots={methodShots[m.slug] ?? []} />
      {g && <MethodCons g={g} />}
      <FitCheck slug={m.slug} title="이 방식, 우리 집에 맞을까요?" />
      {g && <DesignFacts g={g} methodName={m.name} slug={m.slug} note={designPriceNote(d.base)} />}
      <CompareMethods slug={m.slug} />

      <DesignCare d={d} faq={g?.faq ?? []} />

      <CareStrip warranty={g?.warranty ?? "부품 5년 / 설치 2년"} /* (가) PH-014 */ />

      <SubCards title={`${m.name}의 다른 디자인`} link={{ href: `/doors/${m.slug}`, label: `${m.name} 자세히` }} items={alt.map((x) => ({ img: x.image.src, title: x.name, sub: "", href: `/doors/${m.slug}/${x.slug}`, badge: x.space, cmp: `${m.slug}/${x.slug}` }))} />

      <SubPager prev={{ href: `/doors/${m.slug}/${prev.slug}`, label: prev.name }} next={{ href: `/doors/${m.slug}/${next.slug}`, label: next.name }} />
      <ConsultPrep href={consult} />
      <SubBand title="마음에 드는 디자인을 찾으셨나요?" desc="쇼룸에서 실물을 보고 우리 집에 맞게 함께 정해요." img={d.image.src} cta={[{ href: consult, label: "상담 신청" }, { href: `/doors/${m.slug}`, label: `${m.name} 자세히` }]} />

      <CustomizePanel design={d} methodName={m.name} />
      <DetailBar k={m.name} name={d.name} href={consult} label="상담 신청" />
    </div>
  );
}
