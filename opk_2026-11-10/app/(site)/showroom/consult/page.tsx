import type { Metadata } from "next";
import Link from "next/link";
import { consultTabs, consultTerms } from "@/content/site";
import SubHead from "@/components/site/SubHead"; // 11-19: 파트너 문의와 같은 머리(사진이 흰색으로 풀림)
import ConsultForm from "@/components/site/ConsultForm";
import "../../contact-plus.css";
import "../../doors/gk-doors.css"; // 11-19 QA 15: 첫 화면만 gak 사진 첫 화면(.gk 틀 안) — 도어 · 쇼룸 · 엔터프라이즈 하위와 같은 모양

export const metadata: Metadata = { title: "상담 신청 | OPK" };

/**
 * 상담 신청 — 천만문화재단(chunman.or.kr) 서브페이지처럼: 화면 끝까지 넓게, 왼쪽 위 경로 + 아주 큰 제목,
 * 머리는 SubHead(경로 · 탭 · 큰 제목 · 설명), 왼쪽 쇼룸 정보, 오른쪽 회색 안내 상자 → 굵은 선 → 신청서. 예전 사진 히어로 버전: _assets/legacy-pages
 */
// 정적 페이지 (10-29 PM): 예전엔 searchParams 로 매번 서버에서 그려 Cloudflare 무료 CPU 한도(Error 1102)에 걸림 → ?door · ?opts 는 ConsultForm 이 브라우저에서 읽음
// 11-06 시안 13 서브 개편 이식 — 구성 · 문구 · 기능은 13번(fd64b33), 모양은 이 시안(sub.tsx · sub-port.css)
export default function ConsultPage() {
  return (
    <>
      {/* 11-19: 첫 화면은 파트너 문의와 같은 다솜 머리(사진이 흰색으로 풀림 · 큰 영문 · 제목 왼쪽 · 설명 오른쪽) */}
      <div className="sub">
        <SubHead
            crumbs={[{ label: "쇼룸", href: "/showroom" }, { label: "상담 신청", href: "/showroom/consult" }]}
            tabs={consultTabs}
            current="/showroom/consult"
            bg="/media/generated/showroom-try.webp" // 쇼룸에서 문을 열어 보는 사진
            en="Contact"
            title={<>상담 신청</>}
            // 04-3: 탭은 화면에 보이지 않음(SubHead subh-top hidden) — 탭 대신 링크로 안내
            desc={
              <>
                {/* 05 #1 #2: 신청 전 가장 궁금한 비용을 먼저 (가) PH-010 · PH-011 */}
                우리 집 문을 고른다면 아래 신청서를 써 주세요. 상담은 무료이고, 집 방문 실측만 30,000원이에요. 사업자는 <Link href="/enterprise/contact">[파트너 문의]</Link>에 남겨 주세요.
              </>
            }
            // 회신 (가) PH-012 · 작성 시간 (가) 장부 번호 없음 — 05 #3
            meta={[{ k: "가입", v: "필요 없음" }, { k: "회신", v: `${consultTerms.reply.replace(/에$/, "")}` }, { k: "작성", v: "약 1분" }]}
          />
      </div>
      <div className="sub ct-page">

      {/* 11-18 dasom-v2: 다솜 머리 · 탭은 그대로, 본문은 gak 단계별 신청서(상담 방법 사진 → 일정 → 문 → 연락처 + 오른쪽 「내 신청」 요약 · 쇼룸 안내)
          예전 왼쪽 정보칸(쇼룸 주소 · 지도)과 안내 두 줄은 신청서 오른쪽 쇼룸 카드 · 단계 안내에 들어 있음 */}
      <section className="ct-sec" aria-label="상담 신청서">
        <ConsultForm />
      </section>
      </div>
    </>
  );
}
