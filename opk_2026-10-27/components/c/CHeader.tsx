"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { entMenu, enterpriseNav, nav } from "@/content/site";
import CMega, { MEGA_KEYS, type MegaKey } from "./CMega";

/**
 * 헤더 (11/06 PM — 10-29 v2 GNB 구조를 이 사이트 결로) — 흰 바탕 · 왼쪽 로고 · 가운데 도어 · 브랜드 · 쇼룸 · 오른쪽 엔터프라이즈 · 상담 신청 · 전체 메뉴.
 * PC(마우스)에서 가운데 메뉴에 올리면 아래로 메가 메뉴 패널(CMega)이 펼쳐진다. 밑줄 · 나눔선 · 버튼은 사이트 공통 연필 선.
 * /enterprise 아래에서는 사업자용 GNB — 로고 + Enterprise · 가운데 entMenu · 오른쪽 소비자 사이트로 · 파트너 문의.
 * 전체 메뉴(햄버거)는 화면을 덮는 흰 판에 묶음별로 — 모바일에서는 이것이 유일한 메뉴.
 */
const GROUPS = [...nav, { label: "엔터프라이즈", href: "/enterprise", children: enterpriseNav }];

export default function CHeader() {
  const path = usePathname() ?? "/";
  const ent = path === "/enterprise" || path.startsWith("/enterprise/");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState("");

  // 메가 메뉴 — 마우스가 메뉴와 패널 사이를 잠깐 스쳐도 바로 닫히지 않게 짧게 기다림
  const [mega, setMega] = useState<MegaKey | null>(null);
  const leaveT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openMega = (k: MegaKey) => {
    clearTimeout(leaveT.current);
    setMega(k);
  };
  const leaveMega = () => {
    clearTimeout(leaveT.current);
    leaveT.current = setTimeout(() => setMega(null), 180);
  };
  const stay = () => clearTimeout(leaveT.current);

  useEffect(() => {
    setOpen(false);
    setMega(null);
  }, [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const on = () => setHash(location.hash);
    on();
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setMega(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isOn = (href: string) => path === href || path.startsWith(href + "/");
  // 엔터프라이즈 메뉴 — # 이 붙은 항목은 그 섹션에 있을 때만 켠다
  const entOn = (href: string) => {
    const [p, h] = href.split("#");
    return h ? path === p && hash === `#${h}` : isOn(p);
  };

  const burger = (
    <button className="ch-burger" onClick={() => setOpen(true)} aria-label="전체 메뉴 열기" aria-expanded={open}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M3 6h18M3 12h18M3 18h18" />
      </svg>
    </button>
  );

  return (
    <>
      {ent ? (
        <header className={`ch ch-ent${scrolled ? " scrolled" : ""}`}>
          <div className="ch-in">
            <Link href="/enterprise" className="ch-logo" aria-label="OPK 엔터프라이즈 홈">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/opk-logo-dark.png" alt="OPK" />
              <span className="ch-logo-tag">Enterprise</span>
            </Link>
            <nav className="ch-nav" aria-label="엔터프라이즈 메뉴">
              {entMenu.map((m) => (
                <Link key={m.href} href={m.href} className={entOn(m.href) ? "on" : undefined} aria-current={entOn(m.href) ? "page" : undefined} onClick={() => setHash(m.href.includes("#") ? `#${m.href.split("#")[1]}` : "")}>
                  {m.label}
                </Link>
              ))}
            </nav>
            <div className="ch-right">
              <Link href="/" className="ch-back">
                소비자 사이트로
              </Link>
              <Link href="/enterprise/contact" className="ch-cta">
                파트너 문의
              </Link>
              {burger}
            </div>
          </div>
        </header>
      ) : (
        <header className={`ch${scrolled ? " scrolled" : ""}${mega ? " mega" : ""}`} onMouseLeave={leaveMega} onMouseEnter={stay}>
          <div className="ch-in">
            <Link href="/" className="ch-logo" aria-label="OPK 홈">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/opk-logo-dark.png" alt="OPK" />
            </Link>
            <nav className="ch-nav" aria-label="주 메뉴">
              {nav.map((g) => {
                const k = g.href as MegaKey;
                const has = MEGA_KEYS.includes(k);
                return (
                  <Link
                    key={g.href}
                    href={g.href}
                    className={`${isOn(g.href) ? "on" : ""}${mega === k ? " open" : ""}`}
                    aria-expanded={has ? mega === k : undefined}
                    aria-controls={has ? "ch-mega" : undefined}
                    onMouseEnter={() => has && openMega(k)}
                    onFocus={() => has && openMega(k)}
                    onClick={() => setMega(null)}
                  >
                    {g.label}
                  </Link>
                );
              })}
            </nav>
            <div className="ch-right" onMouseEnter={leaveMega}>
              <Link href="/enterprise" className="ch-entbtn">
                엔터프라이즈
              </Link>
              <Link href="/showroom/consult" className="ch-cta">
                상담 신청
              </Link>
              {burger}
            </div>
          </div>
          <div id="ch-mega" className={`ch-mega${mega ? " on" : ""}`} hidden={!mega} onMouseEnter={stay}>
            {mega && <CMega key={mega} k={mega} close={() => setMega(null)} />}
          </div>
        </header>
      )}
      {/* 메가 메뉴가 열리면 본문을 살짝 가린다 — 누르면 닫힘 */}
      <div className={`ch-scrim${mega ? " on" : ""}`} aria-hidden="true" onMouseEnter={leaveMega} onClick={() => setMega(null)} />

      <div className={`cm${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="전체 메뉴" hidden={!open}>
        <div className="cm-top">
          <Link href="/" className="ch-logo" aria-label="OPK 홈">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/opk-logo-dark.png" alt="OPK" />
          </Link>
          <button className="cm-close" onClick={() => setOpen(false)} aria-label="메뉴 닫기">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <div className="cm-grid">
          {GROUPS.map((g) => (
            <div key={g.href}>
              <Link href={g.href} className="cm-g">
                {g.label}
              </Link>
              <ul>
                {g.children.map((c) => (
                  <li key={c.href + c.label}>
                    <Link href={c.href}>{c.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link href="/showroom/consult" className="cm-cta">
          쇼룸 방문 · 상담 신청 <span aria-hidden="true">→</span>
        </Link>
      </div>
    </>
  );
}
