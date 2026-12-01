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

export default function MoLenis() {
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
    // 주소에 #위치가 있으면(브랜드 #smooth 등) 맨 위 대신 그 구간으로
    const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    window.__lenis?.scrollTo(target ?? 0, { immediate: true, force: true, offset: target ? -90 : 0 });
    if (!target) return;
    // 다른 페이지에서 #구간으로 올 때는 사진 · 등장 효과로 위치가 늦게 정해짐 → 잠시 뒤 한 번 더 맞춤
    const ts = [350, 1000].map((ms) => setTimeout(() => window.__lenis?.scrollTo(target, { immediate: true, force: true, offset: -90 }), ms));
    return () => ts.forEach(clearTimeout);
  }, [path]);

  return null;
}
