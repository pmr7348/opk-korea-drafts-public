"use client";

import { useEffect } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * 홈 「원 레일」 연출 — 스크롤 하나로 묶음
 *  · 위 막대: 지금 위에 있는 구간이 밝으면 .lt(검은 글자)
 *  · 선언문([data-rl-rv]): 읽는 만큼 한 글자씩 밝아짐(--p)
 *  · 큰 낱말([data-rl-mq]): 옆으로 흐름(--x) + 끝에서 가로 띠 여섯 줄이 차오름(--w)
 *  · 공간에 단 문([data-rl-h]): 화면 고정 동안 가로로 흐름(--hx)
 *  · 우리의 방식([data-rl-appr]): 롤러가 돌며 지나감(--ap)
 *  · [data-rl-in]: 들어오면 떠오름
 */
export default function RailFx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".rl");
    if (!root) return;
    const ob = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), ob.unobserve(e.target))),
      { rootMargin: "0px 0px -10% 0px" },
    );
    root.querySelectorAll("[data-rl-in]").forEach((el) => ob.observe(el));

    const head = root.querySelector<HTMLElement>(".rl-head");
    const themed = Array.from(root.querySelectorAll<HTMLElement>("[data-rl-theme]"));
    const rvs = Array.from(root.querySelectorAll<HTMLElement>("[data-rl-rv]"));
    const mq = root.querySelector<HTMLElement>("[data-rl-mq]");
    const hs = root.querySelector<HTMLElement>("[data-rl-h]");
    const htr = hs?.querySelector<HTMLElement>(".rl-work-tr");
    const appr = root.querySelector<HTMLElement>("[data-rl-appr]");
    // 가로 흐름 구간 높이 = 흐를 거리만큼
    const sizeH = () => {
      if (!hs || !htr) return;
      if (window.innerWidth < 900) {
        hs.style.height = "";
        return;
      }
      const dist = Math.max(0, htr.scrollWidth - window.innerWidth);
      hs.style.height = `${window.innerHeight + dist}px`;
      hs.dataset.dist = String(dist);
    };
    sizeH();

    let raf = 0;
    const tick = () => {
      raf = 0;
      const H = window.innerHeight;
      // 위 막대 색
      let lt = false;
      for (const s of themed) {
        const r = s.getBoundingClientRect();
        if (r.top <= 40 && r.bottom > 40) {
          lt = s.dataset.rlTheme === "light";
          break;
        }
      }
      if (mq) {
        const r = mq.getBoundingClientRect();
        const p = clamp(-r.top / Math.max(1, r.height - H));
        if (p > 0.72 && r.top <= 40 && r.bottom > 40) lt = true; // 띠가 다 차오르면 밝음(이 구간이 위에 있을 때만)
      }
      // 히어로 끝 — 바퀴 안 검은 원이 화면을 거의 채우면 어두운 헤더로(--rz: RailRing)
      const ring = root.querySelector<HTMLElement>("[data-rl-ring]");
      if (lt && ring && ring.getBoundingClientRect().bottom > 40 && parseFloat(ring.style.getPropertyValue("--rz") || "0") > 0.55) lt = false;
      head?.classList.toggle("is-light", lt);
      // 선언문
      rvs.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = clamp((H * 0.85 - r.top) / (r.height + H * 0.35));
        el.style.setProperty("--p", p.toFixed(4));
      });
      // 큰 낱말 + 띠
      if (mq) {
        const r = mq.getBoundingClientRect();
        const p = clamp(-r.top / Math.max(1, r.height - H));
        mq.style.setProperty("--x", p.toFixed(4));
        mq.style.setProperty("--w", clamp((p - 0.45) / 0.4).toFixed(4));
      }
      // 가로 흐름
      if (hs && htr && window.innerWidth >= 900) {
        const r = hs.getBoundingClientRect();
        const dist = Number(hs.dataset.dist || 0);
        const p = clamp(-r.top / Math.max(1, r.height - H));
        htr.style.transform = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`;
      }
      // 우리의 방식
      if (appr) {
        const r = appr.getBoundingClientRect();
        appr.style.setProperty("--ap", clamp((H - r.top) / (r.height + H)).toFixed(4));
      }
    };
    const on = () => !raf && (raf = requestAnimationFrame(tick));
    const onResize = () => {
      sizeH();
      on();
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", onResize);
    // 이미지가 늦게 들어와 폭이 바뀌면 다시 잼
    const t = window.setTimeout(onResize, 1200);
    return () => {
      ob.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return null;
}
