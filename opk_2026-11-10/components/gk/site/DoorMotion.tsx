"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { MOTION } from "@/content/gk/motion";

/**
 * 11-16: 방식별 3D 동작 영상 (Blender 렌더 · _assets/door-motion/build_motion.py) — 평면 그림(DoorPlan) 대신.
 * - 마우스: 카드(가장 가까운 a · li)에 올리거나 키보드로 고르면 처음부터 재생, 떠나면 멈추고 처음 장면으로.
 * - 터치 화면(11-25 사용자 의견 「실사를 먼저 봐야」): 저절로 재생하지 않음. 사진 왼쪽 아래 ▶(.dm-play)를 눌러야 재생, ■ 로 사진.
 *   버튼은 카드 링크 밖(링크의 부모)에 둠 — 누르면 이동하지 않고 그 자리에서 재생. 화면 밖으로 나가면 멈춤.
 * 영상은 재생할 때만 받음(preload="none") · 포스터는 닫힌 장면. 움직임 줄이기 설정이면 재생하지 않음.
 */
const HOVER = "(hover: hover)";
const subHover = (cb: () => void) => {
  const mq = window.matchMedia(HOVER);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
export const useHover = () => useSyncExternalStore(subHover, () => window.matchMedia(HOVER).matches, () => true);

/* 사진 위 ▶ / ■ 버튼 — 쇼룸 문 카드(ShowroomPlus)도 같은 모양을 씀 */
export function PlayIcon({ on }: { on: boolean }) {
  return on ? (
    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3h6v6H3z" /></svg>
  ) : (
    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2.2 10 6l-6.5 3.8z" /></svg>
  );
}

export default function DoorMotion({ method, name }: { method: string; name?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const m = MOTION[method];
  const hover = useHover();
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [on, setOn] = useState(false);
  const [pos, setPos] = useState({ left: 12, top: 12 });
  const ctl = useRef<{ play: () => void; stop: () => void } | null>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (hover) {
      setHost(null);
      const card = v.closest("a, li");
      if (!card) return;
      v.style.removeProperty("opacity");
      const play = () => { v.currentTime = 0; v.play().catch(() => {}); };
      const stop = () => { v.pause(); v.currentTime = 0; };
      card.addEventListener("mouseenter", play);
      card.addEventListener("mouseleave", stop);
      card.addEventListener("focusin", play);
      card.addEventListener("focusout", stop);
      return () => {
        card.removeEventListener("mouseenter", play);
        card.removeEventListener("mouseleave", stop);
        card.removeEventListener("focusin", play);
        card.removeEventListener("focusout", stop);
      };
    }
    // 터치: ▶ 로만 재생. 버튼 자리 = 사진 왼쪽 아래(링크 밖 부모 기준)
    const fig = (v.closest("figure") ?? v.parentElement) as HTMLElement | null;
    const link = v.closest("a");
    const out = ((link ? link.parentElement : fig?.parentElement) ?? null) as HTMLElement | null;
    if (!fig || !out) return;
    out.classList.add("dm-play-host");
    const place = () => {
      const a = out.getBoundingClientRect();
      const b = fig.getBoundingClientRect();
      setPos({ left: Math.round(b.left - a.left) + 12, top: Math.round(b.bottom - a.top) - 48 });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(fig);
    const play = () => { v.style.setProperty("opacity", "1", "important"); v.currentTime = 0; v.play().catch(() => {}); setOn(true); };
    const stop = () => { v.style.removeProperty("opacity"); v.pause(); setOn(false); };
    ctl.current = { play, stop };
    setHost(out);
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) stop(); });
    io.observe(fig);
    return () => { io.disconnect(); ro.disconnect(); stop(); };
  }, [hover]);
  if (!m) return null;
  return (
    <>
      <video ref={ref} className="dmo" src={m.src} poster={m.poster} muted loop playsInline preload="none" aria-hidden="true" />
      {host &&
        createPortal(
          <button
            type="button"
            className={`dm-play${on ? " on" : ""}`}
            style={{ left: pos.left, top: pos.top }}
            aria-pressed={on}
            aria-label={on ? "3D 열림 멈추고 사진 보기" : `${name ?? "이 방식"} 여는 모습 3D로 보기`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (on) ctl.current?.stop();
              else ctl.current?.play();
            }}
          >
            <PlayIcon on={on} />
          </button>,
          host,
        )}
    </>
  );
}
