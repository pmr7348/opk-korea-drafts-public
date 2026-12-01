import type { Metadata } from "next";
import Link from "next/link";
import { consultTerms, contact } from "@/content/site";
import SubHead from "@/components/site/SubHead";

export const metadata: Metadata = { title: "개인정보처리방침 | OPK" };

/**
 * 11-06 시안 13 서브 개편 이식 — 구성 · 문구 · 기능은 13번(fd64b33), 모양은 이 시안(sub.tsx · sub-port.css)
 * 11-19 문구 검수 04-5: 신청서(ConsultForm) 동의 내용과 항목 · 목적 · 기간을 맞추고, 빠진 조항(제3자 제공 · 권리 · 파기 · 보호책임자 · 시행일)을 더함.
 *  법적 값은 모두 (가) — 법무 확인 전. 가짜 이름 · 번호는 넣지 않음 (장부: 필수 확정)
 */
import { RETENTION } from "@/content/privacy"; // (가) PH-058 개인정보 보유 기간 — PartnerForm 동의 내용과 같은 상수 (ConsultForm 도 같은 값)
const EFFECTIVE = "2026년 11월 19일"; // (가) PH-061 시행일 — 필수 확정 · 법무

export default function PrivacyPage() {
  return (
    <div className="sub">
      <SubHead crumbs={[{ label: "개인정보처리방침", href: "/privacy" }]} current="/privacy" en="Privacy" title="개인정보처리방침" desc="상담 신청과 파트너 문의에서 받는 개인정보를 어디에 쓰고 언제 지우는지 안내합니다." />
      <section className="sbx-prose">
        <div className="prose">
          <p>{contact.corp}(이하 「회사」)는 상담 신청과 파트너 문의를 처리하기 위해 아래와 같이 개인정보를 수집 / 이용합니다.</p>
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
          <p>상담이나 문의를 마친 날부터 {RETENTION} 안에 지웁니다. 법에 따라 보관해야 할 때는 그 기간만 보관합니다.</p>
          <h2>4. 동의를 거부할 권리</h2>
          <p>필수 항목(이름, 연락처)에 동의하지 않으면 상담 신청을 보낼 수 없습니다. 나머지 항목은 적지 않아도 신청할 수 있습니다. 파트너 문의는 업체 유형, 회사 이름, 담당자, 연락처가 필수입니다.</p>
          <h2>5. 제3자 제공</h2>
          {/* (가) PH-060 제3자 제공 — 상담 고객을 지역 파트너에게 연결하는 계획(PH-026)이 정해지면 받는 곳 · 항목 · 기간을 적음. 필수 확정 · 법무 */}
          <p>회사는 지금 받은 개인정보를 다른 회사에 제공하지 않습니다. 지역 파트너에게 상담을 연결해야 할 때는 받는 곳과 항목을 알리고 따로 동의를 받습니다.</p>
          <h2>6. 파기 방법</h2>
          <p>보유 기간이 끝난 개인정보는 다시 살릴 수 없는 방법으로 지웁니다. 종이 서류는 분쇄하거나 태웁니다.</p>
          <h2>7. 정보주체의 권리</h2>
          <p>언제든지 내 개인정보를 열람하거나 고치거나 지우도록, 또는 처리를 멈추도록 요청할 수 있습니다. 요청은 아래 보호책임자에게 하면 되고, 회사는 {consultTerms.reply} 답합니다.</p>
          <h2>8. 개인정보 보호책임자</h2>
          {/* (가) PH-059 보호책임자 이름 · 부서 · 연락처 — 가짜 값 금지, 필수 확정 · 법무 · 코리아. 정해지면 이름과 전화 · 이메일을 적음 */}
          <p>
            {contact.corp} 개인정보 보호 담당이 맡습니다. 개인정보 관련 요청은 <Link href="/showroom/consult">상담 신청서</Link>나 <Link href="/enterprise/contact">파트너 문의서</Link>에 ‘개인정보 요청’이라고 적어 남겨 주십시오.
          </p>
          <h2>9. 시행일</h2>
          <p>이 방침은 {EFFECTIVE}부터 시행합니다.</p>
        </div>
      </section>
    </div>
  );
}
