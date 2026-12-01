"use client";

import { useEffect, useRef } from "react";

/**
 * 11-16: 방식 상세 3D 동작 영상.
 * - trigger="view"(기본): 화면에 들어오면 반복 재생, 나가면 멈춤 (「이렇게 움직여요」)
 * - trigger="hover": 첫 장면에 멈춰 있다가 그 줄(li · figure)에 마우스를 올리면 재생, 떼면 처음으로 (「써 보면 이렇습니다」 · 「우리 집에 맞을까요?」)
 *   마우스가 없는 폰은 화면 가운데에 들어올 때 한 번만 재생하고 멈춤 (반복 X)
 * 속도는 0.8배로 조금 느리게. 움직임 줄이기 설정이면 포스터만.
 */
export default function MotionInView({ src, poster, label, className = "mg-video", trigger = "view" }: { src: string; poster: string; label?: string; className?: string; trigger?: "view" | "hover" }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = () => {
      v.playbackRate = 0.8;
      v.play().catch(() => {});
    };
    if (trigger === "view") {
      v.loop = true;
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : v.pause()), { threshold: 0.35 });
      io.observe(v);
      return () => io.disconnect();
    }
    if (window.matchMedia("(hover: hover)").matches) {
      v.loop = true;
      const host = v.closest("li, figure") ?? v;
      const on = () => play();
      const off = () => {
        v.pause();
        v.currentTime = 0;
      };
      host.addEventListener("mouseenter", on);
      host.addEventListener("mouseleave", off);
      host.addEventListener("focusin", on);
      host.addEventListener("focusout", off);
      return () => {
        host.removeEventListener("mouseenter", on);
        host.removeEventListener("mouseleave", off);
        host.removeEventListener("focusin", on);
        host.removeEventListener("focusout", off);
      };
    }
    // 폰: 화면 가운데에 오면 한 번만 재생
    v.loop = false;
    let done = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done) {
          done = true;
          play();
        }
      },
      { rootMargin: "-30% 0px -30% 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [trigger]);
  return <video ref={ref} className={className} src={src} poster={poster} muted playsInline preload="metadata" aria-label={label} aria-hidden={label ? undefined : true} />;
}
