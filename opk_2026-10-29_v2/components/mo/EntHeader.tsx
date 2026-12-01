"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LANG, LANG_LIST, withLang } from "@/lib/lang";
import { entMenu } from "@/content/site";

/**
 * 엔터프라이즈(B2B) 전용 헤더 (11/05 PM 레퍼런스) — /enterprise 아래에서 MoHeader 대신 쓴다.
 * 왼쪽 로고 + Enterprise · 가운데 파트너 · 시스템 & 하드웨어 · 자료실 · OPK 마스터 · 오른쪽 언어 · 소비자 사이트로 · 파트너 문의.
 * 늘 흰 바탕 한 줄(업무용으로 차분하게). 1100px 이하는 Menu 버튼 → 아래로 펼치는 목록.
 */
export default function EntHeader() {
  const path = usePathname() ?? "/enterprise";
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");

  useEffect(() => {
    const on = () => setHash(location.hash);
    on();
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  useEffect(() => setOpen(false), [path, hash]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cur = (href: string) => {
    const [p, h] = href.split("#");
    return h ? path === p && hash === `#${h}` : path === p;
  };
  const langs = (
    <nav className="enth-lang" aria-label="Language">
      {LANG_LIST.map((l) => (
        <a key={l.lang} href={withLang(path, l.lang)} hrefLang={l.html} lang={l.html} aria-current={l.lang === LANG ? "true" : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  );

  return (
    <header className={`enth${open ? " open" : ""}`}>
      <div className="enth-bar">
        <Link href="/enterprise" className="enth-logo" aria-label="OPK 엔터프라이즈 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-logo-dark.png" alt="OPK" />
          <span>Enterprise</span>
        </Link>
        <nav className="enth-nav" aria-label="엔터프라이즈 메뉴">
          {entMenu.map((m) => (
            <Link key={m.href} href={m.href} className={cur(m.href) ? "cur" : undefined} onClick={() => setHash(m.href.includes("#") ? `#${m.href.split("#")[1]}` : "")}>
              {m.label}
            </Link>
          ))}
        </nav>
        <div className="enth-act">
          {langs}
          <Link href="/" className="enth-back">
            소비자 사이트로
          </Link>
          <Link href="/enterprise/contact" className={`enth-cta${path === "/enterprise/contact" ? " cur" : ""}`}>
            파트너 문의
          </Link>
          <button type="button" className="enth-menu" aria-expanded={open} aria-controls="enth-panel" onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : "Menu"}
            <i aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id="enth-panel" className="enth-panel" hidden={!open}>
        <ul>
          {entMenu.map((m) => (
            <li key={m.href}>
              <Link href={m.href} onClick={() => setOpen(false)}>
                {m.label}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="enth-panel-act">
          <Link href="/enterprise/contact" className="enth-cta" onClick={() => setOpen(false)}>
            파트너 문의
          </Link>
          <Link href="/" className="enth-back" onClick={() => setOpen(false)}>
            소비자 사이트로 →
          </Link>
          {langs}
        </div>
      </div>
    </header>
  );
}
