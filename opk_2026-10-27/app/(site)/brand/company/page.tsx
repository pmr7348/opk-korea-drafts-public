import type { Metadata } from "next";
import { brandFacts, manufacturing, showroom, vision } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPager, SubPhoto, SubSecHead, SubSplit, SubStats } from "@/components/site/sub";
import { BRAND_TABS } from "@/components/site/brandTabsNav";
import { Timeline } from "@/components/site/BrandSections";

export const metadata: Metadata = { title: "회사 | OPK" };

/**
 * 브랜드 › 회사 (11/05 PM 소비자 관점 재구성) — 「진짜 직접 만드는 회사야? 오래된 회사 맞아?」에 답하는 순서:
 * 머리 → 본사 공장 실사 → 한눈에(숫자 3) → 한곳에서 만듭니다(공장 실사 카드 4) → 걸어온 길(연표) → OPK 코리아 · 가려는 길 → 띠.
 * 예전 AI 연출 「만드는 과정」 사진 · 중복 목록은 실사 카드 하나로. 연혁 1996 · 2026 외는 본사 확인 전 (가)
 */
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
        meta={[{ k: "설립", v: "1996년" }, { k: "만드는 곳", v: "본사 공장 (직접 제조)" }, { k: "한국", v: "OPK 코리아 · 파주 직영 쇼룸" }]}
      />
      <SubPhoto word="Company" src="/media/factory/f-2.jpg" alt="OPK 본사 공장에서 부품 금형을 다루는 모습" />
      <p className="sbx-cap">본사 공장 실제 모습</p>

      <SubStats
        title="OPK 한눈에"
        note="출처: OPK 본사 자료 (확인 중)"
        link={{ href: "/showroom", label: "파주 쇼룸 보기" }}
        items={[
          { label: brandFacts[0].label, value: brandFacts[0].value, unit: "년", sub: brandFacts[0].note },
          { label: brandFacts[1].label, value: "30", unit: "년", sub: brandFacts[1].note },
          { label: "한국에서 보는 곳", value: "파주", sub: "직영 쇼룸 · 오픈 준비 중" },
        ]}
      />

      <SubCards
        title="한곳에서 만듭니다"
        items={manufacturing.map((m, i) => ({ img: m.photo, title: m.title, sub: m.desc, badge: String(i + 1).padStart(2, "0") }))}
      />
      <p className="sbx-cap brand-cap">사진: OPK 본사 공장 실제 모습</p>

      <section className="sm-sec">
        <SubSecHead title="걸어온 길" note="롤러 하나에서 시작해, 문을 움직이는 시스템으로. 일부 연혁은 본사 확인 중이에요." />
        <Timeline />
      </section>

      <SubSplit title="한국에서 가려는 길">
        <SubBox
          title="OPK 코리아"
          fold="open"
          rows={[
            { k: "법인명", v: <>(주)오피케이코리아 <span className="tag-ga">확인 중</span></> },
            { k: "역할", v: "OPK 본사의 한국 법인" },
            { k: "쇼룸", v: `${showroom.name} (${showroom.status})` },
          ]}
        />
        <SubBox title="계획" fold="open" rows={vision.map((v) => ({ k: v.when, v: <><b>{v.title}</b> — {v.desc}</> }))}>
          아래 일정은 계획 예시이며 확정되지 않았습니다.
        </SubBox>
      </SubSplit>

      <SubPager prev={{ href: "/brand", label: "OPK 이야기" }} next={{ href: "/brand/care", label: "끝까지 책임" }} />
      <SubBand title="직접 열어 보는 게 빠릅니다" desc="파주 직영 쇼룸에서 OPK 시스템을 직접 밀어 보세요." img="/media/generated/gallery-wide.webp" cta={[{ href: "/showroom/consult", label: "쇼룸 방문 · 상담 신청" }, { href: "/doors", label: "도어 보기" }]} />
    </div>
  );
}
