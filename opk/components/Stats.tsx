"use client";

import { useEffect, useRef, useState } from "react";
import t from "@/messages/ko";

/** 성능 숫자 카운트 (부록 B 1단계). 카탈로그 기준 수치만 쓴다. */
export default function Stats() {
  const ref = useRef<HTMLUListElement>(null);
  const [k, setK] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setK(1);
      return;
    }
    let start = 0;
    let raf = 0;
    const run = (ts: number) => {
      if (!start) start = ts;
      const x = Math.min(1, (ts - start) / 1400);
      setK(1 - Math.pow(1 - x, 3));
      if (x < 1) raf = requestAnimationFrame(run);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          raf = requestAnimationFrame(run);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ul ref={ref} className="stats">
      {t.tech.stats.map((s) => (
        <li key={s.label}>
          <span className="stat-num">
            {Math.round(s.value * k)}
            <small>{s.unit}</small>
          </span>
          <span className="stat-label">{s.label}</span>
          {s.note && <span className="stat-note">{s.note}</span>}
        </li>
      ))}
    </ul>
  );
}
