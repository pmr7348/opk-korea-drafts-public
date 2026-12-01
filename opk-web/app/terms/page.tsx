import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
export const metadata: Metadata = { title: "이용약관" };
export default function Terms() {
  return (
    <LegalPage
      title="이용약관"
      sections={[
        ["목적", "이 약관은 OPK 코리아 웹사이트 이용 조건을 정합니다."],
        ["자료 이용", "사이트에서 제공하는 카탈로그, 도면, 영상은 제품 검토와 시공 목적으로만 이용할 수 있습니다."],
        ["면책", "사이트의 사양 정보는 제품 개선에 따라 예고 없이 바뀔 수 있습니다. 최종 사양은 견적서 기준입니다."],
        ["기타", "세부 조항은 법무 검토 후 확정합니다."],
      ]}
    />
  );
}
