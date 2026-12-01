"use client";

import { useEffect } from "react";

/**
 * 터치 기기(마우스 올림이 없음)에서 화면 가운데 들어온 항목에 .play 를 붙인다 — 모션 규칙 「PC 는 올릴 때, 모바일은 가운데 올 때」 (11/06).
 * selector 로 고른 요소마다 따로 본다. 마우스 기기 · 움직임 줄이기 설정에서는 아무것도 하지 않는다.
 */
export default function PlayInView({ selector }: { selector: string }) {
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("play", e.isIntersecting)), { rootMargin: "-35% 0px -35% 0px" });
    document.querySelectorAll(selector).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selector]);
  return null;
}
