"use client";

import { useEffect, useRef } from "react";

/**
 * 화면 전체 물결선 — 어디든 누르면 그 자리에서 가는 동그라미 세 겹이 퍼져 나가 사라진다.
 * 링크 · 버튼에 올리면 그 가운데서 작은 물결 한 번. 화면 위에 덮인 캔버스(마우스는 통과).
 */
type Ring = { x: number; y: number; t: number; big: boolean };

export default function RippleRings() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d")!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dpr = 1;
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = innerWidth * dpr;
      cv.height = innerHeight * dpr;
    };
    size();
    window.addEventListener("resize", size);
    const rings: Ring[] = [];
    let raf = 0;
    const ink = getComputedStyle(cv).color || "#121414";
    const loop = (now: number) => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        const life = r.big ? 1600 : 900;
        const p = (now - r.t) / life;
        if (p >= 1) { rings.splice(i, 1); continue; }
        for (let k = 0; k < (r.big ? 3 : 1); k++) {
          const q = p - k * 0.14;
          if (q <= 0) continue;
          const e = 1 - Math.pow(1 - q, 3);
          const rad = (r.big ? 140 : 46) * e * dpr;
          ctx.globalAlpha = (1 - q) * (r.big ? 0.55 : 0.4);
          ctx.strokeStyle = ink;
          ctx.lineWidth = dpr;
          ctx.beginPath();
          ctx.arc(r.x * dpr, r.y * dpr, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      raf = rings.length ? requestAnimationFrame(loop) : 0;
    };
    const add = (x: number, y: number, big: boolean) => {
      rings.push({ x, y, t: performance.now(), big });
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onDown = (e: PointerEvent) => add(e.clientX, e.clientY, true);
    let lastEl: Element | null = null;
    const onOver = (e: PointerEvent) => {
      const a = (e.target as Element | null)?.closest?.("a, button");
      if (a && a !== lastEl) {
        const b = a.getBoundingClientRect();
        add(b.left + b.width / 2, b.top + b.height / 2, false);
      }
      lastEl = a ?? null;
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerover", onOver);
    return () => {
      window.removeEventListener("resize", size);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <canvas ref={ref} className="rpr" aria-hidden="true" />;
}
