import type { Metadata } from "next";
import { Suspense } from "react";
import { SPACE_INFO, designs, getMethod, liveMethods, SPACES, STYLES, styleOf } from "@/content/gk/site";
import { MOTION } from "@/content/gk/motion";
import { SubBand } from "@/components/gk/site/sub";
import DoorsCatalog, { type CatalogItem } from "@/components/gk/c/DoorsCatalog";
import "../../doors-catalog.css";

export const metadata: Metadata = { title: "중문 종류 | OPK" };

/**
 * 11-20 시안(로컬): 도어 한 화면 목록 — 예림 · 영림 제품 목록처럼 왼쪽 걸러 보기(방식 · 공간 · 느낌) + 오른쪽 디자인 격자.
 * 지금 「도어 → 방식 → 방식 상세 → 디자인」(3~4번) 을 「도어 → 디자인 상세」(2번)로. 방식 상세는 「이 방식 알아보기」 링크로 남김.
 * 카드에 마우스를 올리면 그 방식의 3D 열림 영상(content/gk/motion.ts, Blender) 재생. 다솜님 확인 전 — 기존 /doors 는 그대로.
 */

export default function DoorsAllPage() {
  const items: CatalogItem[] = designs.map((d, i) => {
    const m = getMethod(d.method);
    return {
      href: `/doors/${d.method}/${d.slug}`,
      img: d.image.src,
      pos: d.image.pos,
      name: d.name,
      method: d.method,
      methodName: m?.name ?? d.method,
      space: d.space,
      spaceOk: !!m?.fits.includes(d.space), // 공간별 페이지(/doors/spaces/…)와 같은 기준
      style: styleOf(d.name),
      order: i,
      motion: MOTION[d.method]?.src,
      poster: MOTION[d.method]?.poster,
    };
  });
  const methods = liveMethods.map((m) => ({ key: m.slug, label: m.name, how: m.how }));
  return (
    <div className="sub dcat-page">
      {/* 11-26 a-2: 첫 화면 배너(SubHead) 없음 — 얇은 제목 줄은 DoorsCatalog 안(고른 조건 따라 바뀜) */}
      <Suspense>
        <DoorsCatalog items={items} methods={methods} spaces={[...SPACES]} styles={STYLES.map((s) => s.key)} styleDesc={Object.fromEntries(STYLES.map((s) => [s.key, s.desc]))} spaceDesc={Object.fromEntries(SPACES.map((s) => [s, SPACE_INFO[s]?.lead ?? ""]))} />
      </Suspense>
      {/* 11-26 a-2: 목록 끝 쇼룸 띠 — 다른 도어 페이지와 같은 끝맺음 */}
      <SubBand title="고르기 어렵다면 쇼룸에서" desc="방식별 문을 나란히 열고 닫아 보고 공간에 맞는 문을 함께 정해요." img="/media/doors/perfect-sliding-3.jpg" cta={[{ href: "/showroom/consult", label: "상담 신청" }, { href: "/showroom", label: "쇼룸 안내" }]} />
    </div>
  );
}
