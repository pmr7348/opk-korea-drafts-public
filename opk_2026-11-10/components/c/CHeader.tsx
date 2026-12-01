"use client";

import Link from "next/link";
import LangSwitch from "./LangSwitch";
import SiteSearch from "./SiteSearch";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import MenuDrawer from "@/components/site/MenuDrawer";
import { contact, enterpriseNav, entMenu, liveMethods, nav, SPACE_INFO, SPACES, STYLE_SLUG, STYLES } from "@/content/site";

/** 11-10: 도어는 세 관점으로 — 방식으로 · 공간으로 · 디자인으로
 *  11-18 (gak 11-16 정리 이식): 처음 오는 사람이 먼저 떠올리는 「공간」을 앞으로 · 「○○ 전체」 링크는 빼고 묶음 제목(href)을 누르면 전체로 ·
 *  방식 이름은 「도어」 없이 통일 · 고르기 도움(맞는 문 찾기 · 방식 비교)은 DOOR_HELP 한 묶음 · 「방식 이름이 낯설다면」은 「방식끼리 비교」와 겹쳐 뺌 */
const shortMethod = (n: string) => n.replace(/\s*도어$/, "");
const DOOR_VIEWS: { t: string; href: string; items: { label: string; href: string }[] }[] = [
  // 11-26: 항목은 「문 고르기」(/doors/all) 에 그 조건이 걸린 채로. 시안 a-2 (11-19): 도어 오버뷰(/doors)와 같은 순서 · 묶음 제목은 링크 없는 회색 이름표(항목이 바로 목록으로 가서 화살표 · 링크 겹침 뺌, 11-19), 항목은 그 분류의 디자인 목록으로
  // 11-26: 도어 메뉴는 문 종류만 깔끔하게 — 공간 · 디자인 느낌 묶음과 묶음 제목 뺌(공간 · 느낌은 「문 고르기」 안에서 고름)
  { t: "", href: "/doors#ways", items: liveMethods.map((m) => ({ label: shortMethod(m.name), href: `/doors/all?method=${m.slug}` })) },
];
// 11-19 문구 검수(02-11 · 12): 링크 이름은 「맞는 문 찾기」, 비교 페이지는 실제 이름 「디자인 비교」로
const DOOR_HELP = [
  { label: "디자인 전체 보기", href: "/doors/all" }, // 11-26: 중문 종류 목록(/doors/all)으로. 11-20 QA(2단계 A): 디자인 32개 전체 목록으로 가는 메뉴가 어디에도 없던 것
  { label: "맞는 문 찾기", href: "/doors#finder" },
  { label: "디자인 비교", href: "/doors/compare" },
];

/**
 * 새 헤더 (천만문화재단 chunman.or.kr 참고) — 흰 바탕, 왼쪽 로고, 오른쪽 작은 메뉴 + 상담 · 전체 메뉴.
 * 메뉴에 올리면 아래로 하위 메뉴가 한 줄로 펼쳐지고 (올린 메뉴 글자 왼쪽 끝에 맞춰 — 마우스를 멀리 옮기지 않게), 전체 메뉴는 화면을 덮는 흰 판에 묶음별로.
 * 11-06 이식(시안 13 메뉴 구성): 도어 하위 = 방식 8개 전부 + 「방식 이름이 낯설다면」(/doors#finder), 엔터프라이즈 하위 6개.
 *  경로가 /enterprise… 이면 B2B 헤더 — 로고 옆 「Enterprise」 · 가운데 entMenu 4 · 오른쪽 「소비자 사이트로」 + 「파트너 문의」, 하위 메뉴 펼침 없음.
 *  모양은 이 시안 헤더 그대로(.ch-* · c.css), 추가 규칙은 sub-port.css.
 */
type Child = { label: string; href: string; desc?: string };
type Group = { label: string; href: string; children: Child[] };
const GROUPS: Group[] = [
  ...nav, // 11-18: 도어 「방식 이름이 낯설다면」 덧붙임 뺌 — 「디자인 비교」 · 「맞는 문 찾기」와 겹침
  { label: "엔터프라이즈", href: "/enterprise", children: enterpriseNav },
];
const ENT_GROUPS: Group[] = [
  { label: "엔터프라이즈", href: "/enterprise", children: [{ label: "엔터프라이즈 홈", href: "/enterprise" }, ...entMenu, { label: "파트너 문의", href: "/enterprise/contact" }] },
];

/** 메가 메뉴 사진 카드 (메뉴별) */
const MEGA: Record<string, { img: string; tag: string; title: string; href: string }> = {
  // 11-18: 도어 카드는 메뉴에 없는 곳(쇼룸)으로 — 예전 「8 WAYS · /doors」는 「방식으로」 제목 링크와 겹쳤음
  "/doors": { img: "/media/thumb/generated/showroom-try.webp", tag: "SHOWROOM", title: "쇼룸에서 직접 열어 보기", href: "/showroom" },
  "/brand": { img: "/media/thumb/generated/history-craft.webp", tag: "SINCE 1996", title: "30년, 문을 움직이는 부품부터", href: "/brand" },
  "/showroom": { img: "/media/thumb/generated/showroom-try.webp", tag: "SHOWROOM", title: "파주 쇼룸에서 직접 열어 보기", href: "/showroom" },
  "/enterprise": { img: "/media/thumb/generated/ent-builder.webp", tag: "B2B", title: "건설사 / 인테리어 파트너", href: "/enterprise" },
};

