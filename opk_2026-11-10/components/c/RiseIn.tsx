"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * 페이지를 열거나 이동했을 때 — 로더 없이, 화면에 보이는 글자 · 사진이 위에서부터 차례로 살짝 올라온다.
 * (예전 PageTransition의 riseIn만 남김. 검은 띠 전환은 뺐다) 홈(/)에서는 쓰지 않는다
 */
const RISE = [
  "main .sub-crumbs",
  "main .subh-tabs",
  "main .subh-en",
  "main h1",
  "main h2",
  "main h3",
  "main p",
  "main .subh-meta",
  "main .sbx-photo",
  "main .sbx-stats li",
  "main .sbx-box",
  "main .sbx-cards li",
  "main .dl-grid li",
  "main .dl-chips",
  "main .sbx-more",
  "main .hh-copy",
  "main .cf-sec",
  "main .sub-notice",
].join(",");

export default function RiseIn() {
  const path = usePathname();
  useEffect(() => {
    if (path === "/" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const run = () => {
      const vh = window.innerHeight;
      const picked: HTMLElement[] = [];
      for (const el of Array.from(document.querySelectorAll<HTMLElement>(RISE))) {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh || r.width === 0) continue;
        if (el.closest("[data-rv]")) continue; // 11-06 이식 부품은 [data-rv](GReveal)로 따로 등장
        if (picked.some((p) => p.contains(el))) continue; // 이미 고른 요소 안의 것은 함께 움직임
        picked.push(el);
      }
      picked
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left)
        .slice(0, 40)
        .forEach((el, i) => {
          el.animate(
            [
              { transform: "translateY(36px)", opacity: 0 },
              { transform: "translateY(0)", opacity: 1 },
            ],
            { duration: 900, delay: 40 + Math.min(i, 14) * 50, easing: "cubic-bezier(0.2, 0.75, 0.2, 1)", fill: "backwards" },
          );
        });
    };
    const id = requestAnimationFrame(run);
    return () => cancelAnimationFrame(id);
  }, [path]);
  return null;
}
