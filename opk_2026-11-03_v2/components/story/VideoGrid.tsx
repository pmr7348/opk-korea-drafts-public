"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * 2장 「밀면 미끄러지고, 끝에서는 천천히」 — 스크롤 연출 없이 편하게 내려 보는 2×2 실제 쇼룸 영상 카드.
 * 영상은 화면에 보이는 카드만 구간(from~to, 길이 비율)을 반복 재생, 카드는 처음 보일 때 한 번 살짝 떠오름.
 */
export type VideoCard = { src: string; from: number; to: number; q: string; a: string; tag?: string };

export default function VideoGrid({ cards, head, id }: { cards: VideoCard[]; head: ReactNode; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>(".vgr-card"));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const el = e.target as HTMLElement;
          const v = el.querySelector("video");
          if (e.isIntersecting) {
            el.classList.add("in");
            v?.play().catch(() => {});
          } else v?.pause();
        }),
      { threshold: 0.25 },
    );
    items.forEach((c) => io.observe(c));
    const offs = items.map((c, i) => {
      const v = c.querySelector("video")!;
      const s = cards[i];
      const meta = () => { v.currentTime = v.duration * s.from; };
      const time = () => { if (v.duration && v.currentTime > v.duration * s.to) v.currentTime = v.duration * s.from; };
      v.addEventListener("loadedmetadata", meta);
      v.addEventListener("timeupdate", time);
      if (v.readyState >= 1) meta();
      return () => { v.removeEventListener("loadedmetadata", meta); v.removeEventListener("timeupdate", time); };
    });
    return () => { io.disconnect(); offs.forEach((f) => f()); };
  }, [cards]);

  return (
    <section ref={ref} id={id} data-chapter className="vgr">
      <header className="vgr-head">{head}</header>
      <div className="vgr-grid">
        {cards.map((c, i) => (
          <article key={i} className="vgr-card">
            <div className="vgr-m">
              <video src={c.src} muted playsInline loop preload="metadata" aria-hidden="true" />
              <span className="vgr-no">
                <i className="o-ring" aria-hidden="true" />
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="vgr-k">Q.{String(i + 1).padStart(2, "0")}</p>
            <h3>{c.q}</h3>
            <p className="vgr-a">{c.a}</p>
            {c.tag && <p className="vgr-tag">{c.tag}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
