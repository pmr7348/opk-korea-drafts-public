"use client";

import { useEffect, useRef } from "react";

/**
 * 아스키 화면 — 영상(또는 사진)을 글자로 바꿔 캔버스에 그린다 (아스키아트 컨셉, 11-03 v2).
 *  · 어두운 곳일수록 빽빽한 글자(@ # %), 밝은 곳은 빈칸 — 종이 위 잉크 글자
 *  · 영상은 앞 프레임과 달라진(움직인) 칸만 주황 글자 → 「움직임」이 드러남
 *  · 화면에 들어오면 글자가 뒤섞였다가 제자리로 (scramble-in)
 *  · lens: 마우스를 올리면 그 자리만 둥근 렌즈로 실제 사진/영상이 보임
 * 글자는 미리 그려 둔 글자판(atlas)에서 복사해 빠르게 그린다. 화면에 보일 때만 돈다.
 */
export const RAMP = " .,:;i1tfLCG08@";

type Props = {
  src: string;
  kind?: "video" | "image";
  /** 가로 글자 수 (화면 폭에 맞춰 이 근처로) */
  cols?: number;
  fps?: number;
  lens?: boolean;
  /** 움직인 칸을 주황으로 */
  motion?: boolean;
  className?: string;
  label?: string;
  /** 명암 감마 (1 = 그대로, <1 = 더 진하게) */
  gamma?: number;
  /** 바깥에서 켜고 끔 (카드 hover 등). 정하지 않으면 늘 켜짐 */
  active?: boolean;
  /** 사진일 때 천천히 밀리는 움직임 */
  drift?: boolean;
};

