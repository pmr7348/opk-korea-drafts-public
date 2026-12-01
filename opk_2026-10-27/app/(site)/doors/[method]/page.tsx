import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bannerImage, cardImage, designsOf, detailImage, getMethod, heroImage, liveMethods, methodTalk } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPhoto, SubSplit } from "@/components/site/sub";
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
 * 문 방식 — 일반 소비자 관점 정보 구성 (11/06 PM, 10-29 v2 레퍼런스 구성 · 이 사이트 결):
 * 머리(이렇게도 불러요 · 어울리는 공간 · 움직임) → 넓은 사진 → 실제 움직임 + 써 보면 이렇습니다(체감 세 줄) → 이런 문 · 맞춤 옵션
 * → 우리 집에 맞을까요? → 다른 방식과 비교(표, 줄을 누르면 그 방식으로) → 디자인 카드(+ 비교 → 비교함 → /doors/compare) → 상담 전에 알아 두세요 → 띠 · 모바일 아래 상담 바.
 * 숫자 사양은 전문가용(엔터프라이즈 방식별 규격)으로. 예전 구성: 사양 숫자 · 다른 방식도 보기 카드 (git 기록)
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
        tabs={liveMethods.map((x) => ({ label: x.name.replace(/\s*도어$/, ""), href: `/doors/${x.slug}` }))}
        current={`/doors/${m.slug}`}
        en={m.en}
        title={m.name}
        desc={m.lead}
        meta={[{ k: "이렇게도 불러요", v: (talk?.aka ?? [m.alias]).join(" · ") }, { k: "어울리는 공간", v: m.fits.join(" · ") }, { k: "움직임", v: m.how }]}
      />
      <SubPhoto word={m.en} src={heroImage[m.slug] ?? bannerImage[m.slug] ?? ds[0].image.src} alt={m.name} />

      {/* 실제 움직임 + 써 보면 이렇습니다 — 영상 아래에 체감 세 줄을 그림과 함께 붙여 한 구간으로 */}
      {(m.media || talk) && (
        <section className="sm-sec mfeel">
          <div className="sm-sec-head">
            <h2 className="mo-h2">{m.media ? "실제 움직임, 써 보면 이렇습니다" : "써 보면 이렇습니다"}</h2>
            <p className="sm-sec-note">크기 · 무게 같은 자세한 규격은 전문가용 사양에 모아 두었습니다</p>
            <SubLink href="/enterprise/system">전문가용 사양</SubLink>
          </div>
          {m.media && (
            <figure className="sbx-movie mfeel-movie">
              <MethodMedia media={m.media} autoPlay />
            </figure>
          )}
          {talk && (
            <ul className="mfeel-list">
              {talk.feel.map((x, i) => (
                <li key={x.v}>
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

      <SubSplit title={m.lead} img={detailImage[m.slug] ?? cardImage[m.slug]}>
        <p>{m.smooth}</p>
        <SubBox title="이런 문입니다" fold="closed">
          {m.nature.map((t) => (
            <p key={t}>· {t}</p>
          ))}
        </SubBox>
        <SubBox
          title="맞춤 옵션"
          fold="open"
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
      <SubBand title={`${m.name}, 직접 열어 보세요`} desc="쇼룸에서 실물을 보고, 공간에 맞는 디자인을 함께 정합니다." img={heroImage[m.slug] ?? ds[0]?.image.src} cta={[{ href: consult, label: "쇼룸 방문 · 상담 신청" }, { href: "/brand/care", label: "끝까지 책임" }]} />
      <DetailBar k="문 방식" name={m.name} href={consult} label="이 방식으로 상담" />
    </div>
  );
}
