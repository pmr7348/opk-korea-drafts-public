"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * 스크롤 속도 차이(패럴랙스) — [data-speed] 요소가 화면 가운데에서 떨어진 거리 × speed 만큼 위아래로 밀린다(--py, px).
 * speed > 0 이면 스크롤보다 늦게(아래로 처짐), < 0 이면 빠르게 올라온다. transform은 CSS에서 var(--py)로 쓴다.
 * 동작 줄이기 설정이면 쓰지 않는다. 페이지를 옮길 때마다 다시 건다.
 */
export default function GParallax() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-speed]"));
    if (!els.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) continue;
        // 레이아웃 위치 기준(이미 밀린 만큼 빼고)으로 계산해야 흔들리지 않는다
        const prev = Number(el.dataset.py || 0);
        const mid = r.top - prev + r.height / 2 - vh / 2;
        const py = mid * Number(el.dataset.speed);
        el.dataset.py = String(py);
        el.style.setProperty("--py", `${py.toFixed(1)}px`);
      }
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
  }, [path]);
  return null;
}
