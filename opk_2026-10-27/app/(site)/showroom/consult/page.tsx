import type { Metadata } from "next";
import Link from "next/link";
import { contact, showroom } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import ConsultForm from "@/components/site/ConsultForm";

export const metadata: Metadata = { title: "방문 · 상담 신청 | OPK" };

/**
 * 방문 · 상담 신청 — 천만문화재단(chunman.or.kr) 서브페이지처럼: 화면 끝까지 넓게, 왼쪽 위 경로 + 아주 큰 제목,
 * 머리는 SubHead(경로 · 탭 · 큰 제목 · 설명), 왼쪽 쇼룸 정보, 오른쪽 회색 안내 상자 → 굵은 선 → 신청서. 예전 사진 히어로 버전: _assets/legacy-pages
 */
export default async function ConsultPage({ searchParams }: { searchParams: Promise<{ door?: string; opts?: string }> }) {
  const { door, opts } = await searchParams;
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "쇼룸", href: "/showroom" }, { label: "방문 · 상담 신청", href: "/showroom/consult" }]}
        tabs={[{ label: "파주 쇼룸", href: "/showroom" }, { label: "방문 · 상담 신청", href: "/showroom/consult" }]}
        current="/showroom/consult"
        en="Book a visit"
        title={<>방문 · 상담 신청</>}
        desc="가입하지 않아도 됩니다. 연락처만 남겨 주시면 담당자가 일정을 확인해 연락드립니다."
        meta={[{ k: "운영", v: "예약제" }, { k: "회신", v: "담당자 연락" }, { k: "소요", v: "약 1분" }]}
      />

      <div className="sub-body">
        <aside className="sub-side">
          <dl className="sub-info">
            <div>
              <dt>{showroom.name}</dt>
              <dd>
                {showroom.address} <span className="tag-ga">확인 중</span>
              </dd>
              <dd>{showroom.status} · 예약제</dd>
              <dd>
                <a href={showroom.map} target="_blank" rel="noreferrer">
                  지도에서 보기 ↗
                </a>
              </dd>
            </div>
            <div>
              <dt>바로 상담하고 싶다면</dt>
              <dd>카카오톡 {contact.kakao ?? "채널 준비 중"}</dd>
              <dd>전화 {contact.phone ?? "번호 확인 중"}</dd>
              <dd>{contact.hours}</dd>
            </div>
          </dl>
        </aside>

        <div className="sub-main">
          <ul className="sub-notice">
            <li>쇼룸은 예약제로 운영합니다. 원하시는 날짜가 어려우면 가까운 날로 다시 안내드립니다.</li>
            <li>실측이 필요한 방문 상담은 지역에 따라 일정이 달라질 수 있습니다.</li>
          </ul>
          <ConsultForm door={door} opts={opts} />
        </div>
      </div>
    </div>
  );
}
