"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const GLYPH = "ABCDEFGHJKLMNOPRSTUVWXYZ0123456789#/_+";

/** 글자 섞였다가 왼쪽부터 제자리  */
function scramble(el: HTMLElement, ms = 600) {
  const final = el.dataset.t ?? (el.dataset.t = el.textContent ?? "");
  const t0 = performance.now();
  const run = (now: number) => {
    const k = clamp((now - t0) / ms);
    const fixed = Math.floor(final.length * k);
    el.textContent = final
      .split("")
      .map((c, i) => (i < fixed || c === " " || /[가-힣()]/.test(c) ? c : GLYPH[(Math.random() * GLYPH.length) | 0]))
      .join("");
    if (k < 1) requestAnimationFrame(run);
  };
  requestAnimationFrame(run);
}

/**
 * 서브페이지 스크롤 연출 — 레이아웃에 하나, .sub.sm 이 있을 때만 일함:
 *  ② [data-fx-grow] (넓은 사진) — 화면 아래에서 들어오며 --r 0→1: 작게 시작해 화면 폭으로 커짐
 *  ③ [data-fx-sc] — 화면에 들어오면 글자가 한 번 섞였다 풀림
 */
export default function SubFx() {
  const path = usePathname();
  useEffect(() => {
    if (!document.querySelector(".sub.sm")) return;
    const grows = Array.from(document.querySelectorAll<HTMLElement>(".sub.sm [data-fx-grow]"));
    // 구간 제목 · 숫자는 화면 가운데 올수록 굵게(--w, Pretendard Variable)
    const vws = Array.from(document.querySelectorAll<HTMLElement>(".sub.sm :is(.sm-sec-head h2, .sm-split-l h2, .sm-stat-v)"));
    let raf = 0;
    const tick = () => {
      raf = 0;
      const H = window.innerHeight;
      for (const v of vws) {
        const r = v.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - H * 0.5) / (H * 0.4);
        const k = clamp(1 - d);
        const base = v.classList.contains("sm-stat-v") ? 300 : 400;
        v.style.setProperty("--w", String(Math.round(base + (800 - base) * k * k * (3 - 2 * k))));
      }
      for (const g of grows) {
        const r = g.getBoundingClientRect();
        g.style.setProperty("--r", clamp((H - r.top) / (H * 0.85)).toFixed(3));
      }
    };
    const on = () => !raf && (raf = requestAnimationFrame(tick));
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          scramble(e.target as HTMLElement);
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".sub.sm [data-fx-sc]").forEach((el) => io.observe(el));
    document.documentElement.classList.add("dark-sub");
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      io.disconnect();
      document.documentElement.classList.remove("dark-sub");
    };
  }, [path]);
  return null;
}
