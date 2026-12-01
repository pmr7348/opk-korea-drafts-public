import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bannerImage, cardImage, designsOf, getMethod, liveMethods, methodShots, methodTalk } from "@/content/site";
import { methodGuide, priceLine } from "@/content/methodGuide";
import { feelMotion } from "@/content/motion";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPhoto, SubSecHead, SubSplit } from "@/components/site/sub";
import FitCheck from "@/components/c/FitCheck";
import CompareMethods from "@/components/c/CompareMethods";
import FeelIcon from "@/components/c/FeelIcon";
import ConsultPrep from "@/components/c/ConsultPrep";
import MotionInView from "@/components/c/MotionInView";
import { MethodCons, MethodFaq, MethodInstall, MethodMotion } from "@/components/c/MethodGuide";
import Btn from "@/components/r/Btn";

export function generateStaticParams() {
  return liveMethods.map((m) => ({ method: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ method: string }> }): Promise<Metadata> {
  const m = getMethod((await params).method);
  return { title: m ? `${m.name} | OPK` : "OPK" };
}

/** 이름 끝 글자 받침에 따라 「은 / 는」 (예: 포켓도어는) */
const josaEunNeun = (w: string) => {
  const c = w.trim().slice(-1).charCodeAt(0);
  return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0 ? "은" : "는";
};

/**
 * 문 방식 — 11-23 기획(dasom-v2) 구성 · 문구를 v3 결로.
 * 머리(이렇게도 불러요 · 가격 · 기간) → 넓은 사진 → 이런 문이에요 → 디자인 → 두 디자인 나란히 → 미리 볼 점 → 매일 느끼는 차이 → 이렇게 움직여요
 * → 우리 집에 맞을까요? → 크기와 가격, 설치까지 → 다른 방식과 비교 → 상담 전에 → 자주 묻는 질문 → 띠.
 * 예전 v3: 사양 숫자(SubStats, 기획은 엔터프라이즈로) · 다른 방식 카드(비교 표 줄 링크로 대신). _assets/legacy-pages/v2
 */
export default async function MethodPage({ params }: { params: Promise<{ method: string }> }) {
  const m = getMethod((await params).method);
  if (!m) notFound();
  const ds = designsOf(m.slug);
  const talk = methodTalk[m.slug];
  const g = methodGuide[m.slug];
  const consult = `/showroom/consult?${new URLSearchParams({ door: m.name })}`;
  const feel3d = [0, 1, 2].every((k) => feelMotion(m.slug, k));
  const aka = (talk?.aka ?? [m.alias]).join(", ");

  return (
    <div className="sub mp">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }, { label: m.name, href: `/doors/${m.slug}` }]}
        tabs={[{ label: "문 방식 전체", href: "/doors" }, ...liveMethods.map((x) => ({ label: x.name.replace(/\s*도어$/, ""), href: `/doors/${x.slug}` }))]}
        current={`/doors/${m.slug}`}
        en={m.en}
        title={m.name}
        desc={m.lead}
        meta={
          g
            ? [
                { k: "이렇게도 불러요", v: aka },
                { k: "가격", v: priceLine(g.price) },
                { k: "기간", v: `제작 ${g.install.make.replace(/^실측 후\s*/, "")}, 설치 ${g.install.day}` },
              ]
            : [
                { k: "이렇게도 불러요", v: aka },
                { k: "어울리는 공간", v: m.fits.join(" / ") },
              ]
        }
      />
      <SubPhoto word={m.en} src={bannerImage[m.slug] ?? ds[0].image.src} alt={m.name} />

      <SubSplit title={`${m.name}${josaEunNeun(m.name)} 이런 문이에요`} img={cardImage[m.slug]}>
        <p>{m.smooth}</p>
        <ul className="mp-nature">
          {m.nature.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <SubBox
          title="한눈에 보기"
          rows={[
            { k: "어울리는 공간", v: m.fits.join(" / ") },
            { k: "고르는 것", v: "프레임 색, 유리, 손잡이, 간살, 스마트 기능" },
            { k: "가격", v: g ? g.price : "공간과 구성에 따라 상담 때 알려 드려요" },
          ]}
        />
        <p>
          <Btn href="/brand#smooth">문을 움직이는 장치 보기</Btn>
        </p>
      </SubSplit>

      <SubCards title={`${m.name} 디자인`} items={ds.map((d) => ({ img: d.image.src, title: d.name, sub: d.mood, href: `/doors/${m.slug}/${d.slug}`, badge: d.space, cmp: `${m.slug}/${d.slug}`, motion: m.slug, motionName: m.name }))} />


      {g && <MethodCons g={g} />}

      {talk && (
        <section className="sg-sec px-sec mfeel">
          <SubSecHead title="매일 쓰면 느끼는 차이" note="문을 열고 닫을 때 달라지는 세 가지예요" link={{ href: "/enterprise#system", label: "전문가용 사양" }} />
          <ul className="g4 mfeel-list">
            {talk.feel.map((x, i) => (
              <li key={x.v} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
                {feel3d ? (
                  <figure className="fi fi-3d">
                    <MotionInView className="fi-video" trigger="hover" {...feelMotion(m.slug, i)!} />
                  </figure>
                ) : (
                  <FeelIcon g={x.g} />
                )}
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
        </section>
      )}

      <MethodMotion slug={m.slug} name={m.name} shots={methodShots[m.slug] ?? []} />
      <FitCheck slug={m.slug} />
      {g && <MethodInstall g={g} name={m.name} slug={m.slug} />}
      <CompareMethods slug={m.slug} />
      <ConsultPrep href={consult} />
      {g && <MethodFaq g={g} />}

      <SubBand title={`${m.name}, 직접 열어 보세요`} desc="쇼룸에서 실물을 보고 공간에 맞는 디자인을 함께 정해요." img="/media/showroom.jpg" cta={[{ href: consult, label: "상담 신청" }, { href: "/brand/care", label: "끝까지 책임" }]} />
    </div>
  );
}
