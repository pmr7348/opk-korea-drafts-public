"use client";

import { useEffect } from "react";

/**
 * 11-10 「덮기」 전환 (nudot식) — [data-cover] 구간(B)이 앞 구간(A) 위를 아래에서 위로 덮는다.
 * A · B 둘 다 화면에 고정(A는 끝 85vh 고정 data-tail, B는 margin-top으로 같은 자리에서 시작하는 sticky 무대),
 * B 무대의 clip-path 윗선만 걷힌다 → 커튼이 아래에서 위로 걷히는 느낌, B 안 내용은 움직이지 않음.
 * t = (B 위쪽이 화면 위를 지나간 거리) ÷ (화면 높이 × DIST) → easeInOutCubic → lerp(FOLLOW)로 살짝 늦게 따라붙음.
 * 넓은 화면만(좁은 화면은 A가 고정 구간이 아님). 「동작 줄이기」면 따라붙기 없이 바로.
 *
 * 조절값: DIST(걷히는 거리, 짧을수록 빨리) · FOLLOW(작을수록 더 미끄럽게) · ease(속도 곡선)
 */
const DIST = 0.85;
const FOLLOW = 0.14;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // 1/3 → 약 12%, 2/3 → 약 80%

export default function CoverFx() {
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-cover]")).map((sec) => ({
      sec,
      stage: sec.querySelector<HTMLElement>("[data-cover-stage]"),
      cur: 0,
      goal: 0,
    }));
    let raf = 0;
    const apply = (it: (typeof items)[number]) => {
      if (!it.stage) return;
      // 다 걷히면 꼭 "none" — 빈 값이면 CSS 기본값(가려진 상태)으로 돌아감
      it.stage.style.clipPath = it.cur >= 1 ? "none" : `inset(${((1 - it.cur) * 100).toFixed(3)}% 0 0 0)`;
    };
    const frame = () => {
      raf = 0;
      let again = false;
      for (const it of items) {
        const d = it.goal - it.cur;
        if (reduce || Math.abs(d) < 0.0008) it.cur = it.goal;
        else {
          it.cur += d * FOLLOW;
          again = true;
        }
        apply(it);
      }
      if (again) raf = requestAnimationFrame(frame);
    };
    const measure = () => {
      const vh = window.innerHeight;
      for (const it of items) {
        if (!mq.matches) {
          it.cur = it.goal = 1;
          continue;
        }
        const t = Math.min(1, Math.max(0, -it.sec.getBoundingClientRect().top / (vh * DIST)));
        it.goal = ease(t);
      }
      if (!raf) raf = requestAnimationFrame(frame);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, []);
  return null;
}
