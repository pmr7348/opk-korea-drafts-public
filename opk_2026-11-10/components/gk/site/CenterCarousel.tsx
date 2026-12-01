"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import DoorMotion from "./DoorMotion";
import { MOTION } from "@/content/gk/motion";

/**
 * 11-16: 가운데 강조 카드 넘김 (레퍼런스 looxloo.com 첫 화면) — 가운데 카드가 크고 양옆은 작고 살짝 어둡게, 양 끝은 화면 밖으로 잘림, 끝없이 돎.
 *  사진 위 아래쪽에 번호 · 제목 · 한 줄 설명(흰 글씨). 아래 가운데 진행 막대 · 「02 / 06」 · 좌우 화살표. 5초마다 저절로 넘어가고 올리거나 고르면 멈춤.
 *  옆 카드를 누르면 가운데로, 가운데 카드를 누르면 그 링크로. 휴대폰은 손가락으로 넘김. 모서리는 사이트 기준대로 각지게.
 * 쓰는 곳: 공간별 페이지 「○○에 어울리는 방식」
 */
/** motion: 방식 slug — 3D 동작 영상이 있으면 가운데 카드에 올렸을 때 재생 (다른 방식 카드와 같은 동작) */
export type CarouselItem = { img: string; title: string; sub?: string; href: string; motion?: string };

export default function CenterCarousel({ items, label }: { items: CarouselItem[]; label: string }) {
  const n = items.length;
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<{ x: number; moved: boolean } | null>(null);
  // cur 는 끝없이 늘고 줄어드는 위치(가상 번호) — 실제 카드는 mod(cur, n). 개수와 상관없이 양옆이 항상 채워짐(4개면 같은 카드가 반복)
  // 5개 이상이면 끝없이 반복(양옆 항상 채움), 4개 이하면 반복 없이 한 장씩만 — 같은 카드가 양옆에 또 나오지 않게 (PM: 주방 2개가 반복돼 보임)
  const loop = n >= 5;
  const go = useCallback((d: number) => setCur((c) => (loop ? c + d : Math.min(n - 1, Math.max(0, c + d)))), [loop, n]);
  const mod = (v: number) => ((v % n) + n) % n;
  const now = mod(cur);

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => (loop ? go(1) : setCur((c) => (c + 1) % n)), 5000);
    return () => window.clearInterval(t);
  }, [paused, go, n]);

  // 가운데 기준 -3 ~ +3 칸을 그림(±3 은 화면 밖 · 투명 — 들어오고 나갈 때 자연스럽게)
  const slots = !n ? [] : loop ? [-3, -2, -1, 0, 1, 2, 3].map((d) => ({ d, v: cur + d, i: mod(cur + d) })) : items.map((_, i) => ({ d: i - cur, v: i, i }));

  return (
    <div
      className="ccr"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") touch.current = { x: e.clientX, moved: false };
      }}
      onPointerUp={(e) => {
        const t = touch.current;
        touch.current = null;
        if (!t) return;
        const dx = e.clientX - t.x;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
    >
      <ul className="ccr-track">
        {slots.map(({ d, v, i }) => {
          const it = items[i];
          const a = Math.abs(d);
          return (
            <li
              key={v}
              className={`ccr-item${d === 0 ? " on" : ""}`}
              style={{ ["--s" as string]: Math.sign(d), ["--m" as string]: Math.max(0, a - 1), ["--a" as string]: a, zIndex: 10 - a }}
              aria-hidden={a > 2}
            >
              <Link
                href={it.href}
                tabIndex={d === 0 ? 0 : -1}
                aria-label={`${String(i + 1).padStart(2, "0")} ${it.title}`}
                onClick={(ev) => {
                  if (d !== 0) {
                    ev.preventDefault();
                    go(d);
                  }
                }}
              >
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.img} alt="" loading="lazy" draggable={false} />
                  {it.motion && MOTION[it.motion] && <DoorMotion method={it.motion} />}
                  <figcaption>
                    <span className="ccr-no">{String(i + 1).padStart(2, "0")}</span>
                    <b>{it.title}</b>
                    {it.sub && <small>{it.sub}</small>}
                  </figcaption>
                </figure>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="ccr-ctrl">
        <div className="ccr-bar" aria-hidden="true">
          <i style={{ width: `${((now + 1) / n) * 100}%` }} />
        </div>
        <p className="ccr-count" aria-live="polite">
          <b>{String(now + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}
        </p>
        <button type="button" onClick={() => go(-1)} disabled={!loop && cur === 0} aria-label="이전 방식">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
        </button>
        <button type="button" onClick={() => go(1)} disabled={!loop && cur === n - 1} aria-label="다음 방식">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
        </button>
      </div>
    </div>
  );
}