export default function AsciiFeed({ src, kind = "video", cols = 120, fps = 24, lens = true, motion = true, className = "", label, gamma = 1.25, active, drift = true }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const opt = useRef({ cols, fps, lens, motion, gamma, active, drift });
  opt.current = { cols, fps, lens, motion, gamma, active, drift };

  useEffect(() => {
    const el = wrap.current;
    const cv = cvs.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(el);
    const ink = css.getPropertyValue("--as-ink").trim() || "#141414";
    const hot = css.getPropertyValue("--as-hot").trim() || "#ff4f1f";
    const fam = getComputedStyle(document.documentElement).getPropertyValue("--f-mono").trim() || "monospace";

    // 원본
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

    // 크기 · 글자판
    let W = 0, H = 0, dpr = 1, C = 0, R = 0, cw = 0, ch = 0;
    const sm = document.createElement("canvas");
    const sctx = sm.getContext("2d", { willReadFrequently: true })!;
    const atlas = document.createElement("canvas");
    const actx = atlas.getContext("2d")!;
    let prev = new Float32Array(0);
    let born = new Float32Array(0);
    const build = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = el.clientWidth;
      H = el.clientHeight;
      if (!W || !H) return;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      C = Math.max(16, Math.min(Math.round(opt.current.cols), Math.floor(W / 6.5)));
      cw = (W * dpr) / C;
      ch = cw / 0.6; // 고정폭 글자 비율
      R = Math.max(8, Math.floor((H * dpr) / ch));
      ch = (H * dpr) / R;
      sm.width = C;
      sm.height = R;
      // 글자판: 1줄 = 잉크, 2줄 = 주황
      const gw = Math.ceil(cw), gh = Math.ceil(ch);
      atlas.width = gw * RAMP.length;
      atlas.height = gh * 2;
      actx.clearRect(0, 0, atlas.width, atlas.height);
      actx.font = `500 ${Math.round(ch * 0.92)}px ${fam}`;
      actx.textAlign = "center";
      actx.textBaseline = "middle";
      for (let i = 0; i < RAMP.length; i++) {
        actx.fillStyle = ink;
        actx.fillText(RAMP[i], i * gw + gw / 2, gh / 2 + gh * 0.04);
        actx.fillStyle = hot;
        actx.fillText(RAMP[i], i * gw + gw / 2, gh + gh / 2 + gh * 0.04);
      }
      prev = new Float32Array(C * R);
      born = new Float32Array(C * R).map(() => Math.random());
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    document.fonts?.ready.then(build);

    // 렌즈
    const ptr = { x: -1, y: -1, in: false, r: 0 };
    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      ptr.x = (e.clientX - b.left) * dpr;
      ptr.y = (e.clientY - b.top) * dpr;
      ptr.in = true;
    };
    const onLeave = () => (ptr.in = false);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    const cover = (iw: number, ih: number, w: number, h: number, z = 1, ox = 0, oy = 0) => {
      const s = Math.max(w / iw, h / ih) * z;
      const dw = iw * s, dh = ih * s;
      return { x: (w - dw) / 2 + ox * w, y: (h - dh) / 2 + oy * h, w: dw, h: dh };
    };

    let vis = false, raf = 0, last = 0, t0 = 0;
    const lv = { lo: -1, hi: -1 };
    const loop = (now: number) => {
      raf = vis ? requestAnimationFrame(loop) : 0;
      if (!ready || !C) return;
      const o = opt.current;
      if (now - last < 1000 / o.fps) return;
      last = now;
      if (!t0) t0 = now;
      const t = (now - t0) / 1000;
      const iw = sw(), ih = sh();
      if (!iw || !ih) return;
      // 사진은 천천히 확대 · 이동
      const dz = kind === "image" && o.drift && !reduce;
      const z = dz ? 1.06 + 0.04 * Math.sin(t * 0.25) : 1;
      const ox = dz ? 0.02 * Math.sin(t * 0.17) : 0;
      const oy = dz ? 0.015 * Math.cos(t * 0.21) : 0;
      // 칸마다 밝기
      // 실제 화면 크기로 cover 맞춘 뒤 칸 격자(C × R)로 줄임 — 칸이 세로로 긴 것까지 반영
      const r1 = cover(iw, ih, cv.width, cv.height, z, ox, oy);
      const fx = C / cv.width, fy = R / cv.height;
      sctx.clearRect(0, 0, C, R);
      sctx.drawImage(media, r1.x * fx, r1.y * fy, r1.w * fx, r1.h * fy);
      const px = sctx.getImageData(0, 0, C, R).data;
      ctx.clearRect(0, 0, cv.width, cv.height);
      const gw = Math.ceil(cw), gh = Math.ceil(ch);
      const n = RAMP.length - 1;
      const intro = reduce ? 1 : Math.min(1, t / 1.1); // 0→1 동안 뒤섞임이 가라앉음
      const on = o.active !== false;
      // 자동 레벨 — 프레임 밝기의 아래 6% · 위 4% 지점을 0~1 로 펴서(어두운 영상도 글자 결이 살게), 깜빡이지 않게 천천히 따라감
      const hist = new Uint32Array(64);
      for (let k = 0, p = 0; k < C * R; k++, p += 4) hist[Math.min(63, ((0.2126 * px[p] + 0.7152 * px[p + 1] + 0.0722 * px[p + 2]) / 4) | 0)]++;
      let acc = 0, lo = 0, hi = 63;
      const tot = C * R;
      for (let i = 0; i < 64; i++) { acc += hist[i]; if (acc > tot * 0.06) { lo = i; break; } }
      acc = 0;
      for (let i = 63; i >= 0; i--) { acc += hist[i]; if (acc > tot * 0.04) { hi = i; break; } }
      const loT = lo / 63, hiT = Math.max(loT + 0.15, hi / 63);
      lv.lo = lv.lo < 0 ? loT : lv.lo + (loT - lv.lo) * 0.15;
      lv.hi = lv.hi < 0 ? hiT : lv.hi + (hiT - lv.hi) * 0.15;
      const span = lv.hi - lv.lo;
      for (let y = 0; y < R; y++) {
        for (let x = 0; x < C; x++) {
          const k = y * C + x;
          const p = k * 4;
          let L = (0.2126 * px[p] + 0.7152 * px[p + 1] + 0.0722 * px[p + 2]) / 255;
          L = Math.min(1, Math.max(0, (L - lv.lo) / span));
          L = Math.pow(L, 1 / o.gamma);
          let gi = Math.round((1 - L) * n);
          // 뒤섞임: 칸마다 정해진 순간(born) 전에는 아무 글자
          if (born[k] > intro) gi = (Math.random() * n) | 0;
          if (!on && gi < n * 0.35) gi = 0; // 꺼져 있을 땐 옅은 칸 비움(조용하게)
          const d = Math.abs(L - prev[k]);
          prev[k] = L;
          const hotRow = o.motion && kind === "video" && d > 0.09 && gi > 2 ? 1 : 0;
          if (gi === 0) continue;
          ctx.drawImage(atlas, gi * gw, hotRow * gh, gw, gh, x * cw, y * ch, cw, ch);
        }
      }
      // 렌즈 — 실제 영상/사진을 둥글게
      const want = o.lens && ptr.in ? 1 : 0;
      ptr.r += (want - ptr.r) * 0.2;
      if (ptr.r > 0.01) {
        const rad = Math.min(cv.width, cv.height) * 0.16 * ptr.r;
        ctx.save();
        ctx.beginPath();
        ctx.arc(ptr.x, ptr.y, rad, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(media, r1.x, r1.y, r1.w, r1.h);
        ctx.restore();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1 * dpr;
        ctx.beginPath();
        ctx.arc(ptr.x, ptr.y, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = `500 ${11 * dpr}px ${fam}`;
        ctx.fillStyle = ink;
        ctx.textAlign = "left";
        ctx.fillText(`[ RAW ${Math.round(ptr.x / dpr)},${Math.round(ptr.y / dpr)} ]`, ptr.x + rad * 0.72, ptr.y - rad * 0.72);
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        vis = e.isIntersecting;
        if (media instanceof HTMLVideoElement) {
          if (vis && !reduce) media.play().catch(() => {});
          else media.pause();
        }
        if (vis) {
          t0 = 0; // 다시 들어오면 다시 뒤섞였다 가라앉음
          if (!raf) raf = requestAnimationFrame(loop);
        }
      },
      { rootMargin: "80px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (media instanceof HTMLVideoElement) {
        media.pause();
        media.removeAttribute("src");
        media.load();
      }
    };
  }, [src, kind]);

  return (
    <div ref={wrap} className={`asf ${className}`} role="img" aria-label={label ?? ""}>
      <canvas ref={cvs} />
    </div>
  );
}
