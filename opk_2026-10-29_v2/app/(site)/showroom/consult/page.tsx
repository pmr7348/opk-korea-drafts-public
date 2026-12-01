import type { Metadata } from "next";
import { SubLink } from "@/components/site/SubBtn";
import { contact, showroom } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import ConsultForm from "@/components/site/ConsultForm";

export const metadata: Metadata = { title: "쇼룸 방문 · 상담 신청 | OPK" };

/**
 * 방문 · 상담 신청 — 천만문화재단(chunman.or.kr) 서브페이지처럼: 화면 끝까지 넓게, 왼쪽 위 경로 + 아주 큰 제목,
 * 머리는 SubHead(경로 · 탭 · 큰 제목 · 설명), 왼쪽 쇼룸 정보, 오른쪽 회색 안내 상자 → 굵은 선 → 신청서. 예전 사진 히어로 버전: _assets/legacy-pages
 */
// 정적 페이지 (10-29 PM): 예전엔 searchParams 로 매번 서버에서 그려 Cloudflare 무료 CPU 한도(Error 1102)에 걸림 → ?door · ?opts 는 ConsultForm 이 브라우저에서 읽음
export default function ConsultPage() {
  return (
    <div className="sub sm">
      <SubHead
        crumbs={[{ label: "쇼룸", href: "/showroom" }, { label: "쇼룸 방문 · 상담 신청", href: "/showroom/consult" }]}
        tabs={[{ label: "파주 쇼룸", href: "/showroom" }, { label: "쇼룸 방문 · 상담 신청", href: "/showroom/consult" }]}
        current="/showroom/consult"
        en="Book a visit"
        title={<>쇼룸 방문 · 상담 신청</>}
        desc="가입하지 않아도 돼요. 이름과 연락처를 남겨 주시면 담당자가 일정을 확인해 연락드립니다."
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
                <SubLink href={showroom.map} external>
                  지도에서 보기
                </SubLink>
              </dd>
            </div>
            {/* 카카오 · 전화가 하나라도 정해지면 보임 — 둘 다 없는데 「바로」라고 하지 않게 (11/05 UX 검수) */}
            {(contact.kakao || contact.phone) && (
              <div>
                <dt>바로 상담하고 싶다면</dt>
                {contact.kakao && <dd>카카오톡 {contact.kakao}</dd>}
                {contact.phone && <dd>전화 {contact.phone}</dd>}
                <dd>상담 {contact.hours}</dd>
              </div>
            )}
          </dl>
        </aside>

        <div className="sub-main">
          <ul className="sub-notice">
            <li>쇼룸은 예약제로 운영합니다. 원하시는 날짜가 어려우면 가까운 날로 다시 안내드립니다.</li>
            <li>실측이 필요한 방문 상담은 지역에 따라 일정이 달라질 수 있습니다.</li>
          </ul>
          <ConsultForm />
        </div>
      </div>
    </div>
  );
}
