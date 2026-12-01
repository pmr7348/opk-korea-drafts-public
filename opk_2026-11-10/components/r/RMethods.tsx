"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import DoorPlan from "@/components/site/DoorPlan";
// 11-18: 썸네일에 올리면 3D 로 문이 열리는 영상(gak DoorMotion) — 영상이 없는 방식만 2D 평면 그림
import DoorMotion from "@/components/site/DoorMotion";
import { MOTION } from "@/content/motion";
import { thumb } from "@/components/site/thumb";
import Btn from "./Btn";

/**
 * 여는 방식 8가지 (센트레빌 아스테리움 「PREMIUM LIFE 8」 참고)
 * 처음엔 흐린 흑백 세로 카드들이 앞뒤 · 위아래로 흩어져 있고, 가운데 큰 글자도 낱자로 흩어져 있다.
 * 스크롤(--p)하면 카드가 한 줄로 모이며 또렷해지고 색이 돌아오고, 글자는 「8 WAYS TO OPEN」으로 맞춰진다.
 * 스크롤 연출은 글자 + 카드 묶음까지(화면 세로 가운데), 아래 설명 · 버튼은 그냥 이어진다. 카드를 눌러 방식 페이지로. 좁은 화면에서는 흩어짐 없이 옆으로 넘기는 줄.
 *
 * 11-16 무드보드(board): 카드에 shots(적용 사례 사진)가 있으면 카드를 눌러도 페이지를 옮기지 않고,
 * 이 구간 바로 아래에 그 문의 사례 사진을 핀터레스트처럼(높이 제각각 · 여러 단) 펼친다.
 * 사진 누르면 크게 보기(앞뒤 · Esc), 올리면 오른쪽 아래 화살표 버튼 → 그 문 상세 페이지(href).
 * shots 가 없으면(도어 목록 등) 예전처럼 카드 = 링크.
 */
/** kw: 있으면 이름 아래에 영문(en) 대신 한국어 키워드 한 줄 (11-18, gak 11-16 방식 카드) */
export type MethodCard = { slug: string; name: string; en: string; kw?: string; how: string; img: string; hover?: string; href: string; plan?: string; shots?: string[] };

/** 카드마다 흩어진 자리 (화면 비율 · 깊이) — 매번 같은 모양이 되도록 고정값 */
const SCATTER = [
  [-6, -24, 0.7], [-2, 18, 1.15], [4, -30, 0.85], [-3, 26, 1.25], [3, -16, 0.75], [6, 30, 1.1], [-4, -26, 0.9], [2, 20, 1.2],
] as const;

const Arrow = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 8h11M9 4l4 4-4 4" />
  </svg>
);

