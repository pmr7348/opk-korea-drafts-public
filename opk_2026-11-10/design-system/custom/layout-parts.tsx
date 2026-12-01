import Link from "next/link";
import type { ReactNode } from "react";
import { cx, Arrow } from "./util";

/* ─────────────────────────────────────────────────────────────
 * 화면에 붙는 · 정리하는 부품 (11-26) — 아래 신청 막대 · 떠 있는 버튼 · 표 · 단계 표시 · 정보 줄
 * 사이트 측정: dbar(폰) · fab / czp-fixed · sy-ct / pp-cmp · ct-step / sv-hero-steps · MethodIntro 「한눈에 보기」(px-box dl)
 * ───────────────────────────────────────────────────────────── */

/* ── 아래 신청 막대 — 폰 상세 페이지 바닥에 붙음. 왼쪽 무엇(분류 14 · 이름 18), 오른쪽 채운 버튼 하나 ── */
export function ActionBar({ eyebrow, title, href, label, fixed = false }: { eyebrow?: string; title: ReactNode; href: string; label: string; fixed?: boolean }) {
  return (
    <div className={cx("ods-abar", fixed && "ods-abar--fixed")}>
      <p className="ods-abar__t">
        {eyebrow && <small>{eyebrow}</small>}
        <b>{title}</b>
      </p>
      <Link href={href} className="ods-btn ods-btn--fill ods-btn--arrow">
        {label}
        <Arrow />
      </Link>
    </div>
  );
}

/* ── 떠 있는 버튼 — 화면 오른쪽 아래. solid = 행동(상담 신청), glass = 보조(내 문 맞춰 보기). 폰에서 보조는 44 원(아이콘만) ── */
const FAB_ICO = {
  chat: "M4 5.5h12v8H9l-3 2.5v-2.5H4z",
  tune: "M4 6h7M14 6h2M4 14h2M9 14h7M11 4v4M6 12v4",
};
export function Fab({ label, icon = "chat", variant = "solid", href, fixed = false, compact = false }: { label: string; icon?: keyof typeof FAB_ICO; variant?: "solid" | "glass"; href?: string; fixed?: boolean; compact?: boolean }) {
  const cls = cx("ods-fab", `ods-fab--${variant}`, fixed && "ods-fab--fixed", compact && "ods-fab--compact");
  const inner = (
    <>
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={FAB_ICO[icon]} />
      </svg>
      <span className="ods-fab__t">{label}</span>
    </>
  );
  return href ? (
    <Link href={href} className={cls} aria-label={compact ? label : undefined}>
      {inner}
    </Link>
  ) : (
    <button type="button" className={cls} aria-label={compact ? label : undefined}>
      {inner}
    </button>
  );
}

/* ── 표 — 바깥 테두리 · 세로 선 없이, 머리는 회색 칸, 줄마다 옅은 선. 폰은 줄마다 카드(stack) 또는 첫 칸 고정 가로 밀기(scroll) ── */
export function DataTable({ head, rows, mobile = "stack", caption, highlight }: { head: string[]; rows: ReactNode[][]; mobile?: "stack" | "scroll"; caption?: string; highlight?: number }) {
  return (
    <div className={cx("ods-table", `ods-table--${mobile}`)}>
      <table>
        {caption && <caption className="ods-table__cap">{caption}</caption>}
        <thead>
          <tr>
            {head.map((h, j) => (
              <th key={j} scope="col" className={highlight === j ? "hl" : undefined}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) =>
                j === 0 ? (
                  <th key={j} scope="row" data-k={head[j]}>
                    {c}
                  </th>
                ) : (
                  <td key={j} data-k={head[j]} className={highlight === j ? "hl" : undefined}>
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── 단계 표시 — number: 진초록 번호 01 + 제목 + 설명 / bar: 왼쪽 초록 선 2px + 제목 + 설명 ── */
export function Steps({ items, variant = "number", label }: { items: { t: ReactNode; d?: ReactNode }[]; variant?: "number" | "bar"; label?: string }) {
  return (
    <ol className={cx("ods-steps", `ods-steps--${variant}`)} aria-label={label}>
      {items.map((it, i) => (
        <li key={i}>
          {variant === "number" && (
            <span className="ods-steps__n" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
          )}
          <div>
            <b className="ods-steps__t">{it.t}</b>
            {it.d && <p className="ods-steps__d">{it.d}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ── 정보 줄 — 항목 이름 : 값. 위 진한 선, 줄마다 옅은 선, 이름 칸 120(폰 96) ── */
export function InfoRows({ rows, title }: { rows: { k: ReactNode; v: ReactNode }[]; title?: ReactNode }) {
  return (
    <div className="ods-info">
      {title && <h3 className="ods-info__h">{title}</h3>}
      <dl>
        {rows.map((r, i) => (
          <div key={i}>
            <dt>{r.k}</dt>
            <dd>{r.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
