import type { Metadata } from "next";
import { contact } from "@/content/site";
import SubHead from "@/components/site/SubHead";

export const metadata: Metadata = { title: "개인정보처리방침 | OPK" };

export default function PrivacyPage() {
  return (
    <div className="sub sm">
      <SubHead crumbs={[{ label: "개인정보처리방침", href: "/privacy" }]} current="/privacy" en="Privacy" title="개인정보처리방침" desc="시행일: 확인 중" />
      <section className="sbx-prose">
        <div className="prose">
          <p>{contact.corp}(이하 「회사」)는 상담 신청 · 파트너 문의를 처리하기 위해 아래와 같이 개인정보를 수집 · 이용합니다.</p>
          <h2>1. 수집 항목</h2>
          <ul>
            <li>쇼룸 방문 · 상담 신청: 이름, 연락처, 지역, 상담 방법, 희망 일정, 관심 공간 · 문 방식, 하고 싶은 말</li>
            <li>파트너 문의: 업체 유형, 회사 이름, 담당자, 연락처, 이메일, 명함 · 도면 첨부 파일, 문의 내용</li>
          </ul>
          <h2>2. 이용 목적</h2>
          <ul>
            <li>상담 일정 확인과 연락</li>
            <li>파트너 문의 답변, 자료 · 샘플 박스 발송</li>
          </ul>
          <h2>3. 보유 기간</h2>
          <p>상담 · 문의가 끝나면 바로 지웁니다. 법에 따라 보관해야 할 때는 그 기간만 보관합니다. (기간 확인 중)</p>
          <h2>4. 동의를 거부할 권리</h2>
          <p>동의를 거부할 수 있으며, 이 경우 상담 · 문의를 받을 수 없습니다.</p>
          <h2>5. 개인정보 보호책임자</h2>
          <p>확인 중</p>
        </div>
      </section>
    </div>
  );
}
