"use client";

import { useEffect, useRef } from "react";
import { band, clamp01, ease, fitCanvas, loopWhenVisible, seeded } from "./rand";

/**
 * 검은 구간 1 — 「레일」. 화면 가운데 가로로 빛나는 띠, 그 위를 수많은 점이 미끄러져 흐른다(문이 레일 위를 구르듯).
 * 스크롤하면 띠가 문틈처럼 위아래로 열리고, 빨리 내릴수록 점들도 빨라진다. 가운데 큰 문장이 올라온다.
 */
export default function LTrack() {
  const sec = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = sec.current!;
    const c = cv.current!;
    let { ctx, W, H } = fitCanvas(c);
    const onResize = () => ({ ctx, W, H } = fitCanvas(c));
    const rnd = seeded(7);
    const N = W < 700 ? 280 : 620;
    // 가우스처럼 가운데로 몰린 높이
    const gy = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
    const pts = Array.from({ length: N }, () => ({ x: rnd(), g: gy(), z: 0.25 + rnd() * 0.75, tw: rnd() * 6.28 }));
    let lastY = window.scrollY;
    let boost = 0;
    let prev = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const rect = el.getBoundingClientRect();
      const p = clamp01(-rect.top / Math.max(1, rect.height - H));
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      boost += (Math.min(40, Math.abs(dy)) - boost) * 0.08;
      const open = ease(band(p, 0.05, 0.75));
      const half = H * (0.035 + 0.25 * open);
      const cy = H / 2;

      ctx.clearRect(0, 0, W, H);
      // 띠의 빛
      const glow = ctx.createLinearGradient(0, cy - half * 1.6, 0, cy + half * 1.6);
      const k = 0.13 + 0.05 * Math.sin(now / 1400);
      glow.addColorStop(0, "rgba(255,255,255,0)");
      glow.addColorStop(0.5, `rgba(255,255,255,${k + open * 0.05})`);
      glow.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, cy - half * 1.6, W, half * 3.2);
      // 가는 레일 선 두 줄
      ctx.strokeStyle = "rgba(255,255,255,.22)";
      ctx.lineWidth = 0.6;
      [cy - half, cy + half].forEach((y) => {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      });
      // 흐르는 점
      for (const q of pts) {
        q.x += (0.012 + q.z * 0.05) * (1 + boost * 0.12) * dt;
        if (q.x > 1.05) q.x -= 1.1;
        const x = q.x * W;
        const y = cy + q.g * half * 1.25;
        const a = (0.25 + q.z * 0.65) * (0.7 + 0.3 * Math.sin(now / 600 + q.tw));
        ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
        const s = q.z * 1.7;
        ctx.fillRect(x, y, s + boost * 0.05 * q.z * 6, s);
      }
      el.style.setProperty("--p", p.toFixed(3));
    };
    const stop = loopWhenVisible(el, frame);
    window.addEventListener("resize", onResize);
    return () => {
      stop();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section ref={sec} className="lt" data-tone="dark" aria-label="Motion">
      <div className="lt-stage">
        <canvas ref={cv} className="lt-cv" aria-hidden="true" />
        <p className="lt-k">(01) — Motion</p>
        <h2 className="lt-t">
          <span>Doors that move</span>
          <span>quietly.</span>
        </h2>
        <p className="e-ko lt-ko">
          문은 레일 위를 구르고, 끝에서는 천천히 멈춥니다.
          <br />
          그 움직임을 30년 동안 부품부터 직접 만들어 왔습니다.
        </p>
        <p className="lt-c lt-c-l">Roller · Rail · Damper</p>
        <p className="lt-c lt-c-r">0 — 18mm</p>
      </div>
    </section>
  );
}
