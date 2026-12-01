"use client";

import { useEffect, useRef } from "react";

/**
 * 어두운 사진 구간 (motoya 의 「(地元の元気の元になれ。)」) — 긁힌 검은 바탕 위로 크기 · 속도가 다른 사진들이 떠오르고,
 * 가운데 흰 카드(브랜드 글 · 로고 · OPK 이야기)는 화면에 붙어 있다. (10-29 PM: 괄호 한 문장 → 브랜드 글) 사진마다 --sp(속도)로 스크롤보다 빠르게/느리게 움직인다.
 */
// g = 가운데 글 줄 끝에 살짝 닿게(l 왼쪽 · r 오른쪽) — 화면 폭과 상관없이 글 기준(가장 긴 줄 반폭 ≈ 230px, 30px 겹침)
type Ph = { src: string; x: number; y: number; w: number; sp: number; g?: "l" | "r" };

export default function MoScatter({ photos, children }: { photos: Ph[]; children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".mos-ph"));
    let raf = 0;
    const draw = () => {
      raf = 0;
      const H = window.innerHeight;
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > H + 100) return;
      const mid = r.top + r.height / 2 - H / 2;
      items.forEach((it) => {
        const sp = parseFloat(it.dataset.sp ?? "0");
        it.style.transform = `translate3d(0, ${(mid * sp).toFixed(1)}px, 0)`;
      });
    };
    const on = () => !raf && (raf = requestAnimationFrame(draw));
    draw();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <section ref={root} className="mos" data-tone="dark">
      <div className="mos-field" aria-hidden="true">
        {photos.map((p, i) => (
          <figure key={i} className="mos-ph" data-sp={p.sp} style={{ left: p.g === "l" ? `calc(50% - 200px - ${p.w}vw)` : p.g === "r" ? "calc(50% + 200px)" : `${p.x}%`, top: `${p.y}%`, width: `${p.w}vw` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt="" loading="lazy" />
          </figure>
        ))}
      </div>
      <div className="mos-pin">
        <div className="mos-card">{children}</div>
      </div>
    </section>
  );
}
