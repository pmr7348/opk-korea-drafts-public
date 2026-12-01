"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 첫 방문 프리로더 v3 (nice.co.kr 참고) — 화면을 격자대로 6칸(왼쪽 여백 · 4칸 · 오른쪽 여백) 검은 판이 덮고,
 * 1칸 아래에 00% → 100%. 다 차면 칸마다 조금씩 늦게 위로 걷힌다 → 아래 홈 첫 화면의 흰 칸들도 이어서 걷힌다(home-g.css).
 * 페이지를 새로 불러올 때(첫 접속 · 새로고침)마다. 최소 1.6초, 페이지가 늦어도 최대 6초면 걷힌다.
 * v2(1px 상자) 버전: _assets/legacy-pages/v3/Preloader-v2.tsx.txt
 */
const MIN = 1600;
const MAX = 6000;

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"run" | "out" | "gone">("run");
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("pl-lock");
    const t0 = performance.now();
    let done = false;
    let raf = 0;
    const tick = () => {
      const loaded = document.readyState === "complete";
      const t = performance.now() - t0;
      const p = Math.min(1, loaded ? t / MIN : Math.min(0.9, t / MAX));
      ref.current?.style.setProperty("--pl", p.toFixed(3));
      const n = ref.current?.querySelector(".pl-n");
      if (n) n.textContent = `${String(Math.round(p * 100)).padStart(2, "0")}%`;
      if (p >= 1 || t > MAX) return finish();
      raf = requestAnimationFrame(tick);
    };
    const finish = () => {
      if (done) return;
      done = true;
      setTimeout(() => {
        setState("out");
        html.classList.remove("pl-lock");
        // 주소에 #자리가 있으면 그 자리로(공유 링크 · 「왜 이렇게 부드럽지?」 등), 없으면 맨 위 (QA 11-23 앵커)
        const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
        if (target) target.scrollIntoView();
        else window.scrollTo(0, 0);
        setTimeout(() => setState("gone"), 1400);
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
    <div ref={ref} className={`pl${state === "out" ? " out" : ""}`} aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <i key={i} style={{ ["--i" as string]: i }} />
      ))}
      <div className="pl-in">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/opk-logo-white.svg" alt="" />
        <b className="pl-n">00%</b>
        <span className="pl-bar" />
      </div>
    </div>
  );
}
