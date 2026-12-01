"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * 11-10: 서브페이지 전체에 홈 컨셉 등장 효과 — 페이지마다 따로 만든 구간(BrandSections · EntSections · DoorsList …)까지.
 * .sub 바로 아래 구간과 그 안 h2 · 목록을 찾아 .sf 를 붙이고, 화면에 들어오면 .sf-in (홈 「Close softly」처럼 흐림 → 또렷 · 아래에서 올라옴).
 * 이미 data-rv 로 다루는 공통 부품(SubHead · SubSecHead …)은 건너뜀. 모양은 sub-home.css.
 */
export default function SubFx() {
  const path = usePathname();
  useEffect(() => {
    if (path === "/") return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("sxr-in");
          io.unobserve(e.target);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const arm = () => {
      const root = document.querySelector(".sub");
      if (!root) return;
      const els: Element[] = [];
      root.querySelectorAll(":scope > section, :scope > div:not(.subh):not(.czp-shade), :scope > nav").forEach((sec) => {
        if (sec.hasAttribute("data-rv") || sec.closest("[data-rv]") || sec.classList.contains("sbr-hero")) return;
        // 11-16: data-no-sxr 안은 등장 효과 없이 바로 보임(자료실 카드 등 — 자체 「더 보기」 효과를 씀)
        // 구간 안 제목 · 카드 목록은 따로, 나머지는 구간 통째로
        const parts = sec.querySelectorAll(":scope h2, :scope ul, :scope ol, :scope figure, :scope table");
        if (parts.length) parts.forEach((p) => !p.closest("[data-rv], .sxr, [data-no-sxr]") && els.push(p));
        else els.push(sec);
      });
      els.forEach((el) => {
        if (el.classList.contains("sxr")) return;
        el.classList.add("sxr");
        if (el.matches("ul, ol")) el.classList.add("sxr-list");
        io.observe(el);
      });
    };
    // 11-10: 페이지 끝 CTA 덮기 — CTA 바로 앞 구간(과 이전·다음 줄)을 끝이 화면 아래에 닿은 순간부터 멈추게
    const pin = () => {
      const cta = document.querySelector(".sub > .sub-rw");
      const els: HTMLElement[] = [];
      let e = cta?.previousElementSibling as HTMLElement | null;
      if (e?.classList.contains("sbx-pager")) { els.push(e); e = e.previousElementSibling as HTMLElement | null; }
      if (e) els.push(e);
      const vh = window.innerHeight;
      let below = 0;
      els.forEach((el) => {
        el.classList.add("sx-pin");
        el.style.top = `${vh - below - el.offsetHeight}px`;
        below += el.offsetHeight;
      });
    };
    // CTA 가 올라오는 만큼 멈춘 앞 구간을 어둡게 (--dim 0 → 1)
    let raf = 0;
    const dim = () => {
      raf = 0;
      const cta = document.querySelector<HTMLElement>(".sub > .sub-rw");
      if (!cta) return;
      const vh = window.innerHeight;
      const q = Math.min(1, Math.max(0, (vh - cta.getBoundingClientRect().top) / vh));
      document.querySelectorAll<HTMLElement>(".sx-pin").forEach((el) => el.style.setProperty("--dim", q.toFixed(3)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(dim);
    };
    // 11-10: 앞 구간 고정(pin) · 어둡게(dim) 는 PM 요청으로 끔 — 앞 구간이 화면 아래에 붙어 불편
    void pin; void dim;
    const t = window.setTimeout(arm, 60);
    const t2 = 0;
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(t2);
      window.removeEventListener("resize", pin);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [path]);
  return null;
}
