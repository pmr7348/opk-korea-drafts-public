import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { designsOf, getMethod, liveMethods } from "@/content/gk/site";
import { catalogDesign, catalogGroups, methodItems } from "@/content/gk/catalog";
import DoorCatalog from "@/components/gk/site/DoorCatalog";
import { SubBand } from "@/components/gk/site/sub";
import "../catalog.css";

/**
 * 시안 a-2 (11-19): 문 방식 페이지 = 커머스식 디자인 목록.
 * 왼쪽 문 방식 8가지 · 오른쪽 이 방식 디자인(필터 공간 · 느낌, 정렬, 보기 2열/3열). 디자인을 누르면 디자인 상세 —
 * 예전 이 페이지에 있던 방식 설명(이런 문이에요 · 체감 · 움직임 · 미리 볼 점 · 비교)은 디자인 상세 「이 디자인의 구성」 아래로 옮김.
 */
export function generateStaticParams() {
  return liveMethods.map((m) => ({ method: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ method: string }> }): Promise<Metadata> {
  const m = getMethod((await params).method);
  return { title: m ? `${m.name} 디자인 | OPK` : "OPK" };
}

export default async function MethodPage({ params }: { params: Promise<{ method: string }> }) {
  const m = getMethod((await params).method);
  if (!m) notFound();
  const ds = designsOf(m.slug);
  return (
    <div className="sub">
      <DoorCatalog
        groupLabel="문 방식"
        groups={catalogGroups("method")}
        items={methodItems(m.slug)}
        title={m.name}
        lead={m.lead}
        designs={ds.map(catalogDesign)}
        facets={[
          { key: "space", label: "공간" },
          { key: "style", label: "디자인 느낌" },
        ]}
      />
      <SubBand title={`${m.name}, 직접 열어 보세요`} desc="쇼룸에서 실물을 보고 공간에 맞는 디자인을 함께 정해요." cta={[]} />
    </div>
  );
}
