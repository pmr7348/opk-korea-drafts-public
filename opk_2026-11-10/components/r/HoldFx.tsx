"use client";

import { useEffect } from "react";

/**
 * 11-13: 스크롤 한 번 잡기 — 아래로 내려가다 구간(selector)이 화면 맨 위에 딱 닿으면 그 자리에 맞춰 멈추고,
 * 구간 무대가 다 나타날 때까지(.in 이 붙은 뒤 HOLD_MS) 스크롤을 잠깐 막았다가 풀어 준다. 그 뒤에 다음 구간이 덮으며 올라옴.
 * 한 페이지에 한 번만. 넓은 화면 · Lenis 있을 때만 (좁은 화면 · 「동작 줄이기」는 그대로).
 * 지금: 홈 「8 ways to open」(.rm) — 글자가 모이고 카드 이름 · 설명 줄까지 다 나온 뒤(약 2.2초) 「왜 부드럽지」가 올라옴.
 */
const HOLD_MS = 2300; // .rm-stage 등장: --mq 1.9s(+.1s) · --mc .9s(+1.3s) → 2.2s
const SNAP_S = 0.55;

export default function HoldFx({ selector, stage }: { selector: string; stage: string }) {
  useEffect(() => {
    if (!window.matchMedia("(min-width: 901px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sec = document.querySelector<HTMLElement>(selector);
    const st = sec?.querySelector<HTMLElement>(stage);
    if (!sec || !st) return;
    window.__opkNoHold = false;

    // 무대가 나타나기 시작한 시각
    let inAt = st.classList.contains("in") ? performance.now() : 0;
    const mo = new MutationObserver(() => {
      if (!inAt && st.classList.contains("in")) inAt = performance.now();
    });
    mo.observe(st, { attributes: true, attributeFilter: ["class"] });

    let done = false;
    let lastY = window.scrollY;
    let timer = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const down = y > lastY;
      lastY = y;
      if (done || !down) return;
      const top = sec.getBoundingClientRect().top;
      if (top > 0) return;
      // 11-16: 무드보드 열기처럼 코드가 스크롤을 옮기는 중이면 잡지 않고 끝
      if (window.__opkNoHold) {
        done = true;
        return;
      }
      // 화면 맨 위를 막 지났음 — 너무 많이 지나쳤으면(빠르게 훑고 지나감) 잡지 않음
      done = true;
      if (top < -window.innerHeight * 0.5) return;
      const lenis = window.__lenis;
      if (!lenis) return;
      const at = Math.round(y + top);
      lenis.scrollTo(at, { duration: SNAP_S, lock: true, force: true });
      const wait = Math.max(SNAP_S * 1000, (inAt ? inAt + HOLD_MS - performance.now() : HOLD_MS));
      window.setTimeout(() => lenis.stop(), SNAP_S * 1000);
      timer = window.setTimeout(() => lenis.start(), wait);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      mo.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.__lenis?.start();
    };
  }, [selector, stage]);
  return null;
}
