import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { designMethod, designs, getStyle, STYLE_SLUG, STYLES, styleOf } from "@/content/site";
import { designPriceNote } from "@/content/designGuide";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPhoto, SubSplit } from "@/components/site/sub";
import ConsultPrep from "@/components/c/ConsultPrep";

export function generateStaticParams() {
  return STYLES.map((st) => ({ style: STYLE_SLUG[st.key] }));
}

export async function generateMetadata({ params }: { params: Promise<{ style: string }> }): Promise<Metadata> {
  const st = getStyle((await params).style);
  return { title: st ? `${st.key} 문 디자인 | OPK` : "OPK" };
}

const uniq = (a: string[]) => Array.from(new Set(a)).join(" / ");
const LABEL: Record<string, string> = { "간살 없음": "없음 (유리 위 가는 선)", "매립 손잡이": "매립 손잡이(문짝 안에 들어간 손잡이)" };
const lab = (v: string) => LABEL[v] ?? v;
const COUNT: Record<number, string> = { 2: "두", 3: "세", 4: "네" };

/**
 * 디자인 느낌별 상세 — 11-24 기획(dasom-v2) 구성 · 문구를 v3 결로.
 * 머리 + 느낌 탭 → 넓은 사진 → 이렇게 만들어요(디자인마다 다른 것) → 이 느낌 디자인 → 상담 전에 → 띠
 */
export default async function StylePage({ params }: { params: Promise<{ style: string }> }) {
  const st = getStyle((await params).style);
  if (!st) notFound();
  const ds = designs.filter((d) => styleOf(d.name) === st.key);
  const looks = (st.looks as readonly string[]).map((n) => ds.find((d) => d.name === n)).filter((d): d is (typeof ds)[number] => !!d);
  const consult = `/showroom/consult?${new URLSearchParams({ door: st.key })}`;
  const path = `/doors/styles/${STYLE_SLUG[st.key]}`;
  const notes = looks.map((d) => designPriceNote(d.base)?.replace(/이 디자인은 /g, "") ?? "방식별 기본 가격 그대로예요.");

  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }, { label: "문 고르기", href: "/doors/all" }, { label: st.key, href: path }]}
        tabs={STYLES.map((x) => ({ label: x.key, href: `/doors/styles/${STYLE_SLUG[x.key]}` }))}
        current={path}
        en={st.en}
        title={st.key}
        desc={`${st.desc} 이 느낌으로 만든 문을 방식별로 모았어요.`}
        meta={[{ k: "디자인", v: `${st.looks.length}가지 (${st.looks.join(", ")})` }, { k: "사진 예시", v: `${ds.length}개` }]}
      />
      <SubPhoto word={st.en} src={ds[0]?.image.src ?? ""} alt={`${st.key} 문 (AI 연출 이미지)`} />

      <SubSplit title={<>{st.key}<br />이렇게 만들어요</>} img={ds[1]?.image.src}>
        <p>{looks.length > 1 ? `디자인이 ${looks.length}가지 있어요. 디자인마다 구성을 볼 수 있어요.` : `디자인은 ${looks[0]?.name ?? st.key} 하나예요.`}</p>
        <SubBox
          title="디자인마다 다른 것"
          rows={[
            { k: notes.some((n) => n.includes("걸려")) ? "가격과 기간" : "가격", v: new Set(notes).size === 1 && looks.length > 1 ? `${COUNT[looks.length] ?? `${looks.length}개`} 디자인 모두 ${notes[0]}` : looks.map((d, i) => `${d.name}: ${notes[i]}`).join(" ") },
            { k: "프레임", v: uniq(looks.map((d) => d.base.frame)) },
            { k: "유리", v: uniq(looks.map((d) => d.base.glass)) },
            { k: "손잡이", v: uniq(looks.map((d) => lab(d.base.handle))) },
            { k: "간살", v: uniq(looks.map((d) => lab(d.base.pattern))) },
          ]}
        />
        {looks.map((d) => (
          <SubBox key={d.name} title={d.name}>
            {d.mood}
          </SubBox>
        ))}
      </SubSplit>

      <SubCards
        title={`${st.key} 디자인`}
        link={{ href: `/doors/all?${new URLSearchParams({ style: st.key })}`, label: `${st.key} 문 모두 보기` }}
        items={ds.map((d) => ({ img: d.image.src, title: d.name, sub: designMethod(d), href: `/doors/${d.method}/${d.slug}`, badge: d.space, cmp: `${d.method}/${d.slug}`, motion: d.method, motionName: designMethod(d) }))}
      />

      <ConsultPrep href={consult} />
      <SubBand title={`${st.key}, 직접 보고 고르세요`} desc="쇼룸에서 실물을 보고 우리 집에 맞게 함께 정해요." img={ds[2]?.image.src ?? ds[0]?.image.src} cta={[{ href: consult, label: "상담 신청" }, { href: "/doors/all", label: "문 고르기" }]} />
    </div>
  );
}
