import type { Metadata } from "next";
import { consultTerms, showroom } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubPhoto, SubSecHead } from "@/components/site/sub";
import ConsultPrep from "@/components/site/ConsultPrep";
import { Directions, HomeVisit, VisitFlow, VisitScenes } from "@/components/site/ShowroomSections";

export const metadata: Metadata = { title: "파주 쇼룸 | OPK" };

const TABS = [
  { label: "파주 쇼룸", href: "/showroom" },
  { label: "쇼룸 방문 · 상담 신청", href: "/showroom/consult" },
];

/**
 * 쇼룸 (11/05 PM 소비자 관점 재구성) — 「가 볼 만한가 · 가면 뭘 하나 · 얼마나 걸리나 · 어떻게 가나」 순서:
 * 머리(사전 예약 · 볼 수 있는 것 · 소요 · 비용) → 사진 → 쇼룸에 오면(4장면) → 신청부터 설치까지(누가 · 언제)
 * → 방문 전에 알아 두세요(ConsultPrep) → 오시는 길(약도 · 교통 · 주차) → 집에서 실측 상담 → 띠.
 * 예전 「직접 열어 보고」 접힘 목록 · 「쇼룸에서 보는 것」 카드는 같은 내용이라 4장면으로 합침. 소요 · 교통 · 주차 값은 showroom.terms (가)
 */
export default function ShowroomPage() {
  const t = showroom.terms;
  return (
    <div className="sub sm">
      <SubHead
        crumbs={[{ label: "쇼룸", href: "/showroom" }, { label: "파주 쇼룸", href: "/showroom" }]}
        tabs={TABS}
        current="/showroom"
        en="Showroom"
        title={<>직접 열어 보고,<br />실물로 고르는 곳</>}
        desc={
          <>
            <span className="sr-badge">오픈 전 사전 예약 받는 중</span>
            집과 같은 천장 높이에서 문을 실제 크기로 열고 닫아 봅니다.<br />지금 신청하면 오픈 일정에 맞춰 연락드려요.
          </>
        }
        meta={[
          { k: "볼 수 있는 것", v: t.doors },
          { k: "상담 시간", v: t.duration },
          { k: "비용", v: consultTerms.fee },
          { k: "운영", v: "예약제" },
        ]}
      />
      <SubPhoto word="Showroom" src="/media/generated/showroom-try.webp" alt="쇼룸에서 유리 슬라이딩 문을 직접 열어 보는 모습" />

      <section className="sm-sec">
        <SubSecHead title="쇼룸에 오면" note={`예약한 시간에 맞춰, ${t.duration} 동안 이렇게 둘러봐요.`} />
        <VisitScenes />
      </section>

      <section className="sm-sec">
        <SubSecHead title="신청부터 설치까지" note="단계마다 누가, 언제 하는지 적어 두었어요." link={{ href: "/showroom/consult", label: "쇼룸 방문 · 상담 신청" }} />
        <VisitFlow />
      </section>

      <ConsultPrep />

      <section className="sm-sec">
        <SubSecHead title="오시는 길" note={`${showroom.name} · ${showroom.status}`} />
        <Directions />
      </section>

      <section className="sm-sec">
        <HomeVisit />
      </section>

      <SubBand title="방문 날짜만 남겨 주세요" desc="쇼룸은 오픈을 준비하고 있어요. 남겨 주신 날짜를 보고, 오픈 일정에 맞춰 담당자가 연락드립니다." img="/media/generated/showroom-consult.webp" cta={[{ href: "/showroom/consult", label: "쇼룸 방문 · 상담 신청" }, { href: "/doors", label: "문 방식 보기" }]} />
    </div>
  );
}
