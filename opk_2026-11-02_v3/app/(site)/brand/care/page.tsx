import type { Metadata } from "next";
import { careSteps } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPager, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";
import { BRAND_TABS } from "@/components/site/brandTabsNav";

export const metadata: Metadata = { title: "끝까지 책임 | OPK" };

/** 브랜드 › 끝까지 책임 — 회사 페이지와 같은 구성 */
export default function BrandCarePage() {
  return (
    <div className="sub sm">
      <SubHead
        crumbs={[{ label: "브랜드", href: "/brand" }, { label: "끝까지 책임", href: "/brand/care" }]}
        tabs={BRAND_TABS}
        current="/brand/care"
        en="We take care"
        title={
          <>
            달고 나서도,
            <br />
            끝까지 책임지는 문
          </>
        }
        desc="비싼 문일수록 걱정은 달고 난 다음입니다. OPK는 설치한 사람과 회사가 끝까지 책임지는 구조로 그 걱정을 덜어 드립니다."
      />
      <SubPhoto word="Care" src="/media/generated/gallery-wide.webp" alt="OPK 쇼룸" />

      <SubStats
        title="달기 전부터 달고 난 뒤까지"
        note="네 단계로 책임집니다"
        link={{ href: "/showroom/consult", label: "상담 신청" }}
        items={careSteps.map((s, i) => ({ label: s.title, value: String(i + 1).padStart(2, "0"), sub: s.desc }))}
      />

      <SubSplit title="설치한 기사가, QR로 끝까지" img="/media/doors/pocket-1.jpg">
        <p>OPK 마스터는 OPK 시스템 시공 교육을 받은 기사입니다. 문을 달고 나면 문에 QR을 남깁니다. 누가 설치했는지, 어떤 구성으로 달았는지가 남아 있어 문제가 생기면 바로 연락할 수 있습니다.</p>
        <SubBox
          title="OPK 마스터"
          rows={[
            { k: "누가", v: "OPK 시스템 시공 교육을 받은 기사" },
            { k: "무엇을", v: "실측부터 설치까지 책임 시공" },
            { k: "남기는 것", v: "문에 QR — 설치 기사 · 구성 정보" },
          ]}
        >
          OPK 마스터 제도의 세부 내용은 정리 중입니다.
        </SubBox>
        <SubBox
          title="장기 A/S"
          rows={[
            { k: "책임", v: "OPK 코리아" },
            { k: "연락", v: "문에 붙은 QR로 바로" },
            { k: "보증 기간 · 범위", v: <>확정되면 안내합니다 <span className="tag-ga">확인 중</span></> },
          ]}
        >
          OPK 문은 오래 쓰는 문입니다. 달고 난 뒤에도 OPK 코리아가 A/S를 책임집니다.
        </SubBox>
      </SubSplit>

      <SubCards
        title="이렇게 진행됩니다"
        link={{ href: "/showroom", label: "쇼룸 안내" }}
        items={[
          { img: "/media/generated/gallery-wide.webp", title: careSteps[0].title, sub: careSteps[0].desc, badge: "01", href: "/showroom" },
          { img: "/media/doors/pocket-1.jpg", title: careSteps[1].title, sub: careSteps[1].desc, badge: "02" },
          { img: "/media/doors/hidden-hanger-1.jpg", title: careSteps[2].title, sub: careSteps[2].desc, badge: "03" },
          { img: "/media/home/space.jpg", title: careSteps[3].title, sub: careSteps[3].desc, badge: "04" },
        ]}
      />

      <SubPager prev={{ href: "/brand/company", label: "회사" }} next={{ href: "/showroom", label: "파주 쇼룸" }} />
      <SubBand title="달기 전에, 먼저 열어 보세요" desc="쇼룸에서 실물로 열고 닫아 보고 고릅니다. 날짜만 남겨 주시면 담당자가 연락드립니다." img="/media/doors/perfect-sliding-1.jpg" cta={[{ href: "/showroom/consult", label: "쇼룸 방문 · 상담 신청" }, { href: "/doors", label: "도어 보기" }]} />
    </div>
  );
}
