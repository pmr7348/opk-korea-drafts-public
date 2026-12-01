"use client";

import { useRef } from "react";

/** 무신사 Newsroom처럼 — 카드가 가로로 이어지고, 아래 화살표로 한 장씩 넘긴다 (손가락 · 트랙패드로도 밀림) */
export default function CardRail({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const move = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 20), behavior: "smooth" });
  };
  return (
    <div className="crail">
      <ul ref={ref} className="crail-list" aria-label={label}>
        {children}
      </ul>
      <div className="crail-arrows">
        <button type="button" onClick={() => move(-1)} aria-label="이전">
          ←
        </button>
        <button type="button" onClick={() => move(1)} aria-label="다음">
          →
        </button>
      </div>
    </div>
  );
}
