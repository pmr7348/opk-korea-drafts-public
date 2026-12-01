"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cx } from "./util";
import { IconButton } from "./nav-parts";

/* ─────────────────────────────────────────────────────────────
 * 움직이는 부품 (11-26) — 시트(Sheet) · 슬라이드 점(SlideDots)
 * 사이트 측정: 「내 문 맞춰 보기」 czm(PC 가운데 창 · 폰 화면 전체, 덮개 검정 50%, 닫기 40 원) / 첫 화면 ts-dots(지금 2 × 24, 나머지 2 × 4)
 * ───────────────────────────────────────────────────────────── */

/* ── 시트 — PC 가운데 창(최대 1180 × 화면 86%), 폰 화면 전체. Esc · 덮개 · 닫기로 닫힘, 열리면 닫기에 초점, 뒤 화면 스크롤 막음 ── */
export function Sheet({ open, onClose, title, eyebrow, foot, size = "large", children }: { open: boolean; onClose: () => void; title: ReactNode; eyebrow?: string; foot?: ReactNode; size?: "large" | "medium"; children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.querySelector<HTMLElement>(".ods-sheet__close")?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const html = document.documentElement;
    const of = html.style.overflow;
    html.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      html.style.overflow = of;
      prev?.focus?.();
    };
  }, [open, onClose]);
  return (
    <>
      <div className={cx("ods-sheet-shade", open && "on")} onClick={onClose} aria-hidden="true" />
      <div ref={panel} className={cx("ods-sheet", `ods-sheet--${size}`, open && "on")} role="dialog" aria-modal="true" aria-hidden={!open} aria-labelledby="ods-sheet-t">
        <header className="ods-sheet__head">
          <div>
            {eyebrow && <p className="ods-sheet__eyebrow">{eyebrow}</p>}
            <h2 id="ods-sheet-t" className="ods-sheet__title">
              {title}
            </h2>
          </div>
          <IconButton icon="close" label="닫기" variant="line" className="ods-sheet__close" onClick={onClose} />
        </header>
        <div className="ods-sheet__body">{children}</div>
        {foot && <footer className="ods-sheet__foot">{foot}</footer>}
      </div>
    </>
  );
}

/* ── 슬라이드 점 — 지금은 길게(24), 나머지는 짧게(4). 사진 위는 흰(light), 흰 바탕은 검정(dark). 누르는 곳 44 ── */
export function SlideDots({ count, current, onSelect, labels, orientation = "horizontal", tone = "light", label = "사진 넘기기" }: { count: number; current: number; onSelect?: (i: number) => void; labels?: string[]; orientation?: "horizontal" | "vertical"; tone?: "light" | "dark"; label?: string }) {
  return (
    <div className={cx("ods-dots", `ods-dots--${orientation}`, `ods-dots--${tone}`)} role="group" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" className="ods-dots__i" aria-current={i === current ? "true" : undefined} aria-label={labels?.[i] ?? `${i + 1}번째`} onClick={() => onSelect?.(i)} />
      ))}
    </div>
  );
}
