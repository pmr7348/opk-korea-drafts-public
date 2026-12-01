"use client";

import { useEffect } from "react";

/**
 * 홈 리뉴얼(10-28) 공통 스크롤 장치 — 컴포넌트마다 스크롤 코드를 두지 않고 여기 하나에서.
 * [data-sp] : 고정 구간(section 높이 > 화면). 지나간 비율 0~1을 --p 로, 단계가 있으면(data-steps) 지금 단계를 data-k 로.
 *             data-tail(vh)이 있으면 끝의 그만큼은 마지막 단계에 머문 채 고정 (다음 구간이 덮으며 올라오는 시간).
 * [data-rv] : 화면에 들어오면 .in 한 번 (글 · 사진 등장).
 * (헤더 흰/검은 글자는 components/c/HeaderTone 이 화면 밝기로 정한다)
 */
export default function ScrollVars() {
  useEffect(() => {
    const sps = Array.from(document.querySelectorAll<HTMLElement>("[data-sp]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of sps) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        // data-tail(vh): 구간 끝에 남겨 둔 고정 시간 — 다음 구간이 올라와 덮는 동안. 단계 계산에서는 뺀다
        const tail = (Number(el.dataset.tail || 0) * vh) / 100;
        // data-head(vh): 구간 앞쪽 덮기 시간 — 다 덮인 뒤부터 진행도 0→1
        const head = (Number(el.dataset.head || 0) * vh) / 100;
        const p = Math.min(1, Math.max(0, (-r.top - head) / Math.max(1, r.height - vh - tail - head)));
        el.style.setProperty("--p", p.toFixed(4));
        // 끝 고정 시간(tail) 안에서 얼마나 지났는지 0~1 → --q (덮이는 동안 어두워지기 등)
        if (tail) el.style.setProperty("--q", Math.min(1, Math.max(0, (-r.top - (r.height - vh - tail)) / tail)).toFixed(4));
        const n = Number(el.dataset.steps || 0);
        if (n) {
          const k = String(Math.min(n - 1, Math.floor(p * n)));
          if (el.dataset.k !== k) {
            el.dataset.k = k;
            el.dispatchEvent(new CustomEvent("rh-step", { detail: Number(k) }));
          }
        }
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);

    // 11-13: 보통은 1/4 이 보이면 등장. 키가 큰 구간은 data-rv-at 으로 더 일찍 (예: 30년 세 칸 — 늦으면 빈 검은 바탕이 먼저 보임)
    const ios = new Map<number, IntersectionObserver>();
    const ioFor = (threshold: number) => {
      let io = ios.get(threshold);
      if (!io) {
        io = new IntersectionObserver(
          (es, self) =>
            es.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("in");
                self.unobserve(e.target);
              }
            }),
          { threshold },
        );
        ios.set(threshold, io);
      }
      return io;
    };
    document.querySelectorAll<HTMLElement>("[data-rv]").forEach((el) => ioFor(Number(el.dataset.rvAt ?? 0.25)).observe(el));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      ios.forEach((io) => io.disconnect());
    };
  }, []);
  return null;
}

/** 단계가 바뀔 때 알려 주는 훅 — [data-sp][data-steps] 구간 안의 컴포넌트에서 */
export function useStep(ref: React.RefObject<HTMLElement | null>, set: (k: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = (e: Event) => set((e as CustomEvent<number>).detail);
    el.addEventListener("rh-step", on);
    return () => el.removeEventListener("rh-step", on);
  }, [ref, set]);
}
