import type { Metadata } from "next";
import { consultTerms, enterpriseNav } from "@/content/gk/site";
import SubHead from "@/components/site/SubHead"; // 11-19: 머리만 다솜 결
import { PpCheck, PpCompare, PpFaq, PpFlow, PpKit, PpPrinciples, PpSteps } from "@/components/gk/site/PartnerPlus";
import { EntPaths } from "@/components/r/EntPaths";
import "../../ent-paths.css"; // 11-19: 메인과 같은 파트너 카드 스타일
import "../../doors/gk-doors.css"; // gak 공통 + 파트너(partners-plus) 스타일을 .gk 안에서만 (scripts/gk-doors, 쇼룸과 같은 방식)

export const metadata: Metadata = { title: "파트너 | OPK 엔터프라이즈" };

/**
 * 11-18 dasom-v2: 엔터프라이즈 › 파트너 — gak 구성 그대로 (B2B 전문 고객 관점: 조건 · 자격 · 절차 · 이익 구조)
 * 5유형 → 유형별 조건 비교표 → 받는 것 → 상담이 파트너에게 가는 길 → 상생 원칙 → 자격 기준 → 되는 과정 → FAQ (11-18: 끝 문의 카드 PpContact 뺌).
 * 글자는 다솜 기준(partners-plus.css 끝). 예전 다솜 구성(EntPartners · PartnerKit · BrandWall · Principles · ImagePolicy)은 scratchpad 백업.
 */
export default function PartnersPage() {
  return (
    <>
      {/* 11-19: 첫 화면은 11-16 다솜 머리(사진이 흰색으로 풀림 · 큰 영문 · 제목 왼쪽 · 설명 오른쪽) — 자료실과 같게 */}
      <div className="sub ent">
        <SubHead
          crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "파트너", href: "/enterprise/partners" }]}
          tabs={enterpriseNav}
          current="/enterprise/partners"
          en="Partners"
          title={<>유형별 공급 조건과<br />파트너가 되는 과정</>}
          desc="문 브랜드, 문 제작 공장, 건설과 설계, 하드웨어 구매, 시공 기사까지 다섯 유형입니다. 유형마다 최소 주문과 영업 지역 보호, 받는 자료가 다릅니다."
          meta={[{ k: "회신", v: consultTerms.reply } /* (가) PH-012 — 11-19 18 #2: 「5가지」는 설명과 같은 말 */, { k: "샘플 박스", v: "첫 박스 무료" } /* (가) PH-027 */, { k: "보호", v: "영업 지역 / 등록 고객 2년" } /* 11-19 F: 「가격 보호」는 B2B에서 재고 보상 조항으로 읽힘 (가) PH-022 · PH-024 */]}
        />
      </div>
      {/* 11-19: 「어떤 파트너이신가요?」는 엔터프라이즈 메인과 같은 카드(다솜 EntPaths) — .gk 밖에서 메인과 같은 감싸개로 (디자인 일관성) */}
      <div className="rh ent-home ent-embed">
        <EntPaths onPartners desc="유형마다 받는 것과 최소 주문을 정리했습니다. 카드를 누르면 문의서에 그 유형이 미리 선택됩니다." />
      </div>
      <div className="gk">
        <div className="sub ent pp-page">
          <PpCompare />
          <PpKit />
          <PpFlow />
          <PpPrinciples />
          <PpCheck />
          <PpSteps />
          <PpFaq />
        </div>
      </div>
    </>
  );
}
