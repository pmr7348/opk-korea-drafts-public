import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bannerImage, cardImage, designsOf, getMethod, liveMethods, methodTalk } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPhoto, SubSecHead, SubSplit, SubStats } from "@/components/site/sub";
import MethodMedia from "@/components/site/MethodMedia";
import { SubLink } from "@/components/site/SubBtn";
import FitCheck from "@/components/site/FitCheck";
import CompareMethods from "@/components/site/CompareMethods";
import FeelIcon from "@/components/site/FeelIcon";
import ConsultPrep from "@/components/site/ConsultPrep";
import DetailBar from "@/components/site/DetailBar";

export function generateStaticParams() {
  return liveMethods.map((m) => ({ method: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ method: string }> }): Promise<Metadata> {
  const m = getMethod((await params).method);
  return { title: m ? `${m.name} | OPK` : "OPK" };
}

/**
 * 문 방식 — 머리(이렇게도 불러요 · 많이 다는 곳) → 넓은 사진 → 실제 움직임 → 써 보면(체감 세 줄) → 성질 상자 → 우리 집에 맞을까요?
 * → 다른 방식과 비교(표) → 디자인 카드(+ 비교 → 비교함 → /doors/compare) → 상담 전에 알아 두세요 → 띠. 예전 「다른 방식도 보기」 카드는 비교 표의 줄 링크로 대신. 숫자 사양은 엔터프라이즈로 (11/05 PM). 예전: _assets/legacy-pages/v2
 */
export default async function MethodPage({ params }: { params: Promise<{ method: string }> }) {
  const m = getMethod((await params).method);
  if (!m) notFound();
  const ds = designsOf(m.slug);
  const talk = methodTalk[m.slug];
  const consult = `/showroom/consult?${new URLSearchParams({ door: m.name })}`;

  return (
    <div className="sub sm">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }, { label: m.name, href: `/doors/${m.slug}` }]}
        tabs={liveMethods.map((x) => ({ label: x.name.replace(/\s*(도어|Door)$/, ""), href: `/doors/${x.slug}` }))}
        current={`/doors/${m.slug}`}
        en={m.en}
        title={m.name}
        desc={m.lead}
        meta={[{ k: "이렇게도 불러요", v: (talk?.aka ?? [m.alias]).join(" · ") }, { k: "어울리는 공간", v: m.fits.join(" · ") }, { k: "움직임", v: m.how }]}
      />
      <SubPhoto word={m.en} src={bannerImage[m.slug] ?? ds[0].image.src} alt={m.name} />

      {/* 실제 움직임 + 써 보면 이렇습니다 — 영상 아래에 체감 세 줄을 그림과 함께 붙여 한 구간으로 (11/05 PM) */}
      {(m.media || talk) && (
        <section className="sg-sec mfeel">
          <SubSecHead title={m.media ? "실제 움직임, 써 보면 이렇습니다" : "써 보면 이렇습니다"} note="크기 · 무게 같은 자세한 규격은 전문가용 사양에 모아 두었습니다" link={{ href: "/enterprise/system", label: "전문가용 사양" }} />
          {m.media && <figure className="sg-movie" data-rv><MethodMedia media={m.media} autoPlay /></figure>}
          {talk && (
            <ul className="mfeel-list">
              {talk.feel.map((x, i) => (
                <li key={x.v} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
                  <FeelIcon g={x.g} />
                  <p className="mfeel-k">
                    <em>{String(i + 1).padStart(2, "0")}</em>
                  </p>
                  <h3>
                    {x.k} <b>{x.v}</b>
                  </h3>
                  <p className="mfeel-s">{x.s}</p>
                </li>
              ))}
            </ul>
          )}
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
          title="맞춤 옵션"
          rows={[
            { k: "어울리는 공간", v: m.fits.join(" · ") },
            { k: "고를 수 있는 것", v: "프레임 색 · 유리 · 손잡이 · 간살 · 패턴 · 스마트 기능" },
            { k: "가격", v: "공간 · 구성에 따라 상담 후 안내" },
          ]}
        />
        <p>
          <SubLink href="/brand#smooth">왜 이렇게 부드럽지?</SubLink>
        </p>
      </SubSplit>

      <FitCheck slug={m.slug} />
      <CompareMethods slug={m.slug} />

      <SubCards title={`${m.name} 디자인`} items={ds.map((d) => ({ img: d.image.src, title: d.name, sub: d.mood, href: `/doors/${m.slug}/${d.slug}`, badge: d.space, cmp: `${m.slug}/${d.slug}` }))} />



      <ConsultPrep href={consult} />
      <SubBand title={`${m.name}, 직접 열어 보세요`} desc="쇼룸에서 실물을 보고, 공간에 맞는 디자인을 함께 정합니다." img={ds[0]?.image.src} cta={[{ href: consult, label: "쇼룸 방문 · 상담 신청" }, { href: "/brand/care", label: "끝까지 책임" }]} />
      <DetailBar k="문 방식" name={m.name} href={consult} label="이 방식으로 상담" />
    </div>
  );
}