// 11-18: openBoard={false} — 홈 모양(rm-board)은 그대로 두고, 카드를 눌러도 사례 사진판을 열지 않음 (아래 문 디자인 갤러리가 그 방식으로 바뀜)
export default function RMethods({ cards, word, title, desc, more, openBoard = true }: { cards: MethodCard[]; word: string; title: string; desc: string; more: { href: string; label: string }; openBoard?: boolean }) {
  const letters = Array.from(word);
  const board = cards.some((c) => c.shots?.length);
  const [sel, setSel] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number | null>(null);
  const boardRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  // 11-17: 모바일 카드 줄 좌우 버튼 — 맨 앞 · 맨 끝이면 그쪽 버튼 숨김
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const on = () => {
      const max = el.scrollWidth - el.clientWidth;
      setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });
    };
    on();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  const slide = (dir: number) => {
    const el = listRef.current;
    const li = el?.querySelector<HTMLElement>("li");
    if (!el || !li) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (li.offsetWidth + gap), behavior: "smooth" });
  };
  const goRef = useRef(false); // 카드를 눌러 열었을 때만 무드보드로 스크롤
  // 11-16: 무드보드 단 수 — 넓은 화면 4 · 좁은 화면 2 (CSS 다단 대신 고정 단 → 사진이 늦게 받아져도 다른 단으로 튀지 않음)
  const [cols, setCols] = useState(4);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const on = () => setCols(mq.matches ? 2 : 4);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const cur = cards.find((c) => c.slug === sel);
  const shots = cur?.shots ?? [];

  // 같은 카드를 다시 누르면 닫힘 (11-16: 탭 · 닫기 줄 없앰)
  const open = (slug: string) => {
    goRef.current = true;
    setZoom(null);
    setSel((s) => (s === slug ? null : slug));
  };

  // 11-16: 카드 줄과 사진 사이를 좁게 — 고정 무대(rm-stage) 안 카드 아래 빈 자리만큼 무드보드를 위로 당김
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const fit = () => {
      const sec = el.previousElementSibling as HTMLElement | null;
      const stage = sec?.querySelector<HTMLElement>(".rm-stage");
      const list = sec?.querySelector<HTMLElement>(".rm-cards");
      if (!stage || !list) return;
      const gap = stage.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom;
      el.style.marginTop = `${-Math.max(0, gap - 40)}px`;
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [sel]);

  // 11-16: 카드를 누르면 무드보드로 맞춤 — 카드 줄이 헤더 바로 아래, 그 아래 무드보드 부드럽게 + 키보드 초점도 무드보드로
  useEffect(() => {
    if (!sel || !goRef.current) return;
    goRef.current = false;
    const el = boardRef.current;
    if (!el) return;
    const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 84;
    // 11-16: 무드보드 맨 위가 아니라, 카드 줄이 헤더 바로 아래 · 그 아래 무드보드가 이어 보이게 (카드 줄 높이 + 사이 간격만큼 덜 내림)
    const list = (el.previousElementSibling as HTMLElement | null)?.querySelector<HTMLElement>(".rm-cards");
    const lift = list ? list.offsetHeight + 56 : 0;
    const y = window.scrollY + el.getBoundingClientRect().top - hh - 16 - lift;
    el.focus({ preventScroll: true });
    window.__opkNoHold = true; // HoldFx(스크롤 한 번 잡기)가 끼어들지 않게
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.1, force: true });
    else window.scrollTo({ top: y, behavior: "smooth" });
  }, [sel]);

  // 크게 보기 — 열려 있는 동안 페이지 스크롤 멈춤 · 키보드(Esc · ← →)
  const step = useCallback((d: number) => setZoom((z) => (z === null ? z : (z + d + shots.length) % shots.length)), [shots.length]);
  useEffect(() => {
    if (zoom === null) return;
    window.__lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(null);
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
      window.__lenis?.start();
    };
  }, [zoom, step]);

  return (
    <>
    <section className={`rm${board ? " rm-board" : ""}`} data-sp data-tail={board ? undefined : 85} aria-label={title}>
      <div className="rm-stage" data-rv>
        {/* 스크롤로 움직이는 묶음 — 큰 글자 + 카드 줄, 화면 세로 가운데 */}
        <div className="rm-group">
        <p className="rm-word" aria-hidden="true">
          {letters.map((ch, k) => (
            <span key={k} style={{ "--dx": board ? "0" : `${((k * 37) % 11) - 5}`, "--dy": `${((k * 53) % 9) - 4}`, "--r": board ? "0" : `${((k * 29) % 13) - 6}`, "--k": k } as React.CSSProperties}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </p>
        {/* 11-16 홈: 큰 제목 바로 아래 작은 제목 + 「문 방식 전체 보러가기」 (아래쪽 설명 줄 대신) */}
        {board && (
          <div className="rm-sub">
            <h2>{title}</h2>
            {/* 11-19 홈 디테일 검수 #8: 카드를 누르면 페이지를 옮기지 않고 아래에 사진판이 열림 — 미리 알림 */}
            <p className="rm-sub-d">카드를 누르면 그 방식의 사진을 바로 아래에 모아 보여 드려요.</p>
          </div>
        )}
        <div className="rm-row">
        <ol ref={listRef} className="rm-cards">
          {cards.map((c, k) => {
            const [sx, oy, sz] = SCATTER[k % SCATTER.length];
            // 11-16 홈(board): 사방에서 오던 것 → 위아래에서만 (가로 · 깊이 흩어짐 없음)
            const ox = board ? 0 : sx;
            const oz = board ? 1 : sz;
            const hasBoard = openBoard && !!c.shots?.length;
            // --ob: 흩어졌을 때 흐림 정도 — 깊이(크기)가 1에서 멀수록 더 흐리게
            return (
              <li key={c.slug} className={sel === c.slug ? "on" : undefined} style={{ "--ox": ox, "--oy": oy, "--oz": oz, "--ob": Math.abs(oz - 1).toFixed(2), "--k": k } as React.CSSProperties}>
                <Link
                  href={c.href}
                  aria-expanded={hasBoard ? sel === c.slug : undefined}
                  onClick={
                    hasBoard
                      ? (e) => {
                          e.preventDefault();
                          open(c.slug);
                        }
                      : undefined
                  }
                >
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.img} alt="" loading="lazy" />
                    {/* 11-10: 올리면 흰 막 + 가운데 평면 움직임 그림 (도어 목록과 같은 방식) */}
                    {MOTION[c.plan ?? c.slug] ? <DoorMotion method={c.plan ?? c.slug} /> : <DoorPlan method={c.plan ?? c.slug} />}
                  </figure>
                  <span className="rm-no">{String(k + 1).padStart(2, "0")}</span>
                  <b>{c.name}</b>
                  <small className={c.kw ? "rm-kw" : undefined}>{c.kw ?? c.en}</small>
                </Link>
              </li>
            );
          })}
        </ol>
        {/* 11-17: 모바일(900px 아래)에서만 보이는 좌우 버튼 — 드래그와 함께 */}
        <button type="button" className="rm-nav prev" onClick={() => slide(-1)} aria-label="이전" hidden={edge.start}>
          <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg>
        </button>
        <button type="button" className="rm-nav next" onClick={() => slide(1)} aria-label="다음" hidden={edge.end}>
          <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
        </button>
        </div>
        {/* 11-16: 문 방식 전체 보러가기 — 이 구간 맨 아래(카드 줄 밑). 무드보드가 열리면 사진 아래로 옮겨 감 */}
        {board && !cur && (
          <div className="rm-more">
            <Btn href={more.href}>{more.label}</Btn>
          </div>
        )}
        </div>
        {/* 11-10: 설명 · 버튼도 고정 무대 안 아래쪽에 — 다음 구간이 덮는 동안 A 전체가 가만히 있게 */}
        {!board && (
          <div className="rm-cap">
            <h2>{title}</h2>
            <p>{desc}</p>
            <Btn href={more.href}>{more.label}</Btn>
          </div>
        )}
      </div>
    </section>

    {cur && (
      <section ref={boardRef} tabIndex={-1} className="rmb" aria-label={`${cur.name} 사진`}>
        {/* 11-16: 탭 · 닫기 줄 없이 사진부터 (다른 문은 위 카드를 누르고, 같은 카드를 다시 누르면 닫힘) */}
        <h3 className="sr-only">{cur.name} 사진 (AI 연출 이미지)</h3>
        <div key={cur.slug} className="rmb-grid" style={{ "--cols": cols } as React.CSSProperties}>
          {Array.from({ length: cols }, (_, c) => (
            <ul key={c} className="rmb-col">
              {shots.map((s, i) =>
                i % cols !== c ? null : (
                  <li key={s} className="rmb-item" style={{ "--row": Math.floor(i / cols) } as React.CSSProperties}>
                    <button type="button" className="rmb-zoom" onClick={() => setZoom(i)} aria-label={`${cur.name} 사진 ${i + 1} 크게 보기`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={thumb(s)} alt="" decoding="async" onLoad={(e) => e.currentTarget.classList.add("ok")} onError={(e) => { const el = e.currentTarget; if (el.dataset.fb !== "1") { el.dataset.fb = "1"; el.src = s; } }} /* 11-27: 작은 사진(thumb)이 없으면 원본으로 — 회색 칸으로 남던 것 */ ref={(el) => { if (el?.complete && el.naturalWidth) el.classList.add("ok"); }} />
                    </button>
                    <Link href={cur.href} className="rmb-go" aria-label={`${cur.name} 자세히 보기`}>
                      <Arrow />
                    </Link>
                  </li>
                ),
              )}
            </ul>
          ))}
        </div>
        <div className="rmb-more">
          <Btn href={more.href}>{more.label}</Btn>
        </div>
      </section>
    )}

    {/* 11-16: 크게 보기를 body 로 — 구간 안에 있으면 헤더가 위에 겹치고 사진 높이 제한이 안 먹어 아래가 잘렸음 */}
    {cur && zoom !== null && typeof document !== "undefined" && createPortal(
      <div className="rmb-lb" role="dialog" aria-modal="true" aria-label={`${cur.name} 사례 크게 보기`} onClick={() => setZoom(null)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shots[zoom]} alt="" onClick={(e) => e.stopPropagation()} />
        <button type="button" className="rmb-lb-x" onClick={() => setZoom(null)} aria-label="닫기">
          <svg viewBox="0 0 16 16" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
        {shots.length > 1 && (
          <>
            <button type="button" className="rmb-lb-nav prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="이전 사진">
              <svg viewBox="0 0 16 16" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg>
            </button>
            <button type="button" className="rmb-lb-nav next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="다음 사진">
              <svg viewBox="0 0 16 16" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
            </button>
          </>
        )}
        <div className="rmb-lb-bar" onClick={(e) => e.stopPropagation()}>
          <span>
            {cur.name} / {zoom + 1} / {shots.length}
          </span>
          <Link href={cur.href} className="rmb-lb-go">
            {cur.name} 자세히 <Arrow size={14} />
          </Link>
        </div>
      </div>,
      document.body,
    )}
    </>
  );
}
