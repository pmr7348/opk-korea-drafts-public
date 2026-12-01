import type { Metadata } from "next";
import { consultTerms, contact, privacy } from "@/content/site";
import SubHead from "@/components/site/SubHead";

export const metadata: Metadata = { title: "개인정보처리방침 | OPK" };

/**
 * 개인정보처리방침 — 11-24 기획(dasom-v2) 9개 조항 · 문구를 v3 결로. 신청서(ConsultSteps) · 문의서(PartnerSteps) 동의 내용과 항목 · 목적 · 기간을 같게.
 * 법적 값은 모두 가 데이터 (GA-20 보유 기간 · GA-21 보호책임자 · GA-22 시행일, 기획 PH-058 ~ PH-061) — 법무 확인 전
 */
export default function PrivacyPage() {
  return (
    <div className="sub">
      <SubHead crumbs={[{ label: "개인정보처리방침", href: "/privacy" }]} current="/privacy" en="Privacy" title="개인정보처리방침" desc="상담 신청과 파트너 문의에서 받는 개인정보를 어디에 쓰고 언제 지우는지 안내합니다." />
      <section className="sbx-prose">
        <div className="prose">
          <p>{contact.corp}(이하 “회사”)는 상담 신청과 파트너 문의를 처리하기 위해 아래와 같이 개인정보를 수집하고 이용합니다.</p>
          <h2>1. 수집 항목</h2>
          <ul>
            <li>상담 신청: 이름, 연락처, 지역, 상담 방법, 희망 일정, 관심 공간, 문 방식, 공사 시기, 고른 문 구성, 하고 싶은 말 (필수: 이름, 연락처)</li>
            <li>파트너 문의: 업체 유형, 회사 이름, 담당자와 직함, 연락처, 이메일, 현장이나 생산 정보, 첨부 파일(명함, 도면, 시공 사진), 문의 내용 (필수: 업체 유형, 회사 이름, 담당자, 연락처)</li>
          </ul>
          <h2>2. 이용 목적</h2>
          <ul>
            <li>상담 일정 확인과 연락</li>
            <li>파트너 문의 답변, 자료와 샘플 박스 발송</li>
          </ul>
          <h2>3. 보유 기간</h2>
          <p>{privacy.retention}</p>
          <h2>4. 동의를 거부할 권리</h2>
          <p>필수 항목(이름, 연락처)에 동의하지 않으면 상담 신청을 보낼 수 없습니다. 나머지 항목은 적지 않아도 신청할 수 있습니다. 파트너 문의는 업체 유형, 회사 이름, 담당자, 연락처가 필수입니다.</p>
          <h2>5. 제3자 제공</h2>
          <p>회사는 지금 받은 개인정보를 다른 회사에 제공하지 않습니다. 지역 파트너에게 상담을 연결해야 할 때는 받는 곳과 항목을 알리고 따로 동의를 받습니다.</p>
          <h2>6. 파기 방법</h2>
          <p>보유 기간이 끝난 개인정보는 다시 살릴 수 없는 방법으로 지웁니다. 종이 서류는 분쇄하거나 태웁니다.</p>
          <h2>7. 정보주체의 권리</h2>
          <p>언제든지 내 개인정보를 열람하거나 고치거나 지우도록, 또는 처리를 멈추도록 요청할 수 있습니다. 요청은 아래 보호책임자에게 하면 되고, 회사는 {consultTerms.reply} 답합니다.</p>
          <h2>8. 개인정보 보호책임자</h2>
          <ul>
            <li>
              {privacy.officer.role} {privacy.officer.name}
            </li>
            <li>
              이메일 <a href={`mailto:${privacy.officer.email}`}>{privacy.officer.email}</a> / 전화 {privacy.officer.phone}
            </li>
          </ul>
          <h2>9. 시행일</h2>
          <p>이 방침은 {privacy.effective}부터 시행합니다.</p>
        </div>
      </section>
    </div>
  );
}
