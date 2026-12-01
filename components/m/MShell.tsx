"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SECTIONS, SectionIcon, sectionOf } from "./sections";

/**
 * 사이트 틀 (Mars Branding 참고) — 화면 오른쪽에 묶음별 세로 초록 띠, 지금 보는 묶음의 띠는 왼쪽으로 가서 ← (홈으로).
 * 띠를 누르면 그 띠가 화면을 덮을 만큼 펼쳐졌다가, 새 페이지에서 왼쪽 띠 자리로 접힌다.
 * 위에는 1px 상자 두 개(로고 · 메뉴)와 오른쪽 ↗ 상담 신청 상자. 메뉴는 초록 판이 화면을 덮는다.
 * 좁은 화면(900px 이하)에서는 띠를 숨기고 위 상자만.
 */
const EASE = "cubic-bezier(.76, 0, .24, 1)";

export default function MShell() {
  const path = usePathname() ?? "/";
  const router = useRouter();
  const cur = sectionOf(path);
  const others = SECTIONS.filter((s) => s !== cur);
  const [open, setOpen] = useState(false);
  const wipe = useRef<HTMLDivElement>(null);
  const pending = useRef(false);

  const [hide, setHide] = useState(false);
  useEffect(() => setOpen(false), [path]);
  // 위 상자: 내리면 숨고, 조금이라도 올리면 다시 나온다
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHide(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // 띠 → 화면 전체로 펼침 → 이동
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const el = wipe.current;
    if (!el || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || href === path) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    const r = e.currentTarget.getBoundingClientRect();
    el.style.display = "block";
    const a = el.animate(
      [
        { left: `${r.left}px`, width: `${r.width}px` },
        { left: "0px", width: `${window.innerWidth}px` },
      ],
      { duration: 700, easing: EASE, fill: "forwards" },
    );
    a.onfinish = () => {
      pending.current = true;
      router.push(href);
    };
  };

  // 새 페이지 — 펼친 판을 왼쪽 띠 자리로 접는다 (홈이면 왼쪽 끝으로 사라짐)
  useEffect(() => {
    const el = wipe.current;
    if (!el || !pending.current) return;
    pending.current = false;
    const raf = requestAnimationFrame(() => {
      const left = document.querySelector<HTMLElement>(".ms-cur");
      const w = left ? left.getBoundingClientRect().width : 0;
      el.getAnimations().forEach((x) => x.cancel());
      const a = el.animate(
        [
          { left: "0px", width: `${window.innerWidth}px` },
          { left: "0px", width: `${w}px` },
        ],
        { duration: 800, easing: EASE, fill: "forwards" },
      );
      a.onfinish = () => {
        el.style.display = "none";
        a.cancel();
      };
    });
    return () => cancelAnimationFrame(raf);
  }, [path]);

  return (
    <>
      <div className={`ms-top${open ? " menu-open" : ""}${hide && !open ? " hide" : ""}`}>
        <div className="ms-box">
          <Link href="/" className="ms-logo" aria-label="OPK 홈">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/opk-logo-dark.png" alt="OPK" />
          </Link>
          <button className="ms-menu" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="ms-panel">
            <i aria-hidden="true" />
            {open ? "닫기" : "메뉴"}
          </button>
        </div>
        <Link href="/showroom/consult" className="btn2 btn2-line ms-cta">
          <span className="btn2-a" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M4 12L12 4M5 4h7v7" />
            </svg>
          </span>
          <span className="btn2-t">상담 신청</span>
        </Link>
      </div>

      {cur && (
        <div className="ms-cur ms-strip">
          <Link href={cur.href} className="ms-ic" aria-label={`${cur.label} 처음으로`}>
            <SectionIcon k={cur.key} />
          </Link>
          <Link href="/" className="ms-back" aria-label="홈으로">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M20 12H4M10 6l-6 6 6 6" />
            </svg>
          </Link>
          <Link href={cur.href} className="ms-lb">
            {cur.label}
          </Link>
        </div>
      )}
      <nav className="ms-right" aria-label="주 메뉴" style={{ ["--n" as string]: others.length }}>
        {others.map((s) => (
          <Link key={s.key} href={s.href} className="ms-strip" onClick={(e) => go(e, s.href)}>
            <span className="ms-ic">
              <SectionIcon k={s.key} />
            </span>
            <span className="ms-lb">{s.label}</span>
          </Link>
        ))}
      </nav>
      <div ref={wipe} className="ms-wipe" aria-hidden="true" />

      <div id="ms-panel" className={`ms-panel${open ? " open" : ""}`} hidden={!open}>
        <p className="ms-k">NAVIGATION</p>
        <div className="ms-panel-grid">
          {SECTIONS.map((s) => (
            <div key={s.key}>
              <Link href={s.href} className="ms-g">
                <SectionIcon k={s.key} size={40} />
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
        </div>
      </div>
    </>
  );
}
