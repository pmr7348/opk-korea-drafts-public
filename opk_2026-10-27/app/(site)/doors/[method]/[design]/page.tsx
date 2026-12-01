import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { careSteps, designs, designsOf, detailImage, getDesign, getMethod, glassView, stageImage } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPager, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";
import CustomizePanel, { OpenCustomize } from "@/components/site/CustomizePanel";
import { SubLink } from "@/components/site/SubBtn";
import CompareToggle from "@/components/site/CompareToggle";
import FitCheck from "@/components/site/FitCheck";
import ConsultPrep from "@/components/site/ConsultPrep";
import DetailBar from "@/components/site/DetailBar";

/** 안이 보이는 정도 — 다섯 칸 점 + 한 마디 (glassView, 11/02 엑셀 「중문 유리」) */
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
  return { title: d && m ? `${d.name} · ${m.name} | OPK` : "OPK" };
}

/**
 * 디자인 상세 — 일반 소비자 관점 정보 구성 (11/06 PM, 10-29 v2 레퍼런스 구성 · 이 사이트 결):
 * 머리(방식 · 공간 · 안이 보이는 정도 · 가격) → 넓은 사진 → 사진 둘 → 맞춤 구성(나만의 문으로 바꾸기) → 왜 부드럽지
 * → 이 방식, 우리 집에 맞을까요? → 달고 나서도 끝까지 → 같은 방식 다른 디자인 → 앞뒤 디자인 → 상담 전에 알아 두세요 → 띠 · 모바일 아래 상담 바.
 * 상담 링크는 이 디자인 · 기본 구성을 신청서에 담아 넘긴다.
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
  const close = detailImage[m.slug] ?? stageImage[m.slug]?.src ?? d.image.src; // 그 방식의 근접 컷 (공통 실사 시리즈)
  const consult = `/showroom/consult?${new URLSearchParams({
    door: `${m.name} · ${d.name}`,
    opts: `프레임: ${d.base.frame} / 유리: ${d.base.glass} / 손잡이: ${d.base.handle} / 간살 · 패턴: ${d.base.pattern} (기본 구성)`,
  })}`;

  return (
    <div className="sub sm">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }, { label: m.name, href: `/doors/${m.slug}` }, { label: d.name, href: `/doors/${m.slug}/${d.slug}` }]}
        tabs={list.map((x) => ({ label: x.name, href: `/doors/${m.slug}/${x.slug}` }))}
        current={`/doors/${m.slug}/${d.slug}`}
        en={d.en}
        title={d.name}
        desc={d.mood}
        meta={[{ k: "방식", v: m.name }, { k: "공간", v: d.space }, { k: "안이 보이는 정도", v: <View glass={d.base.glass} /> }, { k: "가격", v: "상담 후 안내" }]}
      />
      <SubPhoto word={d.en} src={d.image.src} alt={`${d.space}에 단 ${d.name}`} />
      <div className="sbx-pair">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={alt[0]?.image.src ?? close} alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={close} alt="" />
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
            { k: "간살 · 패턴", v: d.base.pattern },
          ]}
        />
        <p>
          <OpenCustomize className="sbx-btn">나만의 문으로 바꾸기</OpenCustomize>
          <CompareToggle id={`${m.slug}/${d.slug}`} name={d.name} inline />
        </p>
      </SubSplit>

      <SubSplit title="왜 이렇게 부드럽지?" img="/media/generated/precision-detail.webp">
        <p>{m.smooth}</p>
        <p>
          <SubLink href="/brand#smooth">부드러운 이유 보기</SubLink>
        </p>
      </SubSplit>

      <FitCheck slug={m.slug} title="이 방식, 우리 집에 맞을까요?" />

      <SubStats title="달고 나서도, 끝까지" note="네 단계로 책임집니다" link={{ href: "/brand/care", label: "끝까지 책임" }} items={careSteps.map((c, i) => ({ label: c.title, value: String(i + 1).padStart(2, "0"), sub: c.desc }))} />

      <SubCards title={`${m.name}의 다른 디자인`} link={{ href: `/doors/${m.slug}`, label: `${m.name} 전체` }} items={alt.map((x) => ({ img: x.image.src, title: x.name, sub: x.mood, href: `/doors/${m.slug}/${x.slug}`, badge: x.space, cmp: `${m.slug}/${x.slug}` }))} />

      <SubPager prev={{ href: `/doors/${m.slug}/${prev.slug}`, label: prev.name }} next={{ href: `/doors/${m.slug}/${next.slug}`, label: next.name }} />
      <ConsultPrep href={consult} />
      <SubBand title="마음에 드는 디자인을 찾으셨나요?" desc="쇼룸에서 실물을 보고, 내 공간에 맞게 함께 정해 드립니다." img={d.image.src} cta={[{ href: consult, label: "이 디자인으로 상담 신청" }, { href: `/doors/${m.slug}`, label: `${m.name} 전체` }]} />

      <CustomizePanel design={d} methodName={m.name} />
      <DetailBar k={m.name} name={d.name} href={consult} label="이 디자인으로 상담" />
    </div>
  );
}
