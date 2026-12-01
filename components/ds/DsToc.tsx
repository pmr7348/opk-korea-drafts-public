"use client";

import { useEffect, useState } from "react";

/**
 * 오른쪽 「이 페이지」 목차 — 본문 h2 · h3[id] 를 모으고, 지금 보는 구간을 표시.
 * 11-24 시각 QA: 화면 띠(IntersectionObserver)를 지날 때만 바꾸던 방식은 처음 열 때 · 빠르게 넘길 때 틀린 항목이 켜짐
 * → 스크롤마다 「위 막대 + 32px 위로 지나간 마지막 제목」을 켬. 맨 위면 첫 항목, 페이지 끝이면 마지막 항목
 */
export default function DsToc() {
  const [items, setItems] = useState<{ id: string; text: string; lv: number }[]>([]);
  const [on, setOn] = useState("");
  useEffect(() => {
    const hs = [...document.querySelectorAll<HTMLElement>(".ds-article :is(h2, h3)[id]")];
    setItems(hs.map((h) => ({ id: h.id, text: h.dataset.toc || (h.textContent || "").replace(/^#/, ""), lv: h.tagName === "H2" ? 2 : 3 })));
    if (!hs.length) return;
    const top = (parseFloat(getComputedStyle(document.querySelector(".ds") ?? document.body).getPropertyValue("--ds-top")) || 64) + 32;
    let raf = 0;
    const pick = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atEnd) return setOn(hs[hs.length - 1].id);
        let cur = hs[0].id;
        for (const h of hs) {
          if (h.getBoundingClientRect().top <= top) cur = h.id;
          else break;
        }
        setOn(cur);
      });
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", pick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", pick);
      window.removeEventListener("resize", pick);
    };
  }, []);
  if (items.length < 2) return <div className="ds-toc empty" aria-hidden="true" />;
  return (
    <nav className="ds-toc" aria-label="이 페이지 목차">
      <p className="ds-toc-k">이 페이지</p>
      <ul>
        {items.map((it) => (
          <li key={it.id} className={`lv${it.lv}${on === it.id ? " on" : ""}`}>
            <a href={`#${it.id}`} aria-current={on === it.id ? "location" : undefined}>
              {it.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
