import type { Metadata } from "next";
import { careFaq, careTerms } from "@/content/site";
import { CaCert, CaFaq } from "@/components/b/Care";
import { SvEnd, SvHero, SvMaster, SvPromise, SvStatement, SvSteps } from "@/components/b/CareService";
import ScrollVars from "@/components/r/ScrollVars";
import "../../home-r.css";
import "../../brand-story.css";
import "../../brand-pages.css";
import "../../care-service.css";

export const metadata: Metadata = { title: "끝까지 책임 | OPK" };

/**
 * 11-17 (3): 브랜드 › 끝까지 책임 — OPK MASTER 소비자 앱 서비스 소개. 실사 · 앱 화면 중심 (레퍼런스 see-for-yourself.com).
 * 첫 화면(단계 사진 → 휴대폰 속 실제 앱 화면 → 우리 집) → 왜 앱인가요 → 세 가지 약속 · 숫자
 * → 앱 따라가 보기(손에 든 휴대폰 실사 5단계) → OPK 마스터 → 보증서 → 자주 묻는 질문 → 마무리 콜라주.
 * 앱 화면 = opk-master 프로토타입 캡처. 실사 = Codex 생성 (_assets/sources/image-codex/care-app2).
 */
const APP_FAQ = [
  { q: "앱은 언제 쓸 수 있나요?", a: "2027년 상반기에 나올 예정이에요. 출시 알림을 신청하면 문자로 알려 드려요. 그전에는 웹에서 상담을 신청하면 담당자가 전화와 문자로 실측부터 A/S까지 안내해요." }, // (가) PH-055 앱 출시 시기
  { q: "앱이 없으면 A/S를 못 받나요?", a: "아니요. 문에 붙은 QR을 찍으면 앱 없이도 접수돼요. QR을 찍기 어려우면 [상담 신청]의 하고 싶은 말 칸에 A/S라고 적어 주세요. 영업일 1일 안에 연락드려요." }, // (가) PH-002 · PH-012
  { q: "실측만 받고 설치는 안 해도 되나요?", a: "네. 견적을 보고 진행하지 않겠다고 알려 주시면 끝나요. 앱이 나오면 견적 화면의 [이번엔 진행하지 않을게요]를 누르면 돼요. 실측비 30,000원은 실측을 받은 뒤에는 돌려드리지 않고, 방문 전날까지 취소하면 전액 돌려드려요." }, // (가) PH-011
];

export default function BrandCarePage() {
  return (
    <div className="bs sv-page">
      <SvHero />
      {/* 11-19: 보증서를 첫 화면 바로 아래로 — 출시 전 앱보다 보증 조건을 먼저 */}
      <CaCert
        rows={[
          { k: "책임", v: "OPK 코리아" },
          { k: "설치", v: "OPK 교육을 마친 OPK 마스터" },
          { k: "보증", v: careTerms.warranty }, // (가) PH-014
          { k: "보증 후", v: careTerms.after }, // (가) PH-014
          { k: "연락", v: "문에 붙은 QR로 바로" },
          { k: "지역", v: "서울, 경기, 인천" }, // 09 #9 (가) PH-008 — 보증 밖 범위는 본사 확인 뒤
        ]}
        note="보증 기간과 범위는 설치할 때 드리는 보증서에 적어 드려요."
      />
      <SvStatement />
      <SvPromise />
      <SvSteps />
      <SvMaster />

      <div className="bs-w">
        <CaFaq items={[...APP_FAQ, ...careFaq]} />
      </div>

      <SvEnd />

      <ScrollVars />
    </div>
  );
}
