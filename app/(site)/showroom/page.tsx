import type { Metadata } from "next";
import { consultTerms, showroom } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubPhoto, SubSecHead } from "@/components/site/sub";
import VisitFlowV from "@/components/c/VisitFlowV";
import { Directions } from "@/components/c/ShowroomSections";
import { SrBring, SrChoose, SrDay, SrDoors, SrFaq, SrTakeaway } from "@/components/c/ShowroomPlus";

export const metadata: Metadata = { title: "파주 쇼룸 | OPK" };

const TABS = [
  { label: "파주 쇼룸", href: "/showroom" },
  { label: "상담 신청", href: "/showroom/consult" },
];

/**
 * 쇼룸 — 11-23 기획(dasom-v2) 구성 · 문구를 v3 결로. 소비자가 망설이는 순서대로:
 * 머리(오픈 준비 중) → 넓은 사진 → 어디서 상담할까요?(쇼룸 vs 집 방문) → 쇼룸에서 보내는 1시간 → 받아 가는 것 → 볼 수 있는 것(문 8 · 소재)
 * → 챙겨 오면 좋아요 → 신청부터 설치까지 → 오시는 길 → 자주 묻는 질문 → 띠.
 * 예전 v3: 신청 4단계 숫자 · 방문 상자 · 사진 카드
 */
export default function ShowroomPage() {
  const t = showroom.terms;
  return (
    <div className="sub srx-page">
      <SubHead
        crumbs={[{ label: "쇼룸", href: "/showroom" }, { label: "파주 쇼룸", href: "/showroom" }]}
        tabs={TABS}
        current="/showroom"
        en="Showroom"
        title={<>직접 열어 보고,<br />실물로 고르는 곳</>}
        desc={`지금은 오픈을 준비하고 있어요. 상담을 신청하면 오픈 일정을 먼저 알려 드려요. 오픈하면 천장 높이 ${showroom.ceiling} 공간에서 8가지 문을 실제 크기로 열고 닫아 볼 수 있어요.`}
        meta={[
          { k: "지금", v: `${showroom.status} / 상담 신청 받는 중` },
          { k: "볼 수 있는 것", v: t.doors },
          { k: "상담 소요", v: t.duration },
          { k: "비용", v: consultTerms.fee },
        ]}
      />
      <SubPhoto word="Showroom" src="/media/generated/history-showroom.webp" alt="OPK 파주 쇼룸 (AI 연출 이미지)" />

      <section className="px-sec">
        <SubSecHead title="어디서 상담할까요?" note="쇼룸은 오픈한 뒤에 방문할 수 있어요. 그전에 상담하고 싶다면 집 방문 실측을 받을 수 있어요. 실측과 설치는 어느 쪽이든 OPK 마스터가 맡아요." />
        <SrChoose />
      </section>
      <section className="px-sec">
        <SubSecHead title="쇼룸에서 보내는 1시간" note="오픈하면 예약한 시간에 한 팀씩 이렇게 둘러봐요." />
        <SrDay />
      </section>
      <section className="px-sec">
        <SubSecHead title="상담하고 나면 받아 가는 것" note="상담을 마치면 우리 집 기준 예상 가격과 일정이 남아요." />
        <SrTakeaway />
      </section>
      <section className="px-sec">
        <SubSecHead title="쇼룸에서 볼 수 있는 것" note="8가지 모두 실제 크기로 전시할 예정이에요. 유리와 프레임, 손잡이 샘플도 손으로 대 볼 수 있어요." link={{ href: "/doors", label: "문 방식 전체 보기" }} />
        <SrDoors />
      </section>
      <section className="px-sec" id="bring">
        <SubSecHead title="챙겨 오면 좋아요" note="하나도 없어도 상담할 수 있어요. 네 가지가 있으면 그 자리에서 예상 가격까지 볼 수 있어요." />
        <SrBring />
      </section>
      <section className="px-sec">
        <SubSecHead title="신청부터 설치까지" note="단계마다 누가, 언제 하는지 적어 두었어요." link={{ href: "/showroom/consult", label: "상담 신청" }} />
        <VisitFlowV />
      </section>
      <section className="px-sec">
        <SubSecHead title="오시는 길" note={`${showroom.name} / ${showroom.status}`} />
        <Directions />
      </section>
      <section className="px-sec">
        <SubSecHead title="자주 묻는 질문" note="쇼룸에 오기 전에 궁금할 만한 것을 모았어요." />
        <SrFaq />
      </section>

      <SubBand
        title="오픈하면 직접 밀어 보세요"
        desc="쇼룸은 오픈을 준비하고 있어요. 상담을 신청하면 오픈 일정을 먼저 알려 드려요."
        img="/media/generated/showroom-consult.webp"
        cta={[
          { href: "/showroom/consult", label: "상담 신청" },
          { href: "/doors", label: "문 방식 전체 보기" },
        ]}
      />
    </div>
  );
}
