"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { enterpriseNav, nav } from "@/content/site";
import TrackClock from "@/components/track/TrackClock";
import { LANG, LANG_LIST, withLang } from "@/lib/lang";

/**
 * 사이트 헤더 — 흰 바탕, 왼쪽 로고, 오른쪽 작은 메뉴 + 상담 · 전체 메뉴.
 * 메뉴에 올리면 아래로 하위 메뉴가 한 줄로 펼쳐지고 (올린 메뉴 글자 왼쪽 끝에 맞춰 — 마우스를 멀리 옮기지 않게), 전체 메뉴는 화면을 덮는 흰 판에 묶음별로.
 */
const GROUPS = [...nav, { label: "엔터프라이즈", href: "/enterprise", children: enterpriseNav }];
/** 메뉴 묶음의 영문 라벨 — 홈 Chapter 라벨처럼 「o」 + 번호 + 영문 */
const EN: Record<string, string> = { "/doors": "DOORS", "/brand": "BRAND", "/showroom": "SHOWROOM", "/enterprise": "ENTERPRISE" };
const pad = (n: number) => String(n).padStart(2, "0");

/** 언어 바꾸기 KO · EN · 中文 — 같은 페이지의 다른 언어 주소로. 언어마다 root 레이아웃이 달라 보통 <a>(새로 불러옴).
 *  path 는 언어 복사본에서도 앞 /en · /zh 를 뗀 주소(i18n/nav) */
function LangSwitch({ path, className }: { path: string; className: string }) {
  return (
    <nav className={className} aria-label="Language">
      {LANG_LIST.map((l) => (
        <a key={l.lang} href={withLang(path, l.lang)} hrefLang={l.html} lang={l.html} aria-current={l.lang === LANG ? "true" : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}

export default function MainHeader() {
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
  const curI = GROUPS.findIndex((g) => g.href === hover);
  const cur = curI >= 0 ? GROUPS[curI] : undefined;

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
      <header className={`ch${scrolled ? " scrolled" : ""}${cur ? " dropping" : ""}${path === "/" ? " ch-home" : ""}`} onMouseLeave={() => setHover(null)}>
        <div className="ch-in">
          <Link href="/" className="ch-logo" aria-label="OPK 홈">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/opk-logo-white.svg?v=g" alt="OPK" />
            {/* 밝은 바탕용(홈) — 홈 CSS 가 --logo-inv 로 둘을 겹쳐 바꿈 */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ch-logo-ink" src="/media/opk-logo-ink.svg?v=g" alt="" aria-hidden="true" />
          </Link>
          <TrackClock className="ch-clock" />
          <nav ref={navRef} className="ch-nav" aria-label="주 메뉴">
            {GROUPS.map((g) => (
              <Link key={g.href} href={g.href} className={isOn(g.href) ? "on" : ""} onMouseEnter={() => setHover(g.href)} onFocus={() => setHover(g.href)}>
                {g.label}
              </Link>
            ))}
          </nav>
          <div className="ch-right">
            <LangSwitch path={path} className="lang-sw ch-lang" />
            <Link href="/showroom/consult" className="ch-cta">
              <i aria-hidden="true" />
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
            <div className="ch-drop-in" key={cur.href}>
              <p className="ch-drop-k tkk">
                <i className="o-ring" aria-hidden="true" /> <b>{pad(curI + 1)}</b> {EN[cur.href]} <span>— {cur.children.length}개</span>
              </p>
              <ul ref={listRef} style={{ marginLeft: dx }}>
                {cur.children.map((c, i) => (
                  <li key={c.href + c.label} style={{ "--i": i } as React.CSSProperties}>
                    <Link href={c.href} className={path === c.href ? "on" : ""}>
                      <i>{pad(i + 1)}</i>
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </header>

      <div className={`cm${open ? " open" : ""}`} data-lenis-prevent role="dialog" aria-modal="true" aria-label="전체 메뉴" hidden={!open}>
        <div className="cm-top">
          <Link href="/" className="ch-logo" aria-label="OPK 홈">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/opk-logo-white.svg?v=g" alt="OPK" />
          </Link>
          <p className="cm-k tkk">
            <b>●</b> MENU — {pad(GROUPS.length)} SECTIONS
          </p>
          <button className="cm-close" onClick={() => setOpen(false)} aria-label="메뉴 닫기">
            <span>닫기</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <div className="cm-grid">
          {GROUPS.map((g, gi) => (
            <div key={g.href} className="cm-col" style={{ "--i": gi } as React.CSSProperties}>
              <p className="cm-n tkk">
                <i className="o-ring" aria-hidden="true" /> <b>{pad(gi + 1)}</b> {EN[g.href]}
              </p>
              <Link href={g.href} className={`cm-g${isOn(g.href) ? " on" : ""}`}>
                {g.label}
              </Link>
              <ul>
                {g.children.map((c, i) => (
                  <li key={c.href + c.label}>
                    <Link href={c.href} className={path === c.href ? "on" : ""}>
                      <i>{pad(i + 1)}</i>
                      <span>{c.label}</span>
                      <em aria-hidden="true">→</em>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="cm-bot">
          <Link href="/showroom/consult" className="cm-cta">
            쇼룸 방문 · 상담 신청 <span aria-hidden="true">↗</span>
          </Link>
          <LangSwitch path={path} className="lang-sw cm-lang" />
          <TrackClock className="cm-clock" />
        </div>
      </div>
    </>
  );
}
