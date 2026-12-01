import type { Metadata } from "next";
import { cardImage, designs, getMethod, liveMethods, SPACES } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import DoorsList from "@/components/c/DoorsList";
import DoorFinder from "@/components/c/DoorFinder";
import { SubBand } from "@/components/site/sub";

export const metadata: Metadata = { title: "도어 | OPK" };

/** 도어 — 새 디자인(천만문화재단 참고): 머리 → 보기(방식 · 디자인) + 공간 칩 → 카드 4열 → 쇼룸 띠. 예전: _assets/legacy-pages/v2 */
export default function DoorsPage() {
  return (
    <div className="sub sm">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }]}
        tabs={[{ label: "문 방식 전체", href: "/doors" }, ...liveMethods.map((m) => ({ label: m.name.replace(/\s*(도어|Door)$/, ""), href: `/doors/${m.slug}` }))]}
        current="/doors"
        en="Doors"
        title="여는 방식으로 고르는 문"
        desc="한쪽으로 겹쳐 열리는 퍼펙트 슬라이딩부터 가운데 축으로 도는 피벗도어까지. OPK 문은 모두 우리 집에 맞춰 만듭니다."
        meta={[{ k: "방식", v: `${liveMethods.length}가지` }, { k: "디자인", v: `${designs.length}개` }, { k: "가격", v: "상담 후 안내" }]}
      />
      <DoorsList
        spaces={SPACES}
        methods={liveMethods.map((m) => ({ href: `/doors/${m.slug}`, img: cardImage[m.slug] ?? m.media?.poster ?? "", title: m.name, sub: m.how, badge: m.alias, spaces: m.fits, plan: m.slug }))}
        designs={designs.map((d) => ({ href: `/doors/${d.method}/${d.slug}`, img: d.image.src, title: d.name, sub: `${getMethod(d.method)?.name ?? ""} · ${d.space}`, badge: d.space, spaces: [d.space], cmp: `${d.method}/${d.slug}` }))}
      />
      <DoorFinder />
      <SubBand title="고르기 어렵다면, 쇼룸에서" desc="방식별 문을 나란히 열고 닫아 보고, 공간에 맞는 문을 함께 정합니다." img="/media/doors/perfect-sliding-3.jpg" cta={[{ href: "/showroom/consult", label: "쇼룸 방문 · 상담 신청" }, { href: "/showroom", label: "쇼룸 안내" }]} />
    </div>
  );
}
