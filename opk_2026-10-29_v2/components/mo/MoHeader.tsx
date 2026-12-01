"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LANG, LANG_LIST, withLang } from "@/lib/lang";
import { SECTIONS, sectionOf } from "@/components/m/sections";
import MoMega, { type MegaKey } from "./MoMega";
import EntHeader from "./EntHeader";
import { contact } from "@/content/site";
import { RING_D } from "./rings";

/** 작은 고리 — 로고 「o」(점 대신) */
function Ring() {
  return (
    <svg className="moh-ring" viewBox="-1.2 -1.2 2.4 2.4" aria-hidden="true">
      <path d={RING_D} />
    </svg>
  );
}

/**
 * 10-29 v2 홈 헤더 (motoya 결) — 가운데 로고, 오른쪽 「Menu」 + 검은 원.
 * 홈에서만 쓴다: html.mo-on 이 붙으면 레이아웃의 LHeader · LFooter · 낟알은 home-mo.css 에서 숨김.
 * 검은 구간([data-tone="dark"]) 위에선 흰 로고 · 흰 글자.
 */
export default function MoHeader() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false); // 조금이라도 내렸는지 — 서브 페이지는 이때 흰 바탕(본문이 밑으로 비쳐 겹치지 않게)
  const [pastHero, setPastHero] = useState(false); // 홈: 첫 화면을 지났는지 — 첫 화면만 투명, 그 아래는 서브와 같은 흰 바탕 (11/05 PM)
  const [sub, setSub] = useState<string | null>(null); // 펼친 하위 메뉴
  // PC 메가 메뉴 (11/05 PM) — 1101px 이상 · 마우스 기기에서만 보임(CSS). 마우스가 잠깐 스쳐도 바로 닫히지 않게 짧게 기다림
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

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("mo-on");
    return () => html.classList.remove("mo-on");
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    if (!open) setSub(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      setScrolled(window.scrollY > 10);
      setPastHero(window.scrollY > window.innerHeight * 0.85);
      const y = 60;
      setDark(
        Array.from(document.querySelectorAll<HTMLElement>('[data-tone="dark"]')).some((s) => {
          const r = s.getBoundingClientRect();
          return r.top <= y && r.bottom >= y;
        }),
      );
    };
    const on = () => !raf && (raf = requestAnimationFrame(check));
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    window.addEventListener("transitionend", on); // 스크롤 없이 들어오는 검은 바(문 도면 구간 레터박스)도 따라 바뀌게
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      window.removeEventListener("transitionend", on);
    };
  }, []);

  const light = dark && !open && !mega;
  const path = usePathname() ?? "/"; // 언어 복사본에선 앞 /en · /zh 를 뗀 주소
  const cur = sectionOf(path)?.key;
  useEffect(() => setMega(null), [path]);
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mega]);
  // 언어 바꾸기 (10-29 PM 언어팩) — 같은 페이지의 다른 언어 주소로. 언어마다 root 레이아웃이 달라 보통 <a>(새로 불러옴)
  const langs = (cls: string) => (
    <nav className={cls} aria-label="Language">
      {LANG_LIST.map((l) => (
        <a key={l.lang} href={withLang(path, l.lang)} hrefLang={l.html} lang={l.html} aria-current={l.lang === LANG ? "true" : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  );
  // 엔터프라이즈(B2B)는 사업자 전용 헤더로 (11/05 PM) — 훅은 위에서 모두 부른 뒤라 여기서 갈라도 된다
  if (path === "/enterprise" || path.startsWith("/enterprise/")) return <EntHeader />;
  return (
    <>
      <header
        className={`moh${light ? " dark" : ""}${open ? " open" : ""}${mega ? " mega" : ""}${!light && !open && (mega || (path === "/" ? pastHero : scrolled)) ? " solid" : ""}`}
        onMouseLeave={leaveMega}
        onMouseEnter={() => clearTimeout(leaveT.current)}
      >
        <Link href="/" className="moh-logo" aria-label="OPK 코리아 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={light ? "/media/opk-logo-white.png" : "/media/opk-logo-dark.png"} alt="OPK" />
        </Link>
        {langs("moh-lang")}
        {/* PC 메가 메뉴 — 도어 · 브랜드 · 쇼룸에 올리면 아래로 패널. 오른쪽은 언어 · 엔터프라이즈 · 상담 신청 */}
        <nav className="moh-nav" aria-label="주 메뉴">
          {SECTIONS.filter((x) => x.key !== "enterprise").map((x) => (
            <Link
              key={x.key}
              href={x.href}
              className={cur === x.key ? "cur" : undefined}
              aria-expanded={mega === x.key}
              aria-controls="moh-mega"
              onMouseEnter={() => openMega(x.key as MegaKey)}
              onFocus={() => openMega(x.key as MegaKey)}
              onClick={() => setMega(null)}
            >
              {x.label}
            </Link>
          ))}
        </nav>
        <div className="moh-act">
          {langs("moh-lang moh-lang-d")}
          <Link href="/enterprise" className={`moh-ent${cur === "enterprise" ? " cur" : ""}`}>
            엔터프라이즈
          </Link>
          <Link href="/showroom/consult" className="moh-cta">
            상담 신청
          </Link>
        </div>
        <div id="moh-mega" className={`moh-mega${mega ? " on" : ""}`} hidden={!mega} onMouseEnter={() => clearTimeout(leaveT.current)}>
          {mega && <MoMega key={mega} k={mega} close={() => setMega(null)} />}
        </div>
        <button className="moh-menu" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="moh-panel">
          <span className="moh-menu-t">{open ? "Close" : "Menu"}</span>
          <span className="moh-menu-c" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      </header>

      {/* 메뉴 (10-29 PM, urban-home 결) — 왼쪽 사진 + 흰 로고 | 오른쪽 짙은 초록 줄 목록(작은 고리 · + 로 하위 펼침) */}
      <div id="moh-panel" className="moh-panel" hidden={!open}>
        <div className="moh-ph" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/generated/gallery-wide.webp" alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-logo-white.png" alt="" className="moh-ph-logo" />
        </div>
        <div className="moh-side">
          <p className="moh-cap">사이트 맵</p>
          <ul className="moh-rows">
            <li style={{ ["--i" as string]: 0 }}>
              <div className="moh-row">
                <Link href="/" onClick={() => setOpen(false)}>
                  <Ring />홈
                </Link>
              </div>
            </li>
            {SECTIONS.map((sec, i) => (
              <li key={sec.key} style={{ ["--i" as string]: i + 1 }} className={sub === sec.key ? "on" : ""}>
                {/* 하위 메뉴가 있으면 줄 전체가 FAQ 처럼 펼침 버튼 (묶음 첫 페이지는 하위 목록 안에 있음) */}
                <div className="moh-row">
                  {sec.children.length > 0 ? (
                    <button type="button" className="moh-tog" aria-expanded={sub === sec.key} onClick={() => setSub((v) => (v === sec.key ? null : sec.key))}>
                      <Ring />
                      {sec.label}
                      <i className="moh-plus" aria-hidden="true" />
                    </button>
                  ) : (
                    <Link href={sec.href} onClick={() => setOpen(false)}>
                      <Ring />
                      {sec.label}
                    </Link>
                  )}
                </div>
                <ul className="moh-kids">
                  {sec.children.map((c) => (
                    <li key={c.href + c.label}>
                      <Link href={c.href} onClick={() => setOpen(false)}>
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li style={{ ["--i" as string]: SECTIONS.length + 1 }}>
              <div className="moh-row">
                <Link href="/showroom/consult" onClick={() => setOpen(false)}>
                  <Ring />
                  상담 신청
                </Link>
              </div>
            </li>
          </ul>
          <p className="moh-links">
            <Link href="/privacy" onClick={() => setOpen(false)}>
              개인정보처리방침
            </Link>
            <span>상담 {contact.hours}</span>
          </p>
          {langs("moh-lang moh-lang-p")}
          <p className="moh-copy">© OPK Korea. All rights reserved.</p>
        </div>
      </div>
    </>
  );
}
