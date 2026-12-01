"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 10-29 첫 방문 로딩 — 가운데 원본 로고, 아래 가는 선이 왼쪽부터 그어지고 끝에 초록 점이 따라간다(000 → 100).
 * 다 차면 선이 사라지고 판이 위로 걷힌다. 최소 1.2초, 늦어도 5초. (html.pl-lock 동안 다른 움직임은 멈춰 있다)
 */
const MIN = 1200;
const MAX = 5000;

export default function LLoader() {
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
      ref.current?.style.setProperty("--l", p.toFixed(3));
      const n = ref.current?.querySelector(".ll-n");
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
        setTimeout(() => setState("gone"), 1100);
      }, 200);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("pl-lock");
    };
  }, []);

  if (state === "gone") return null;
  return (
    <div ref={ref} className={`ll${state === "out" ? " out" : ""}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/opk-logo-dark.png" alt="" className="ll-logo" />
      <div className="ll-bar">
        <i />
        <b />
      </div>
      <p className="ll-row l-cap">
        <span>Door systems — since 1996</span>
        <span className="ll-n">000</span>
      </p>
    </div>
  );
}
