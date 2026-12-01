import type { Metadata } from "next";
import { consultTerms, enterpriseNav, resources, sampleBoxes } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubSecHead, SubSplit } from "@/components/site/sub";
import { EntFaq, EntPhoto, EntProcess, EntRoles, EntValue, KeyResources, ValueChain } from "@/components/site/EntSections";

export const metadata: Metadata = { title: "엔터프라이즈 | OPK" };

/**
 * 엔터프라이즈 홈 (11/05 PM 2차 · 시안 반영) — 머리 → 사진 + 요약 카드 → 어떤 일을 하시나요(역할 사진 카드 → 각 페이지)
 * → OPK 코리아가 드리는 것 → 시스템이 문이 되기까지(2D 흐름) → 문의부터 납품까지 5단계 → 자주 찾는 자료 → FAQ → 띠
 */
export default function EnterprisePage() {
  return (
    <div className="sub sm ent">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }]}
        tabs={enterpriseNav}
        current="/enterprise"
        en="Enterprise"
        title={<>OPK 시스템으로<br />함께 만듭니다</>}
        desc="문 제작 공장 · OPK를 쓰는 브랜드 · 건설사 · 시공 기사 · 하드웨어 구매 업체를 위한 메뉴입니다. 시스템 구성부터 자료 · 샘플까지, 필요한 곳으로 안내합니다."
        meta={[
          { k: "대상", v: "공장 · 브랜드 · 건설사 · 시공 기사" },
          { k: "자료", v: `${resources.length}종 · 로그인 없이` },
          { k: "샘플 박스", v: `${sampleBoxes.length}종` },
          { k: "회신", v: consultTerms.reply },
        ]}
      />
      <EntPhoto
        src="/media/factory/f-4.jpg"
        alt="OPK 본사 공장에서 부품을 조립하는 모습"
        word="For Makers"
        real
        card={{ title: "OPK 시스템", items: ["골조", "유리", "OPK 하드웨어", "손잡이"], cta: { href: "/enterprise/system", label: "시스템 & 하드웨어" } }}
      />

      <section className="sm-sec">
        <SubSecHead title="어떤 일을 하시나요?" note="하시는 일을 고르면 필요한 곳으로 바로 갑니다." />
        <EntRoles />
      </section>

      <section className="sm-sec">
        <SubSecHead title="OPK 코리아가 드리는 것" />
        <EntValue />
      </section>

      <section className="sm-sec">
        <SubSecHead title="시스템이 문이 되기까지" note="OPK가 만든 시스템이, 파트너의 손을 거쳐 소비자의 문이 됩니다." />
        <ValueChain />
      </section>

      <section className="sm-sec">
        <SubSecHead title="문의부터 납품까지, 다섯 단계" note="샘플을 받아 보고 결정하셔도 됩니다." link={{ href: "/enterprise/contact", label: "파트너 문의" }} />
        <EntProcess />
      </section>

      <section className="sm-sec">
        <SubSecHead title="자주 찾는 자료" link={{ href: "/enterprise/resources", label: "자료실" }} />
        <KeyResources />
      </section>

      <SubSplit title="자주 묻는 질문">
        <EntFaq />
      </SubSplit>

      <SubBand title="OPK 시스템으로, 함께할 파트너를 찾습니다" desc="샘플 · 견적 · 자료 요청을 파트너 문의 하나로 받습니다." img="/media/factory/f-3.jpg" cta={[{ href: "/enterprise/contact", label: "파트너 문의" }, { href: "/enterprise/resources", label: "자료실 보기" }]} />
    </div>
  );
}
