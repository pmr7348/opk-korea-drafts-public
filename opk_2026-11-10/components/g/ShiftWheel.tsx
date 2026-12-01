"use client";

import { useEffect } from "react";

/**
 * 11-19: 사이트 전체 가로 넘김 — Shift + 휠(또는 트랙패드 가로 밀기)을 마우스 아래 가로 스크롤 영역으로 보냄.
 * - 마우스 아래에서 위로 올라가며 가로로 넘칠 수 있는(overflow-x auto/scroll · 내용이 더 넓은) 첫 요소를 찾음
 * - 카드가 한 장씩 멈추는 줄(scroll-snap)은 한 번에 카드 한 장, 그 밖은 휠 양만큼 부드럽게
 * - 끝에 닿아 더 갈 곳이 없으면 그냥 둠(페이지 세로 스크롤로)
 * - window capture 단계에서 먼저 받아 Lenis(세로 부드러운 스크롤)로 새지 않게 막음
 * 공간 탭(RSpaceTabs)처럼 자기 휠 처리가 있는 곳은 그쪽이 먼저 처리하고 전파를 멈춤.
 */
const canScrollX = (el: Element) => {
  const cs = getComputedStyle(el);
  return /(auto|scroll)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 2;
};

function findScroller(start: EventTarget | null): HTMLElement | null {
  let el = start instanceof Element ? start : null;
  while (el && el !== document.body) {
    if (canScrollX(el)) return el as HTMLElement;
    el = el.parentElement;
  }
  return null;
}

export default function ShiftWheel() {
  useEffect(() => {
    const lock = new WeakMap<HTMLElement, number>();
    const onWheel = (e: WheelEvent) => {
      const horizontalSwipe = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!e.shiftKey && !horizontalSwipe) return;
      const dx = e.shiftKey ? e.deltaY || e.deltaX : e.deltaX;
      if (!dx) return;
      const sc = findScroller(e.target);
      if (!sc) return;
      const max = sc.scrollWidth - sc.clientWidth;
      if ((dx < 0 && sc.scrollLeft <= 1) || (dx > 0 && sc.scrollLeft >= max - 1)) return; // 끝 — 넘기지 않음
      e.preventDefault();
      e.stopPropagation();
      if (horizontalSwipe && !e.shiftKey) {
        sc.scrollLeft += dx; // 트랙패드 가로 밀기는 손 움직임 그대로
        return;
      }
      const snap = getComputedStyle(sc).scrollSnapType;
      if (snap && snap !== "none") {
        // 카드 한 장씩 — 휠 한 번(짧은 시간 안 여러 이벤트)을 한 장으로
        const now = performance.now();
        if (now < (lock.get(sc) ?? 0)) return;
        lock.set(sc, now + 420);
        const item = sc.firstElementChild as HTMLElement | null;
        const gap = parseFloat(getComputedStyle(sc).columnGap) || 0;
        const step = item ? item.getBoundingClientRect().width + gap : sc.clientWidth * 0.8;
        sc.scrollBy({ left: dx > 0 ? step : -step, behavior: "smooth" });
      } else {
        sc.scrollBy({ left: dx * 1.2, behavior: "auto" });
      }
    };
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    return () => window.removeEventListener("wheel", onWheel, { capture: true } as EventListenerOptions);
  }, []);
  return null;
}
