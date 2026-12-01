"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { coverRect, drawSpots, Tracker } from "./tracker";

/**
 * 사이트 공통 — 마우스를 따라다니는 추적 상자(좌표 라벨).
 * 링크 · 버튼에 올리면 상자가 그 요소 크기로 달라붙어(LOCK) 이름을 띄우고,
 * 사진 · 영상(직접 그리는 추적 화면 .tkf 제외)에 올리면 그 위에 추적 카메라 상자를 그린다.
 */
const SNAP = "a, button, [role='button'], input, select, textarea, label, summary";

export default function TrackCursor() {
  const box = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const xy = useRef<HTMLSpanElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const path = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const b = box.current!;
    const cv = cvs.current!;
    const ctx = cv.getContext("2d")!;
    document.documentElement.classList.add("tk-cur");
    let mx = innerWidth / 2, my = innerHeight / 2;
    let x = mx, y = my, w = 28, h = 28;
    let target: Element | null = null;
    let media: HTMLImageElement | HTMLVideoElement | null = null;
    let tr: Tracker | null = null;
    const sm = document.createElement("canvas");
    sm.width = 64;
    sm.height = 40;
    const sctx = sm.getContext("2d", { willReadFrequently: true })!;
    let fade = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(1.75, devicePixelRatio || 1);
      cv.width = innerWidth * dpr;
      cv.height = innerHeight * dpr;
    };
    resize();
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const el = e.target as Element | null;
      target = el?.closest?.(SNAP) ?? null;
      const m = el?.closest?.("img, video") as HTMLImageElement | HTMLVideoElement | null;
      const ok = m && !m.closest(".tkf, header, .tk-nohover") && m.getBoundingClientRect().width > 140 ? m : null;
      if (ok !== media) {
        media = ok;
        tr = ok ? new Tracker(64, 40) : null;
      }
      b.classList.add("on");
    };
    const onLeave = () => b.classList.remove("on");
    const onDown = () => b.classList.add("down");
    const onUp = () => b.classList.remove("down");
    let raf = 0;
    const t0 = performance.now();
    let fr = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      let tx = mx - 14, ty = my - 14, tw = 28, th = 28;
      let label = "";
      if (target && target.isConnected) {
        const r = target.getBoundingClientRect();
        const p = 6;
        tx = r.left - p;
        ty = r.top - p;
        tw = r.width + p * 2;
        th = r.height + p * 2;
        label = (target.getAttribute("aria-label") || (target as HTMLElement).innerText || "").trim().split("\n")[0].slice(0, 22) || "TARGET";
      }
      const k = target ? 0.32 : 0.24;
      x += (tx - x) * k;
      y += (ty - y) * k;
      w += (tw - w) * k;
      h += (th - h) * k;
      b.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      b.style.width = `${w.toFixed(1)}px`;
      b.style.height = `${h.toFixed(1)}px`;
      b.classList.toggle("lock", !!target);
      if (tag.current) tag.current.textContent = target ? `LOCK · ${label}` : "TRK";
      if (xy.current) xy.current.textContent = `${String(Math.round(mx)).padStart(4, "0")} ${String(Math.round(my)).padStart(4, "0")}`;

      // 사진 · 영상 위 추적 카메라
      ctx.clearRect(0, 0, cv.width, cv.height);
      fade += ((media ? 1 : 0) - fade) * 0.15;
      if (media && tr && media.isConnected) {
        const r = media.getBoundingClientRect();
        const nw = media instanceof HTMLVideoElement ? media.videoWidth : media.naturalWidth;
        const nh = media instanceof HTMLVideoElement ? media.videoHeight : media.naturalHeight;
        if (nw && nh && r.width && r.height) {
          fr++;
          if (media instanceof HTMLVideoElement || fr % 3 === 0 || !tr.spots.length) {
            const fit = getComputedStyle(media).objectFit;
            const c = fit === "cover" ? coverRect(nw, nh, sm.width, sm.height) : { x: 0, y: 0, w: sm.width, h: sm.height };
            sctx.fillStyle = "#000";
            sctx.fillRect(0, 0, sm.width, sm.height);
            try {
              sctx.drawImage(media, c.x, c.y, c.w, c.h);
              tr.step(sctx.getImageData(0, 0, sm.width, sm.height).data, media instanceof HTMLVideoElement ? "motion" : "bright", (now - t0) / 1000, 4, 6);
            } catch {
              /* 다른 출처 사진 등 */
            }
          }
          // 사진 범위 안에서만
          const vl = Math.max(0, r.left), vt = Math.max(0, r.top), vr = Math.min(innerWidth, r.right), vb = Math.min(innerHeight, r.bottom);
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.beginPath();
          ctx.rect(vl * dpr, vt * dpr, (vr - vl) * dpr, (vb - vt) * dpr);
          ctx.clip();
          ctx.translate(r.left * dpr, r.top * dpr);
          drawSpots(ctx, tr.spots, r.width * dpr, r.height * dpr, { invert: 0, scale: dpr, lock: true });
          ctx.restore();
        }
      }
    };
    raf = requestAnimationFrame(loop);
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);
    addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("resize", resize);
      document.documentElement.classList.remove("tk-cur");
    };
  }, []);

  // 페이지가 바뀌면 붙어 있던 요소를 놓음
  useEffect(() => {
    box.current?.classList.remove("lock");
  }, [path]);

  return (
    <>
      <canvas ref={cvs} className="tkc-cv" aria-hidden="true" />
      <div ref={box} className="tkc" aria-hidden="true">
        <i /><i /><i /><i />
        <span ref={tag} className="tkc-t">TRK</span>
        <span ref={xy} className="tkc-xy" />
      </div>
    </>
  );
}
