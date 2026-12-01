"use client";

import { useEffect, useRef, useState } from "react";

/** 숫자 올라가기 (nice.co.kr 숫자 칸) — 화면에 들어오면 0에서 to까지 한 번. 동작 줄이기 설정이면 바로 끝 숫자 */
/** comma: 1,200 · 100,000 처럼 천 단위 쉼표 (11-11 엔터프라이즈 숫자) */
/** from: 시작 숫자 (11-16: 1996 같은 연도는 1900 부터) */
export default function GCount({ to, ms = 1600, comma = false, from = 0 }: { to: number; ms?: number; comma?: boolean; from?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(from);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = () => {
          const k = Math.min(1, (performance.now() - t0) / ms);
          setN(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 4))));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, ms, from]);
  return (
    <span ref={ref} className="g-count" aria-label={String(to)}>
      {comma ? n.toLocaleString("en-US") : n}
    </span>
  );
}
