"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 미리보기(iframe) 안 — 실제 부품 위에 구조 번호(①②③)를 겹쳐 그림.
 * items: 번호와 CSS 선택자(장면 안에서 첫 번째로 맞는 요소), at: 번호를 놓을 자리
 */
export type Marker = { n: number; sel: string; at?: "tl" | "tr" | "bl" | "br" | "l" | "r" | "t" | "b" | "c" };

export default function FrameMarkers({ items, children }: { items: Marker[]; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ n: number; x: number; y: number }[]>([]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const place = () => {
      const b = el.getBoundingClientRect();
      setPos(
        items.flatMap((m) => {
          const t = el.querySelector(m.sel);
          if (!t) return [];
          const r = t.getBoundingClientRect();
          // 폰 폭에서 숨는 부분(윗줄 안내 / 메뉴 갈래 등)은 번호도 그리지 않음 — 왼쪽 위 구석에 몰리던 것
          if (!r.width || !r.height) return [];
          const at = m.at ?? "tl";
          // 번호가 부품 글자를 덮지 않게 바깥쪽으로 띄움(모서리 10px, 변 20px)
          const o = at.length === 2 ? 10 : 20;
          const x = at.includes("l") ? r.left - o : at.includes("r") ? r.right + o : r.left + r.width / 2;
          const y = at.includes("t") ? r.top - o : at.includes("b") ? r.bottom + o : r.top + r.height / 2;
          return [{ n: m.n, x: x - b.left, y: y - b.top }];
        }),
      );
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    const t = window.setTimeout(place, 600);
    const t2 = window.setTimeout(place, 1500); // 열림 효과가 있는 장면(옆 패널)
    return () => {
      ro.disconnect();
      window.clearTimeout(t);
      window.clearTimeout(t2);
    };
  }, [items]);
  return (
    <div ref={box} className="dsf-markers">
      {children}
      {pos.map((p) => (
        <span key={p.n} className="dsf-mk" style={{ left: p.x, top: p.y }} aria-hidden="true">
          {p.n}
        </span>
      ))}
    </div>
  );
}
