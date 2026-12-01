import Link from "next/link";
import Btn from "./Btn";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/**
 * 11-16: USM 「rethink, redesign, revalue」 처럼 — 왼쪽 사진 반, 오른쪽 연회색 판 반(제목 · 설명 · 알약 버튼).
 * 홈에서 30년 세 칸을 대신해 「30년 · 이제 한국에서 · 쇼룸」을 한 덩어리로.
 */
export default function RSplit({ img, kicker, title, text, cta, sub }: { img: string; kicker: string; title: string; text: string; cta: { href: string; label: string }; sub?: { href: string; label: string } }) {
  return (
    <section className="rsl" aria-label={title.replace(/\n/g, " ")} data-rv data-rv-at="0.2">
      <figure className="rsl-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" loading="lazy" />
        <AiBadge className="rh-staged" />
      </figure>
      <div className="rsl-text">
        <p className="rsl-kicker">{kicker}</p>
        {/* 11-18: 제목에 줄바꿈(\n)이 있으면 그 자리에서 줄을 바꿈 (쉼표 뒤 등 원하는 곳) */}
        <h2>{title.split("\n").map((t, i) => (i ? [<br key={i} />, t] : t))}</h2>
        <p className="rsl-desc">{text}</p>
        <div className="rsl-acts">
          <Btn href={cta.href}>{cta.label}</Btn>
          {sub && (
            <Link href={sub.href} className="rst-link">
              {sub.label}
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
