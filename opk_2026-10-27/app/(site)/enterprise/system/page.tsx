import type { Metadata } from "next";
import { combos, enterpriseNav, liveMethods, sampleBoxes, systemParts } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubSecHead } from "@/components/site/sub";
import SysTabs from "@/components/site/SysTabs";
import { SystemDiagram } from "@/components/site/BrandSections";
import { ComboTable, EntPhoto, HwLineup, PartOptions, SampleBoxes, SpecTable } from "@/components/site/EntSections";

export const metadata: Metadata = { title: "시스템 & 하드웨어 | OPK 엔터프라이즈" };

/**
 * 엔터프라이즈 › 시스템 & 하드웨어 (11/05 PM 2차) — 사진 + 구성 카드 → 구간 탭(고정) → #parts 문 하나 = 네 부품(분해 그림)
 * → #options 골조 · 유리 · 손잡이 선택지 → #combo 레일 · 문짝 조합 표(2D 도식) → #hardware 라인업 · 규격 표 → #sample 샘플 박스(사진) → 띠
 */
export default function SystemPage() {
  return (
    <div className="sub sm ent">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "시스템 & 하드웨어", href: "/enterprise/system" }]}
        tabs={enterpriseNav}
        current="/enterprise/system"
        en="System & Hardware"
        title={<>문 하나에 필요한 시스템을,<br />한 번에</>}
        desc="골조 · 유리 · 하드웨어 · 손잡이, 무엇으로 구성되고 어떤 부품을 받을 수 있는지 한 페이지에서 봅니다."
        meta={[{ k: "방식", v: `${liveMethods.length}가지` }, { k: "조합", v: `${combos.length}가지` }, { k: "샘플 박스", v: `${sampleBoxes.length}종` }]}
      />
      <EntPhoto
        src="/media/generated/history-origin.webp"
        alt="OPK 롤러 · 레일 부품"
        word="The System"
        card={{ title: "시스템 구성", items: systemParts.map((p) => p.name), cta: { href: "/enterprise/contact", label: "샘플 박스 받기" } }}
      />
      <SysTabs />

      <section id="parts" className="sm-sec sbx-anchor">
        <SubSecHead title="문 하나 = 네 부품" note="네 부품을 따로 맞추지 않고, 처음부터 함께 설계해 움직임과 내구성을 맞춥니다." />
        <SystemDiagram parts={systemParts.map((p) => ({ name: p.name, desc: p.desc }))} />
      </section>

      <section id="options" className="sm-sec sbx-anchor">
        <SubSecHead title="골조 · 유리 · 손잡이" note="고를 수 있는 마감과 유리, 손잡이입니다." />
        <PartOptions />
      </section>

      <section id="combo" className="sm-sec sbx-anchor">
        <SubSecHead title="레일 · 문짝 조합" note="한 줄로 움직이는 짝 · 고정 짝 · 레일을 묶은 조합입니다. 발주 · 견적 때 이 코드로 이야기하면 빠릅니다." link={{ href: "/enterprise/resources", label: "규격표 · 도면" }} />
        <ComboTable />
      </section>

      <section id="hardware" className="sm-sec sbx-anchor">
        <SubSecHead title="OPK 하드웨어" note="같은 시스템 자료에서 옮긴 가장 보수적인 값입니다. 출처: OPK 2025 카탈로그 · 옵션에 따라 다를 수 있습니다." />
        <HwLineup />
        <div className="st-gap" />
        <SpecTable />
        <p className="ent-note">OPK DE의 공급 범위 · 부품 코드는 확인 중입니다. <span className="tag-ga">확인 중</span></p>
      </section>

      <section id="sample" className="sm-sec sbx-anchor">
        <SubSecHead title="손으로 먼저 확인하세요" note="파트너 문의에서 샘플 박스를 고르면, 업체 확인 뒤 보내 드립니다." />
        <SampleBoxes />
      </section>

      <SubBand title="샘플로 먼저 확인하고, 결정하세요" desc="현장 도면이나 필요한 조합을 남겨 주시면 규격 검토와 샘플 박스를 함께 안내드립니다." img="/media/generated/ent-sample-hw.webp" cta={[{ href: "/enterprise/contact", label: "샘플 박스 받기" }, { href: "/enterprise/resources", label: "자료실" }]} />
    </div>
  );
}
