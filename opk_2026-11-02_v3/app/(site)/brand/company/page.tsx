import type { Metadata } from "next";
import { brandFacts, manufacturing, showroom, vision } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPager, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";
import { BRAND_TABS } from "@/components/site/brandTabsNav";

export const metadata: Metadata = { title: "회사 | OPK" };

/** 브랜드 › 회사 — 머리 → 넓은 사진 → 큰 숫자 → 왼쪽 제목 · 오른쪽 정보 상자 → 사진 카드 → 색 띠 */
export default function BrandCompanyPage() {
  return (
    <div className="sub sm">
      <SubHead
        crumbs={[{ label: "브랜드", href: "/brand" }, { label: "회사", href: "/brand/company" }]}
        tabs={BRAND_TABS}
        current="/brand/company"
        en="Company"
        title={
          <>
            1996년부터,
            <br />
            직접 만들어 온 회사
          </>
        }
        desc="OPK는 연구 · 금형 · 가공 · 조립을 한곳에서 해 온 제조 회사입니다. OPK 코리아는 본사의 한국 법인으로, OPK 시스템을 한국에 소개합니다."
      />
      <SubPhoto word="Company" src="/media/generated/design-studio.webp" alt="도어 시스템 설계와 소재 연출" />

      <SubStats
        title="OPK 한눈에"
        note="확인된 숫자만 싣습니다"
        link={{ href: "/showroom", label: "파주 쇼룸 보기" }}
        items={[
          { label: brandFacts[0].label, value: brandFacts[0].value, unit: "년", sub: brandFacts[0].note },
          { label: brandFacts[1].label, value: "30", unit: "년", sub: brandFacts[1].note },
          { label: "만드는 과정", value: String(manufacturing.length), unit: "단계", sub: manufacturing.map((m) => m.title.split(" ")[0]).join(" · ") },
          { label: brandFacts[2].label, value: brandFacts[2].value, sub: brandFacts[2].note },
        ]}
      />

      <SubSplit title="한곳에서 만듭니다" img="/media/generated/precision-detail.webp">
        <p>문을 움직이는 부품은 눈에 보이지 않지만, 매일 손에 닿는 느낌을 결정합니다. OPK는 롤러 · 레일 · 댐퍼를 하나의 시스템으로 설계하고, 금형부터 조립까지 직접 만듭니다.</p>
        <SubBox title="만드는 과정" rows={manufacturing.map((m, i) => ({ k: `${String(i + 1).padStart(2, "0")} ${m.title}`, v: m.desc }))} />
        <SubBox
          title="OPK 코리아"
          rows={[
            { k: "법인명", v: <>(주)오피케이코리아 <span className="tag-ga">확인 중</span></> },
            { k: "역할", v: "OPK 본사의 한국 법인" },
            { k: "쇼룸", v: `${showroom.name} (${showroom.status})` },
            { k: "OPK DE", v: "OPK 코리아를 통해서만 공급" },
          ]}
        />
      </SubSplit>

      <SubSplit title="걸어온 길, 가려는 길">
        <SubBox
          title="걸어온 길"
          rows={[
            { k: "1996", v: "슬라이딩 도어 롤러 · 댐퍼 부품 회사로 설립" },
            { k: "2026", v: "한국 법인 OPK 코리아 설립 · 파주 직영 쇼룸 준비" },
          ]}
        >
          확인된 연혁만 싣습니다. 나머지 연혁은 확인 후 추가합니다.
        </SubBox>
        <SubBox title="한국에서 가려는 길" rows={vision.map((v) => ({ k: v.when, v: <><b>{v.title}</b> — {v.desc}</> }))}>
          아래 일정은 계획 예시이며 확정되지 않았습니다.
        </SubBox>
      </SubSplit>

      <SubCards title="만드는 과정" items={manufacturing.map((m, i) => ({ img: m.photo, title: m.title, sub: m.desc, badge: String(i + 1).padStart(2, "0") }))} />

      <SubPager prev={{ href: "/brand", label: "OPK 이야기" }} next={{ href: "/brand/care", label: "끝까지 책임" }} />
      <SubBand title="직접 열어 보는 게 빠릅니다" desc="파주 직영 쇼룸에서 OPK 시스템을 직접 밀어 보세요." img="/media/generated/gallery-wide.webp" cta={[{ href: "/showroom/consult", label: "쇼룸 방문 · 상담 신청" }, { href: "/doors", label: "도어 보기" }]} />
    </div>
  );
}
