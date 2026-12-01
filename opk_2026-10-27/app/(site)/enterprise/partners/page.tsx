import type { Metadata } from "next";
import { enterpriseNav, partnerKit } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubSecHead } from "@/components/site/sub";
import { BrandWall, EntPartners, EntPhoto, ImagePolicy, PartnerKit, Principles } from "@/components/site/EntSections";

export const metadata: Metadata = { title: "파트너 | OPK 엔터프라이즈" };

/** 엔터프라이즈 › 파트너 (11/05 PM 2차) — 사진 + 받는 것 카드 → 유형별 협력 → 파트너가 받는 것(키트 사진) → 브랜드 → 상생 원칙 → 이미지 사용 원칙 → 띠 */
export default function PartnersPage() {
  return (
    <div className="sub sm ent">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "파트너", href: "/enterprise/partners" }]}
        tabs={enterpriseNav}
        current="/enterprise/partners"
        en="Partners"
        title={<>OPK와 함께하는<br />파트너</>}
        desc="함께하면 같은 자료와 같은 품질 기준을 드립니다. 브랜드 · 공장 · 건설사 · 하드웨어 구매, 업체마다 맞는 방식으로 함께합니다."
        meta={[{ k: "협력 유형", v: "4가지" }, { k: "시작", v: "샘플 박스 · 자료부터" }, { k: "원칙", v: "직접 영업 없음 · 가격 보호" }]}
      />
      <EntPhoto
        src="/media/generated/ent-kit.webp"
        alt="파트너에게 드리는 카탈로그 · 이미지 · 설명서 · 샘플"
        word="Partners"
        card={{ title: "파트너가 받는 것", items: partnerKit.map((k) => k.k), cta: { href: "/enterprise/contact", label: "샘플 박스 받기" } }}
      />

      <section className="sm-sec">
        <SubSecHead title="이렇게 함께합니다" note="받을 수 있는 것과 시작하는 법을 유형별로 정리했어요. 유형을 고르면 문의서에 미리 선택돼요." />
        <EntPartners />
      </section>

      <section className="sm-sec">
        <SubSecHead title={<>같은 자료로 팔고,<br />같은 품질로 시공합니다</>} note="파트너가 받는 판매 · 시공 도구입니다. 구체 조건은 계약 때 정합니다." />
        <PartnerKit />
      </section>

      <section className="sm-sec">
        <BrandWall />
      </section>

      <section className="sm-sec">
        <SubSecHead title="상생 원칙" note="파트너의 영업을 지키는 것이 OPK 코리아의 원칙입니다. 세부 정책은 확인 중이에요." />
        <Principles />
      </section>

      <section className="sm-sec">
        <ImagePolicy />
      </section>

      <SubBand title="OPK 파트너가, 되어 주세요" desc="업체 유형 · 규모 · 필요한 자료를 남기면 담당자가 맞춰 안내드립니다." img="/media/factory/f-2.jpg" cta={[{ href: "/enterprise/contact", label: "파트너 문의" }, { href: "/enterprise/resources", label: "자료실" }]} />
    </div>
  );
}
