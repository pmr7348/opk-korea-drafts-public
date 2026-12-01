"use client";

import { useEffect, useRef } from "react";
import type { ChronItem } from "./BChron";

/**
 * 11-17: OPK 이야기 — 몰입형 연대기 (레퍼런스 1912herb.com/page/heritage.php 「More than a century in the making」).
 * 어두운 화면에 고정된 채 세로 스크롤만큼 카드 줄이 옆으로 흐르고, 화면 가운데 온 카드가 크게 · 또렷하게,
 * 양옆 카드는 작게 · 흐리게 (거리에 따라 연속으로). 위 가운데 제목, 아래 연도 막대. 마지막 칸은 「한국에서 문을 엽니다」.
 * 카드마다 --k(0 = 가운데 … 1 = 한 칸 이상 떨어짐) 만 넘기고 크기 · 흐림은 CSS 가 계산. 폰(≤ 900px) · 움직임 줄이기: 손가락 가로 넘김.
 */
export default function BChronFlow({ items, intro }: { items: ChronItem[]; intro: { k: string; t: [string, string]; d: string } }) {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const n = items.length + 1; // + 마지막 칸

  useEffect(() => {
    const s = sec.current, t = track.current;
    if (!s || !t) return;
    const pin = () => window.matchMedia("(min-width: 901px)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(t.querySelectorAll<HTMLElement>(".bcf-card"));
    const ticks = Array.from(s.querySelectorAll<HTMLElement>(".bcf-ticks li"));
    let raf = 0, step = 0, first = 0;
    const measure = () => {
      if (!pin()) { s.style.height = ""; t.style.transform = ""; cards.forEach((c) => c.style.removeProperty("--k")); return; }
      step = cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].offsetWidth; // 크기 효과(scale)와 무관한 배치 간격
      first = cards[0].offsetLeft + cards[0].offsetWidth / 2;
      // 카드 한 칸 = 화면 높이 0.55 만큼 스크롤
      s.style.height = `${window.innerHeight * (1 + (n - 1) * 0.55)}px`;
      update();
    };
    const update = () => {
      raf = 0;
      if (!pin()) return;
      const r = s.getBoundingClientRect();
      const span = Math.max(1, s.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      const f = p * (n - 1); // 지금 가운데 칸 (소수)
      t.style.transform = `translate3d(${(window.innerWidth / 2 - first - f * step).toFixed(1)}px,0,0)`;
      cards.forEach((c, i) => c.style.setProperty("--k", Math.min(1.4, Math.abs(i - f)).toFixed(3)));
      const cur = Math.round(f);
      ticks.forEach((li, i) => li.classList.toggle("on", i <= cur));
      s.style.setProperty("--p", p.toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", measure); };
  }, [n]);

  return (
    <section ref={sec} className="bcf" aria-label="OPK가 걸어온 길">
      <div className="bcf-stage">
        <header className="bcf-head">
          <p className="bcf-k">{intro.k}</p>
          <h2>
            {intro.t[0]} <b>{intro.t[1]}</b>
          </h2>
          {/* 11-23 QA brand #1: 휴대폰에서 옆으로 넘길 수 있다는 단서가 없던 것 → 안내 한 줄(PC 는 고정 연출이라 숨김) */}
          <p className="bcf-swipe" aria-hidden="true">
            옆으로 넘겨 보세요 <span>→</span>
          </p>
        </header>
        <div ref={track} className="bcf-track">
          {items.map((it) => (
            <article key={it.y} className="bcf-card">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.img} alt="" loading="lazy" />
              </figure>
              <div className="bcf-txt">
                <h3>
                  <em>{it.y}</em>
                  {it.t}
                </h3>
                <p>{it.d}</p>
                {/* 11-17: 그래서 우리 집 문은? */}
                {it.so && <p className="bcf-so">{it.so}</p>}
              </div>
            </article>
          ))}
          <article className="bcf-card bcf-end">
            <figure>
              <span>Close softly</span>
            </figure>
            <div className="bcf-txt">
              <h3>
                <em>Now</em>이제 한국에서 문을 달아 드려요
              </h3>
              <p>OPK 파주 쇼룸이 문을 열면 이 움직임을 직접 밀어 볼 수 있어요.</p>{/* 07 #9 */}
            </div>
          </article>
        </div>
        <div className="bcf-bar" aria-hidden="true">
          <i className="bcf-fill" />
          <ol className="bcf-ticks">
            {items.map((it) => (
              <li key={it.y}>{it.y}</li>
            ))}
            <li>Now</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
