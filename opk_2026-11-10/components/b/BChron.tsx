"use client";

import { useEffect, useRef } from "react";

/**
 * 11-11: OPK 이야기 — 가로 스크롤 연대기. 세로로 내리면 긴 필름이 옆으로 흘러간다.
 * 구간 높이 = 필름 길이 - 화면 폭 + 화면 높이 (재서 넣음). 진행 0~1 을 --p 로, 필름은 translateX.
 * 아래 진행 막대 · 연도 눈금은 지금 보는 해를 초록으로. 마지막 판은 문 두 짝이 양쪽으로 열리며 끝난다.
 */
export type ChronItem = { y: string; t: string; d: string; img: string; en?: string; so?: string }; // 11-18: so = gak 몰입형 연대기(BChronFlow)의 「그래서」 한 줄

/** cover=false (11-16 브랜드 첫 시작을 보통 머리로 바꾼 뒤): 앞 구간을 덮으며 올라오지 않고 그냥 이어짐 */
export default function BChron({ items, intro, cover = true }: { items: ChronItem[]; intro: { k: string; t: [string, string]; d: string }; cover?: boolean }) {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const s = sec.current;
    const t = track.current;
    if (!s || !t) return;
    let raf = 0;
    let dist = 0;
    let head = 0;
    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      dist = Math.max(0, t.scrollWidth - vw);
      // 11-11: 앞 첫 화면을 덮으며 올라오는 시간(head 85vh, CoverFx) 만큼 더 길게
      head = cover && window.matchMedia("(min-width: 901px)").matches ? vh * 0.85 : 0;
      if (window.matchMedia("(min-width: 901px)").matches) s.style.height = `${dist + vh * 1.15 + head}px`;
      else s.style.height = "";
      update();
    };
    const update = () => {
      raf = 0;
      const r = s.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = Math.max(1, s.offsetHeight - vh - head);
      const p = Math.min(1, Math.max(0, (-r.top - head) / span));
      s.style.setProperty("--p", p.toFixed(4));
      t.style.transform = window.matchMedia("(min-width: 901px)").matches ? `translate3d(${(-p * dist).toFixed(1)}px,0,0)` : "";
      // 지금 화면 가운데에 있는 판
      const mid = window.innerWidth / 2;
      let cur = -1;
      t.querySelectorAll<HTMLElement>("[data-n]").forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.left < mid && b.right > mid * 0.6) cur = Number(el.dataset.n);
        el.classList.toggle("on", b.left < window.innerWidth * 0.82 && b.right > window.innerWidth * 0.1);
      });
      s.dataset.cur = String(cur);
      s.querySelectorAll<HTMLElement>(".bc-ticks li").forEach((li, i) => li.classList.toggle("on", i <= cur));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", measure);
    };
  }, [cover]);

  return (
    <section ref={sec} className="bc" data-cover={cover || undefined} aria-label="OPK가 걸어온 길">
      <div className="bc-stage" data-cover-stage={cover || undefined}>
        <div ref={track} className="bc-track">
          <div className="bc-intro">
            <p className="bc-k">{intro.k}</p>
            <h2>
              <span>{intro.t[0]}</span>
              <b>{intro.t[1]}</b>
            </h2>
            <p className="bc-d">{intro.d}</p>
            <p className="bc-hint" aria-hidden="true">
              SCROLL <i />
            </p>
          </div>
          {items.map((it, i) => (
            <article key={it.y} className={`bc-card${i % 2 ? " low" : ""}`} data-n={i}>
              <p className="bc-y" aria-hidden="true">
                {it.y}
              </p>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.img} alt="" loading="lazy" />
              </figure>
              <div className="bc-txt">
                {it.en && <small>{it.en}</small>}
                <h3>
                  <em>{it.y}</em> {it.t}
                </h3>
                <p>{it.d}</p>
              </div>
            </article>
          ))}
          <div className="bc-end" data-n={items.length}>
            <div className="bc-doors" aria-hidden="true">
              <i />
              <i />
              <span>Close softly.</span>
            </div>
            <p className="bc-end-t">
              그리고 지금,
              <br />
              <b>한국에서 문을 엽니다</b>
            </p>
          </div>
        </div>
        <div className="bc-bar" aria-hidden="true">
          <i className="bc-fill" />
          {/* 11-16: opk_2026-11-03_v2 첫 화면 「레일 위를 구르는 롤러」(로고 o) — 진행 막대 위를 굴러 감 */}
          <i className="bc-roller" />
          <ol className="bc-ticks">
            {items.map((it) => (
              <li key={it.y}>{it.y}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
