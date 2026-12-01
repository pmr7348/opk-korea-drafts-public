"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import GlassField from "./GlassField";
import ShellLogo from "./ShellLogo";
import ShellMenu from "./ShellMenu";
import LangSwitch from "./LangSwitch";

/** 홈(/ · /en · /zh)은 자기 헤더 · 배경 · 끝 메뉴가 있음 */
export const isHomePath = (p: string | null) => !p || /^\/(en|zh)?\/?$/.test(p);

const NAV = [
  { href: "/doors", t: "Doors" },
  { href: "/brand", t: "Brand" },
  { href: "/brand/care", t: "Care" },
  { href: "/showroom", t: "Showroom" },
  { href: "/enterprise", t: "Enterprise" },
];

/**
 * 서브페이지 공통 틀 — 위 막대(opk 로고 · 메뉴 · 언어 · Contact Us 알약) + 화면 고정 배경(떠다니는 유리 판, 흐리게).
 * 끝 메뉴는 ShellEnd. 모양은 sub-shell.css
 */
export default function ShellChrome() {
  const path = usePathname();
  const head = useRef<HTMLElement>(null);
  const home = isHomePath(path);
  useEffect(() => {
    if (home) return;
    const on = () => head.current?.classList.toggle("on", window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [home]);
  if (home) return null;
  return (
    <div className="shs shs-chrome">
      <div className="shs-bg">
        <GlassField sub />
      </div>
      <header className="sh-head" ref={head}>
        <Link href="/" className="sh-logo" aria-label="OPK Korea 홈">
          <ShellLogo />
        </Link>
        <nav className="sh-nav" aria-label="주 메뉴">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path?.replace(/^\/(en|zh)/, "") === n.href ? "page" : undefined}>
              {n.t}
            </Link>
          ))}
        </nav>
        <LangSwitch className="sh-lang" />
        <Link href="/showroom/consult" className="sh-pill sm">
          Contact Us
        </Link>
        <ShellMenu />
      </header>
    </div>
  );
}
