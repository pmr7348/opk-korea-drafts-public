import BrandCarousel from "./BrandCarousel";
import GlobalMap from "./GlobalMap";

/**
 * 11-16 엔터프라이즈: OPK를 쓰는 기업 · 브랜드 — 흰 바탕에 원근 점 세계 지도(GlobalMap — home-polish 브랜치 지도, 거점 이름표 · 뻗어 나가는 선 · 물결),
 * 그 위로 넓은 카드(왼쪽 사진 · 오른쪽 로고 + 한 문장 + 이름)가 6초마다 자동으로 넘어감(BrandCarousel).
 * (가) PH-039 브랜드 이름은 OPK 공식 자료(최우수 품질상 수여사)에 나온 곳만, 로고는 받기 전이라 글자 표기. 로고 · 사진 · 소개는 본사 확인 후 교체.
 */
export type BrandCard = { name: string; sub: string; desc: string; img: string; logo?: string; href?: string };

export default function EntBrands({ items, title, note }: { items: BrandCard[]; title: string; note?: string }) {
  return (
    <section className="ebr ebr-light" aria-label={title}>
      <GlobalMap className="ebr-mapc" />
      <header className="ebr-head">
        <p className="ebr-kicker">BRANDS WITH OPK</p>
        <h2>{title}</h2>
        {note && <p className="ebr-note">{note}</p>}
      </header>
      <BrandCarousel items={items} />
    </section>
  );
}
