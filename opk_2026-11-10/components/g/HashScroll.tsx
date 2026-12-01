"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * 11-19: 주소 끝 #이름(예: /doors#finder · 메뉴 「맞는 문 찾기」)으로 들어오면 그 구간이 보이게 이동.
 * - 다른 페이지에서 올 때: 프리로더가 걷히고(html.pl-lock 풀림) 화면이 자리 잡은 뒤 부드럽게 이동 (머리 높이 + 16 만큼 위 여백)
 * - 같은 페이지 안 #링크: 페이지를 다시 그리지 않고 그 자리로 부드럽게
 * Lenis(부드러운 스크롤)가 있으면 Lenis 로, 없으면 브라우저 기본 부드러운 스크롤로.
 */
type LenisLike = { scrollTo: (y: number, o?: object) => void };

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return false;
  const el = document.getElementById(id);
  if (!el) return false;
  const hh = document.querySelector<HTMLElement>(".ch-in")?.offsetHeight ?? 72;
  const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - hh - 16);
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) lenis.scrollTo(y, { duration: 1.1, force: true });
  else window.scrollTo({ top: y, behavior: "smooth" });
  return true;
}

export default function HashScroll() {
  const path = usePathname();

  // 페이지에 들어왔을 때(첫 접속 · 다른 페이지에서 이동) 주소에 #이 있으면
  useEffect(() => {
    if (!location.hash) return;
    let t = 0;
    let tries = 0;
    const wait = () => {
      tries += 1;
      const locked = document.documentElement.classList.contains("pl-lock");
      // 프리로더가 걷힐 때까지, 그리고 구간이 아직 안 그려졌으면 잠깐 더 기다림(최대 약 8초)
      if ((locked || !document.getElementById(decodeURIComponent(location.hash.slice(1)))) && tries < 50) {
        t = window.setTimeout(wait, 160);
        return;
      }
      t = window.setTimeout(() => scrollToHash(location.hash), 260);
    };
    t = window.setTimeout(wait, 120);
    return () => window.clearTimeout(t);
  }, [path]);

  // 같은 페이지 안 #링크
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      if (!document.getElementById(decodeURIComponent(url.hash.slice(1)))) return;
      e.preventDefault();
      history.pushState(history.state, "", url.pathname + url.search + url.hash);
      // 전체 메뉴 · 큰 메뉴가 열려 있으면 닫히는 동안(스크롤 잠김) 기다렸다가
      window.setTimeout(() => scrollToHash(url.hash), document.querySelector(".fm, .cm.open, .ch.dropping") ? 450 : 0);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
