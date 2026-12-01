import Link from "next/link";

/**
 * 11-16 엔터프라이즈 「OPK 시스템으로, 함께 만드는 파트너」 — 아이콘을 눌러 바꾸던 것(RSpacePick) 대신 다섯 유형을 한 줄에 나란히(한눈에).
 * 카드: 사진 · 번호 · 영문 이름 · 한글 이름 · 한 줄 설명 · 자세히 보기. 카드 전체가 링크.
 */
/** 11-16: 유형별 선 아이콘 (예전 아이콘 고르기와 같은 그림) — 순서: 브랜드 · 문 제작 공장 · 건설 · 설계 · 하드웨어 구매 · OPK 마스터 */
const S = { width: 28, height: 28, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const ICONS = [
  <svg key="b" {...S}><path d="M5 12h22l-2 15H7z" /><path d="M11 12V9a5 5 0 0 1 10 0v3" /></svg>,
  <svg key="f" {...S}><path d="M4 27V14l7 4v-4l7 4v-4l7 4V6h3v21z" /><path d="M9 22h3M15 22h3M21 22h3" /></svg>,
  <svg key="a" {...S}><path d="M6 27V9l10-4 10 4v18" /><path d="M11 13h2M19 13h2M11 18h2M19 18h2M14 27v-5h4v5" /></svg>,
  <svg key="h" {...S}><path d="M4 9h24" /><circle cx="11" cy="16" r="4" /><circle cx="21" cy="16" r="4" /><path d="M11 9v3M21 9v3M8 25h16" /></svg>,
  <svg key="m" {...S}><circle cx="16" cy="11" r="6" /><path d="m12 16-2 11 6-3 6 3-2-11" /><path d="m13.5 11 2 2 3-3.5" /></svg>,
];

export type PartnerItem = { en: string; title: string; desc: string; img: string; href: string };

export default function EntPartnerGrid({ head, items }: { head: [string, string]; items: PartnerItem[] }) {
  return (
    <section className="epg" aria-label={`${head[0]} ${head[1]}`}>
      <h2 className="epg-head" data-rv>
        <span>{head[0]}</span>
        <span>{head[1]}</span>
      </h2>
      <ul className="epg-list">
        {items.map((p, i) => (
          <li key={p.en} data-rv style={{ "--i": i } as React.CSSProperties}>
            <Link href={p.href}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt="" loading="lazy" />
              </figure>
              <p className="epg-no">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <i className="epg-ic">{ICONS[i]}</i>
              </p>
              <p className="epg-en">{p.en}</p>
              <h3>{p.title}</h3>
              <p className="epg-d">{p.desc}</p>
              <span className="epg-go">
                자세히 보기 <i aria-hidden="true">→</i>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
