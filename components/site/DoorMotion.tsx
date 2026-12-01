"use client";

import { useEffect, useRef } from "react";
import { MOTION } from "@/content/motion";

/**
 * 11-16: 방식별 3D 동작 영상 (Blender 렌더 · _assets/door-motion/build_motion.py) — 평면 그림(DoorPlan) 대신.
 * 카드(가장 가까운 a · li)에 마우스를 올리거나 키보드로 고르면 처음부터 재생, 떠나면 멈추고 처음 장면으로.
 * 영상은 올렸을 때만 받음(preload="none") · 포스터는 닫힌 장면. 움직임 줄이기 설정이면 재생하지 않음.
 */
export default function DoorMotion({ method }: { method: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const m = MOTION[method];
  useEffect(() => {
    const v = ref.current;
    const host = v?.closest("a, li");
    if (!v || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = () => { v.currentTime = 0; v.play().catch(() => {}); };
    const stop = () => { v.pause(); v.currentTime = 0; };
    host.addEventListener("mouseenter", play);
    host.addEventListener("mouseleave", stop);
    host.addEventListener("focusin", play);
    host.addEventListener("focusout", stop);
    return () => {
      host.removeEventListener("mouseenter", play);
      host.removeEventListener("mouseleave", stop);
      host.removeEventListener("focusin", play);
      host.removeEventListener("focusout", stop);
    };
  }, []);
  if (!m) return null;
  return <video ref={ref} className="dmo" src={m.src} poster={m.poster} muted loop playsInline preload="none" aria-hidden="true" />;
}
