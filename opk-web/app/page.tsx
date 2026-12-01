import MovingSystem from "@/components/MovingSystem";
import HomeHero from "@/components/HomeHero";
import Preloader from "@/components/Preloader";
import DoorCarousel from "@/components/DoorCarousel";
import PartnerCards from "@/components/PartnerCards";
import HomeShowroom from "@/components/HomeShowroom";
import HomeFAQ from "@/components/HomeFAQ";

/** OPK KOREA — 회사 · B2B 사이트 홈. 브랜드 사이트는 /de (OPK DE) */
export default function KoreaHome() {
  return (
    <>
      {/* Hero — 카드 → 풀스크린 스크롤 영상 */}
      {/* 첫 화면 프리로더: opk 로고의 o 구멍이 커지며 히어로가 드러남 */}
      <Preloader />
      <HomeHero />

      {/* 제품 — 무빙 시스템 소개보다 먼저 표시 */}
      <DoorCarousel />

      {/* OPK 무빙 시스템 — 연출 이후 '왜 OPK인가'(일반 저가형 vs OPK 비교)로 연결 */}
      <MovingSystem>
        <PartnerCards />
      </MovingSystem>

      {/* 파주 쇼룸 — 방문하면 하는 일 + 방문 신청 (3D 시안 사진) */}
      <HomeShowroom />

      {/* 자주 묻는 질문 — 전화하기 전에 기본 답을 스스로 확인 */}
      <HomeFAQ />
      {/* 견적 문의 · 브랜드 안내는 푸터로 이동 */}
    </>
  );
}
