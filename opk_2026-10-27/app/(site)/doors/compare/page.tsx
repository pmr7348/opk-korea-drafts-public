import type { Metadata } from "next";
import SubHead from "@/components/site/SubHead";
import CompareBoard from "@/components/site/CompareBoard";

export const metadata: Metadata = { title: "디자인 비교 | OPK" };

/** 디자인 비교 (11/06 PM 이 사이트로 가져옴, 10-29 v2) — 카드의 「+ 비교」로 담은 디자인을 같은 줄에서 견준다. 담은 목록은 이 브라우저에만 있어 본문은 브라우저에서 그림 */
export default function ComparePage() {
  return (
    <div className="sub sm">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }, { label: "디자인 비교", href: "/doors/compare" }]}
        current="/doors/compare"
        en="Compare"
        title="디자인 비교"
        desc="고른 디자인을 같은 줄에서 견주어 봅니다. 마음에 드는 디자인은 바로 상담으로 이어 갈 수 있어요."
      />
      <section className="sm-sec">
        <CompareBoard />
      </section>
    </div>
  );
}
