"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SECTIONS, sectionOf } from "@/components/m/sections";
import { mix } from "./Mix";

/**
 * v4 헤더 (thinkthingthank.com 참고) — 왼쪽 작은 글자 로고, 오른쪽 영문 메뉴 한 줄(지금 묶음 = 검정 알약).
 * 글자는 흰색 + mix-blend difference 라 흰 바탕에선 검정, 사진 위에선 반전되어 늘 읽힌다.
 * 「Index」를 누르면 화면을 덮는 목차(묶음 · 하위 페이지 전체)가 펼쳐진다. 폰에선 메뉴 줄 대신 Index만.
 */
const EN: Record<string, string> = { doors: "Doors", brand: "Brand", showroom: "Showroom", enterprise: "Enterprise" };
const EN_MIX: Record<string, string> = { doors: "D*oo*rs", brand: "Br*a*nd", showroom: "Show*room*", enterprise: "Enter*prise*" };

export default function EHeader() {
  const path = usePathname() ?? "/";
  const cur = path === "/showroom/consult" ? null : sectionOf(path);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`eh${open ? " open" : ""}`}>
        <Link href="/" className="eh-logo" aria-label="OPK Korea 홈">
          opk <em className="ser">korea</em>
        </Link>
        <nav className="eh-nav" aria-label="주 메뉴">
          {SECTIONS.map((s) => (
            <Link key={s.key} href={s.href} aria-current={cur?.key === s.key ? "true" : undefined}>
              {EN[s.key] ?? s.label}
            </Link>
          ))}
          <Link href="/showroom/consult" aria-current={path === "/showroom/consult" ? "true" : undefined}>
            Contact
          </Link>
        </nav>
        <button className="eh-idx" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="eh-panel">
          {open ? "Close" : "Index"} <i aria-hidden="true">{open ? "×" : "+"}</i>
        </button>
      </header>

      <div id="eh-panel" className="eh-panel" hidden={!open}>
        <ol className="eh-panel-list">
          {SECTIONS.map((s, i) => (
            <li key={s.key}>
              <span className="e-cap">({String(i + 1).padStart(2, "0")})</span>
              <Link href={s.href} className="eh-panel-t">
                {mix(EN_MIX[s.key] ?? s.label)}
              </Link>
              <ul>
                {s.children.map((c) => (
                  <li key={c.href + c.label}>
                    <Link href={c.href}>{c.label}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="eh-panel-foot">
          <span className="e-cap">OPK Korea — Since 1996</span>
          <Link href="/showroom/consult" className="e-pill">
            Book a visit →
          </Link>
        </div>
      </div>
    </>
  );
}
