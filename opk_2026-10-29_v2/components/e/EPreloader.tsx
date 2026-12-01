"use client";

import { useEffect, useRef, useState } from "react";

/**
 * v4 프리로더 — 흰 화면 가운데 「opk *korea*」, 아래 작은 숫자 000 → 100. 다 차면 판이 위로 걷힌다.
 * 첫 접속 · 새로고침마다. 최소 1.2초, 늦어도 5초면 걷힌다. (v3 격자 프리로더: components/r/Preloader)
 */
const MIN = 1200;
const MAX = 5000;

export default function EPreloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"run" | "out" | "gone">("run");
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("pl-lock");
    const t0 = performance.now();
    let done = false;
    let raf = 0;
    const tick = () => {
      const t = performance.now() - t0;
      const p = Math.min(1, document.readyState === "complete" ? t / MIN : Math.min(0.9, t / MAX));
      const n = ref.current?.querySelector(".epl-n");
      if (n) n.textContent = String(Math.round(p * 100)).padStart(3, "0");
      if (p >= 1 || t > MAX) return finish();
      raf = requestAnimationFrame(tick);
    };
    const finish = () => {
      if (done) return;
      done = true;
      setTimeout(() => {
        setState("out");
        window.scrollTo(0, 0);
        html.classList.remove("pl-lock");
        setTimeout(() => setState("gone"), 1200);
      }, 150);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("pl-lock");
    };
  }, []);

  if (state === "gone") return null;
  return (
    <div ref={ref} className={`epl${state === "out" ? " out" : ""}`} aria-hidden="true">
      <p className="epl-w">
        opk <em className="ser">korea</em>
      </p>
      <p className="epl-b">
        <span>(Loading)</span>
        <b className="epl-n">000</b>
      </p>
    </div>
  );
}
