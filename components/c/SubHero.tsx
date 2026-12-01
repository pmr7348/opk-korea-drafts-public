"use client";

import { useEffect, useRef } from "react";

/**
 * 서브페이지 첫 사진 — v3 (홈 문 방식 슬라이드와 같은 문법): 화면에 고정된 채, 격자 2~3칸 크기 상자에서 화면 끝까지 넓어진다(--p).
 * 다 넓어지면 1칸 아래에 큰 영문 페이지 이름이 올라온다. v2(액자) 버전: _assets/legacy-pages/v3/SubHero-v2.tsx.txt
 */
export default function SubHero({ src, alt, word, note }: { src: string; alt: string; word: string; note?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      // 구간 위가 화면 아래쪽 20%에 들어올 때부터 (구간 높이 - 화면 높이)만큼 0 → 1
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.2 - r.top) / Math.max(1, r.height - vh * 0.8)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <figure ref={ref} className="sg-hero">
      <div className="sg-hero-stage">
        <div className="sg-hero-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} />
        </div>
        <p className="g4 sg-hero-word" aria-hidden="true">
          <span>{word}</span>
        </p>
        {/* 11-27: figcaption 은 figure 바로 아래에만 올 수 있어 span 으로(모양은 클래스 그대로, a11y-issues-1126) */}
        {note && <span className="sg-note">{note}</span>}
      </div>
    </figure>
  );
}
