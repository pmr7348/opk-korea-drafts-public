"use client";

import { useEffect, useRef, useState } from "react";

/** 숫자 올라가기 (nice.co.kr 숫자 칸) — 화면에 들어오면 0에서 to까지 한 번. 동작 줄이기 설정이면 바로 끝 숫자 */
export default function GCount({ to, ms = 1600 }: { to: number; ms?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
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
          setN(Math.round(to * (1 - Math.pow(1 - k, 4))));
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
  }, [to, ms]);
  return (
    <span ref={ref} className="g-count">
      {/* 11-24: 세는 숫자는 화면 읽기에서 숨기고 최종 숫자를 읽게(span 의 aria-label 은 무시될 수 있음) — /ds 숫자 카드 발견한 점 */}
      <span aria-hidden="true">{n}</span>
      <span className="sr-only">{to}</span>
    </span>
  );
}
