"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * 가로로 흐르는 장 — ScrollStage 안에 넣으면, 세로 스크롤(--p 0→1)만큼 줄이 왼쪽으로 흘러간다.
 * 줄의 실제 넘치는 폭을 재서 --dx(px)로 넘김: transform = translateX(-p × dx).
 */
export default function HTrack({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => el.style.setProperty("--dx", `${Math.max(0, el.scrollWidth - (el.parentElement?.clientWidth ?? window.innerWidth))}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className={`htr ${className}`}>
      {children}
    </div>
  );
}
