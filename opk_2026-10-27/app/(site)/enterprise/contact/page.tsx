import type { Metadata } from "next";
import { consultTerms, contact, enterpriseNav, entProcess } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import PartnerForm from "@/components/site/PartnerForm";

export const metadata: Metadata = { title: "파트너 문의 | OPK 엔터프라이즈" };

/** 파트너 문의 — 상담 신청 페이지와 같은 틀(천만문화재단 1:1 문의 참고). 예전 와이드 버전: _assets/legacy-pages/v2 */
export default function PartnerContactPage() {
  return (
    <div className="sub sm ent">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "파트너 문의", href: "/enterprise/contact" }]}
        tabs={enterpriseNav}
        current="/enterprise/contact"
        en="Partner inquiry"
        title="파트너 문의"
        desc="공장 · 브랜드 · 건설사 · 시공 기사, 모두 이곳으로 문의해 주세요. 담당자가 확인 후 연락드립니다."
        meta={[{ k: "회신", v: consultTerms.reply }, { k: "샘플 박스", v: "업체 확인 후 발송" }, { k: "작성", v: "약 3분" }]}
      />
      <div className="sub-body">
        <aside className="sub-side">
          <dl className="sub-info">
            <div>
              <dt>문의 후 진행</dt>
              {entProcess.slice(1).map((s, i) => (
                <dd key={s.title} className="ent-step">
                  <em>{String(i + 1).padStart(2, "0")}</em> {s.title} <small>{s.when}</small>
                </dd>
              ))}
            </div>
            <div>
              <dt>상생 원칙</dt>
              <dd>파트너의 고객에게 직접 영업하지 않습니다</dd>
              <dd>파트너의 판매 가격을 지킵니다</dd>
            </div>
            <div>
              <dt>담당 연락처</dt>
              <dd>이메일 · {contact.email ?? "확인 중"}</dd>
              <dd>전화 · {contact.phone ?? "확인 중"}</dd>
            </div>
          </dl>
        </aside>
        <div className="sub-main">
          <ul className="sub-notice">
            <li>명함과 도면을 함께 보내 주시면 더 빠르게 안내드릴 수 있습니다.</li>
            <li>현장이라면 세대 수 · 방식 · 납기를, 공장이라면 생산 규모 · 필요한 부품을 적어 주세요.</li>
            <li>샘플 박스는 업체 확인 후 발송합니다.</li>
          </ul>
          <PartnerForm />
        </div>
      </div>
    </div>
  );
}
