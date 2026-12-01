"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 「왜 이렇게 부드럽지?」 — 토스 기능 소개처럼 한 화면에 이야기 하나.
 * 화면은 고정되고, 스크롤하면 왼쪽 글이 하나씩 바뀐다. 오른쪽 그림은 뒤의 3D(brandParts)가 같은 진행률로 맞춰 움직인다.
 * 진행률은 섹션(.bsteps)의 위치로 계산하므로 3D 쪽도 같은 요소를 읽는다.
 */
export default function BrandSteps({ eyebrow, title, items }: { eyebrow: string; title: string; items: { q: string; a: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const k = Math.min(0.9999, Math.max(0, -r.top / Math.max(1, total))) * items.length;
      setI(Math.floor(k));
      setP(k / items.length);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [items.length]);

  return (
    <section ref={ref} className="bsteps" style={{ height: `${items.length * 90 + 30}vh` }} aria-label={title}>
      <div className="bsteps-stage wrap">
        <p className="eyebrow bsteps-eyebrow">{eyebrow}</p>
        <p className="bsteps-title">{title}</p>
        <div className="bsteps-list">
          {items.map((it, n) => (
            <article key={it.q} className={`bsteps-item${n === i ? " on" : n < i ? " past" : ""}`} aria-hidden={n !== i}>
              <p className="bsteps-n">{String(n + 1).padStart(2, "0")}</p>
              <h3>{it.q}</h3>
              <p>{it.a}</p>
            </article>
          ))}
        </div>
        <div className="bsteps-prog" aria-hidden="true">
          {items.map((_, n) => (
            <span key={n} className={n === i ? "on" : ""} />
          ))}
          <i style={{ transform: `scaleX(${p})` }} />
        </div>
      </div>
    </section>
  );
}
