"use client";

import { useEffect, useRef } from "react";

/**
 * 사진 → 점(하프톤). 사진을 칸(cell)마다 밝기로 재서, 어두운 곳일수록 큰 점으로 다시 그린다. 모든 사진을 「점」으로 보여 주는 부품.
 * 화면에 들어오면 왼쪽부터 점이 피어나고, 마우스를 올리면 그 주변 점이 렌즈처럼 커진다(끝나면 멈춤 — 계속 돌지 않음).
 * tone="light" 는 어두운 바탕 위 흰 점. accent 를 주면 가장 어두운 몇 칸이 로고 초록 점이 된다.
 * sharp(기본 켬): 문틀 · 손잡이처럼 가장 어둡고 길게 이어지는 선만 2px 간격으로 촘촘히 다시 그려 또렷하게 — 문은 선명한 선, 공간은 굵은 점 (10-29).
 */
/** look="grid": 세계지도(LGlobe)처럼 같은 간격 작은 네모 점, 진하기만 달라짐(굵은 선 없음) — 10-29 PM */
type Props = { src: string; cell?: number; tone?: "ink" | "light"; accent?: boolean; sharp?: boolean; look?: "halftone" | "grid"; className?: string; label?: string };

export default function LDots({ src, cell = 8, tone = "ink", accent = false, sharp = true, look = "halftone", className = "", label }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = box.current!;
    const c = cv.current!;
    const ctx = c.getContext("2d")!;
    let lum: Float32Array | null = null;
    let lines: HTMLCanvasElement | null = null; // 또렷한 선 겹
    let cols = 0;
    let rows = 0;
    let W = 0;
    let H = 0;
    let shown = 0; // 0 → 1 피어남
    let t0 = -1;
    let mx = -1e4;
    let my = -1e4;
    let lens = 0; // 0 → 1 렌즈 세기
    let inside = false;
    let raf = 0;
    let alive = true;
    const img = new Image();
    img.decoding = "async";
    img.src = src;

    const measure = () => {
      const r = { width: wrap.clientWidth, height: wrap.clientHeight }; // transform 영향 없는 크기
      W = r.width;
      H = r.height;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!img.complete || !img.naturalWidth) return;
      cols = Math.max(1, Math.floor(W / cell));
      rows = Math.max(1, Math.floor(H / cell));
      // object-fit: cover 로 잘라 칸 크기로 줄여 밝기를 잰다
      const o = document.createElement("canvas");
      o.width = cols;
      o.height = rows;
      const oc = o.getContext("2d", { willReadFrequently: true })!;
      const s = Math.max(cols / img.naturalWidth, rows / img.naturalHeight);
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      oc.drawImage(img, (cols - dw) / 2, (rows - dh) / 2, dw, dh);
      const d = oc.getImageData(0, 0, cols, rows).data;
      lum = new Float32Array(cols * rows);
      // 투명한 곳(배경 없는 PNG)은 바탕(밝음)으로 친다
      for (let i = 0; i < cols * rows; i++) {
        const al = d[i * 4 + 3] / 255;
        lum[i] = ((d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114) / 255) * al + (1 - al);
      }
      lines = sharp ? buildLines(s) : null;
    };

    /** 2px 칸으로 다시 재서, 아주 어둡고 가로나 세로로 길게 이어지는 칸(문틀 · 손잡이 · 레일)만 남겨 따로 그려 둔다 */
    const buildLines = (s0: number) => {
      const f = 2;
      const fc = Math.max(1, Math.floor(W / f));
      const fr = Math.max(1, Math.floor(H / f));
      const o = document.createElement("canvas");
      o.width = fc;
      o.height = fr;
      const oc = o.getContext("2d", { willReadFrequently: true })!;
      const s = Math.max(fc / img.naturalWidth, fr / img.naturalHeight);
      void s0;
      oc.drawImage(img, (fc - img.naturalWidth * s) / 2, (fr - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
      const d = oc.getImageData(0, 0, fc, fr).data;
      const L = new Float32Array(fc * fr);
      for (let i = 0; i < fc * fr; i++) {
        const al = d[i * 4 + 3] / 255;
        L[i] = ((d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114) / 255) * al + (1 - al);
      }
      // 가장 어두운 7% 정도(최대 0.3)를 문 선 후보로
      const sample = Array.from(L.filter((_, i) => i % 7 === 0)).sort((a, b) => a - b);
      const T = Math.min(0.3, sample[Math.floor(sample.length * 0.07)] ?? 0.2);
      const dark = (x: number, y: number) => x >= 0 && y >= 0 && x < fc && y < fr && L[y * fc + x] < T;
      const out = document.createElement("canvas");
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      out.width = Math.round(W * dpr);
      out.height = Math.round(H * dpr);
      const g = out.getContext("2d")!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = tone === "ink" ? "#151515" : "#f2f2f0";
      const RUN = 7;
      for (let y = 0; y < fr; y++) {
        for (let x = 0; x < fc; x++) {
          if (!dark(x, y)) continue;
          // 가로 · 세로로 RUN 칸 이상 이어진 어두운 줄만 (얼룩 · 그림자 덩어리는 빼고 선만)
          let v = 1;
          for (let k = 1; k < RUN && dark(x, y - k); k++) v++;
          for (let k = 1; k < RUN && dark(x, y + k); k++) v++;
          let h = 1;
          for (let k = 1; k < RUN && dark(x - k, y); k++) h++;
          for (let k = 1; k < RUN && dark(x + k, y); k++) h++;
          const thinV = !dark(x - 3, y) || !dark(x + 3, y);
          const thinH = !dark(x, y - 3) || !dark(x, y + 3);
          if ((v >= RUN && thinV) || (h >= RUN && thinH)) g.fillRect(x * f, y * f, f, f);
        }
      }
      return out;
    };

    /** 지도 결 — 같은 간격 작은 네모, 어두울수록 조금 크고 진하게. 가장 어두운 몇 칸은 초록 */
    const drawGrid = () => {
      if (!lum) return;
      const ox = (W - cols * cell) / 2 + cell / 2;
      const oy = (H - rows * cell) / 2 + cell / 2;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          // 밝은 사진도 형태가 보이게 진하기를 조금 끌어올린다
          const dark = Math.min(1, (1 - lum[y * cols + x]) * 1.45);
          if (dark < 0.12) continue;
          const grow = Math.min(1, Math.max(0, shown * 1.6 - (x / cols) * 0.6));
          let s = (0.9 + dark * 1.8) * grow;
          const px = ox + x * cell;
          const py = oy + y * cell;
          if (lens > 0.01) {
            const dd = Math.hypot(px - mx, py - my);
            if (dd < 110) s *= 1 + lens * 0.7 * (1 - dd / 110);
          }
          const g = accent && dark > 0.8 && (x * 7 + y * 13) % 29 === 0;
          ctx.fillStyle = g ? "#6cbd45" : "#2f3338";
          ctx.globalAlpha = g ? 1 : Math.min(1, 0.25 + dark * 0.85);
          ctx.fillRect(px - s / 2, py - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      if (!lum) return;
      if (look === "grid") return drawGrid();
      const ink = tone === "ink" ? "#151515" : "#f2f2f0";
      const ox = (W - cols * cell) / 2 + cell / 2;
      const oy = (H - rows * cell) / 2 + cell / 2;
      ctx.fillStyle = ink;
      const greens: [number, number, number][] = [];
      ctx.beginPath();
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const v = lum[y * cols + x];
          const dark = tone === "ink" ? 1 - v : v;
          // 피어남: 왼쪽 → 오른쪽으로 번진다
          const grow = Math.min(1, Math.max(0, shown * 1.6 - (x / cols) * 0.6));
          let r = Math.pow(dark, 1.15) * cell * 0.56 * grow;
          const px = ox + x * cell;
          const py = oy + y * cell;
          if (lens > 0.01) {
            const dd = Math.hypot(px - mx, py - my);
            if (dd < 120) r *= 1 + lens * 0.9 * (1 - dd / 120);
          }
          if (r < 0.35) continue;
          if (accent && dark > 0.86 && (x * 7 + y * 13) % 23 === 0) {
            greens.push([px, py, r]);
            continue;
          }
          ctx.moveTo(px + r, py);
          ctx.arc(px, py, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
      if (greens.length) {
        ctx.fillStyle = "#6cbd45";
        ctx.beginPath();
        for (const [px, py, r] of greens) {
          ctx.moveTo(px + r, py);
          ctx.arc(px, py, r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      if (lines) {
        ctx.globalAlpha = Math.min(1, Math.max(0, shown * 1.5 - 0.5));
        ctx.drawImage(lines, 0, 0, W, H);
        ctx.globalAlpha = 1;
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive) return;
      if (t0 < 0) t0 = now;
      shown = Math.min(1, (now - t0) / 1400);
      const target = inside ? 1 : 0;
      lens += (target - lens) * 0.14;
      draw();
      if (shown < 1 || Math.abs(target - lens) > 0.01) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && t0 < 0) kick();
      },
      { threshold: 0.15 },
    );
    img.onload = () => {
      measure();
      io.observe(wrap);
      draw();
    };
    if (img.complete && img.naturalWidth) img.onload(new Event("load"));
    const ro = new ResizeObserver(() => {
      measure();
      draw();
    });
    ro.observe(wrap);
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      inside = true;
      kick();
    };
    const onLeave = () => {
      inside = false;
      kick();
    };
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [src, cell, tone, accent, sharp, look]);

  return (
    <div ref={box} className={`ldots ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <canvas ref={cv} />
    </div>
  );
}
