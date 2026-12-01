"use client";

import { useRef } from "react";

/** 방식 카드 · 히어로 미디어. hoverPlay = 카드에 마우스를 올리면 움직임 재생 */
export default function MethodMedia({
  media,
  hoverPlay = false,
  autoPlay = false,
  className = "",
}: {
  media: { video: string; poster: string };
  hoverPlay?: boolean;
  autoPlay?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  return (
    <div
      className={`media ${className}`}
      onMouseEnter={hoverPlay ? () => ref.current?.play().catch(() => {}) : undefined}
      onMouseLeave={
        hoverPlay
          ? () => {
              if (!ref.current) return;
              ref.current.pause();
              ref.current.currentTime = 0;
            }
          : undefined
      }
    >
      <video ref={ref} src={media.video} poster={media.poster} muted loop playsInline preload={autoPlay ? "auto" : "none"} autoPlay={autoPlay} />
    </div>
  );
}
