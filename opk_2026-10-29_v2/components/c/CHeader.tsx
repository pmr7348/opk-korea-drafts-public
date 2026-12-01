"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { enterpriseNav, nav } from "@/content/site";

/**
 * 새 헤더 (천만문화재단 chunman.or.kr 참고) — 흰 바탕, 왼쪽 로고, 오른쪽 작은 메뉴 + 상담 · 전체 메뉴.
 * 메뉴에 올리면 아래로 하위 메뉴가 한 줄로 펼쳐지고 (올린 메뉴 글자 왼쪽 끝에 맞춰 — 마우스를 멀리 옮기지 않게), 전체 메뉴는 화면을 덮는 흰 판에 묶음별로.
 */
const GROUPS = [...nav, { label: "엔터프라이즈", href: "/enterprise", children: enterpriseNav }];

export default function CHeader() {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    setOpen(false);
    setHover(null);
  }, [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isOn = (href: string) => path === href || path.startsWith(href + "/");
  const cur = GROUPS.find((g) => g.href === hover);

  // 하위 메뉴 줄을 올린 메뉴 글자의 왼쪽 끝에 맞춰 왼쪽 정렬 — 오른쪽 끝을 넘으면 넘는 만큼 왼쪽으로
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [dx, setDx] = useState(0);
  useLayoutEffect(() => {
    const a = hover ? navRef.current?.querySelector<HTMLElement>(`a[href="${hover}"]`) : null;
    const ul = listRef.current;
    const box = ul?.parentElement;
    if (!a || !ul || !box) return;
    // margin-left는 안쪽 여백(padding-left) 다음부터 재므로, 상자 왼쪽 끝이 아니라 글이 시작하는 자리 기준으로 계산
    const cs = getComputedStyle(box);
    const left = box.getBoundingClientRect().left + (parseFloat(cs.paddingLeft) || 0);
    const max = box.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) - ul.scrollWidth;
    setDx(Math.max(0, Math.min(a.getBoundingClientRect().left - left, max)));
  }, [hover]);

  return (
    <>
      <header className={`ch${scrolled ? " scrolled" : ""}${cur ? " dropping" : ""}`} onMouseLeave={() => setHover(null)}>
        <div className="ch-in">
          <Link href="/" className="ch-logo" aria-label="OPK 홈">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/opk-logo-dark.png" alt="OPK" />
          </Link>
          <nav ref={navRef} className="ch-nav" aria-label="주 메뉴">
            {GROUPS.map((g) => (
              <Link key={g.href} href={g.href} className={isOn(g.href) ? "on" : ""} onMouseEnter={() => setHover(g.href)} onFocus={() => setHover(g.href)}>
                {g.label}
              </Link>
            ))}
          </nav>
          <div className="ch-right">
            <Link href="/showroom/consult" className="ch-cta">
              상담 신청
            </Link>
            <button className="ch-burger" onClick={() => setOpen(true)} aria-label="전체 메뉴 열기" aria-expanded={open}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
        <div className="ch-drop" aria-hidden={!cur}>
          {cur && (
            <div className="ch-drop-in">
              <ul ref={listRef} style={{ marginLeft: dx }}>
                {cur.children.map((c) => (
                  <li key={c.href + c.label}>
                    <Link href={c.href}>{c.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </header>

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
