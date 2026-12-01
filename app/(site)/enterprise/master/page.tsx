import type { Metadata } from "next";
import { MfDoors, MfEnd, MfHero, MfJoin, MfNums, MfRoad, MfRules, MfSteps } from "@/components/c/MasterFilm";

export const metadata: Metadata = { title: "OPK 마스터 | OPK 엔터프라이즈" };

/**
 * 엔터프라이즈 › OPK 마스터 — 11-23 기획(dasom-v2) 시공 기사 앱 소개 페이지를 가져옴. B2B 하십시오체.
 * 첫 화면 → 주문 · 기록 · 정산 → 주문 하나의 길 → 배정 원칙 → 숫자 → 시공하는 문 → 가입 + 질문 → 마무리. 앱 화면은 프로토타입 캡처(예시)
 */
export default function MasterPage() {
  return (
    <div className="mf-page">
      <MfHero />
      <MfSteps />
      <MfRoad />
      <MfRules />
      <MfNums />
      <MfDoors />
      <MfJoin />
      <MfEnd />
    </div>
  );
}
