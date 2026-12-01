"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { locales, nav, site, type Locale } from "@/lib/site";
import t from "@/messages/ko";

const langName: Record<Locale, string> = { ko: "한국어", en: "English", zh: "中文" };

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<Locale | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || pending ? "hidden" : "";
  }, [open, pending]);

  // 번역 전 페이지: "준비 중" 안내 후 한국어로 돌아감 (PRD 기능 10)
  const pickLang = (code: Locale) => {
    if (code !== "ko") setPending(code);
  };

  return (
    <>
      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <a href="/" className="header-logo">
            <Logo />
          </a>

          <nav className="header-nav" aria-label="주 메뉴">
            {nav.map((n) => (
              <a key={n.key} href={n.href}>
                {t.nav[n.key]}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="lang" role="group" aria-label="언어 선택">
              {locales.map((l) => (
                <button
                  key={l.code}
                  className={l.code === "ko" ? "is-active" : ""}
                  aria-pressed={l.code === "ko"}
                  onClick={() => pickLang(l.code)}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <a href={site.phoneHref} className="header-phone">
              <PhoneIcon />
              <span>
                <small>{t.header.phoneLabel}</small>
                {site.phone}
              </span>
            </a>
            <a href="/contact" className="btn btn-primary btn-sm">
              {t.header.quote}
            </a>
            <button className="menu-btn" aria-label={t.header.menu} aria-expanded={open} onClick={() => setOpen(true)}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label={t.header.menu}>
          <div className="container drawer-top">
            <Logo />
            <button className="drawer-close" onClick={() => setOpen(false)}>
              {t.header.close}
            </button>
          </div>
          <nav className="container drawer-nav">
            {nav.map((n) => (
              <a key={n.key} href={n.href} onClick={() => setOpen(false)}>
                {t.nav[n.key]}
              </a>
            ))}
          </nav>
          <div className="container drawer-foot">
            <a href={site.phoneHref} className="drawer-phone">
              <small>{t.header.phoneLabel}</small>
              {site.phone}
            </a>
            <div className="lang">
              {locales.map((l) => (
                <button key={l.code} className={l.code === "ko" ? "is-active" : ""} onClick={() => pickLang(l.code)}>
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {pending && (
        <div className="modal-backdrop" onClick={() => setPending(null)}>
          <div className="modal" role="alertdialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow">{langName[pending]}</p>
            <h2>{t.header.langPending.title}</h2>
            <p>{t.header.langPending.body.replace("{lang}", langName[pending])}</p>
            <button className="btn btn-primary" onClick={() => setPending(null)} autoFocus>
              {t.header.langPending.back}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
        fill="currentColor"
      />
    </svg>
  );
}
