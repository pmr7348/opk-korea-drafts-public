"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import MenuDrawer from "./MenuDrawer";

export default function Header({ overlay = false }: { overlay?: boolean }) {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => setOpen(false), [path]);

  // 헤더 바로 밑이 검은 화면이면 헤더를 투명하게 겹친다
  useEffect(() => {
    if (overlay) return;
    const DARK = ".ds, .sec-dark, .closing, .mhero, .sf, .dt-dark, .ms .stage.dark, .ms .outro, .wdh, .wd-cta, .wdt, .wdo, .bw, .bw-world"; // .bw: 브랜드 3D 위 — 쇼룸 첫 화면처럼 투명 헤더
    let raf = 0;
    const check = () => {
      raf = 0;
      const h = ref.current?.offsetHeight ?? 72;
      const els = document.elementsFromPoint(window.innerWidth / 2, h / 2);
      // 헤더 자신, 페이지 전환 띠, 메뉴, 떠 있는 버튼은 건너뛰고 그 밑의 실제 화면을 본다
      const under = els.find((el) => !ref.current?.contains(el) && !el.closest(".pt, .fm, .fab, .czp-fixed, .czp, .db-cursor"));
      setDark(!!under?.closest(DARK));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    // 무빙 시스템 3D는 스크롤이 멈춘 뒤에도 따라 움직이다 어두워진다 — 장면이 dark로 바뀌는 순간 다시 본다
    const mo = new MutationObserver(on);
    document.querySelectorAll(".ms .stage").forEach((el) => mo.observe(el, { attributes: true, attributeFilter: ["class"] }));
    check();
    const t = window.setTimeout(check, 300);
    const t2 = window.setTimeout(check, 1200); // 전환 띠가 걷힌 뒤 한 번 더
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(t2);
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [path, overlay]);

  const isOn = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <>
      {/* 브랜드(3D) 페이지: 헤더를 mix-blend-mode: difference로 — 밝은 배경에선 어둡게, 어두운 배경에선 밝게 저절로 바뀐다 */}
      <header ref={ref} className={`sh${overlay ? " sh-overlay" : ""}${dark ? " sh-dark" : ""}${path === "/brand" ? " sh-blend" : ""}`}>
        <div className="wrap sh-in">
          <Link href="/" className="sh-logo" aria-label="OPK 홈">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="lg-d" src={overlay ? "/media/opk-logo-white.svg?v=g" : "/media/opk-logo-dark.png"} alt="OPK" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="lg-w" src="/media/opk-logo-white.svg?v=g" alt="" aria-hidden="true" />
          </Link>
          <nav className="sh-nav" aria-label="주 메뉴">
            {nav.map((g) => (
              <div className="sh-item" key={g.href}>
                <Link href={g.href} className={isOn(g.href) ? "on" : ""}>
                  {g.label}
                </Link>
                <div className="sh-drop">
                  {g.children.map((c) => (
                    <Link key={c.href + c.label} href={c.href}>
                      {c.label}
                      {c.desc && <small>{c.desc}</small>}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
          <div className="sh-right">
            <Link href="/enterprise" className="sh-ent">
              엔터프라이즈
            </Link>
            <Link href="/showroom/consult" className={`btn sh-cta ${overlay ? "btn-white" : "btn-dark"}`}>
              상담 신청
            </Link>
            <button className="sh-burger" onClick={() => setOpen(true)} aria-label="메뉴 열기" aria-expanded={open}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MenuDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
