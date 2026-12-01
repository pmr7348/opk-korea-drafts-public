import type { Metadata } from "next";
import { cardImage, designs, getMethod, liveMethods, SPACES } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import DoorsList from "@/components/c/DoorsList";
import { SubBand } from "@/components/site/sub";
import DoorFinder from "@/components/c/DoorFinder";

export const metadata: Metadata = { title: "도어 | OPK" };

/** 도어 — 새 디자인(천만문화재단 참고): 머리 → 보기(방식 · 디자인) + 공간 칩 → 카드 4열 → 쇼룸 띠. 예전: _assets/legacy-pages/v2 */
export default function DoorsPage() {
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }]}
        tabs={[{ label: "문 방식 전체", href: "/doors" }, ...liveMethods.map((m) => ({ label: m.name.replace(/\s*도어$/, ""), href: `/doors/${m.slug}` }))]}
        current="/doors"
        en="Doors"
        title="여는 방식으로 고르는 문"
        desc="방식을 먼저 고르고, 마음에 드는 디자인을 골라요. 방식 이름이 낯설면 아래 문 찾기에서 우리 집 상황만 골라도 돼요."
        meta={[{ k: "방식", v: `${liveMethods.length}가지` }, { k: "디자인", v: `${designs.length}개` }, { k: "가격", v: "90만원대부터 (여닫이도어 1짝, 설치비 포함)" }]}
      />
      <DoorsList
        spaces={SPACES}
        methods={liveMethods.map((m) => ({ href: `/doors/${m.slug}`, img: cardImage[m.slug] ?? m.media?.poster ?? "", title: m.name, sub: m.how, motion: m.slug, motionName: m.name, badge: m.alias, spaces: m.fits }))}
        designs={designs.map((d) => ({ href: `/doors/${d.method}/${d.slug}`, img: d.image.src, title: d.name, sub: `${getMethod(d.method)?.name ?? ""} · ${d.space}`, badge: d.space, spaces: [d.space], motion: d.method, motionName: getMethod(d.method)?.name }))}
      />
      {/* 11-23 기획 반영: 방식 이름을 몰라도 우리 집 상황으로 고르기 */}
      <DoorFinder />
      <SubBand title="고르기 어렵다면 쇼룸에서" desc="방식별 문을 나란히 열고 닫아 보고 공간에 맞는 문을 함께 정해요." img="/media/doors/perfect-sliding-3.jpg" cta={[{ href: "/showroom/consult", label: "상담 신청" }, { href: "/showroom", label: "쇼룸 안내" }]} />
    </div>
  );
}
