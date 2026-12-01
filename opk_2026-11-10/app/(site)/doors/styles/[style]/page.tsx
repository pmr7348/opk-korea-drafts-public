import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStyle, STYLE_SLUG, STYLES } from "@/content/gk/site";
import { catalogDesign, catalogGroups, designsOfStyle, styleItems } from "@/content/gk/catalog";
import DoorCatalog from "@/components/gk/site/DoorCatalog";
import { SubBand } from "@/components/gk/site/sub";
import "../../catalog.css";

/** 시안 a-2 (11-19): 디자인 느낌 페이지 = 커머스식 디자인 목록 (왼쪽 느낌 5가지 · 오른쪽 이 느낌 디자인, 필터 방식 · 공간) */
export function generateStaticParams() {
  return STYLES.map((st) => ({ style: STYLE_SLUG[st.key] }));
}

export async function generateMetadata({ params }: { params: Promise<{ style: string }> }): Promise<Metadata> {
  const st = getStyle((await params).style);
  return { title: st ? `${st.key} 문 디자인 | OPK` : "OPK" };
}

export default async function StylePage({ params }: { params: Promise<{ style: string }> }) {
  const st = getStyle((await params).style);
  if (!st) notFound();
  return (
    <div className="sub">
      <DoorCatalog
        groupLabel="디자인 느낌"
        groups={catalogGroups("style")}
        items={styleItems(st.key)}
        title={st.key}
        lead={st.desc}
        designs={designsOfStyle(st.key).map(catalogDesign)}
        facets={[
          { key: "method", label: "문 방식" },
          { key: "space", label: "공간" },
        ]}
      />
      <SubBand title={`${st.key}, 직접 보고 고르세요`} desc="" cta={[]} />
    </div>
  );
}
