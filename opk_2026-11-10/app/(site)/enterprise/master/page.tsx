import type { Metadata } from "next";
import { MfEnd, MfDoors, MfHero, MfJoin, MfNums, MfRoad, MfRules, MfSteps } from "@/components/site/MasterFilm";
import "../../master-film.css";

export const metadata: Metadata = { title: "OPK 마스터 | OPK 엔터프라이즈" };

/**
 * 엔터프라이즈 › OPK 마스터 (11-17 3차) — 설치기사 앱 소개 · 레퍼런스 launch.joinautopilot.com 구성.
 * 시네마틱 첫 화면(실사 + 떠 있는 유리 카드 + 큰 워드마크) → 손에 든 휴대폰 3단계(주문 · 기록 · 정산, 고정 장면)
 * → 운전 장면 위 곡선을 따라 흐르는 주문 하나의 길 → 흰 섹션(배정 원칙 + 휴대폰 · 큰 숫자 · 흐르는 문 이름 · 가입 + FAQ)
 * → 풍경 + 떠 있는 휴대폰 마무리. 근거: github.com/pmr7348/opk-master-technician (PRD · 화면 캡처)
 * 예전 2차(MasterApp · master-plus.css)는 이 페이지에서 쓰지 않음.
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
