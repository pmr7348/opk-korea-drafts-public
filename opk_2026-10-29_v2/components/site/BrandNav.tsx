"use client";

import { useEffect, useState } from "react";

const ITEMS = [
  { id: "top", n: "01", label: "약속" },
  { id: "story", n: "02", label: "움직임" },
  { id: "space", n: "03", label: "공간" },
  { id: "system", n: "04", label: "비밀" },
  { id: "smooth", n: "05", label: "부드럽지" },
  { id: "invite", n: "06", label: "초대" },
];

/** 브랜드 페이지 왼쪽에 떠 있는 챕터 목록 — 지금 보는 챕터가 표시되고, 누르면 그 챕터로 이동 */
export default function BrandNav() {
  const [on, setOn] = useState("top");
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let cur = "top";
      for (const it of ITEMS) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top < mid) cur = it.id;
      }
      setOn(cur);
      // 무빙 시스템이 화면을 덮는 동안은 그쪽 왼쪽 눈금과 겹치니 숨긴다
      const ms = document.querySelector(".ms .track")?.getBoundingClientRect();
      setHidden(!!ms && ms.top <= 0 && ms.bottom >= window.innerHeight);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <nav className={`bw-nav${hidden ? " is-hidden" : ""}`} aria-label="브랜드 챕터">
      <ol>
        {ITEMS.map((it) => (
          <li key={it.id} className={on === it.id ? "on" : ""}>
            <a href={`#${it.id}`} aria-current={on === it.id ? "true" : undefined}>
              <b>{it.n}</b> {it.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
