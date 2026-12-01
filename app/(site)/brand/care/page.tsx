import type { Metadata } from "next";
import { careFaq, careTerms } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPager, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";
import { BRAND_TABS } from "@/components/site/brandTabsNav";
import { AppPhone, CareCert, CareFaq, CareSteps } from "@/components/c/CareApp";
import Btn from "@/components/r/Btn";

export const metadata: Metadata = { title: "끝까지 책임 | OPK" };

const ALERT = `/showroom/consult?${new URLSearchParams({ topic: "OPK MASTER 앱 출시 알림" })}`;

const APP_FAQ = [
  { q: "앱은 언제 쓸 수 있나요?", a: "2027년 상반기에 나올 예정이에요. 출시 알림을 신청하면 문자로 알려 드려요. 그전에는 웹에서 상담을 신청하면 담당자가 전화와 문자로 실측부터 A/S까지 안내해요." } /* (가) PH-055 */,
  { q: "앱이 없으면 A/S를 못 받나요?", a: "아니요. 문에 붙은 QR을 찍으면 앱 없이도 접수돼요. QR을 찍기 어려우면 상담 신청서의 하고 싶은 말 칸에 A/S라고 적어 주세요. 영업일 1일 안에 연락드려요." } /* (가) PH-002 · PH-012 */,
  { q: "실측만 받고 설치는 안 해도 되나요?", a: "네. 견적을 보고 진행하지 않겠다고 알려 주시면 끝나요. 실측비 30,000원은 실측을 받은 뒤에는 돌려드리지 않고, 방문 전날까지 취소하면 전액 돌려드려요." } /* (가) PH-011 */,
];

/**
 * 브랜드 › 끝까지 책임 — 11-23 기획(dasom-v2) 「OPK MASTER 앱」 구성 · 문구를 v3 결로.
 * 머리(앱 출시 예정) → 넓은 사진 → 보증서 → 왜 앱인가요 → 앱에서 먼저 알 수 있는 세 가지 + 숫자 → 다섯 화면 → OPK 마스터 → 자주 묻는 질문 → 띠.
 * 예전 v3: 진행 4단계 카드 · OPK 마스터 / 장기 A/S 상자
 */
export default function BrandCarePage() {
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "브랜드", href: "/brand" }, { label: "끝까지 책임", href: "/brand/care" }]}
        tabs={BRAND_TABS}
        current="/brand/care"
        en="We take care"
        title={
          <>
            가격 확인부터 A/S 접수까지
            <br />
            앱 하나로
          </>
        }
        desc="실측 예약, 진행 확인, 견적, 완료 확인, A/S까지 문을 단 뒤에도 같은 앱에서 이어져요. 아래 화면은 앱 예시예요."
        meta={[
          { k: "OPK MASTER 앱", v: "2027년 상반기 출시 예정" },
          { k: "보증", v: careTerms.warranty },
        ]}
      />
      <SubPhoto word="Care" src="/media/care/h-sofa.webp" alt="소파에 앉아 휴대폰으로 중문 진행을 확인하는 모습" />

      <CareCert
        note="보증 기간과 범위는 설치할 때 드리는 보증서에 적어 드려요."
        rows={[
          { k: "책임", v: "OPK 코리아" },
          { k: "설치", v: "OPK 교육을 마친 OPK 마스터" },
          { k: "보증", v: careTerms.warranty },
          { k: "보증 후", v: careTerms.after },
          { k: "연락", v: "문에 붙은 QR로 바로" },
          { k: "지역", v: "서울, 경기, 인천" } /* (가) PH-008 */,
        ]}
      />

      <SubSplit title="왜 앱인가요" img="/media/care/p-couple.webp">
        <p className="ca-big">문 하나 다는데 전화는 열 번. 얼마인지, 언제 오는지, 누가 오는지 몰라서.</p>
        <p>OPK MASTER 앱은 가격과 일정, 방문할 사람을 우리 집 문 하나에 맞춰 한 화면에 보여 드려요.</p>
        <div className="ca-why">
          <AppPhone screen="home" />
          <ul>
            <li>
              <b>가격은 1분 만에</b>
              <span>로그인 없이 몇 가지만 고르면 예상 가격대가 나와요.</span>
            </li>
            <li>
              <b>진행은 알림으로</b>
              <span>실측, 견적, 시공 일정이 바뀌면 알림으로 알려 드려요.</span>
            </li>
            <li>
              <b>누가 오는지 미리</b>
              <span>방문할 OPK 마스터의 이름과 사진, 후기를 미리 봐요.</span>
            </li>
          </ul>
        </div>
      </SubSplit>

      <SubCards
        title="앱에서 먼저 알 수 있는 세 가지"
        mobileOne
        items={[
          { badge: "01", title: "가격이 먼저 보여요", sub: "상담 전화를 기다리지 않아도 제품값과 시공비, 부가세가 들어간 예상 가격대를 먼저 봐요.", img: "/media/care/t-price.webp" },
          { badge: "02", title: "누가 오는지 알아요", sub: "OPK 마스터(OPK 교육을 마친 시공 기사)만 배정돼요. 방문 전에 이름과 사진, 후기를 확인해요.", img: "/media/care/t-who.webp" },
          { badge: "03", title: "끝나도 기록이 남아요", sub: "설치한 OPK 마스터와 제품, 시공 사진이 앱에 남아요.", img: "/media/care/t-record.webp" },
        ]}
      />
      <SubStats
        title="숫자로 보는 앱"
        note="앱 출시 전 기준이에요. 바뀌면 다시 알려 드려요"
        items={[
          { label: "예상 가격 확인", value: "1", unit: "분", sub: "로그인 없이" },
          { label: "희망 실측 날짜", value: "3", unit: "개", sub: "고르면 OPK 마스터가 하나로 정해요" },
          { label: "설치 뒤 확인 기간", value: "7", unit: "일", sub: "지나면 자동으로 완료돼요. 문제를 접수하면 멈춰요" } /* (가) PH-066 */,
          { label: "부품 보증", value: "5", unit: "년", sub: "설치한 날부터 무상" } /* (가) PH-014 */,
        ]}
      />

      <CareSteps />

      <SubSplit title={<>설치한 OPK 마스터가<br />A/S도 먼저 찾아가요</>} img="/media/care/p-master.webp">
        <SubBox
          title="OPK 마스터"
          rows={[
            { k: "방문 전에 미리 봐요", v: "이름과 사진, 후기를 앱에서 먼저 보여 드려요." },
            { k: "내 번호는 그대로", v: "OPK 마스터와 통화해도 안심번호로 연결돼요. 내 번호는 드러나지 않아요." },
            { k: "A/S 접수는 OPK 코리아가", v: "OPK 코리아가 A/S를 접수하면 우리 집 문을 단 OPK 마스터가 먼저 연락드려요." },
          ]}
        />
        <p>
          <Btn href={ALERT}>출시 알림 신청</Btn>
        </p>
      </SubSplit>

      <CareFaq items={[...APP_FAQ, ...careFaq]} />

      <SubPager prev={{ href: "/brand/company", label: "회사" }} next={{ href: "/showroom", label: "파주 쇼룸" }} />
      <SubBand
        title="문은 한 번 달지만, 책임은 끝까지"
        desc="앱은 2027년 상반기에 나올 예정이에요. 상담 신청은 지금 이 사이트에서 받아요."
        img="/media/generated/care-install.webp"
        cta={[
          { href: "/showroom/consult", label: "상담 신청" },
          { href: ALERT, label: "출시 알림 신청" },
        ]}
      />
    </div>
  );
}
