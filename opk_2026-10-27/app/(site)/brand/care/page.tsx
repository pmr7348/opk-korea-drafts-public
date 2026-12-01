import type { Metadata } from "next";
import { careFaq, careSteps, careTerms, consultTerms } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPager, SubPhoto, SubSecHead, SubSplit } from "@/components/site/sub";
import { BRAND_TABS } from "@/components/site/brandTabsNav";
import { CareFlow } from "@/components/site/BrandSections";

export const metadata: Metadata = { title: "끝까지 책임 | OPK" };

/**
 * 브랜드 › 끝까지 책임 (11/05 PM 소비자 관점 재구성) — 「고장 나면? 몇 년? 돈 들어?」에 답하는 순서:
 * 머리(보증 · 연락 한 줄) → 사진 → 달기 전부터 달고 난 뒤까지(사진 카드 4, 예전 큰 숫자와 중복 정리) → 문제가 생기면 3단계(그림)
 * → OPK 마스터 · 보증(가) → 자주 묻는 질문(가) → 띠. 보증 · A/S 값은 content/site.ts careTerms · careFaq (가, 본사 확인 전)
 */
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
        desc="오래 쓰는 문일수록, 걱정은 달고 난 다음입니다. OPK는 설치한 사람과 회사가 끝까지 책임지는 구조로 그 걱정을 덜어 드립니다."
        meta={[{ k: "보증", v: careTerms.warranty }, { k: "연락", v: "문에 붙은 QR로 바로" }, { k: "부품", v: "움직이는 부품은 바꿔 끼워요" }]}
      />
      <SubPhoto word="Care" src="/media/generated/gallery-wide.webp" alt="밝은 공간에 단 OPK 문" />

      <SubCards
        title="달기 전부터 달고 난 뒤까지"
        link={{ href: "/showroom/consult", label: "상담 신청" }}
        items={[
          { img: "/media/generated/showroom-consult.webp", title: careSteps[0].title, sub: careSteps[0].desc, badge: "01", href: "/showroom" },
          { img: "/media/doors/pocket-1.jpg", title: careSteps[1].title, sub: careSteps[1].desc, badge: "02" },
          { img: "/media/generated/care-install.webp", title: careSteps[2].title, sub: careSteps[2].desc, badge: "03" },
          { img: "/media/generated/history-craft.webp", title: careSteps[3].title, sub: careSteps[3].desc, badge: "04" },
        ]}
      />

      <section className="sm-sec">
        <SubSecHead title="문제가 생기면" note={`어디에 전화할지 찾지 않아도 돼요. 문에 붙은 QR 하나면 됩니다. 연락은 ${consultTerms.reply}.`} />
        <CareFlow />
      </section>

      <SubSplit title="설치한 기사가, QR로 끝까지" img="/media/generated/care-install.webp">
        <p>OPK 마스터는 OPK 시스템 설치 교육을 받은 기사입니다. 문을 달고 나면 문에 QR을 남깁니다. 누가 설치했는지, 어떤 구성으로 달았는지가 남아 있어 문제가 생기면 바로 연락할 수 있습니다.</p>
        <SubBox
          title="OPK 마스터"
          fold="open"
          rows={[
            { k: "누가", v: "OPK 시스템 설치 교육을 받은 기사" },
            { k: "무엇을", v: "실측부터 설치까지 책임지고" },
            { k: "남기는 것", v: "문에 QR — 설치 기사 · 구성 정보" },
          ]}
        >
          OPK 마스터 제도의 세부 내용은 정리 중입니다.
        </SubBox>
        <SubBox
          title="장기 A/S"
          fold="open"
          rows={[
            { k: "책임", v: "OPK 코리아" },
            { k: "보증", v: careTerms.warranty },
            { k: "보증 후", v: careTerms.after },
            { k: "연락", v: "문에 붙은 QR로 바로" },
          ]}
        >
          OPK 문은 오래 쓰는 문입니다. 달고 난 뒤에도 OPK 코리아가 A/S를 책임집니다.
        </SubBox>
      </SubSplit>

      <SubSplit title="자주 묻는 질문">
        {careFaq.map((f, i) => (
          <SubBox key={f.q} title={`${String(i + 1).padStart(2, "0")}  ${f.q}`} fold="closed">
            {f.a}
          </SubBox>
        ))}
      </SubSplit>

      <SubPager prev={{ href: "/brand/company", label: "회사" }} next={{ href: "/showroom", label: "파주 쇼룸" }} />
      <SubBand title="달기 전에, 먼저 열어 보세요" desc="쇼룸에서 실물로 열고 닫아 보고 고릅니다. 날짜만 남겨 주시면 담당자가 연락드립니다." img="/media/doors/perfect-sliding-1.jpg" cta={[{ href: "/showroom/consult", label: "쇼룸 방문 · 상담 신청" }, { href: "/doors", label: "도어 보기" }]} />
    </div>
  );
}
