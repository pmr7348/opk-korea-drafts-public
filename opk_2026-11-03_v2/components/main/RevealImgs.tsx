"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * 카드 사진이 화면에 들어올 때 — 가운데 작은 네모에서 시작해 사진 틀 전체로 커지며 나온다 (홈 「OPK 한눈에」 사진과 같은 방식).
 * 같은 줄의 카드는 왼쪽 칸부터 0.1초 간격으로 한 장씩. 대상: .sbx-cards · .dl-grid · .sk-row(왜 이렇게 부드럽지?) 의 figure
 */
const SEL = ".sbx-cards figure, .dl-grid figure, .sk-row figure, .sbx-band, .sbx-pair, .sbx-split-l, .sbx-grid4";

export default function RevealImgs() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let io: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;
    const seen = new WeakSet<Element>();
    const arm = () => {
      document.querySelectorAll<HTMLElement>(SEL).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        el.classList.add("rv");
        io?.observe(el);
      });
    };
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          // 줄 안에서 몇 번째 칸인지 — 왼쪽 칸부터 0.1초씩 늦게
          const li = el.closest("li");
          const ul = li?.parentElement;
          const cols = ul ? getComputedStyle(ul).gridTemplateColumns.split(" ").filter(Boolean).length || 1 : 1;
          const idx = li && ul ? Array.prototype.indexOf.call(ul.children, li) : 0;
          // 카드 묶음(.sbx-cards)은 한 장씩 또렷하게 0.22초, 도어 목록은 0.1초 간격
          const gap = el.closest(".sbx-cards") ? 220 : 100;
          el.style.setProperty("--rv-d", `${(idx % cols) * gap}ms`);
          io?.unobserve(el);
          // 묶음 안 사진이 모두 받아진 뒤에 열기 — 빈 틀이 열렸다가 사진이 제각각 늦게 뜨지 않게, 순서(0.22초 간격)대로 (최대 1.5초 기다림)
          const imgs = Array.from(el.querySelectorAll("img")).filter((im) => !im.complete);
          if (!imgs.length) return el.classList.add("rv-in");
          let left = imgs.length;
          const go = () => el.classList.add("rv-in");
          const one = () => --left <= 0 && go();
          imgs.forEach((im) => {
            im.loading = "eager";
            im.addEventListener("load", one, { once: true });
            im.addEventListener("error", one, { once: true });
          });
          window.setTimeout(go, 1500);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
    );
    arm();
    // 도어 목록처럼 걸러서 다시 그려지는 카드도 잡는다
    mo = new MutationObserver(arm);
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true });
    return () => {
      io?.disconnect();
      mo?.disconnect();
    };
  }, [path]);
  return null;
}
