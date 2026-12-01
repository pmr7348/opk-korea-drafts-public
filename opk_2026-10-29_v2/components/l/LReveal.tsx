"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * 서브페이지 등장 — 홈 풀페이지 면 등장(LFull .fp-in)과 같은 결을 세로 스크롤 페이지에:
 * 구간(머리 · 구간 · 띠 · 목록)이 화면에 들어오면 그 안의 라벨 · 문단 · 목록 · 카드가 차례로(--fi) 아래에서 떠오르고,
 * 사진은 왼쪽부터 한 장씩 걷히듯(clip-path) 드러난다. 한 번만. 모양은 l2.css .lv-*
 */
const BLOCK = ".sub > *";
const ITEM =
  ".se-crumbs, .se-tabs li, .se-main-r > *, .se-meta > div, .sg-sec-note, .sg-sec-link, .sg-split-r > p, .sg-split-r > .sg-box, .sg-box dl > div, .sg-stats li, .sg-cards li, .dl-tabs, .dl-chips, .dl-grid li, .sg-pager a, .sg-band-k, .sg-band-r, .sub-side, .sub-main, .bd-row, .sbx-prose";
const IMG = ".sg-cards figure, .dl-grid figure, .sg-grid4 img, .sg-pair img, .sg-split-l figure, .sg-photo";

export default function LReveal() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const blocks = Array.from(document.querySelectorAll<HTMLElement>(BLOCK));
    if (!blocks.length) return;
    blocks.forEach((b) => {
      b.querySelectorAll<HTMLElement>(ITEM).forEach((e, k) => (e.classList.add("lv-i"), e.style.setProperty("--fi", String(Math.min(k, 12)))));
      b.querySelectorAll<HTMLElement>(IMG).forEach((e, k) => (e.classList.add("lv-p"), e.style.setProperty("--pk", String(Math.min(k, 8)))));
      b.classList.add("lv");
    });
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          const t = (e.target as HTMLElement).closest(".lv") ?? e.target;
          // 제목 점 모이기(LDust)와 같은 순간에: 로딩 화면이 걷힌 뒤, 큰 메뉴 옆 큐브(LCube) 중이면 반쯤 돈 뒤
          const go = () => {
            const html = document.documentElement;
            if (html.classList.contains("pl-lock")) return void setTimeout(go, 30);
            setTimeout(() => t.classList.add("lv-in"), html.classList.contains("cube-x") ? 420 : 0);
          };
          document.fonts.ready.then(go);
        }),
      { threshold: 0, rootMargin: "0px 0px -20% 0px" },
    );
    // 구간 전체가 아니라 그 안의 첫 내용(제목 · 첫 글 · 첫 사진)이 화면 아래 20% 위로 올라오면 시작 — 구간 위 큰 여백 때문에
    // 화면 맨 아래에서 이미 다 떠올라 버려 효과가 안 보이던 것(10-29)
    blocks.forEach((b) => io.observe(b.querySelector<HTMLElement>("h1, h2, .se-word, .lv-i, .lv-p") ?? b));
    return () => io.disconnect();
  }, [path]);
  return null;
}
