"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AiBadge, Badge } from "@/design-system/custom"; // 11-26: 사진 배지 / 꼬리표 = 디자인 시스템 부품

/**
 * 11-16: 도입 전 · 후 사진 비교 — 가운데 세로선(손잡이)을 끌면 왼쪽 = 도입 전, 오른쪽 = 도입 후가 드러남.
 * 처음엔 손잡이가 저절로 한 번 좌우로 오가며 「끌 수 있다」를 보여 줌. 아래 작은 사진을 누르면 다른 사례로.
 * 키보드: 손잡이에 초점 → ← → 로 이동. 같은 자리 · 같은 각도에서 찍은 사진 한 쌍이어야 자연스러움.
 */
export type BAPair = { title: string; sub?: string; before: string; after: string; draft?: boolean };

export default function BeforeAfterSlider({ pairs }: { pairs: BAPair[] }) {
  const [k, setK] = useState(0);
  const [x, setX] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const touched = useRef(false);
  const cur = pairs[k];

  const at = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setX(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  // 처음 화면에 들어오면 손잡이가 한 번 오갔다 가운데로 (사용자가 만지기 전까지만)
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => {
        if (touched.current) return;
        const t = (now - t0) / 6000; // 11-16: 2.4초 → 6초, 천천히 한 번 오감
        if (t >= 1) return setX(50);
        setX(50 + Math.sin(t * Math.PI * 2) * 18 * (1 - t * 0.3));
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="bas">
      <div
        ref={box}
        className="bas-stage"
        onPointerDown={(e) => {
          drag.current = true;
          touched.current = true;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          at(e.clientX);
        }}
        onPointerMove={(e) => drag.current && at(e.clientX)}
        onPointerUp={() => (drag.current = false)}
        onPointerCancel={() => (drag.current = false)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bas-after" src={cur.after} alt={`${cur.title} 도입 후`} draggable={false} />
        <div className="bas-before" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cur.before} alt={`${cur.title} 도입 전`} draggable={false} />
        </div>
        <Badge className="bas-tag b">Before</Badge>
        <Badge className="bas-tag a">After</Badge>
        {/* 11-19: 같은 자리 전 · 후 사진을 받기 전(draft)에는 연출 표시 — 클래스는 home-r.css .rh-staged 재사용 */}
        {cur.draft && <AiBadge className="rh-staged" />}
        <div className="bas-line" style={{ left: `${x}%` }}>
          <button
            type="button"
            className="bas-handle"
            role="slider"
            aria-label="도입 전 / 후 비교"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(x)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                touched.current = true;
                setX((v) => Math.min(100, Math.max(0, v + (e.key === "ArrowLeft" ? -5 : 5))));
              }
            }}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </button>
        </div>
      </div>
      {pairs.length > 1 && (
        <ul className="bas-thumbs" role="tablist" aria-label="예시 사진">
          {pairs.map((p, i) => (
            <li key={p.title}>
              <button
                type="button"
                role="tab"
                aria-selected={i === k}
                className={i === k ? "on" : undefined}
                onClick={() => {
                  setK(i);
                  setX(50);
                }}
              >
                <span className="bas-th">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.after} alt="" loading="lazy" />
                </span>
                <b>{p.title}</b>
                {p.sub && <small>{p.sub}</small>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
