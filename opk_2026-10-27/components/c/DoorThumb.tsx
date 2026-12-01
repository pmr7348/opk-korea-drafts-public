"use client";

import { useEffect, useRef, useState } from "react";
import DoorSketch from "@/components/site/DoorSketch";
import { thumb } from "@/components/site/thumb";

/**
 * 문 방식 썸네일 (11/06 PM) — 실사 사진이 기본, 손그림은 「어떻게 열리나」를 맡는다.
 * 기본: 사진 + 오른쪽 아래 작은 손그림 꼬리표(닫힌 문)
 * 재생: 사진 위로 흰 막이 덮이고 손그림이 꼬리표 자리에서 커지며 그 방식대로 문이 열린다
 *   - 마우스: 카드(링크)에 올리거나 키보드로 고를 때 (CSS :hover / :focus-visible)
 *   - 터치 기기: 카드가 화면 가운데쯤 들어오면 자동으로 (.ds-play)
 *   - 홈 아코디언: 펼친 띠에 마우스가 머물 때만, 띠가 다 넓어진 뒤에 (c.css 「아코디언 규칙」)
 * 사진은 그대로 남아 있어 손그림이 사라지면 다시 실물이 보인다.
 */
/** full: 큰 칸(홈 아코디언)은 작은 썸네일 대신 원본 해상도를 쓴다 */
export default function DoorThumb({ slug, img, full = false, className = "", children }: { slug: string; img: string; full?: boolean; className?: string; children?: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: none)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setPlay(e.isIntersecting), { rootMargin: "-38% 0px -38% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className={`dth${play ? " ds-play" : ""}${className ? ` ${className}` : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="dth-ph" src={full ? img : thumb(img)} alt="" loading="lazy" decoding="async" />
      <span className="dth-badge" aria-hidden="true">
        <DoorSketch method={slug} />
      </span>
      <span className="dth-sk door-sketch-card">
        <DoorSketch method={slug} />
      </span>
      {children}
    </figure>
  );
}
