"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAutoRail } from "./useAutoRail";

/**
 * 11-16: 홈 「8 ways to open」 아래 문 디자인 갤러리 (레퍼런스 efusioni.com 프로젝트 목록 — 4칸 · 칸마다 물결처럼 엇갈린 높이 · 넓은 간격 · 들어오며 살짝 올라옴).
 *  - 처음엔 방식마다 2개씩 섞은 전체 16개. 위 8가지 카드를 누르면 페이지 이동 대신 그 방식 디자인 + 제품 사진으로 바뀜(누른 카드 선택 표시)
 *  - 갤러리가 화면에 있는 동안 가운데 아래 「전체 보기」가 따라다님 — 방식을 골랐으면 그 방식 페이지, 아니면 디자인 전체 목록
 *  - 카드 클릭 가로채기는 홈의 .rm-cards 링크에만(스크립트가 없으면 원래대로 방식 페이지로 이동)
 */
export type GalleryItem = { key: string; method: string; title: string; sub: string; img: string; href: string };

const MAX = 16;

// 11-18 dasom-v2: 다솜 홈은 8가지 카드를 누르면 사례 사진판이 열림 → bindCards={false} 면 카드 클릭을 가로채지 않고, 갤러리 머리의 방식 글자 탭으로 고름
export default function HomeDoorGallery({ items, shots, methods, bindCards = true, tabs = !bindCards, rail = false }: { items: GalleryItem[]; shots: Record<string, string[]>; methods: { slug: string; name: string }[]; bindCards?: boolean; tabs?: boolean; rail?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  // 11-27 a-2: rail — 4칸 판 대신 화면 끝에서 끝까지 큰 사진 가로 넘김(저절로 넘어감 · 손가락 · 화살표)
  const railRef = useRef<HTMLUListElement>(null);
  const go = useAutoRail(railRef, 3800);
  const [pick, setPick] = useState<string | null>(null);
  const [seen, setSeen] = useState(0);

  const list = useMemo(() => {
    if (!pick) {
      // 방식마다 앞에서부터 번갈아 2개씩 → 16개
      const byM = methods.map((m) => items.filter((d) => d.method === m.slug));
      const out: GalleryItem[] = [];
      for (let i = 0; out.length < MAX && i < 4; i++) for (const arr of byM) if (arr[i] && out.length < MAX) out.push(arr[i]);
      return out;
    }
    const m = methods.find((x) => x.slug === pick);
    const own = items.filter((d) => d.method === pick);
    const extra = (shots[pick] ?? []).map((src, i) => ({ key: `${pick}-shot-${i}`, method: pick, title: m?.name ?? "", sub: "제품 사진", img: src, href: `/doors/${pick}` }));
    return [...own, ...extra].slice(0, MAX);
  }, [pick, items, shots, methods]);

  // 위 8가지 카드 클릭 → 갤러리 바꾸고 갤러리 머리로 내려감
  useEffect(() => {
    const cards = document.querySelector(".rm .rm-cards");
    if (!cards || !bindCards) return;
    const onClick = (e: Event) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='/doors/']");
      if (!a || !cards.contains(a)) return;
      const slug = a.getAttribute("href")!.split("/")[2];
      if (!methods.some((m) => m.slug === slug)) return;
      e.preventDefault();
      setPick((p) => (p === slug ? null : slug));
      const top = (ref.current?.getBoundingClientRect().top ?? 0) + window.scrollY - (document.querySelector<HTMLElement>(".ch-in")?.offsetHeight ?? 72) - 24;
      const w = window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } };
      if (w.__lenis) w.__lenis.scrollTo(top, { duration: 1, force: true }); // 11-18: force — 다솜 홈 HoldFx 가 잡아 둔 구간도 넘어가게
      else window.scrollTo({ top, behavior: "smooth" });
    };
    cards.addEventListener("click", onClick);
    return () => cards.removeEventListener("click", onClick);
  }, [methods, bindCards]);

  // 선택한 카드 표시
  useEffect(() => {
    if (!bindCards) return;
    document.querySelectorAll<HTMLAnchorElement>(".rm .rm-cards a").forEach((a) => {
      const on = !!pick && a.getAttribute("href") === `/doors/${pick}`;
      a.closest("li")?.classList.toggle("is-picked", on);
      a.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }, [pick, bindCards]);

  // 갤러리가 화면에 있는 동안 html.hdg-on — 홈 「아래로」 화살표(.scue)가 가운데 「전체 보기」와 겹치지 않게 숨김
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => document.documentElement.classList.toggle("hdg-on", e.isIntersecting));
    io.observe(el);
    return () => { io.disconnect(); document.documentElement.classList.remove("hdg-on"); };
  }, []);

  // 들어오며 올라오기 — 목록이 바뀌면 다시
  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>(".hdg-item");
    if (!els) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
    setSeen((n) => n + 1);
    return () => io.disconnect();
  }, [list]);

  const cur = methods.find((m) => m.slug === pick);
  const allHref = pick ? `/doors/${pick}` : "/doors/designs";

  return (
    <section ref={ref} className="hdg" aria-label="문 디자인 갤러리" data-seen={seen}>
      <header className="hdg-head">
        <p className="hdg-k">{cur ? cur.name : "All designs"}</p>
        <h2>{cur ? `${cur.name} 디자인` : "OPK 문 디자인"}</h2>
        <p className="hdg-d">
          {!bindCards ? (
            tabs ? "중문 종류를 고르면 그 종류의 디자인과 제품 사진만 모아 보여 드려요." : "8가지 방식에서 두 개씩 고른 디자인이에요. 사진은 모두 연출 이미지예요."
          ) : cur ? (
            <>
              위 카드를 다시 누르면 전체로 돌아가요. <Link href={`/doors/${cur.slug}`}>{cur.name} 자세히 보기 →</Link>
            </>
          ) : (
            "위의 중문 종류를 누르면 그 종류의 문만 모아 보여 드려요."
          )}
        </p>
      </header>
      {tabs && (
        <div className="hdg-tabs" role="tablist" aria-label="중문 종류">
          <button type="button" role="tab" aria-selected={!pick} className={!pick ? "on" : undefined} onClick={() => setPick(null)}>
            전체
          </button>
          {methods.map((m) => (
            <button key={m.slug} type="button" role="tab" aria-selected={pick === m.slug} className={pick === m.slug ? "on" : undefined} onClick={() => setPick(m.slug)}>
              {m.name}
            </button>
          ))}
        </div>
      )}
      <div className={rail ? "hdg-wrap" : undefined}>
      <ul ref={railRef} className={`hdg-grid${rail ? " hdg-rail" : ""}`} key={pick ?? "all"}>
        {list.map((it, i) => (
          <li key={it.key} className="hdg-item" style={{ ["--i" as string]: i % 4 }}>
            <Link href={it.href}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.img} alt="" loading={rail && i < 4 ? "eager" : "lazy"} decoding="async" />
              </figure>
              <b>{it.title}</b>
              <small>{it.sub}</small>
            </Link>
          </li>
        ))}
      </ul>
      {rail && (
        <>
          <button type="button" className="hdg-arr is-prev" aria-label="이전 디자인" onClick={() => go(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="hdg-arr is-next" aria-label="다음 디자인" onClick={() => go(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </>
      )}
      </div>
      <div className="hdg-more">
        <Link href={allHref} className="hdg-all">
          {cur ? `${cur.name} 전체 보기` : "디자인 전체 보기"} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
