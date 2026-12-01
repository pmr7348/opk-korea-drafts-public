import type { Metadata } from "next";
import Link from "next/link";
import { consultTabs, consultTerms } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import ConsultSteps from "@/components/c/ConsultSteps";

export const metadata: Metadata = { title: "상담 신청 | OPK" };

/**
 * 상담 신청 — 11-23 기획(dasom-v2) 구성 · 문구를 v3 결로: 머리(비용 · 회신 먼저) → 4단계 신청서 + 오른쪽 「내 신청」 요약(ConsultSteps).
 * 예전 v3: 왼쪽 쇼룸 정보 칸 · 안내 두 줄(요약 카드 아래 쇼룸 줄 · 단계 안내로 들어감). 예전 신청서: components/site/ConsultForm.tsx
 */
/** 정적 페이지 — ?door · ?opts · ?purpose · ?topic 은 ConsultSteps 가 브라우저에서 읽음(서버에서 매번 그리면 Cloudflare 무료 CPU 한도 Error 1102, 기획 기록) */
export default function ConsultPage() {
  return (
    <div className="sub ct-page">
      <SubHead
        crumbs={[{ label: "쇼룸", href: "/showroom" }, { label: "상담 신청", href: "/showroom/consult" }]}
        tabs={consultTabs}
        current="/showroom/consult"
        en="Contact"
        title={<>상담 신청</>}
        desc={
          <>
            우리 집 문을 고른다면 아래 신청서를 써 주세요. 상담은 무료이고, 집 방문 실측만 30,000원이에요. 사업자는 <Link href="/enterprise/contact">파트너 문의</Link>로 남겨 주세요.
          </>
        }
        meta={[
          { k: "가입", v: "필요 없음" },
          { k: "회신", v: consultTerms.reply.replace(/에$/, "") },
          { k: "작성", v: "약 1분" },
        ]}
      />
      <section className="sg-sec ct-sec" aria-label="상담 신청서">
        <ConsultSteps />
      </section>
    </div>
  );
}
