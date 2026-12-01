import type { Metadata } from "next";
import { consultTerms, enterpriseNav } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { EntPaths } from "@/components/c/EntParts";
import { PpCheck, PpCompare, PpFaq, PpFlow, PpKit, PpPrinciples, PpSteps } from "@/components/c/PartnerPlus";

export const metadata: Metadata = { title: "파트너 | OPK 엔터프라이즈" };

/**
 * 엔터프라이즈 › 파트너 — 11-23 기획(dasom-v2) 구성 · 문구를 v3 결로. B2B 하십시오체.
 * 5유형 → 유형별 조건 비교표 → 받는 것 → 상담이 파트너에게 가는 길 → 상생 원칙 → 자격 기준 → 되는 과정 → 자주 묻는 질문
 */
export default function PartnersPage() {
  return (
    <div className="sub pp-page">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "파트너", href: "/enterprise/partners" }]}
        tabs={enterpriseNav}
        current="/enterprise/partners"
        en="Partners"
        title={<>유형별 공급 조건과<br />파트너가 되는 과정</>}
        desc="문 브랜드, 문 제작 공장, 건설과 설계, 하드웨어 구매, 시공 기사까지 다섯 유형입니다. 유형마다 최소 주문과 영업 지역 보호, 받는 자료가 다릅니다."
        meta={[{ k: "회신", v: consultTerms.reply.replace(/에$/, "") }, { k: "샘플 박스", v: "첫 박스 무료" }, { k: "보호", v: "영업 지역 / 등록 고객 2년" }]}
      />
      <EntPaths title="다섯 가지 파트너 유형" note="유형마다 받는 것과 최소 주문을 정리했습니다. 카드를 누르면 문의서에 그 유형이 미리 선택됩니다." />
      <PpCompare />
      <PpKit />
      <PpFlow />
      <PpPrinciples />
      <PpCheck />
      <PpSteps />
      <PpFaq />
    </div>
  );
}
