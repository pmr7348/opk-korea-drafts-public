"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * 스크롤 무대 — 키가 큰 구간(height) 안에 화면 높이의 고정 무대(.ss-pin)를 두고,
 * 구간을 내려가는 정도를 0~1 로 재서 CSS 변수 --p 로 넘긴다. 움직임은 전부 CSS 가 --p 로 계산.
 * (구간 위가 화면 위에 닿을 때 0, 구간 아래가 화면 아래에 닿을 때 1)
 */
export default function ScrollStage({ height = "300vh", className = "", children, id, chapter, outside }: { height?: string; className?: string; children: ReactNode; id?: string; chapter?: string; outside?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const set = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : r.top < 0 ? 1 : 0;
      el.style.setProperty("--p", p.toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    set();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section ref={ref} id={id} data-chapter={chapter} className={`scr ${className}`} style={{ height, ["--p" as string]: 0 } as CSSProperties}>
      <div className="scr-pin">{children}</div>
      {outside}
    </section>
  );
}
