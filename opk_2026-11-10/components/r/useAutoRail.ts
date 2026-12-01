"use client";

import { useCallback, useEffect, type RefObject } from "react";

/**
 * 11-27 a-2: 가로 넘김 목록(scroll-snap 으로 만든 ul) 자동 넘김 — 홈 문 디자인 갤러리 · 무드보드가 같이 씀.
 * - 화면에 보일 때만, `ms` 마다 한 장씩 넘김. 끝에 닿으면 처음으로.
 * - 마우스를 올렸거나 · 손가락으로 만지는 중 · 키보드 초점이 안에 있으면 멈춤. 움직임 줄이기 설정이면 자동 넘김 없음.
 * - go(1 | -1) 는 화살표 버튼용(한 장씩).
 */
export function useAutoRail(ref: RefObject<HTMLElement | null>, ms = 4200) {
  const go = useCallback(
    (dir: 1 | -1) => {
      const r = ref.current;
      if (!r) return;
      const w = (r.firstElementChild as HTMLElement | null)?.offsetWidth ?? r.clientWidth / 2;
      const end = r.scrollWidth - r.clientWidth - 2;
      if (dir === 1 && r.scrollLeft >= end) r.scrollTo({ left: 0, behavior: "smooth" });
      else if (dir === -1 && r.scrollLeft <= 2) r.scrollTo({ left: end, behavior: "smooth" });
      else r.scrollBy({ left: dir * w, behavior: "smooth" });
    },
    [ref],
  );
  useEffect(() => {
    const r = ref.current;
    if (!r || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    let hold = false;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.3 });
    io.observe(r);
    const box = r.parentElement ?? r; // 화살표 위에 올려도 멈추게 감싼 곳 기준
    const on = () => (hold = true);
    const off = () => (hold = false);
    box.addEventListener("pointerenter", on);
    box.addEventListener("pointerleave", off);
    r.addEventListener("touchstart", on, { passive: true });
    r.addEventListener("touchend", () => window.setTimeout(off, 2500), { passive: true });
    box.addEventListener("focusin", on);
    box.addEventListener("focusout", off);
    const t = window.setInterval(() => {
      if (seen && !hold && document.visibilityState === "visible") go(1);
    }, ms);
    return () => {
      window.clearInterval(t);
      io.disconnect();
      box.removeEventListener("pointerenter", on);
      box.removeEventListener("pointerleave", off);
      r.removeEventListener("touchstart", on);
      box.removeEventListener("focusin", on);
      box.removeEventListener("focusout", off);
    };
  }, [ref, ms, go]);
  return go;
}
