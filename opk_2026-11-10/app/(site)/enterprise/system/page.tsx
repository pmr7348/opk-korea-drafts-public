import type { Metadata } from "next";
import { combos, enterpriseNav, liveMethods, sampleBoxes } from "@/content/gk/site";
import SubHead from "@/components/site/SubHead"; // 11-19: 머리만 다솜 결
import EntSpecs from "@/components/gk/site/EntSpecs";
import { SyCalc, SyCare, SyCombo, SyHardware, SyInstall, SyNav, SyOptions, SyParts, SySample, SySeries } from "@/components/gk/site/SystemPlus";
import "../../doors/gk-doors.css"; // gak 공통 + 파트너 · 시스템(partners-plus · system-plus) 스타일을 .gk 안에서만 (scripts/gk-doors)

export const metadata: Metadata = { title: "시스템 & 하드웨어 | OPK 엔터프라이즈" };

/**
 * 11-19 dasom-v2: 엔터프라이즈 › 시스템 & 하드웨어 — gak 구성 그대로 (「우리 현장에 무엇을, 몇 개, 어떤 치수로」까지):
 * 고정 탭 → 문 하나 = 네 부품(3D 분해도) → 부품 선택지 → 조합 표(3D 동작) → 치수 계산기 → 설치 조건
 * → 대표 시스템 규격 + 시리즈 → 하드웨어 + 공급 조건 → 유지 · 교체 부품 → 샘플 박스.
 * 글자는 다솜 기준(scripts/gk-doors/gkcss.cjs 손질 구간). 예전 다솜 구성은 scratchpad system-dasom-page.tsx 백업.
 */
export default function SystemPage() {
  return (
    <>
      {/* 11-19: 첫 화면은 11-16 다솜 머리(사진이 흰색으로 풀림 · 큰 영문 · 제목 왼쪽 · 설명 오른쪽) — 자료실과 같게 */}
      <div className="sub ent">
        <SubHead
          crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "시스템 & 하드웨어", href: "/enterprise/system" }]}
          tabs={enterpriseNav}
          current="/enterprise/system"
          en="System & Hardware"
          title={<>발주 전에 확인할<br />규격과 치수</>}
          desc="부품 구성과 조합 규격, 치수 계산, 설치 조건, 교체 부품을 발주 전에 한 페이지에서 확인합니다."
          meta={[{ k: "방식", v: `${liveMethods.length}가지` }, { k: "조합", v: `${combos.length}가지` }, { k: "샘플 박스", v: `${sampleBoxes.length}종` }]}
        />
      </div>
    <div className="gk">
      <div className="sub ent pp-page sy-page">
        <SyNav />
        <SyParts />
        <SyOptions />
        <SyCombo />
        <SyCalc />
        <SyInstall />
        <section id="specs" className="pp-sec sy-anchor" aria-labelledby="sy-specs-h">
          <header className="pp-head" data-rv>
            <div>
              <p className="pp-k">FLAGSHIP SYSTEMS</p>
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
    </div>
    </>
  );
}
