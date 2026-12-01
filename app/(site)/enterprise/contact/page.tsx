import type { Metadata } from "next";
import { consultTabs, consultTerms } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import PartnerSteps from "@/components/c/PartnerSteps";

export const metadata: Metadata = { title: "파트너 문의 | OPK 엔터프라이즈" };

/**
 * 파트너 문의 — 11-23 기획(dasom-v2) 구성 · 문구를 v3 결로: 머리(회신 · 샘플 · 작성 시간) → 4단계 문의서 + 오른쪽 문의 요약(PartnerSteps). B2B 하십시오체.
 * 예전 v3: 왼쪽 진행 · 상생 원칙 칸(요약 카드 아래로). 예전 문의서: components/site/PartnerForm.tsx
 */
export default function PartnerContactPage() {
  return (
    <div className="sub ct-page">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "파트너 문의", href: "/enterprise/contact" }]}
        tabs={consultTabs}
        current="/enterprise/contact"
        en="Contact"
        title="파트너 문의"
        desc={`문 브랜드, 문 제작 공장, 건설과 설계, 하드웨어 구매, 시공 기사까지 모두 이 문의서로 받습니다. ${consultTerms.reply} 담당자가 연락드리고, 그때 사업자등록증을 확인합니다.`}
        meta={[
          { k: "회신", v: consultTerms.reply.replace(/에$/, "") },
          { k: "샘플 박스", v: "첫 박스 무료, 약 1주" },
          { k: "작성", v: "약 3분" },
        ]}
      />
      <section className="sg-sec ct-sec" aria-label="파트너 문의서">
        <PartnerSteps />
      </section>
    </div>
  );
}
