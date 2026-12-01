import type { Metadata } from "next";
import { nav } from "@/content/site";
import { news } from "@/content/news";
import SubHead from "@/components/site/SubHead";
import { SubBand } from "@/components/site/sub";
import EntNews from "@/components/r/EntNews";
import "../../home-r.css";

export const metadata: Metadata = { title: "OPK 소식 | OPK" };

/** 11-16 OPK 소식 — 엔터프라이즈 › 뉴스에서 브랜드 › OPK 소식으로 옮김(/enterprise/news 는 여기로 넘김). OPK Europe 소식을 한국어로 정리(원문 링크) */
export default function BrandNewsPage() {
  const brand = nav.find((g) => g.href === "/brand")!;
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "브랜드", href: "/brand" }, { label: "OPK 소식", href: "/brand/news" }]}
        tabs={brand.children}
        current="/brand/news"
        en="News"
        title={<>OPK 소식</>}
        desc="독일 OPK Europe의 전시, 제품, 설치 사례 소식을 한국어로 짧게 정리했어요. 카드를 누르면 원문(영어)이 새 창에서 열려요."
      />
      <EntNews items={news} search />
      {/* SubBand 는 title · desc · cta 를 받기만 하고 화면에 쓰지 않음 (components/site/sub.tsx) — 문구는 맞춰만 둠 */}
      <SubBand title="상담 신청" desc="소식에 나온 제품을 한국에서 달 수 있는지는 상담에서 알려 드려요." /* 10 #12: 쇼룸 전시 구성(PH-065)에 없는 약속을 뺌 */ cta={[{ href: "/showroom/consult", label: "상담 신청" }]} />
    </div>
  );
}
