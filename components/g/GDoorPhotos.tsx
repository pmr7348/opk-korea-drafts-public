"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 사진 칸 호버 — 올리고 있는 동안 계속, 가운데에서 양쪽으로 문이 열리듯(clip-path) 다음 사진이 나타난다.
 * 손을 떼면 처음 사진으로 돌아간다. 사진 묶음(pan)은 data-speed로 스크롤 속도 차이(GParallax)를 받는다.
 */
const EVERY = 1100; // 다음 사진까지 (ms)

export default function GDoorPhotos({ src, pool, speed, alt = "", note }: { src: string; pool: string[]; speed?: number; alt?: string; note?: string }) {
  const [layers, setLayers] = useState<{ src: string; k: number }[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const n = useRef(0);
  const list = pool.filter((p) => p !== src);

  const step = () => {
    const i = n.current++;
    // 마지막 두 장만 남긴다 (아래 장 위로 새 장이 열린다)
    setLayers((ls) => [...ls.slice(-1), { src: list[i % list.length], k: i }]);
  };
  const start = () => {
    if (timer.current || !list.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    step();
    timer.current = setInterval(step, EVERY);
  };
  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setLayers([]);
  };
  useEffect(() => stop, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <figure className="g-door" onMouseEnter={start} onMouseLeave={stop}>
      <div className="g-door-pan" data-speed={speed}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" />
        {layers.map((l) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={l.k} src={l.src} alt="" className="g-door-in" />
        ))}
      </div>
      <i className="g-door-seam" aria-hidden="true" />
      {note && <figcaption className="sg-note">{note}</figcaption>}
    </figure>
  );
}
