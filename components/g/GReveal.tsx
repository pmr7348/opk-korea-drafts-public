"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * [data-rv] 등장 — 화면에 들어오면 .in 한 번 (홈 · 서브 공통, 페이지를 옮길 때마다 다시 건다).
 * 서브페이지 머리(.sg-head)는 열자마자 칸 순서대로 올라온다(sub-g.css). v2의 RiseIn을 대신한다.
 */
export default function GReveal() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { threshold: 0.15 },
    );
    const arm = () => document.querySelectorAll("[data-rv]:not(.in)").forEach((el) => io.observe(el));
    arm();
    const mo = new MutationObserver(arm);
    mo.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [path]);
  return null;
}