export default function CHeader() {
  const path = usePathname() ?? "/";
  // 11-10: 엔터프라이즈에서도 헤더(로고 · 메뉴 · 버튼 · 전체 메뉴)는 사이트 공통 그대로 — 따로 바뀌지 않게
  const ent = false as boolean;
  // 11-16: 엔터프라이즈 안에서는 전용 페이지처럼 — 도어 · 브랜드 · 쇼룸이 왼쪽으로 밀려 사라지고, 엔터프라이즈 옆에 그 하위 메뉴가 펼쳐짐
  const entMode = path.startsWith("/enterprise");
  // 11-16: 엔터프라이즈 옆 「‹」 — 눌러서 접힌 도어 · 브랜드 · 쇼룸을 다시 꺼냄(한 번 더 누르면 다시 엔터프라이즈 메뉴)
  const [peek, setPeek] = useState(false);
  useEffect(() => setPeek(false), [path]);
  const entOnly = entMode && !peek;
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [acc, setAcc] = useState<string | null>(null); // 전체 메뉴에서 펼친 묶음
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    setOpen(false);
    setHover(null);
  }, [path]);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 8);
      // 11-13: 푸터가 화면 맨 위(헤더 자리)까지 올라왔는지 — 좁은 화면에서 그동안 헤더를 접는 데 씀 (c.css html.ft-in)
      const ft = document.querySelector("footer.cf2");
      document.documentElement.classList.toggle("ft-in", !!ft && ft.getBoundingClientRect().top <= 8);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const w = window as unknown as { __lenis?: { stop: () => void; start: () => void } };
    if (open) w.__lenis?.stop();
    else w.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isOn = (href: string) => path === href || path.startsWith(href + "/");
  const groups = ent ? ENT_GROUPS : GROUPS;
  const cur = ent ? undefined : GROUPS.find((g) => g.href === hover);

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

  const logo = (
    <Link
      href="/" /* 11-10: 엔터프라이즈에서도 로고는 OPK 홈으로 */
      className="ch-logo"
      aria-label="OPK 홈"
      onClick={(e) => {
        // 11-10: 홈에서 로고 → 맨 위(첫 슬라이드)로
        if (!ent && path === "/") {
          e.preventDefault();
          window.dispatchEvent(new Event("opk:top"));
          window.__lenis ? window.__lenis.scrollTo(0, { immediate: true, force: true }) : window.scrollTo(0, 0);
        }
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/opk-system-logo.svg" alt="OPK SYSTEM" />{/* 11-26: 새 로고(opk SYSTEM 가로형) */}
    </Link>
  );

  return (
    <>
      <header className={`ch${scrolled ? " scrolled" : ""}${cur && !entOnly ? " dropping" : ""}${ent ? " ch-ent" : ""}${entOnly ? " ch-entmode" : ""}${entMode ? " ch-inent" : ""}`} onMouseLeave={() => setHover(null)}>
        <div className="ch-in">
          {logo}
          <nav ref={navRef} className="ch-nav" aria-label={ent ? "엔터프라이즈 메뉴" : "주 메뉴"}>
            {ent
              ? entMenu.map((g) => (
                  <Link key={g.href} href={g.href} className={isOn(g.href) ? "on" : ""} aria-current={isOn(g.href) ? "page" : undefined}>
                    {g.label}
                  </Link>
                ))
              : GROUPS.map((g) =>
                  g.href === "/enterprise" ? (
                    <span key={g.href} className="ch-entgrp">
                      {/* 11-20 QA(2단계 C): 「‹」 모양은 돌아가기인데 누르면 도어 · 브랜드 · 쇼룸이 펼쳐지며 도어 메가 메뉴가 바로 내려오던 것 → 모양 그대로 진짜 돌아가기(소비자 사이트 홈) */}
                      {entMode && (
                        <Link href="/" className="ch-entback" aria-label="소비자 사이트(OPK 홈)로" title="소비자 사이트로">
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
                        </Link>
                      )}
                      <Link href={g.href} className={`ch-ent-root${path === "/enterprise" ? " on" : ""}`} onMouseEnter={() => !entOnly && setHover(g.href)} onFocus={() => !entOnly && setHover(g.href)}>
                        {g.label}
                      </Link>
                      {entMenu.map((m, k) => (
                        <Link key={m.href} href={m.href} className={`ch-entsub${isOn(m.href) ? " on" : ""}`} style={{ "--k": k } as React.CSSProperties} tabIndex={entOnly ? 0 : -1} aria-hidden={!entOnly}>
                          {m.label}
                        </Link>
                      ))}
                    </span>
                  ) : (
                    <Link key={g.href} href={g.href} className={`ch-con${isOn(g.href) ? " on" : ""}`} tabIndex={entOnly ? -1 : 0} aria-hidden={entOnly} onMouseEnter={() => setHover(g.href)} onFocus={() => setHover(g.href)}>
                      {g.label}
                    </Link>
                  ),
                )}
          </nav>
          <div className="ch-right">
            {ent && (
              <Link href="/" className="ch-back">
                소비자 사이트로
              </Link>
            )}
            {/* 11-16: 검색 · 언어 바꾸기 — 상담 신청 앞(왼쪽) */}
            <SiteSearch />
            <LangSwitch />
            <Link href={ent || entMode ? "/enterprise/contact" : "/showroom/consult"} className={`ch-cta${(ent || entMode) && path === "/enterprise/contact" ? " on" : ""}`}>
              {ent || entMode ? "파트너 문의" : "상담 신청"}
            </Link>
            <button className="ch-burger" onClick={() => setOpen(true)} aria-label="전체 메뉴 열기" aria-expanded={open}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
        {/* 11-20 QA(2단계 C): 휴대폰 엔터프라이즈 — 헤더가 소비자 헤더와 똑같아 어디인지 · 하위 페이지로 갈 길이 없던 것 → 페이지 맨 위에서만 헤더 아래 하위 메뉴 한 줄(스크롤하면 접힘) */}
        {entMode && (
          <nav className="ch-entbar" aria-label="엔터프라이즈 하위 메뉴">
            {[{ label: "엔터프라이즈", href: "/enterprise" }, ...entMenu, { label: "파트너 문의", href: "/enterprise/contact" }].map((m) => (
              <Link key={m.href} href={m.href} className={path === m.href ? "on" : undefined} aria-current={path === m.href ? "page" : undefined}>
                {m.label}
              </Link>
            ))}
          </nav>
        )}
        <div className="ch-drop" aria-hidden={!cur}>
          {cur && (
            /* 11-10 메가 메뉴 (영림식): 왼쪽 메뉴 이름 · 세로줄 · 하위 목록 · 사진 카드 · 오른쪽 바로가기 */
            <div className="ch-mega">
              <p className="ch-mega-t">{cur.label}</p>
              {cur.href === "/doors" ? (
                <div className="ch-mega-views">
                  {DOOR_VIEWS.map((v) => (
                    <div key={v.href}>
                      {v.t && <p className="ch-mega-vt">{v.t}</p>}
                      <ul>
                        {v.items.map((c) => (
                          <li key={c.href + c.label}>
                            <Link href={c.href}>{c.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul ref={listRef} className={`ch-mega-list${cur.children.length > 6 ? " two" : ""}`}>
                  {cur.children.map((c) => (
                    <li key={c.href + c.label}>
                      <Link href={c.href}>{c.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link href={MEGA[cur.href]?.href ?? cur.href} className="ch-mega-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={MEGA[cur.href]?.img} alt="" />
                <span>
                  <em>{MEGA[cur.href]?.tag}</em>
                  {MEGA[cur.href]?.title}
                </span>
              </Link>
              {cur.href === "/doors" ? (
                /* 11-18: 도어는 「고르기 도움」 두 개만 — 상담 신청은 헤더 버튼과 겹쳐 뺌 */
                <div className="ch-mega-side">
                  <p className="ch-mega-vt">고르기 도움</p>
                  {DOOR_HELP.map((h) => (
                    <Link key={h.href} href={h.href}>
                      {h.label} <i aria-hidden="true">→</i>
                    </Link>
                  ))}
                </div>
              ) : cur.href === "/enterprise" ? (
                /* 11-19 문구 검수 04-20: 엔터프라이즈 칸에는 B2B 버튼만 */
                <div className="ch-mega-side">
                  <Link href="/enterprise/contact">
                    파트너 문의 <i aria-hidden="true">→</i>
                  </Link>
                  <Link href="/enterprise/resources">
                    규격표 받기 <i aria-hidden="true">→</i>
                  </Link>
                </div>
              ) : (
                <div className="ch-mega-side">
                  <Link href="/showroom/consult">
                    상담 신청 <i aria-hidden="true">→</i>
                  </Link>
                  <Link href="/doors#finder">
                    맞는 문 찾기 <i aria-hidden="true">→</i>
                  </Link>
                  <p>파주 쇼룸에서 문을 직접 열어 보고, 유리와 손잡이는 손으로 대 보며 골라요.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* 11-16 전체 메뉴: opk-main-v2 홈 전체 메뉴(띠 3줄로 덮기 · 큰 영문 글자 뒤집기 · 오른쪽 하위 메뉴 · 굴러가는 번호) + 항목별 사진 */}
      <MenuDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
