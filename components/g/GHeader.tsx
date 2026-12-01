"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SECTIONS, sectionOf } from "@/components/m/sections";

/** 11-24: 펼침 메뉴 배경 띠 높이 = 가장 긴 열의 줄 수(도어는 PC 2단) — 엔터프라이즈 6줄이 띠 밖으로 넘던 것 */
import { DOOR_ALL, DOOR_CARD, DOOR_HELP, DOOR_VIEWS } from "@/components/g/doorsMenu";

/**
 * v3 틀 (2026-10-28, nice.co.kr 참고) — 화면 전체에 깔린 4칸 격자(양옆 여백 + 4칸, 세로 1px 선) 위에 모든 걸 맞춘다.
 * 헤더: 왼쪽 여백 칸에 로고, 4칸에 묶음 4개(도어 · 브랜드 · 쇼룸 · 엔터프라이즈)가 한 칸씩, 오른쪽 여백 칸은 초록 「상담 신청」.
 * 메뉴에 올리면 같은 칸 아래로 하위 메뉴가 펼쳐진다. 내리면 숨고 올리면 나온다. 왼쪽 아래 네모 ↓/↑ 버튼(격자선 위).
 * 900px 이하: 로고 | 메뉴 버튼, 메뉴는 화면을 덮는 목록.
 */
