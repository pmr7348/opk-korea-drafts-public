import type { Metadata } from "next";
import SubHead from "@/components/site/SubHead";
import CompareBoard from "@/components/c/CompareBoard";

export const metadata: Metadata = { title: "디자인 비교 | OPK" };

/** 디자인 비교 — 11-24 6단계, 기획(dasom-v2) 그대로: 카드의 「+ 비교」로 담은 디자인(최대 3)을 같은 줄에서 견줌. 담은 목록은 이 브라우저에만 있어 본문은 브라우저에서 그림 */
export default function ComparePage() {
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }, { label: "디자인 비교", href: "/doors/compare" }]}
        current="/doors/compare"
        en="Compare"
        title="디자인 비교"
        desc="비교함에 담은 디자인을 나란히 비교해요. 마음에 드는 디자인은 바로 상담 신청할 수 있어요."
      />
      <section className="px-sec cmpb-sec">
        <CompareBoard />
      </section>
    </div>
  );
}
