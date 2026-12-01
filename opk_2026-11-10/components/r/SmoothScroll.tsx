"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * 11-10: 사이트 전체 Lenis 부드러운 스크롤.
 * - 맨 위 슬라이드(TopSlides)가 휠을 직접 처리한 이벤트는 건너뜀 → TopSlides 가 capture 단계에서 e.__opk = true 표시
 * - 프리로더 중(html.pl-lock) · 전체 메뉴 · 상담 메뉴 · [data-lenis-prevent] 안에서는 Lenis 쉼
 * - 터치는 기본(브라우저) 스크롤 그대로. 「동작 줄이기」면 켜지 않음
 * - 다른 곳에서 부드럽게 이동할 때: window.__lenis?.scrollTo(y)
 */
declare global {
  interface Window {
    __lenis?: Lenis;
    /** 11-16: 홈 무드보드로 이동할 때 HoldFx 스크롤 잡기를 건너뜀 */
    __opkNoHold?: boolean;
  }
}

export default function SmoothScroll() {
  const path = usePathname();
  // 11-10: 다른 페이지로 옮기면 항상 맨 위에서 시작
  useEffect(() => {
    // 방식 서브탭으로 옮긴 경우는 맨 위 대신 탭 줄 자리로
    if (window.__keepTab) {
      window.__keepTab = false;
      const tabs = document.querySelector<HTMLElement>(".mtabs");
      if (tabs) {
        const hh = document.querySelector<HTMLElement>(".ch-in")?.offsetHeight ?? 84;
        // 탭 줄은 sticky 라 붙어 있으면 제자리를 못 잼 — 바로 앞(머리) 아래 끝이 탭 줄의 제자리
        const prev = tabs.previousElementSibling as HTMLElement | null;
        const natural = prev ? prev.getBoundingClientRect().bottom + window.scrollY : tabs.getBoundingClientRect().top + window.scrollY;
        let y = Math.max(0, natural - hh);
        // 11-11: 탭 아래 넓어지는 사진(SubHero)이 있으면 — 사진이 화면 끝까지 다 넓어지고 영문 이름이 뜬 자리에서 시작
        const hero = document.querySelector<HTMLElement>(".sbr-hero");
        if (hero) {
          const vh = window.innerHeight;
          const top = hero.getBoundingClientRect().top + window.scrollY;
          y = Math.round(top + 0.62 * Math.max(0, hero.offsetHeight - vh));
        }
        window.__lenis?.scrollTo(y, { immediate: true, force: true });
        window.scrollTo(0, y);
        return;
      }
    }
    window.__lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [path]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      prevent: (node) => !!node.closest?.(".cm, .fab-menu, [data-lenis-prevent]"),
      virtualScroll: (data) => {
        const ev = data.event as Event & { __opk?: boolean };
        if (ev.__opk) return false;
        if (document.documentElement.classList.contains("pl-lock")) return false;
        return true;
      },
    });
    window.__lenis = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);
  return null;
}
