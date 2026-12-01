"use client";

import { useEffect, useState } from "react";

/**
 * 이야기 목차 — 화면 왼쪽 가운데에 장 번호 줄. 지금 읽는 장(data-chapter 가 화면 가운데를 지나는 것)만 진하게,
 * 누르면 그 장으로. 첫 화면(프롤로그)에서는 숨김.
 */
export default function StoryNav({ items }: { items: { id: string; label: string }[] }) {
  const [on, setOn] = useState<string | null>(null);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const pick = () => {
      const mid = window.innerHeight * 0.5;
      let cur: string | null = null;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) cur = el.id;
      }
      setOn(cur);
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", pick);
    return () => { window.removeEventListener("scroll", pick); window.removeEventListener("resize", pick); };
  }, [items]);
  return (
    <nav className={`snav${on ? " show" : ""}`} aria-label="이야기 목차">
      <ol>
        {items.map((it, i) => (
          <li key={it.id} className={on === it.id ? "on" : ""}>
            <a href={`#${it.id}`}>
              <span className="snav-o" aria-hidden="true" />
              <span className="snav-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="snav-l">{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
