import type { Metadata } from "next";
import { contact, enterpriseNav } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import PartnerForm from "@/components/site/PartnerForm";

export const metadata: Metadata = { title: "파트너 문의 | OPK 엔터프라이즈" };

/** 파트너 문의 — 상담 신청 페이지와 같은 틀 */
export default function PartnerContactPage() {
  return (
    <div className="sub sm">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "파트너 문의", href: "/enterprise/contact" }]}
        tabs={enterpriseNav}
        current="/enterprise/contact"
        en="Partner inquiry"
        title="파트너 문의"
        desc="공장 · 브랜드 · 건설사 · 시공 기사, 모두 이곳으로 문의해 주세요. 담당자가 확인 후 연락드립니다."
        meta={[{ k: "회신", v: "담당자 연락" }, { k: "샘플", v: "업체 확인 후 발송" }]}
      />
      <div className="sub-body">
        <aside className="sub-side">
          <dl className="sub-info">
            <div>
              <dt>문의 후 진행</dt>
              <dd>01 업체 정보 확인</dd>
              <dd>02 자료 · 샘플 박스 발송</dd>
              <dd>03 사양 · 수량 상담</dd>
            </div>
            <div>
              <dt>상생 원칙</dt>
              <dd>파트너의 고객을 침범하지 않습니다</dd>
              <dd>연락처 · {contact.email ?? "확인 중"}</dd>
            </div>
          </dl>
        </aside>
        <div className="sub-main">
          <ul className="sub-notice">
            <li>명함과 도면을 함께 보내 주시면 더 빠르게 안내드릴 수 있습니다.</li>
            <li>샘플 박스는 업체 확인 후 발송합니다.</li>
          </ul>
          <PartnerForm />
        </div>
      </div>
    </div>
  );
}
