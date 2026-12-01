import type { Metadata } from "next";
import { consultTabs, consultTerms } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import PartnerForm from "@/components/site/PartnerForm";
import "../../contact-plus.css";
import "../../doors/gk-doors.css"; // 11-19 QA 15: 첫 화면만 gak 사진 첫 화면(.gk 틀 안) — 도어 · 쇼룸 · 엔터프라이즈 하위와 같은 모양

export const metadata: Metadata = { title: "파트너 문의 | OPK 엔터프라이즈" };

/** 파트너 문의 — 상담 신청 페이지와 같은 틀(천만문화재단 1:1 문의 참고). 예전 와이드 버전: _assets/legacy-pages/v2 */
// 11-06 시안 13 서브 개편 이식 — 구성 · 문구 · 기능은 13번(fd64b33), 모양은 이 시안(sub.tsx · sub-port.css)
export default function PartnerContactPage() {
  return (
    <>
      {/* 11-19: 첫 화면은 11-16 다솜 머리(사진이 흰색으로 풀림 · 큰 영문 · 제목 왼쪽 · 설명 오른쪽) — 자료실과 같게 */}
      <div className="sub ent">
        <SubHead
            crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "파트너 문의", href: "/enterprise/contact" }]}
            tabs={consultTabs}
            current="/enterprise/contact"
            en="Contact"
            title="파트너 문의"
            desc={`문 브랜드, 문 제작 공장, 건설과 설계, 하드웨어 구매, 시공 기사까지 모두 이 문의서로 받습니다. ${consultTerms.reply} 담당자가 연락드리고, 그때 사업자등록증을 확인합니다.`}
            meta={[{ k: "회신", v: consultTerms.reply }, { k: "샘플 박스", v: "첫 박스 무료, 약 1주" } /* (가) PH-027 */, { k: "작성", v: "약 3분" }]}
          />
      </div>
      <div className="sub ent ct-page">
      {/* 11-18 dasom-v2: 다솜 머리 · 탭은 그대로, 본문은 gak 유형별 파트너 문의서(유형 → 필요한 것 → 유형별 질문 · 파일 → 연락처 + 오른쪽 요약 · 준비물 · 상생 원칙)
          예전 왼쪽 정보칸(진행 단계 · 상생 원칙 · 연락처)은 문의서 오른쪽 카드에 들어 있음 */}
      <section className="ct-sec" aria-label="파트너 문의서">
        <PartnerForm />
      </section>
      </div>
    </>
  );
}
