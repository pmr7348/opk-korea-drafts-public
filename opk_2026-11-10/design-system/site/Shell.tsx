"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { ALL, TABS, hrefOf, tabOf } from "./nav";

/** 문서 틀 — 위 탭 / 왼쪽 메뉴 / 본문 / 오른쪽 「이 페이지」(SEED / Montage 문서 결). 폰은 탭 가로 밀기 + 메뉴 전체 화면 */
export default function Shell({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "/ds";
  const slug = path.replace(/^\/ds\/?/, "").replace(/\/$/, "");
  const tab = TABS.find((t) => t.key === tabOf(slug)) ?? TABS[0];
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);
  const idx = ALL.findIndex((i) => i.slug === slug);
  const prev = idx > 0 ? ALL[idx - 1] : null;
  const next = idx >= 0 && idx < ALL.length - 1 ? ALL[idx + 1] : null;

  return (
    <div className="dsx">
      <a className="dsx-skip" href="#dsx-main">본문 바로가기</a>
      <header className="dsx-top">
        <div className="dsx-top-in">
          <Link href="/ds" className="dsx-logo" aria-label="OPK 디자인 시스템 처음">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/opk-logo-dark.png" alt="OPK" />
            <span>Design System</span>
          </Link>
          <nav className="dsx-tabs" aria-label="문서 갈래">
            {TABS.map((t) => (
              <Link key={t.key} href={t.href} className={t.key === tab.key ? "on" : undefined} aria-current={t.key === tab.key ? "true" : undefined}>
                {t.title}
              </Link>
            ))}
          </nav>
          <div className="dsx-top-r">
            <span className="dsx-ver">SEED v3.4 기반</span>
            <Link href="/" className="dsx-site">
              사이트 <span aria-hidden="true">↗</span>
            </Link>
            <button type="button" className="dsx-menu-btn" aria-expanded={open} aria-controls="dsx-side" onClick={() => setOpen((v) => !v)}>
              {open ? "닫기" : "메뉴"}
            </button>
          </div>
        </div>
      </header>

      <div className="dsx-body">
        <aside id="dsx-side" className={`dsx-side${open ? " open" : ""}`} aria-label="문서 메뉴">
          {(open ? TABS : [tab]).map((t) => (
            <div key={t.key} className="dsx-side-tab">
              {open && <p className="dsx-side-tabname">{t.title}</p>}
              {t.overview !== undefined && (
                <Link href={hrefOf(t.overview)} className={`dsx-side-ov${slug === t.overview ? " on" : ""}`} aria-current={slug === t.overview ? "page" : undefined}>
                  개요<span aria-hidden="true">→</span>
                </Link>
              )}
              {t.groups.map((g) => (
                <div key={g.title} className="dsx-side-g">
                  {(t.groups.length > 1 || !open) && <p className="dsx-side-h">{g.title}</p>}
                  <ul>
                    {g.items.map((i) => (
                      <li key={i.slug}>
                        <Link href={hrefOf(i.slug)} className={i.slug === slug ? "on" : undefined} aria-current={i.slug === slug ? "page" : undefined}>
                          <span>{i.title}</span>
                          {i.badge && <em className={`dsx-src dsx-src-${i.badge.toLowerCase()}`}>{i.badge}</em>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </aside>

        <main id="dsx-main" className="dsx-main">
          <article className="dsx-doc">{children}</article>
          {(prev || next) && (
            <nav className="dsx-pn" aria-label="이전 / 다음 문서">
              {prev ? (
                <Link href={hrefOf(prev.slug)} className="dsx-pn-a">
                  <small>← 이전</small>
                  <b>{prev.title}</b>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={hrefOf(next.slug)} className="dsx-pn-a r">
                  <small>다음 →</small>
                  <b>{next.title}</b>
                </Link>
              )}
            </nav>
          )}
          <footer className="dsx-foot">
            {/* 11-26 브랜드 서명 — 로고의 「o」(열쇠 구멍) + 태그라인 */}
            <div className="dsx-foot-sign">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/opk-o.svg" alt="" aria-hidden="true" />
              <span>
                <b>OPK Design System</b>
                <small>Sliding Door &amp; Window System Expert</small>
              </span>
            </div>
            <p>draft-a-2 / 당근 SEED v3.4.0 위에 OPK 토큰과 커스텀 부품을 얹었어요. 소스: <code>design-system/</code> / 마지막 갱신 2026-11-26</p>
          </footer>
        </main>

        <Toc path={path} />
      </div>
    </div>
  );
}

/** 오른쪽 「이 페이지」 — 본문 h2 를 모아 지금 보는 곳 표시 */
function Toc({ path }: { path: string }) {
  const [items, setItems] = useState<{ id: string; t: string }[]>([]);
  const [cur, setCur] = useState("");
  useEffect(() => {
    const hs = [...document.querySelectorAll<HTMLHeadingElement>(".dsx-doc h2.dsx-h2[id]") /* 11-26: 미리보기 안 부품 제목(시트 h2 등)은 빼고 문서 제목만 */];
    setItems(hs.map((h) => ({ id: h.id, t: h.dataset.toc ?? [...h.childNodes].filter((n) => !(n instanceof HTMLButtonElement)).map((n) => n.textContent).join("").trim() })));
    // 11-26: 화면에 걸친 제목만 보던 방식은 한 번에 맨 위로 올라가면 마지막 값이 남음 → 스크롤 위치로 — 기준선(머리 아래 120)을 지난 마지막 제목, 없으면 첫 제목
    let raf = 0;
    const pick = () => {
      raf = 0;
      let id = hs[0]?.id ?? "";
      for (const h of hs) if (h.getBoundingClientRect().top <= 120) id = h.id;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 && hs.length) id = hs[hs.length - 1].id;
      setCur(id);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [path]);
  if (items.length < 2) return <div className="dsx-toc" />;
  return (
    <nav className="dsx-toc" aria-label="이 페이지">
      <p>이 페이지</p>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className={cur === i.id ? "on" : undefined}>
              {i.t}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
