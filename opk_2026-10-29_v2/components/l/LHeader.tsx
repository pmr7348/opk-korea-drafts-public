"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SECTIONS, sectionOf } from "@/components/m/sections";

/**
 * 10-29 헤더 — 원본 OPK 로고(opk + 초록 반원) | 작은 대문자 메뉴(지금 묶음 = 앞에 점) | Contact · Menu.
 * 아래 1px 선이 스크롤만큼 왼쪽부터 그어진다(읽은 정도). 검은 구간([data-tone="dark"]) 위에선 흰 로고 · 흰 글자로.
 * Menu 를 열면 화면을 덮는 목록 — 묶음마다 한 줄 선 위에 하위 페이지가 점으로 찍힌다.
 */
const EN: Record<string, string> = { doors: "Doors", brand: "Brand", showroom: "Showroom", enterprise: "Enterprise" };

export default function LHeader() {
  const path = usePathname() ?? "/";
  const cur = path === "/showroom/consult" ? null : sectionOf(path);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const y = 28;
      const on = Array.from(document.querySelectorAll<HTMLElement>('[data-tone="dark"]')).some((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= y && r.bottom >= y && parseFloat(s.style.getPropertyValue("--q") || "0") < 0.5;
      });
      setDark(on);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--read", String(max > 0 ? window.scrollY / max : 0));
    };
    const on = () => !raf && (raf = requestAnimationFrame(check));
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [path]);

  const light = dark && !open;
  return (
    <>
      <header className={`lh${light ? " dark" : ""}${open ? " open" : ""}`}>
        <Link href="/" className="lh-logo" aria-label="OPK Korea 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={light ? "/media/opk-logo-white.png" : "/media/opk-logo-dark.png"} alt="OPK" />
        </Link>
        <nav className="lh-nav" aria-label="주 메뉴">
          {SECTIONS.map((s) => (
            <Link key={s.key} href={s.href} aria-current={cur?.key === s.key ? "true" : undefined}>
              <i className="l-dot" aria-hidden="true" />
              {EN[s.key] ?? s.label}
            </Link>
          ))}
        </nav>
        <div className="lh-r">
          <Link href="/showroom/consult" className="lh-contact" aria-current={path === "/showroom/consult" ? "true" : undefined}>
            <i className="l-dot g" aria-hidden="true" />
            Contact
          </Link>
          <button className="lh-menu" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="lh-panel">
            <span className="lh-bars" aria-hidden="true">
              <i />
              <i />
            </span>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <i className="lh-read" aria-hidden="true" />
      </header>

      <div id="lh-panel" className="lh-panel" hidden={!open}>
        <ol>
          {SECTIONS.map((s, i) => (
            <li key={s.key}>
              <span className="l-cap">{String(i + 1).padStart(2, "0")}</span>
              <Link href={s.href} className="lh-panel-t">
                {EN[s.key] ?? s.label}
                <small>{s.label}</small>
              </Link>
              <ul className="lh-stops">
                {s.children.map((c) => (
                  <li key={c.href + c.label}>
                    <Link href={c.href}>
                      <i className="l-dot" aria-hidden="true" />
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="lh-panel-foot l-cap">
          <span>OPK Korea — Since 1996 — Paju</span>
          <Link href="/showroom/consult" className="l-go">
            Book a visit
          </Link>
        </p>
      </div>
    </>
  );
}
