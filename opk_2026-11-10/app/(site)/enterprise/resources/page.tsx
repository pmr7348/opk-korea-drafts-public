import type { Metadata } from "next";
import { enterpriseNav, resources } from "@/content/gk/site";
import SubHead from "@/components/site/SubHead"; // 11-19: 머리는 11-16 다솜 결(사진이 흰색으로 풀리는 머리 · 큰 영문 · 제목 왼쪽 · 설명 오른쪽)
import { LbPartner, LbSpec, LibraryPlus } from "@/components/gk/site/LibraryPlus";
import "../../doors/gk-doors.css"; // gak 공통 + 파트너 · 자료실(partners-plus · library-plus) 스타일을 .gk 안에서만 (scripts/gk-doors)

export const metadata: Metadata = { title: "자료실 | OPK 엔터프라이즈" };

/**
 * 11-19 dasom-v2: 엔터프라이즈 › 자료실 — gak 구성 그대로: 하시는 일 고르기 · 검색 · 분류 → 자료 카드(바로 열람 / 준비 중 담기)
 * → 사양서 문구 복사 → 계약 파트너 전용 자료. 끝 문의 카드(LbContact)는 파트너 · 시스템과 같이 뺌.
 * 글자는 다솜 기준(scripts/gk-doors/gkcss.cjs 손질 구간). 예전 다솜 구성은 scratchpad resources-dasom-page.tsx 백업.
 */
export default function ResourcesPage() {
  const ready = resources.filter((r) => r.ready).length;
  return (
    <>
      <div className="sub ent">
        <SubHead
          crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "자료실", href: "/enterprise/resources" }]}
          tabs={enterpriseNav}
          current="/enterprise/resources"
          en="Library"
          title={<>카탈로그와 시공 자료,<br />로그인 없이</>}
          desc={`지금 바로 열 수 있는 자료는 OPK Europe 원문 카탈로그 ${ready}종입니다(독일어, 영어, 프랑스어). 한국어 규격표와 도면, 설치 영상은 준비 중입니다. 필요한 자료를 담아 요청하면 준비되는 대로 메일로 보내 드립니다.`} // (가) PH-038
          meta={[{ k: "바로 열람", v: `${ready}종` }, { k: "준비 중", v: `${resources.length - ready}종` }, { k: "로그인", v: "필요 없음" }]}
        />
      </div>
      <div className="gk">
      <div className="sub ent pp-page lb-page">
        <LibraryPlus />
        <LbSpec />
        <LbPartner />
      </div>
    </div>
    </>
  );
}
