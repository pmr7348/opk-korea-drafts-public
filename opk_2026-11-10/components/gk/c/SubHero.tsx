"use client";

import { useEffect, useRef } from "react";

/**
 * 서브페이지 첫 사진 — 홈 첫 화면(RHero)과 같은 문법 (10-28):
 * 흰 바탕 안에 사진이 액자처럼 들어 있고, 스크롤하면 액자가 화면 끝까지 넓어진다(--p). 다 넓어지면 왼쪽 아래에 영문 페이지 이름.
 * 예전(10-27): 사진 위 흰 띠에 큰 영문이 뚫려 있던 방식.
 */
export default function SubHero({ src, alt, word, note }: { src: string; alt: string; word: string; note?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    let raf = 0;
    let goal = 0;
    let cur = 0;
    let loop = 0;
    let bEl: HTMLElement | null = null;
    let bTop = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const follow = () => {
      loop = 0;
      if (!bEl) return;
      const d = goal - cur;
      cur = reduce || Math.abs(d) < 0.001 ? goal : cur + d * 0.14;
      const vh = window.innerHeight;
      const ty = bTop > 0 && bTop < vh ? -bTop : 0; // 걷히는 동안 B 를 화면 맨 위에 붙여 둠
      bEl.dataset.ty = String(-ty);
      bEl.style.transform = ty ? `translateY(${ty}px)` : "";
      bEl.style.clipPath = cur >= 1 || bTop <= 0 ? "none" : `inset(${((1 - cur) * vh).toFixed(1)}px 0 0 0)`;
      if (cur !== goal) loop = requestAnimationFrame(follow);
    };
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const wide = window.matchMedia("(min-width: 901px)").matches;
      // 11-10: 넓은 화면은 끝 100svh 가 「덮기」 시간 — 넓어짐 계산에서 뺀다
      const tail = 0; // 11-10: 서브 덮기는 깨져서 뺌
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh - tail)));
      el.style.setProperty("--p", p.toFixed(4));
      // 다음 구간(B)이 고정된 사진 위를 아래에서 위로 덮음 — B 내용은 화면 맨 위에 붙어 가만히, 가리던 막의 윗선만 걷힘 (홈 CoverFx 와 같은 곡선)
      const b = null as HTMLElement | null; // 덮기 꺼 둠 (예전: el.nextElementSibling)
      if (b) {
        if (!wide) {
          b.style.transform = "";
          b.style.clipPath = "";
          return;
        }
        const top = b.getBoundingClientRect().top + (parseFloat(b.dataset.ty || "0") || 0); // 옮기기 전 자리
        const t = Math.min(1, Math.max(0, 1 - top / vh));
        goal = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        bEl = b;
        bTop = top;
        if (!loop) loop = requestAnimationFrame(follow);
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(loop);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <figure ref={ref} className="sbr-hero">
      <div className="sbr-hero-stage">
        <div className="sbr-hero-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} />
          <i className="sbr-hero-shade" aria-hidden="true" />
          <p className="sbr-hero-word" aria-hidden="true">
            {word}
          </p>
          {note && <figcaption className="sbx-image-note">{note}</figcaption>}
        </div>
      </div>
    </figure>
  );
}
