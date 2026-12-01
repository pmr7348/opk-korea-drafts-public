import type { ReactNode } from "react";
import { cx } from "./util";

/* ── Check: 원 바탕 없이 진초록 체크 — 목록 14 · 표 16 ── */
export function Check({ size = 14 }: { size?: 14 | 16 }) {
  return (
    <svg className={cx("ods-check", size === 16 && "ods-check--16")} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="ods-checklist">
      {items.map((t, i) => (
        <li key={i}>
          <Check />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
