import type { Metadata } from "next";
import { news } from "@/content/news";
import SubHead from "@/components/site/SubHead";
import { SubBand } from "@/components/site/sub";
import { BRAND_TABS } from "@/components/site/brandTabsNav";
import EntNews from "@/components/c/EntNews";

export const metadata: Metadata = { title: "OPK 소식 | OPK" };

/** 브랜드 › OPK 소식 — 11-23 기획(dasom-v2): OPK Europe 소식을 한국어로 짧게 정리(원문 링크) */
export default function BrandNewsPage() {
  return (
    <div className="sub nw-page">
      <SubHead
        crumbs={[{ label: "브랜드", href: "/brand" }, { label: "OPK 소식", href: "/brand/news" }]}
        tabs={BRAND_TABS}
        current="/brand/news"
        en="News"
        title={<>OPK 소식</>}
        desc="독일 OPK Europe의 전시, 제품, 설치 사례 소식을 한국어로 짧게 정리했어요. 카드를 누르면 원문(영어)이 새 창에서 열려요."
      />
      <EntNews items={news} search />
      <SubBand title="소식에 나온 문, 한국에서도 달 수 있을까요?" desc="소식에 나온 제품을 한국에서 달 수 있는지는 상담에서 알려 드려요." img="/media/ent/eu-interzum.webp" cta={[{ href: "/showroom/consult", label: "상담 신청" }]} />
    </div>
  );
}
