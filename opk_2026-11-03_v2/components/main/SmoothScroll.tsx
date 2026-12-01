"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * 사이트 전체 부드러운 스크롤 (Lenis) — 휠 한 번에 조금 더 멀리, 짧게 따라붙어 빠르고 매끄럽게.
 * GSAP ScrollTrigger(홈 배경색)와 같은 박자로 돌림. #앵커 링크도 Lenis 로 이동.
 * 안쪽에서 따로 스크롤하는 곳(전체 메뉴 등)은 data-lenis-prevent 로 제외. 움직임 줄이기 설정이면 끔.
 */
export default function SmoothScroll() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1.35, touchMultiplier: 1.2, anchors: { offset: 0 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  // 페이지가 바뀌면 맨 위로
  useEffect(() => {
    (window as unknown as { __lenis?: Lenis }).__lenis?.scrollTo(0, { immediate: true });
  }, [path]);
  return null;
}
