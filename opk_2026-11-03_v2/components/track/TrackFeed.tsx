"use client";

import { useEffect, useRef } from "react";
import { coverRect, drawSpots, Tracker, type Mode } from "./tracker";

/**
 * 추적 화면 한 칸 — 영상(또는 사진)을 캔버스에 object-fit: cover 로 그리고, 그 위에 추적 카메라 상자를 그린다.
 * 화면에 보일 때만 돈다(IntersectionObserver). 사진은 아주 천천히 밀려(drift) 상자가 살아 움직인다.
 */
export type FeedStats = { n: number; fps: number; ids: number[] };

type Props = {
  src: string;
  kind?: "video" | "image";
  mode?: Mode;
  className?: string;
  label?: string;
  max?: number;
  invert?: number;
  lines?: boolean;
  labels?: boolean;
  lock?: boolean;
  /** 흑백 · 대비 (CSS filter 문법) */
  filter?: string;
  /** 0~1, 위에 깔 검은 막 */
  dim?: number;
  /** 추적 상자를 그릴지 (마우스 올렸을 때만 등) */
  track?: boolean;
  onStats?: (s: FeedStats) => void;
};

export default function TrackFeed({ src, kind = "video", mode, className = "", label, max = 4, invert = 0.1, lines = true, labels = true, lock = true, filter = "grayscale(1) contrast(1.08)", dim = 0, track = true, onStats }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const opt = useRef({ track, filter, dim, invert, lines, labels, lock, max, onStats });
  opt.current = { track, filter, dim, invert, lines, labels, lock, max, onStats };

  useEffect(() => {
    const el = wrap.current;
    const cv = cvs.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tr = new Tracker(96, 54);
    const sm = document.createElement("canvas");
    sm.width = tr.gw;
    sm.height = tr.gh;
    const sctx = sm.getContext("2d", { willReadFrequently: true })!;
    const m: Mode = mode ?? (kind === "video" ? "motion" : "bright");

    let media: HTMLVideoElement | HTMLImageElement;
    let ready = false;
    if (kind === "video") {
      const v = document.createElement("video");
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.preload = "auto";
      v.src = src;
      v.addEventListener("loadeddata", () => (ready = true));
      media = v;
    } else {
      const im = new Image();
      im.decoding = "async";
      im.src = src;
      im.onload = () => (ready = true);
      media = im;
    }
    const sw = () => (media instanceof HTMLVideoElement ? media.videoWidth : media.naturalWidth);
    const sh = () => (media instanceof HTMLVideoElement ? media.videoHeight : media.naturalHeight);

    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(1.75, window.devicePixelRatio || 1);
      W = el.clientWidth;
      H = el.clientHeight;
      cv.width = Math.max(1, Math.round(W * dpr));
      cv.height = Math.max(1, Math.round(H * dpr));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let vis = false;
    let raf = 0;
    let frame = 0;
    let lastStat = 0;
    let fpsN = 0;
    let fpsT = performance.now();
    let fps = 60;
    const t0 = performance.now();
    const loop = (now: number) => {
      raf = vis ? requestAnimationFrame(loop) : 0;
      if (!ready || !W) return;
      const o = opt.current;
      const t = (now - t0) / 1000;
      const cw = cv.width;
      const ch = cv.height;
      // 사진은 천천히 확대 · 이동
      const drift = kind === "image" && !reduce;
      const z = drift ? 1.08 + 0.04 * Math.sin(t * 0.21) : 1;
      const ox = drift ? 0.02 * Math.sin(t * 0.13) : 0;
      const oy = drift ? 0.015 * Math.cos(t * 0.17) : 0;
      const r = coverRect(sw(), sh(), cw, ch, z, ox, oy);
      ctx.filter = o.filter || "none";
      ctx.drawImage(media, r.x, r.y, r.w, r.h);
      ctx.filter = "none";
      if (o.dim > 0) {
        ctx.fillStyle = `rgba(0,0,0,${o.dim})`;
        ctx.fillRect(0, 0, cw, ch);
      }
      frame++;
      if (o.track) {
        // 사진은 한 프레임 걸러 재도 충분
        if (kind === "video" || frame % 2 === 0 || !tr.spots.length) {
          sctx.drawImage(cv, 0, 0, tr.gw, tr.gh);
          tr.step(sctx.getImageData(0, 0, tr.gw, tr.gh).data, m, t, o.max);
        }
        drawSpots(ctx, tr.spots, cw, ch, { invert: o.invert, lines: o.lines, labels: o.labels, lock: o.lock, scale: dpr });
      }
      fpsN++;
      if (now - fpsT > 500) {
        fps = Math.round((fpsN * 1000) / (now - fpsT));
        fpsN = 0;
        fpsT = now;
      }
      if (o.onStats && now - lastStat > 250) {
        lastStat = now;
        o.onStats({ n: tr.spots.filter((b) => b.life > 0.3).length, fps, ids: tr.spots.map((b) => b.id) });
      }
    };
    const io = new IntersectionObserver(
      ([e]) => {
        vis = e.isIntersecting;
        if (media instanceof HTMLVideoElement) {
          if (vis && !reduce) media.play().catch(() => {});
          else media.pause();
        }
        if (vis && !raf) raf = requestAnimationFrame(loop);
      },
      { rootMargin: "120px" },
    );
    io.observe(el);
    // 동작 줄이기: 한 장만 그려 둠
    if (reduce && media instanceof HTMLVideoElement) media.addEventListener("loadeddata", () => (media as HTMLVideoElement).play().then(() => (media as HTMLVideoElement).pause()).catch(() => {}), { once: true });
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      if (media instanceof HTMLVideoElement) {
        media.pause();
        media.removeAttribute("src");
        media.load();
      }
    };
  }, [src, kind, mode]);

  return (
    <div ref={wrap} className={`tkf ${className}`} role="img" aria-label={label ?? ""}>
      <canvas ref={cvs} />
    </div>
  );
}
