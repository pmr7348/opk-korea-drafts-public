import type { Metadata } from "next";
import Link from "next/link";
import { enterpriseNav, liveMethods, partnerBrands, partnerWays, resources, sampleBoxes, systemParts } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";

export const metadata: Metadata = { title: "엔터프라이즈 | OPK" };

/** 엔터프라이즈 — 새 디자인. */
export default function EnterprisePage() {
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }]}
        tabs={enterpriseNav}
        current="/enterprise"
        en="Enterprise"
        title={<>같은 품질로 만들고,<br />같은 품질로 답니다</>}
        desc="공장 · 브랜드 · 건설사 · 시공 기사를 위한 공간입니다. OPK 코리아는 파트너의 고객과 가격을 지키는 것을 원칙으로 합니다."
        meta={[{ k: "자료", v: `${resources.length}종 (준비 중)` }, { k: "샘플", v: `${sampleBoxes.length}가지 박스` }]}
      />
      <SubPhoto word="Enterprise" src="/media/doors/hidden-hanger-1.jpg" alt="OPK 시스템 시공 현장" />

      <SubStats
        title="네 부품을 하나의 규격으로"
        note="골조 · 유리 · 하드웨어 · 손잡이를 처음부터 하나의 「OPK 시스템」으로"
        link={{ href: "/enterprise/resources", label: "자료실" }}
        items={systemParts.map((p, i) => ({ label: p.name, value: String(i + 1).padStart(2, "0"), sub: p.desc }))}
      />

      <SubSplit title="함께하는 네 가지 길" img="/media/generated/precision-detail.webp">
        <p>브랜드 · 공장 · 건설사 · 하드웨어 구매처까지, 함께하는 방식에 맞춰 시스템 구성과 공급을 정합니다.</p>
        {partnerWays.map((w, i) => (
          <SubBox key={w.title} title={`${String(i + 1).padStart(2, "0")}  ${w.title}`}>
            {w.desc}
          </SubBox>
        ))}
        <SubBox title="OPK를 쓰는 브랜드" rows={[{ k: "브랜드", v: partnerBrands.map((p) => p.name).join(" · ") }]}>
          로고는 동의 확인 후 게재합니다. <span className="tag-ga">확인 중</span>
        </SubBox>
      </SubSplit>

      <SubSplit title="방식별 규격">
        <SubBox title="시스템 구성 (출처: OPK 2025 카탈로그)" rows={liveMethods.map((m) => ({ k: m.name, v: m.specs.map(([k, v]) => `${k} ${v}`).join(" · ") }))}>
          레일 · 문짝 조합 표는 자료실의 규격표로 제공합니다(준비 중).
        </SubBox>
      </SubSplit>

      <SubCards
        title="자료실 · 샘플 박스"
        link={{ href: "/enterprise/resources", label: "전체 자료" }}
        items={[
          ...sampleBoxes.map((b, i) => ({ img: ["/media/generated/precision-detail.webp", "/media/generated/folding-wide.webp", "/media/doors/swing-2.jpg"][i] ?? "/media/generated/precision-detail.webp", title: b.name, sub: b.desc, href: "/enterprise/contact", badge: "샘플" })),
          { img: "/media/generated/design-studio.webp", title: "OPK 하드웨어 · OPK DE", sub: "OPK DE는 OPK 코리아를 통해서만 받을 수 있습니다", href: "/enterprise/resources", badge: "자료" },
        ]}
      />

      <SubSplit title="OPK 마스터">
        <p>교육받은 기사가 책임 시공합니다. 교육 과정 · 자격 · 신청 방법은 정리되는 대로 이곳에 안내합니다.</p>
        <p>
          <Link href="/enterprise/contact" className="sbx-more">
            파트너 문의에서 「시공 기사」 고르기 <span aria-hidden="true">→</span>
          </Link>
        </p>
      </SubSplit>

      <SubBand title="같은 품질로, 함께 만들어요" desc="업체 유형과 연락처, 명함 · 도면을 남겨 주시면 담당자가 연락드립니다." img="/media/doors/hidden-hanger-2.jpg" cta={[{ href: "/enterprise/contact", label: "파트너 문의하기" }, { href: "/enterprise/resources", label: "자료실 보기" }]} />
    </div>
  );
}
