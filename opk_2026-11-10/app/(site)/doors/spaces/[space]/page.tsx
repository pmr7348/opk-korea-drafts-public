import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SPACE_INFO, SPACES, spaceBySlug } from "@/content/gk/site";
import { catalogDesign, catalogGroups, designsOfSpace, spaceItems } from "@/content/gk/catalog";
import DoorCatalog from "@/components/gk/site/DoorCatalog";
import { SubBand } from "@/components/gk/site/sub";
import "../../catalog.css";

/** 시안 a-2 (11-19): 공간 페이지 = 커머스식 디자인 목록 (왼쪽 공간 6곳 · 오른쪽 이 공간 디자인, 필터 방식 · 느낌) */
export function generateStaticParams() {
  return SPACES.map((s) => ({ space: SPACE_INFO[s].slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ space: string }> }): Promise<Metadata> {
  const sp = spaceBySlug((await params).space);
  return { title: sp ? `${sp} 문 디자인 | OPK` : "OPK" };
}

export default async function SpacePage({ params }: { params: Promise<{ space: string }> }) {
  const sp = spaceBySlug((await params).space);
  if (!sp) notFound();
  const info = SPACE_INFO[sp];
  return (
    <div className="sub">
      <DoorCatalog
        groupLabel="공간"
        groups={catalogGroups("space")}
        items={spaceItems(sp)}
        title={`${sp} 문`}
        lead={info.lead}
        designs={designsOfSpace(sp).map(catalogDesign)}
        facets={[
          { key: "method", label: "문 방식" },
          { key: "style", label: "디자인 느낌" },
        ]}
      />
      <SubBand title={`${sp} 문, 직접 열어 보세요`} desc="" cta={[]} />
    </div>
  );
}
