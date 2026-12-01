import type { Metadata } from "next";
import { showroom } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";
import { SubLink } from "@/components/site/SubBtn";

export const metadata: Metadata = { title: "파주 쇼룸 | OPK" };

const TABS = [
  { label: "파주 쇼룸", href: "/showroom" },
  { label: "방문 · 상담 신청", href: "/showroom/consult" },
];

/** 쇼룸 — 머리 → 넓은 사진 → 숫자 → 제목 · 정보 상자 → 카드 → 띠 */
export default function ShowroomPage() {
  return (
    <div className="sub sm">
      <SubHead
        crumbs={[{ label: "쇼룸", href: "/showroom" }, { label: "파주 쇼룸", href: "/showroom" }]}
        tabs={TABS}
        current="/showroom"
        en="Showroom"
        title={<>가격표 대신,<br />실물로 고르는 곳</>}
        desc="천장 높이 그대로의 공간에서 문을 실제 크기로 열고 닫아 봅니다. 방문은 예약제로 운영합니다."
        meta={[{ k: "운영", v: "예약제" }, { k: "상태", v: showroom.status }, { k: "천장", v: showroom.ceiling }]}
      />
      <SubPhoto word="Showroom" src="/media/home/space.jpg" alt="OPK 파주 쇼룸" />

      <SubStats
        title="신청부터 설치까지"
        note="네 단계로 진행됩니다"
        link={{ href: "/showroom/consult", label: "방문 · 상담 신청" }}
        items={showroom.flow.map((s, i) => ({ label: s.title, value: String(i + 1).padStart(2, "0"), sub: s.desc }))}
      />

      <SubSplit title={<>직접 열어 보고,<br />내 공간에 맞는 문을 정합니다</>} img="/media/doors/stage-perfect-sliding.jpg">
        <p>천장 {showroom.ceiling} 공간에서 문을 실제 크기로 봅니다. 세게 밀어도 끝에서 천천히 멈추는 움직임을 손으로 느껴 보세요.</p>
        {showroom.see.map((s, i) => (
          <SubBox key={s.title} title={`${String(i + 1).padStart(2, "0")}  ${s.title}`}>
            {s.desc}
          </SubBox>
        ))}
      </SubSplit>

      <SubCards title="쇼룸에서 보는 것" items={showroom.see.map((s) => ({ img: s.photo, title: s.title, sub: s.desc }))} />

      <SubSplit title="오시는 길">
        <SubBox
          title={showroom.name}
          rows={[
            { k: "주소", v: <>{showroom.address} <span className="tag-ga">확인 중</span></> },
            { k: "운영", v: showroom.hours },
            { k: "주차", v: "확인 중" },
            { k: "지도", v: <SubLink href={showroom.map} external>네이버 지도에서 보기</SubLink> },
          ]}
        />
      </SubSplit>

      <SubBand title="방문 날짜만 남겨 주세요" desc="나머지는 담당자가 연락드려 함께 정합니다." img="/media/generated/gallery-wide.webp" cta={[{ href: "/showroom/consult", label: "방문 · 상담 신청" }, { href: "/doors", label: "도어 먼저 보기" }]} />
    </div>
  );
}
