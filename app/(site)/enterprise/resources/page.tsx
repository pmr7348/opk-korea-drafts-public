import type { Metadata } from "next";
import { enterpriseNav, resources } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { LbPartner, LbSpec, LibraryPlus } from "@/components/c/LibraryPlus";

export const metadata: Metadata = { title: "자료실 | OPK 엔터프라이즈" };

/**
 * 엔터프라이즈 › 자료실 — 11-23 기획(dasom-v2) 구성 · 문구를 v3 결로. B2B 하십시오체.
 * 하시는 일로 고르기 → 찾기(검색 · 분류 · 방식 · 보기 · 정렬) → 바로 열람 / 준비 중 담아서 요청 → 사양서 문구 복사 → 계약 파트너 전용 · 새 자료 알림.
 * 「준비 중」 = 한국어판 · 본사 자료 수령 전 (가) PH-038. 예전 v3: 공지 목록형(components/site/ResourceList.tsx)
 */
export default function ResourcesPage() {
  const ready = resources.filter((r) => r.ready).length;
  return (
    <div className="sub lb-page">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }, { label: "자료실", href: "/enterprise/resources" }]}
        tabs={enterpriseNav}
        current="/enterprise/resources"
        en="Library"
        title={
          <>
            카탈로그와 시공 자료,
            <br />
            로그인 없이
          </>
        }
        desc={`지금 바로 열 수 있는 자료는 ${ready}종입니다. 한국어 규격표와 도면, 설치 영상은 준비 중입니다. 필요한 자료를 담아 요청하면 준비되는 대로 메일로 보내 드립니다.`}
        meta={[
          { k: "바로 열람", v: `${ready}종` },
          { k: "준비 중", v: `${resources.length - ready}종` },
          { k: "로그인", v: "필요 없음" },
        ]}
      />
      <LibraryPlus />
      <LbSpec />
      <LbPartner />
    </div>
  );
}
