import type { Metadata } from "next";
import SubHead from "@/components/site/SubHead"; // 11-19: 도어 메인과 같은 머리(사진이 흰색으로 풀림) · 낮게(compact)
import CompareBoard from "@/components/gk/site/CompareBoard";

export const metadata: Metadata = { title: "디자인 비교 | OPK" };

/** 디자인 비교 (11/05 PM) — 카드의 「+ 비교」로 담은 디자인을 같은 줄에서 견준다. 담은 목록은 이 브라우저에만 있어 본문은 브라우저에서 그림 */
// 11-06 시안 13 서브 개편 이식 — 구성 · 문구 · 기능은 13번(fd64b33), 모양은 이 시안(sub.tsx · sub-port.css)
export default function ComparePage() {
  return (
    <div className="sub">
      <SubHead
        compact
        crumbs={[{ label: "도어", href: "/doors" }, { label: "디자인 비교", href: "/doors/compare" }]}
        current="/doors/compare"
        en="Compare"
        title="디자인 비교"
        desc="비교함에 담은 디자인을 나란히 비교해요. 마음에 드는 디자인은 바로 상담 신청할 수 있어요."
      />
      <section className="px-sec">
        <CompareBoard />
      </section>
    </div>
  );
}
