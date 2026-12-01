"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SECTIONS, sectionOf } from "@/components/m/sections";

/**
 * v3 틀 (2026-10-28, nice.co.kr 참고) — 화면 전체에 깔린 4칸 격자(양옆 여백 + 4칸, 세로 1px 선) 위에 모든 걸 맞춘다.
 * 헤더: 왼쪽 여백 칸에 로고, 4칸에 묶음 4개(도어 · 브랜드 · 쇼룸 · 엔터프라이즈)가 한 칸씩, 오른쪽 여백 칸은 초록 「상담 신청」.
 * 메뉴에 올리면 같은 칸 아래로 하위 메뉴가 펼쳐진다. 내리면 숨고 올리면 나온다. 왼쪽 아래 네모 ↓/↑ 버튼(격자선 위).
 * 900px 이하: 로고 | 메뉴 버튼, 메뉴는 화면을 덮는 목록.
 */
export default function GHeader() {
  const path = usePathname() ?? "/";
  const cur = sectionOf(path);
  const [drop, setDrop] = useState(false);
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);
  const [down, setDown] = useState(true);

  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [path]);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setDown(y < window.innerHeight * 0.5);
      if (Math.abs(y - last) < 6) return;
      setHide(y > last && y > 160);
      if (y > last) setDrop(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setDrop(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const jump = () => window.scrollTo({ top: down ? window.innerHeight : 0, behavior: "smooth" });

  return (
    <>
      <header
        className={`gh${hide && !open ? " hide" : ""}${drop ? " drop" : ""}${open ? " open" : ""}`}
        onMouseLeave={() => setDrop(false)}
      >
        <Link href="/" className="gh-logo" aria-label="OPK 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-logo-dark.png" alt="OPK" />
        </Link>
        <div className="gh-util">
          <span>OPK Korea · Since 1996</span>
          <span>파주 직영 쇼룸 오픈 준비 중</span>
        </div>
        <nav className="gh-nav" aria-label="주 메뉴" onMouseEnter={() => setDrop(true)} onFocus={() => setDrop(true)}>
          {SECTIONS.map((s) => (
            <div key={s.key} className="gh-col">
              <Link href={s.href} className="gh-g" aria-current={cur?.key === s.key ? "true" : undefined}>
                {s.label}
              </Link>
              <ul className="gh-sub">
                {s.children.map((c) => (
                  <li key={c.href + c.label}>
                    <Link href={c.href} aria-current={path === c.href ? "page" : undefined}>
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <Link href="/showroom/consult" className="gh-cta">
          <span>상담 신청</span>
          <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
            <path d="M4 12L12 4M5 4h7v7" />
          </svg>
        </Link>
        <button className="gh-menu" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="gh-panel">
          <i aria-hidden="true" />
          {open ? "닫기" : "메뉴"}
        </button>
      </header>
      <div className="gh-shade" aria-hidden="true" />

      <div id="gh-panel" className="gh-panel" hidden={!open}>
        {SECTIONS.map((s, i) => (
          <div key={s.key} className="gh-panel-g">
            <p className="g-num">{String(i + 1).padStart(2, "0")}</p>
            <Link href={s.href} className="gh-panel-t">
              {s.label}
            </Link>
            <ul>
              {s.children.map((c) => (
                <li key={c.href + c.label}>
                  <Link href={c.href}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Link href="/showroom/consult" className="btn2 btn2-fill gh-panel-cta">
          <span className="btn2-t">방문 · 상담 신청</span>
          <span className="btn2-a" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M2 8h12M9 3l5 5-5 5" />
            </svg>
          </span>
        </Link>
      </div>

      <button className={`g-jump${down ? "" : " up"}`} onClick={jump} aria-label={down ? "아래로" : "맨 위로"}>
        <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d="M8 2v12M3 9l5 5 5-5" />
        </svg>
      </button>
    </>
  );
}