export default function GHeader() {
  const path = usePathname() ?? "/";
  const cur = sectionOf(path);
  const [drop, setDrop] = useState(false);
  // 11-23: 「도어」에 올리면 기획 구성의 메가 메뉴(문 전체 · 공간 · 여는 방식 · 느낌 · 고르기 도움)
  const [hov, setHov] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);
  const [down, setDown] = useState(true);

  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [path]);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setDown(y < window.innerHeight * 0.5);
      if (Math.abs(y - last) < 6) return;
      setHide(y > last && y > 160);
      if (y > last) setDrop(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setDrop(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // 11-25 GNB 일관성: 펼침 띠 높이를 가장 긴 칸에 맞춤(갈래를 옮겨도 높이 하나, 잘리지 않게)
  const head = useRef<HTMLElement>(null);
  useEffect(() => {
    const h = head.current;
    if (!h) return;
    const fit = () => {
      const tall = Math.max(0, ...[...h.querySelectorAll<HTMLElement>(".gh-sub")].map((u) => u.scrollHeight));
      h.style.setProperty("--drop-h", `${tall}px`);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const jump = () => window.scrollTo({ top: down ? window.innerHeight : 0, behavior: "smooth" });

  return (
    <>
      <header
        className={`gh${hide && !open ? " hide" : ""}${drop ? " drop" : ""}${open ? " open" : ""}`}
        onMouseLeave={() => (setDrop(false), setHov(null))}
        ref={head}
      >
        <Link href="/" className="gh-logo" aria-label="OPK 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-logo-dark.png" alt="OPK" />
        </Link>
        <div className="gh-util">
          <span>OPK Korea / Since 1996</span>
          <span>파주 직영 쇼룸 오픈 준비 중</span>
        </div>
        <nav className="gh-nav" aria-label="주 메뉴" onMouseEnter={() => setDrop(true)} onFocus={() => setDrop(true)}>
          {SECTIONS.map((s) => (
            <div key={s.key} className="gh-col" onMouseEnter={() => setHov(s.key)} onFocus={() => setHov(s.key)}>
              <Link href={s.href} className="gh-g" aria-current={cur?.key === s.key ? "true" : undefined}>
                {s.label}
              </Link>
              <SubCol s={s} path={path} />
            </div>
          ))}
        </nav>
        <Link href="/showroom/consult" className="gh-cta">
          <span>상담 신청</span>
          <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
            <path d="M4 12L12 4M5 4h7v7" />
          </svg>
        </Link>
        <button className="gh-menu" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="gh-panel">
          <i aria-hidden="true" />
          {open ? "닫기" : "메뉴"}
        </button>
      </header>
      <div className="gh-shade" aria-hidden="true" />

      <div id="gh-panel" className="gh-panel" hidden={!open}>
        {SECTIONS.map((s, i) => (
          <div key={s.key} className="gh-panel-g">
            <p className="g-num">{String(i + 1).padStart(2, "0")}</p>
            <Link href={s.href} className="gh-panel-t" aria-current={sectionOf(path)?.key === s.key ? "true" : undefined}>
              {s.label}
            </Link>
            {s.key === "doors" ? (
              // 11-25: 폰 메뉴도 PC 펼침과 같은 구성 — 문 전체 보기 / 여는 방식 / 공간 / 고르기 도움
              <div className="gh-pm">
                <Link href={DOOR_ALL.href} className="gh-pm-all">
                  {DOOR_ALL.label} <em>{DOOR_ALL.n}</em> <i aria-hidden="true">→</i>
                </Link>
                {[...DOOR_GROUPS, { t: "고르기 도움", items: DOOR_HELP.map((h) => ({ ...h, n: -1 })) }].map((v) => (
                  <div key={v.t} className="gh-pm-g">
                    <p className="gh-pm-t">{v.t}</p>
                    <ul>
                      {v.items.map((it) => (
                        <li key={it.href}>
                          <Link href={it.href} aria-current={it.href === path ? "page" : undefined}>
                            {it.label}
                            {it.n > 0 && <em>{it.n}</em>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              // 11-25: 다른 갈래도 도어와 같은 틀 — 대표 링크(굵게 + →) 다음 목록
              <div className="gh-pm">
                <Link href={headOf(s).href} className="gh-pm-all" aria-current={headOf(s).href === path ? "page" : undefined}>
                  {headOf(s).label} <i aria-hidden="true">→</i>
                </Link>
                <div className="gh-pm-g">
                  <ul>
                    {s.children.slice(1).map((c) => (
                      <li key={c.href + c.label}>
                        <Link href={c.href} aria-current={c.href === path ? "page" : undefined}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
        <Link href="/showroom/consult" className="btn2 btn2-fill gh-panel-cta">
          <span className="btn2-t">상담 신청</span>
          <span className="btn2-a" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M2 8h12M9 3l5 5-5 5" />
            </svg>
          </span>
        </Link>
      </div>

      <button className={`g-jump${down ? "" : " up"}`} onClick={jump} aria-label={down ? "아래로" : "맨 위로"}>
        <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d="M8 2v12M3 9l5 5 5-5" />
        </svg>
      </button>
    </>
  );
}

/**
 * 11-25 GNB 일관성(사용자 지적): 「도어」에만 따로 열리던 큰 메뉴(다른 갈래 이름 아래에 펼쳐져 그 메뉴처럼 읽힘)를 없애고
 * 펼침은 한 가지 — 칸마다 같은 틀: 대표 링크(굵게 + →) → 목록. 도어 칸만 묶음 제목(여는 방식 / 공간 / 고르기 도움), 쇼룸 칸에 쇼룸 카드
 */
// 도어 묶음 — PC 펼침 / 폰 메뉴가 같이 씀(여는 방식은 방식 페이지로, 공간은 /doors/all 거르기로). 「느낌」은 /doors/all 거르기에만
const DOOR_GROUPS: { t: string; cols: 2 | 3; items: { label: string; href: string; n: number }[] }[] = [
  {
    t: "여는 방식",
    cols: 2,
    items: (SECTIONS.find((x) => x.key === "doors")?.children ?? [])
      .filter((c) => c.href.startsWith("/doors/"))
      .map((c) => ({ label: c.label, href: c.href, n: DOOR_VIEWS[1].items.find((m) => m.label === c.label)?.n ?? 0 })),
  },
  { ...DOOR_VIEWS[0], cols: 3 },
];
const HEAD: Record<string, { label: string; href: string; n?: number }> = {
  doors: { label: DOOR_ALL.label, href: DOOR_ALL.href, n: DOOR_ALL.n },
  // 갈래 이름(엔터프라이즈)과 대표 링크 이름이 겹치지 않게
  enterprise: { label: "엔터프라이즈 소개", href: "/enterprise" },
};
const headOf = (s: (typeof SECTIONS)[number]) => HEAD[s.key] ?? s.children[0];
function SubCol({ s, path }: { s: (typeof SECTIONS)[number]; path: string }) {
  const head = headOf(s);
  const rest = s.key === "doors" ? [] : s.children.slice(1);
  return (
    <div className="gh-sub">
      <Link href={head.href} className="gh-mega-all" aria-current={path === head.href ? "page" : undefined}>
        {head.label} {"n" in head && head.n ? <em>{head.n}</em> : null} <i aria-hidden="true">→</i>
      </Link>
      {s.key === "doors" ? (
        <>
          {DOOR_GROUPS.map((v) => (
            <MegaList key={v.t} v={v} path={path} />
          ))}
          <p className="gh-mega-t">고르기 도움</p>
          <ul className="gh-mega-help">
            {DOOR_HELP.map((h) => (
              <li key={h.href}>
                <Link href={h.href}>
                  {h.label} <i aria-hidden="true">→</i>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <ul className="gh-sub-ul">
          {rest.map((c) => (
            <li key={c.href + c.label}>
              <Link href={c.href} aria-current={path === c.href ? "page" : undefined}>
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {s.key === "showroom" && (
        <Link href={DOOR_CARD.href} className="gh-mega-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={DOOR_CARD.img} alt="" loading="lazy" />
          <span>
            <b>{DOOR_CARD.tag}</b> {DOOR_CARD.title}
          </span>
        </Link>
      )}
    </div>
  );
}

/** 메가 메뉴 한 묶음 — 제목 + 항목(옆 숫자 = 디자인 개수) */
function MegaList({ v, path }: { v: { t: string; cols?: 2 | 3; items: { label: string; href: string; n: number }[] }; path?: string }) {
  return (
    <>
      <p className="gh-mega-t">{v.t}</p>
      <ul className={`gh-mega-ul${v.cols === 2 ? " two" : v.cols === 3 ? " three" : ""}`}>
        {v.items.map((it) => (
          <li key={it.href}>
            <Link href={it.href} aria-current={path === it.href ? "page" : undefined}>
              {it.label} {it.n > 0 && <em>{it.n}</em>}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
