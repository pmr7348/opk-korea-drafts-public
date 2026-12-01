import type { Metadata } from "next";
import { Suspense } from "react";
import { designs, getMethod, liveMethods, SPACES, STYLES, styleOf } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand } from "@/components/site/sub";
import DoorsAll, { type AllItem } from "@/components/c/DoorsAll";

export const metadata: Metadata = { title: "문 고르기 | OPK" };

/** 문 고르기 — 기획(dasom-v2) /doors/all 을 v3 결로 (11-23). GNB 도어 메가 메뉴의 공간 · 방식 · 느낌 링크가 여기로 걸러져 열림 */
export default function DoorsAllPage() {
  const items: AllItem[] = designs.map((d) => {
    const m = getMethod(d.method);
    return {
      href: `/doors/${d.method}/${d.slug}`,
      img: d.image.src,
      name: d.name,
      method: d.method,
      methodName: m?.name ?? d.method,
      space: d.space,
      spaceOk: !!m?.fits.includes(d.space),
      style: styleOf(d.name),
    };
  });
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }, { label: "문 고르기", href: "/doors/all" }]}
        current="/doors/all"
        en="All Doors"
        title="문 고르기"
        desc="여는 방식과 공간, 느낌으로 걸러 보세요. 마음에 드는 문을 누르면 크기와 옵션을 볼 수 있어요."
        meta={[{ k: "방식", v: `${liveMethods.length}가지` }, { k: "디자인", v: `${designs.length}개` }, { k: "제작", v: "모두 맞춤" }]}
      />
      <Suspense>
        <DoorsAll items={items} methods={liveMethods.map((m) => ({ key: m.slug, label: m.name }))} spaces={[...SPACES]} styles={STYLES.map((s) => s.key)} />
      </Suspense>
      <SubBand title="고르기 어렵다면 쇼룸에서" desc="방식별 문을 나란히 열고 닫아 보고 공간에 맞는 문을 함께 정해요." img="/media/showroom.jpg" cta={[{ href: "/showroom/consult", label: "쇼룸 방문 / 상담 신청" }, { href: "/doors#finder", label: "맞는 문 찾기" }]} />
    </div>
  );
}
