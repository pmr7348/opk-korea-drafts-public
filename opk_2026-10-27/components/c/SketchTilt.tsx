"use client";

import { useEffect } from "react";

/**
 * 손그림 문 카드(.door-sketch-card) — 마우스를 따라 카드가 살짝 기울고(--rx, --ry), 층마다 깊이가 달라 입체처럼 어긋난다.
 * 문이 열리는 움직임은 CSS(:hover)가 맡는다. 한 번만 문서에 걸어 두고, 새로 그려지는 카드도 그대로 잡는다.
 */
export default function SketchTilt() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    let cur: HTMLElement | null = null;
    let raf = 0;
    let last: PointerEvent | null = null;
    const reset = (el: HTMLElement) => {
      el.style.setProperty("--rx", "0");
      el.style.setProperty("--ry", "0");
    };
    const apply = () => {
      raf = 0;
      if (!last) return;
      const el = (last.target as Element | null)?.closest?.<HTMLElement>(".door-sketch-card") ?? null;
      if (cur && cur !== el) reset(cur);
      cur = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (last.clientX - r.left) / r.width - 0.5; // -0.5 ~ 0.5
      const y = (last.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--rx", (x * 2).toFixed(3));
      el.style.setProperty("--ry", (y * 2).toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (cur) reset(cur);
      cur = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return null;
}
