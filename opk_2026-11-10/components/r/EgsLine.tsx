"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 11-13: 연혁 ㄹ자 선을 SVG 한 줄로 — 예전엔 줄마다 가로선(::before) + 꺾임(둥근 테두리 .egs-turn)을 따로 그려
 * 곡선이 가로선보다 가늘어 보이고, 줄 단위로 툭툭 나타났음.
 * 이제 한 붓으로 처음(1993)부터 끝(2026)까지 이어 그려지고(.egs.in 이 되면), 연도 · 점 · 글은 선이 그 자리에 닿는 순간 나타남(--dl).
 * 넓은 화면만 (좁은 화면은 왼쪽 세로선 그대로).
 */
const SPEED = 2200; // px/s — 선이 그려지는 빠르기 (11-16: 900 → 2200, 더 빠르게)

export default function EgsLine() {
  const ref = useRef<SVGSVGElement>(null);
  const [d, setD] = useState("");
  const [len, setLen] = useState(0);

  useEffect(() => {
    const svg = ref.current;
    const box = svg?.parentElement;
    if (!svg || !box) return;
    const build = () => {
      const rows = Array.from(box.querySelectorAll<HTMLElement>(".egs-row"));
      if (!rows.length || window.innerWidth <= 900) return setD("");
      const b = box.getBoundingClientRect();
      // 줄마다 선 높이 = 점(li > i)의 가운데
      const lines = rows.map((row) => {
        const r = row.getBoundingClientRect();
        const dot = row.querySelector<HTMLElement>("li > i")?.getBoundingClientRect();
        const y = dot ? dot.top + dot.height / 2 - b.top : r.top - b.top;
        return { y, l: r.left - b.left, r: r.right - b.left, rev: row.classList.contains("rev") };
      });
      // 11-13: 마지막 줄은 끝까지 가지 않고 마지막 연도(2026) 점에서 끝남
      const lastDots = rows[rows.length - 1].querySelectorAll<HTMLElement>("li > i");
      const endDot = lastDots[lastDots.length - 1]?.getBoundingClientRect();
      if (endDot) {
        const ln = lines[lines.length - 1];
        const x = endDot.left + endDot.width / 2 - b.left;
        if (ln.rev) ln.l = x;
        else ln.r = x;
      }
      let p = "";
      lines.forEach((ln, i) => {
        const [from, to] = ln.rev ? [ln.r, ln.l] : [ln.l, ln.r];
        if (i === 0) p += `M${from},${ln.y}`;
        p += ` L${to},${ln.y}`;
        const nx = lines[i + 1];
        if (nx) {
          const rr = (nx.y - ln.y) / 2;
          // 오른쪽 끝에서는 시계 방향, 왼쪽 끝에서는 반시계 방향 반원
          p += ` A${rr},${rr} 0 0 ${ln.rev ? 0 : 1} ${to},${nx.y}`;
        }
      });
      setD(p);
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  // 길이 재고, 글마다 선이 닿는 시각(--dl) 넣기
  useEffect(() => {
    const svg = ref.current;
    const path = svg?.querySelector("path");
    const box = svg?.parentElement;
    if (!path || !box || !d) return;
    const L = path.getTotalLength();
    setLen(L);
    const b = box.getBoundingClientRect();
    const pts: { x: number; y: number; s: number }[] = [];
    for (let s = 0; s <= L; s += 6) {
      const q = path.getPointAtLength(s);
      pts.push({ x: q.x, y: q.y, s });
    }
    box.querySelectorAll<HTMLElement>(".egs-row li").forEach((li) => {
      const dot = li.querySelector<HTMLElement>(":scope > i")?.getBoundingClientRect();
      if (!dot) return;
      const x = dot.left + dot.width / 2 - b.left;
      const y = dot.top + dot.height / 2 - b.top;
      let best = pts[0];
      let bd = Infinity;
      for (const q of pts) {
        const dd = (q.x - x) ** 2 + (q.y - y) ** 2;
        if (dd < bd) { bd = dd; best = q; }
      }
      li.style.setProperty("--dl", `${(best.s / SPEED).toFixed(2)}s`);
    });
    box.style.setProperty("--draw", `${(L / SPEED).toFixed(2)}s`);
  }, [d]);

  return (
    <svg ref={ref} className="egs-svg" aria-hidden="true">
      {d && <path d={d} style={{ strokeDasharray: len || 1, ["--len" as string]: len || 1 }} />}
    </svg>
  );
}
