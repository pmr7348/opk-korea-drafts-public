import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
export const metadata: Metadata = { title: "개인정보처리방침" };
export default function Privacy() {
  return (
    <LegalPage
      title="개인정보처리방침"
      sections={[
        ["수집 항목", "견적·상담 문의 시 회사명, 담당자명, 연락처, 이메일, 현장 정보(지역, 세대수, 개구부 치수)를 수집합니다."],
        ["이용 목적", "견적 산출, 기술 상담, 제품 공급 및 시공 교육 안내에 이용합니다."],
        ["보유 기간", "상담이 끝난 뒤 1년 동안 보관하고 파기합니다(법무 검토 후 확정)."],
        ["제3자 제공", "법령에 따른 경우를 제외하고 제3자에게 제공하지 않습니다."],
        ["문의처", "개인정보 보호책임자와 연락처는 확인 중입니다."],
      ]}
    />
  );
}
