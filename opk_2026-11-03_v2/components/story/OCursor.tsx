"use client";

import { useEffect, useRef } from "react";

/**
 * 로고 o 커서 — 마우스를 천천히 따라오는 로고 o(아래 틈이 뚫린 고리).
 * 링크 · 버튼에 올리면 고리가 커지고, 사진 위에서는 더 크게 벌어진다. 터치 기기에서는 쓰지 않음.
 */
export default function OCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!;
    let mx = -100, my = -100, x = mx, y = my, s = 1, ts = 1;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const t = e.target as Element | null;
      ts = t?.closest?.("a, button, [role='button'], summary") ? 2.6 : t?.closest?.("img") ? 1.8 : 1;
      el.classList.add("on");
    };
    const onLeave = () => el.classList.remove("on");
    const onDown = () => (ts *= 0.8);
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      x += (mx - x) * 0.2;
      y += (my - y) * 0.2;
      s += (ts - s) * 0.18;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${s.toFixed(3)})`;
    };
    raf = requestAnimationFrame(loop);
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return <div ref={ref} className="ocur o-ring" aria-hidden="true" />;
}
