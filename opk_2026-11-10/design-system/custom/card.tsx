import Link from "next/link";
import type { ReactNode } from "react";

/* ── Card: 직각, 올리면 사진만 1.05 ── */
export function Card({ href, img, alt = "", label, title, desc, badge }: { href: string; img: string; alt?: string; label?: string; title: ReactNode; desc?: ReactNode; badge?: ReactNode }) {
  return (
    <Link href={href} className="ods-card">
      <span className="ods-card__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt={alt} loading="lazy" />
        {badge}
      </span>
      {label && <span className="ods-card__label">{label}</span>}
      <span className="ods-card__title">{title}</span>
      {desc && <span className="ods-card__desc">{desc}</span>}
    </Link>
  );
}
