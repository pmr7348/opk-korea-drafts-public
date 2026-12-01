"use client";

import { useEffect, useRef } from "react";
import { fitCanvas, loopWhenVisible } from "./rand";

/**
 * 쇼룸 자리 — 점 격자 위의 한 점(파주). 그 점 둘레 점들이 커지고, 동그라미 파문이 천천히 퍼진다. 십자선 · 좌표 줄.
 * 마우스를 올리면 격자 점이 마우스 쪽으로도 살짝 커진다. 지도 그림이 아니라 「여기」를 가리키는 점 그림.
 */
export default function LMap() {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current!;
    const c = cv.current!;
    let { ctx, W, H } = fitCanvas(c);
    const ro = new ResizeObserver(() => ({ ctx, W, H } = fitCanvas(c)));
    ro.observe(el);
    let mx = -1e4;
    let my = -1e4;
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const onLeave = () => ((mx = -1e4), (my = -1e4));
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    const frame = (now: number) => {
      const t = now / 1000;
      const gap = W < 600 ? 14 : 18;
      const px = W * 0.42;
      const py = H * 0.46;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#151515";
      ctx.beginPath();
      for (let y = gap / 2; y < H; y += gap) {
        for (let x = gap / 2; x < W; x += gap) {
          const d = Math.hypot(x - px, y - py);
          const wave = Math.max(0, 1 - Math.abs(d - ((t * 70) % 420)) / 40) * 0.9;
          const near = Math.max(0, 1 - d / 160);
          const m = Math.max(0, 1 - Math.hypot(x - mx, y - my) / 110);
          const r = 0.7 + near * 2.4 + wave * 1.4 + m * 1.6;
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
      // 십자선
      ctx.strokeStyle = "rgba(21,21,21,.55)";
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, H);
      ctx.moveTo(0, py);
      ctx.lineTo(W, py);
      ctx.stroke();
      // 파문
      for (let k = 0; k < 3; k++) {
        const rr = ((t * 26 + k * 40) % 120) + 8;
        ctx.strokeStyle = `rgba(108,189,69,${(1 - rr / 128).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = "#6cbd45";
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
    };
    const stop = loopWhenVisible(el, frame);
    return () => {
      stop();
      ro.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <div ref={box} className="lmap" aria-hidden="true">
      <canvas ref={cv} />
      <p className="l-cap lmap-pin">
        <i className="l-dot g" /> OPK Showroom — Paju, Gyeonggi-do
      </p>
      <p className="l-cap lmap-tl">N ↑</p>
    </div>
  );
}
