import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "./util";

/* ─────────────────────────────────────────────────────────────
 * 이동 부품 (11-26) — 경로 · 구간 이동 막대 · 페이지네이션 · 아이콘 버튼
 * 사이트 측정값(sub-crumbs · dcat-crumb / SectionNav .snav / dcat-pager · dl-pg / ch-entback · rm-nav · pg-arrow)에서 정하고,
 * 색 기준(읽는 글 4.5 : 1)에 어긋나던 #999 글만 #555 로. 모양 custom.css(ods-crumb · ods-snav · ods-pager · ods-ibtn)
 * ───────────────────────────────────────────────────────────── */

/* ── 아이콘 (선 1.5, 16px 상자) — 방향 꺾쇠 · 닫기 ── */
export type IconName = "prev" | "next" | "close" | "up";
export function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  const d = { prev: "M10 3 5 8l5 5", next: "m6 3 5 5-5 5", up: "m3 10 5-5 5 5", close: "M4 4l8 8M12 4l-8 8" }[name];
  return (
    <svg className="ods-ico" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/* ── 아이콘 버튼 (IconButton) — 글 없는 원 버튼. 이름은 label(aria-label)로 꼭 ── */
export function IconButton({ icon, label, variant = "ghost", size = "md", href, onClick, disabled, className }: { icon: IconName; label: string; variant?: "ghost" | "line" | "glass" | "float"; size?: "sm" | "md"; href?: string; onClick?: () => void; disabled?: boolean; className?: string }) {
  const cls = cx("ods-ibtn", `ods-ibtn--${variant}`, `ods-ibtn--${size}`, (icon === "prev" || icon === "next") && `ods-ibtn--dir-${icon}`, className);
  const ico = <Icon name={icon} size={size === "sm" ? 14 : 16} />;
  if (href)
    return (
      <Link href={href} className={cls} aria-label={label}>
        {ico}
      </Link>
    );
  return (
    <button type="button" className={cls} aria-label={label} onClick={onClick} disabled={disabled}>
      {ico}
    </button>
  );
}

/* ── 경로 (Breadcrumb) — 도어 › 중문 종류. 마지막이 지금 페이지(링크 아님) ── */
export function Breadcrumb({ items, label = "현재 위치" }: { items: { label: string; href?: string }[]; label?: string }) {
  return (
    <nav className="ods-crumb" aria-label={label}>
      <ol>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.label + i}>
              {last || !it.href ? <span aria-current={last ? "page" : undefined}>{it.label}</span> : <Link href={it.href}>{it.label}</Link>}
              {!last && (
                <i className="ods-crumb__sep" aria-hidden="true">
                  ›
                </i>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ── 구간 이동 막대 (SectionBar) — 긴 상세 페이지에서 헤더 밑에 붙어 구간으로 이동. 모양만 — 지금 구간 계산은 사이트 SectionNav 가 맡음 ── */
export function SectionBar({ items, current, sticky = false, label = "이 페이지 구간" }: { items: { label: string; href: string }[]; current?: number; sticky?: boolean; label?: string }) {
  return (
    <nav className={cx("ods-snav", sticky && "ods-snav--sticky")} aria-label={label}>
      <ul>
        {items.map((it, i) => (
          <li key={it.href}>
            <a href={it.href} aria-current={i === current ? "location" : undefined}>
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
