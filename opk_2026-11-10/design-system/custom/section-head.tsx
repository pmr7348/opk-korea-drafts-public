import type { ReactNode } from "react";
import { cx } from "./util";

/* ── SectionHead: 영문 대문자 초록 라벨 → 제목 → 설명 ── */
export function SectionHead({ eyebrow, title, desc, center, as: H = "h2" }: { eyebrow?: string; title: ReactNode; desc?: ReactNode; center?: boolean; as?: "h1" | "h2" | "h3" }) {
  return (
    <header className={cx("ods-head", center && "ods-head--center")}>
      {eyebrow && <p className="ods-head__eyebrow">{eyebrow}</p>}
      <H className="ods-head__title">{title}</H>
      {desc && <p className="ods-head__desc">{desc}</p>}
    </header>
  );
}
