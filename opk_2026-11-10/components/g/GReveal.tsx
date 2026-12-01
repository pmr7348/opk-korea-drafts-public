"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * [data-rv] 등장 — 화면에 들어오면 .in 한 번 (홈 · 서브 공통, 페이지를 옮길 때마다 다시 건다).
 * 시안 6에선 서브 이식 부품용(모양 sub-port.css), 홈(/)에선 쉬고 예전 RiseIn 과 함께 쓴다.
 */
export default function GReveal() {
  const path = usePathname();
  useEffect(() => {
    if (path === "/") return; // 시안 6 홈은 ScrollVars 가 [data-rv] 를 따로 다룸 (11-06 이식 — 홈은 건드리지 않음)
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
