"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * 무신사 「누구나 자신만의 스타일을…」 구간처럼 — 흰 화면 가운데 두 줄 문장 + 버튼,
 * 사진 카드들이 서로 다른 속도로 아래에서 위로 지나간다(일부는 문장 위를 덮고 지나감).
 */
export type RisePhoto = { src: string; x: number; w: number; speed: number; delay: number; front?: boolean; ratio?: number };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function RiseStatement({ lines, cta, photos }: { lines: string[]; cta?: { href: string; label: string }; photos: RisePhoto[] }) {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(clamp(-r.top / Math.max(1, r.height - window.innerHeight)));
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
    <section ref={ref} className="rise" style={{ height: "300vh" }}>
      <div className="rise-stage">
        <div className="rise-copy">
          {lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
          {cta && (
            <Link href={cta.href} className="rise-cta">
              {cta.label} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        {photos.map((ph, i) => {
          // 화면 아래(110vh) → 위(-60vh)로, 각자 속도 · 시작 시점이 다르다
          const t = clamp((p - ph.delay) * ph.speed, 0, 1);
          const y = 110 - t * 175;
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={ph.src}
              alt=""
              loading="lazy"
              className={`rise-ph${ph.front ? " front" : ""}`}
              style={{ left: `${ph.x}%`, width: ph.w, aspectRatio: String(ph.ratio ?? 4 / 3), transform: `translate(-50%, ${y}vh)` }}
            />
          );
        })}
      </div>
    </section>
  );
}
