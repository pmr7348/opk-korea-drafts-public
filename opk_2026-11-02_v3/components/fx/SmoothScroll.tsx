"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * 전체 페이지 부드러운 스크롤 (Lenis, 10-29 PM). 화면 고정(sticky) · 스크롤 위치를 읽는 효과는 그대로 동작한다(진짜 스크롤을 움직이므로).
 * 다른 부품은 window.__lenis 로 멈춤 · 이동: 메뉴 열림(stop/start) · 고리 구간 스크롤 잡기(stop · scrollTo immediate).
 * 동작 줄이기면 켜지 않음. 페이지를 옮기면 맨 위로.
 */
declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export default function SmoothScroll() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    window.__lenis = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true, force: true });
  }, [path]);

  return null;
}
