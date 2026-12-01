import type { Metadata } from "next";
import { consultTerms, showroom } from "@/content/gk/site";
import SubHead from "@/components/site/SubHead"; // 11-19: 머리는 사진이 흰색으로 풀리는 다솜 결 — .gk 바깥에 둠
import { SubBand, SubSecHead } from "@/components/gk/site/sub";
import VisitFlowV from "@/components/gk/site/VisitFlowV";
import { Directions } from "@/components/gk/site/ShowroomSections";
import { SrBring, SrChoose, SrDay, SrDoors, SrFaq, SrTakeaway } from "@/components/gk/site/ShowroomPlus";
import "../doors/gk-doors.css"; // 11-18: gak 공통 + 쇼룸 스타일을 .gk 안에서만 (scripts/gk-doors)

export const metadata: Metadata = { title: "파주 쇼룸 | OPK" };

const TABS = [
  { label: "파주 쇼룸", href: "/showroom" },
  { label: "상담 신청", href: "/showroom/consult" },
];

/**
 * 쇼룸 (11-17 소비자 관점 2차) — 소비자가 망설이는 순서대로:
 * 머리 → 쇼룸 vs 집 방문(어디서 상담할까) → 방문 당일 60분(가면 뭘 하나 · 권유 없음) → 받아 가는 것(남는 게 있나 · 앱으로 이어짐)
 * → 볼 수 있는 문 · 소재(보고 싶은 게 있나) → 챙겨 오면 좋아요(뭘 준비하나) → 신청부터 설치까지(앱과 같은 단계)
 * → 오시는 길(지도 앱) → 자주 묻는 질문 → 띠.
 * 예전 ConsultPrep · HomeVisit 은 「챙겨 오면 좋아요」 · 「쇼룸 vs 집 방문」으로 흡수. 값 = content/site.ts showroom · consultTerms (가)
 * 11-19 문구 검수(work/copy-review-b2c/04): 오픈 전 상태 · 연락 시점 · 버튼 이름을 한 가지로 맞춤
 */
export default function ShowroomPage() {
  const t = showroom.terms;
  // 11-18 dasom-v2: 쇼룸은 gak 원본 그대로 — .gk 틀 안에서만 gak 스타일 (도어 페이지와 같은 방식)
  return (
    <>
    <div className="sub">
      <SubHead
        crumbs={[{ label: "쇼룸", href: "/showroom" }, { label: "파주 쇼룸", href: "/showroom" }]}
        tabs={TABS}
        current="/showroom"
        en="Showroom"
        title={<>직접 열어 보고,<br />실물로 고르는 곳</>}
        desc={
          <>
            {/* 04-1: 「집과 같은 천장 높이」 → showroom.ceiling (가) PH-062 쇼룸 천장 높이 */}
            지금은 오픈을 준비하고 있어요. 상담을 신청하면 오픈 일정을 먼저 알려 드려요.<br />오픈하면 천장 높이 {showroom.ceiling} 공간에서 8가지 문을 실제 크기로 열고 닫아 볼 수 있어요.
          </>
        }
        meta={[
          { k: "볼 수 있는 것", v: t.doors },
          { k: "상담 소요", v: t.duration }, // (가) PH-063 쇼룸 상담 소요
          { k: "비용", v: consultTerms.fee },
          { k: "운영", v: "예약제" },
        ]}
        status={`${showroom.status} / 상담 신청 받는 중`} // 04-9: 상태 이름은 showroom.status 하나만
      />
    </div>
    <div className="gk">
    <div className="sub srx-page">
      <section className="px-sec">
        <SubSecHead title="어디서 상담할까요?" note="쇼룸은 오픈한 뒤에 방문할 수 있어요. 그전에 상담하고 싶다면 집 방문 실측을 받아요. 실측과 설치는 어느 쪽이든 OPK 마스터가 맡아요." />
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
        <SubSecHead title="쇼룸에서 볼 수 있는 것" note="8가지 모두 실제 크기로 전시할 예정이에요. 유리와 프레임, 손잡이 샘플도 손으로 대 볼 수 있어요." /* (가) PH-065 */ link={{ href: "/doors", label: "문 방식 전체 보기" }} />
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
      {/* 04-29: SubBand 는 지금 props 를 화면에 쓰지 않음(components/gk/site/sub.tsx). 나중에 쓰게 되어도 맞는 문구만 둠 */}
      <SubBand title="오픈하면 직접 밀어 보세요" desc="쇼룸은 오픈을 준비하고 있어요. 상담을 신청하면 오픈 일정을 먼저 알려 드려요." img="/media/generated/showroom-consult.webp" cta={[{ href: "/showroom/consult", label: "상담 신청" }, { href: "/doors", label: "문 방식 전체 보기" }]} />
    </div>
    </div>
    </>
  );
}
