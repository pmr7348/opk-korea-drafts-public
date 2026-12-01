import type { Metadata } from "next";
import { consultTerms, contact, manufacturing, showroom } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPager, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";
import { BRAND_TABS } from "@/components/site/brandTabsNav";
import Btn from "@/components/r/Btn";

export const metadata: Metadata = { title: "회사 | OPK" };

/**
 * 브랜드 › 회사 — 11-23 기획(dasom-v2) 구성 · 문구를 v3 결로.
 * 머리 → 공장 실사 → 설계부터 조립까지 한 공장에서 → 숫자와 「그래서」 → 본사 공장부터 A/S까지 다섯 단계 → 한국 일은 OPK 코리아가 → 지금 할 수 있는 세 가지 → 띠.
 * 수치는 OPK 공식 사이트 기준 (가) PH-015 — 본사 확정 전. 예전 v3: 걸어온 길 · 한국 계획 표(연대기는 OPK 이야기로, 계획은 확정 전이라 뺌)
 */
export default function BrandCompanyPage() {
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "브랜드", href: "/brand" }, { label: "회사", href: "/brand/company" }]}
        tabs={BRAND_TABS}
        current="/brand/company"
        en="About OPK"
        title={
          <>
            1996년부터 문 부품을
            <br />
            만들어 온 회사
          </>
        }
        desc="롤러와 레일 같은 부품은 중국 광둥 중산의 OPK 본사가 만들어요. 한국에서는 OPK 코리아가 상담부터 A/S까지 맡아요."
        meta={[
          { k: "본사", v: "중국 광둥 중산" },
          { k: "한국", v: "OPK 코리아" },
        ]}
      />
      <SubPhoto word="Company" src="/media/factory/f-2.jpg" alt="OPK 본사 공장에서 금형을 다듬는 작업자들" />

      <SubCards title="설계부터 조립까지 한 공장에서" items={manufacturing.map((m, i) => ({ img: m.photo, title: m.title, sub: m.desc, badge: String(i + 1).padStart(2, "0") }))} />

      <SubStats
        title="숫자로 보는 OPK 본사"
        note="숫자마다 우리 집에 무엇이 좋은지 한 줄씩 적었어요"
        items={[
          { label: "단종 뒤 부품 공급", value: "7", unit: "년", sub: "모델이 바뀌어도 7년 동안 같은 부품을 구할 수 있어요." },
          { label: "일하는 사람", value: "1,000", unit: "명+", sub: "설계, 금형, 검사를 맡는 사람이 따로 있어요." },
          { label: "생산 시설", value: "50,000", unit: "㎡", sub: "설계부터 조립까지 한곳에서 해요." },
          { label: "국내외 특허", value: "약 1,000", unit: "건", sub: "끝에서 천천히 멈추는 장치처럼 직접 개발한 기술이 들어가요." },
        ]}
      />

      <SubCards
        title="본사 공장부터 A/S까지 다섯 단계"
        items={[
          { badge: "01 중산", title: "부품은 본사에서 만들어요", sub: "롤러와 레일은 중국 광둥 중산의 OPK 본사에서 만들어 보내요.", img: "/media/chron/c2000.webp" },
          { badge: "02 본사", title: "본사 기준으로 시험해요", sub: "부품과 시스템은 OPK 본사 기준으로 여닫기 시험을 해요.", img: "/media/chron/c2017.webp" },
          { badge: "03 상담", title: "상담하고 실측 날짜를 잡아요", sub: "상담은 무료예요. 집 방문 실측은 30,000원이고, 설치하면 그만큼 빼 드려요.", img: "/media/guide/step-measure.webp" },
          { badge: "04 우리 집", title: "OPK 마스터가 달아요", sub: "OPK 마스터(OPK 교육을 마친 시공 기사)가 치수를 재고, 그 크기대로 만든 문을 달아요. 실측부터 설치까지 2~3주쯤 걸려요.", img: "/media/guide/step-install.webp" },
          { badge: "05 그 뒤", title: "QR로 A/S를 접수해요", sub: "문에 붙은 QR을 찍으면 우리 집 설치 정보가 뜨고, 그 화면에서 A/S를 접수해요.", img: "/media/guide/step-care.webp" },
        ]}
      />

      <SubSplit title={<>한국 일은<br />OPK 코리아가 맡아요</>}>
        <p>2026년에 세운 한국 법인이에요. 상담과 A/S 접수는 OPK 코리아가, 실측과 설치는 OPK 마스터가 맡아요.</p>
        <SubBox
          title="OPK 코리아"
          rows={[
            { k: "쇼룸", v: `${showroom.name} (${showroom.status}), ${showroom.address}` },
            { k: "상담 신청", v: `상담 신청서를 남기면 ${consultTerms.reply} 연락드려요. 상담 시간은 ${contact.hours}이에요.` },
            { k: "쇼룸 운영 시간", v: showroom.hours },
            { k: "A/S 접수", v: "문에 붙은 QR로 접수해요" },
            { k: "상호", v: contact.corp },
          ]}
        />
        <p>
          <Btn href="/showroom/consult">상담 신청서 쓰기</Btn>
        </p>
      </SubSplit>

      <SubCards
        title="지금 할 수 있는 세 가지"
        items={[
          { badge: "01", title: "쇼룸 오픈 소식 받기", sub: "파주 쇼룸은 오픈 준비 중이에요. 상담을 신청하면 오픈 일정을 먼저 알려 드려요.", href: "/showroom", img: "/media/start/start-showroom.webp" },
          { badge: "02", title: "상담 신청", sub: `이름과 연락처만 남기면 ${consultTerms.reply} 연락드려요. 상담은 무료이고, 서울, 경기, 인천부터 시작해요.`, href: "/showroom/consult", img: "/media/start/start-consult.webp" },
          { badge: "03", title: "우리 집에 맞는 방식 찾기", sub: "옆 벽과 문 앞, 바닥 상태를 묻는 질문에 답하면 어울리는 방식을 보여 드려요.", href: "/doors#finder", img: "/media/start/start-find.webp" },
        ]}
      />

      <SubPager prev={{ href: "/brand", label: "OPK 이야기" }} next={{ href: "/brand/care", label: "끝까지 책임" }} />
      <SubBand
        title="궁금한 건 OPK 코리아에 물어보세요"
        desc={`상담을 남기면 ${consultTerms.reply} 연락드려요.`}
        img="/media/generated/gallery-wide.webp"
        cta={[
          { href: "/showroom/consult", label: "상담 신청" },
          { href: "/brand/care", label: "끝까지 책임 자세히" },
        ]}
      />
    </div>
  );
}
