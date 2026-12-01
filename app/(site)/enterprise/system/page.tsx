import type { Metadata } from "next";
import { combos, enterpriseNav, liveMethods, sampleBoxes } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import EntSpecs from "@/components/c/EntSpecs";
import { SyCare, SyCalc, SyCombo, SyHardware, SyInstall, SyNav, SyOptions, SyParts, SySample, SySeries } from "@/components/c/SystemPlus";

export const metadata: Metadata = { title: "시스템 & 하드웨어 | OPK 엔터프라이즈" };

/**
 * 엔터프라이즈 › 시스템 & 하드웨어 — 11-23 기획(dasom-v2) 구성 · 문구를 v3 결로. B2B 하십시오체.
 * 고정 탭 → 문 하나 = 네 부품 → 부품 선택지 → 조합 표(#combo) → 치수 계산기 → 설치 조건 → 대표 시스템 규격 + 시리즈(#specs) → 하드웨어(#hardware) → 유지 · 교체 부품 → 샘플 박스
 */
export default function SystemPage() {
  return (
    <div className="sub pp-page sy-page">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "시스템 & 하드웨어", href: "/enterprise/system" }]}
        tabs={enterpriseNav}
        current="/enterprise/system"
        en="System & Hardware"
        title={<>발주 전에 확인할<br />규격과 치수</>}
        desc="부품 구성과 조합 규격, 치수 계산, 설치 조건, 교체 부품을 발주 전에 한 페이지에서 확인합니다."
        meta={[{ k: "방식", v: `${liveMethods.length}가지` }, { k: "조합", v: `${combos.length}가지` }, { k: "샘플 박스", v: `${sampleBoxes.length}종` }]}
      />
      <SyNav />
      <SyParts />
      <SyOptions />
      <SyCombo />
      <SyCalc />
      <SyInstall />
      <section id="specs" className="pp-sec sy-anchor">
        {/* 11-24 S-12: 이 구간만 머리 모양이 달랐던 것 — 앞뒤 구간과 같은 「영문 작은 제목 + 제목 + 설명」 */}
        <header className="pp-head" data-rv>
          <div>
            <p className="pp-k">REPRESENTATIVE SYSTEMS</p>
            <h2 id="sy-specs-h">OPK 대표 시스템 규격</h2>
            <p className="pp-d">Perfect System, E-Space, Rotary의 규격과 라인별 시리즈 전체입니다.</p>
          </div>
        </header>
        <EntSpecs series={false} />
        <SySeries />
      </section>
      <SyHardware />
      <SyCare />
      <SySample />
    </div>
  );
}
