"use client";

import { Fragment, useEffect, useRef } from "react";

/**
 * 큰 문장 — [대괄호] 로 감싼 낱말이 「추적 대상」이 되어 상자 · ID 가 붙고, 낱말끼리 가는 선으로 이어진다.
 * 화면에 들어오면 낱말이 하나씩 잡힌다(.on). 짝수 번째 낱말은 색 반전 칸.
 */
export default function TrackWords({ text, className = "", as: Tag = "p", active }: { text: string; className?: string; as?: "p" | "h2"; /** 정하면 화면 들어옴 대신 이 값으로 켜고 끔 */ active?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
  let k = 0;

  useEffect(() => {
    const el = ref.current;
    const s = svg.current;
    if (!el || !s) return;
    const words = [...el.querySelectorAll<HTMLElement>(".tkw")];
    const draw = () => {
      const r = el.getBoundingClientRect();
      s.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
      const pts = words.map((w) => {
        const q = w.getBoundingClientRect();
        return [q.left - r.left + q.width / 2, q.top - r.top + q.height / 2];
      });
      const lines = s.querySelectorAll("line");
      pts.slice(1).forEach((p, i) => {
        const l = lines[i];
        if (!l) return;
        l.setAttribute("x1", String(pts[i][0]));
        l.setAttribute("y1", String(pts[i][1]));
        l.setAttribute("x2", String(p[0]));
        l.setAttribute("y2", String(p[1]));
      });
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    if (active !== undefined) return () => ro.disconnect();
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        words.forEach((w, i) => setTimeout(() => w.classList.add("on"), 260 * i));
        setTimeout(() => s.classList.add("on"), 260 * words.length);
        io.disconnect();
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [active === undefined]);

  // 바깥에서 켜고 끔
  useEffect(() => {
    if (active === undefined) return;
    const el = ref.current;
    const s = svg.current;
    if (!el || !s) return;
    const words = [...el.querySelectorAll<HTMLElement>(".tkw")];
    const ts: ReturnType<typeof setTimeout>[] = [];
    if (active) {
      words.forEach((w, i) => ts.push(setTimeout(() => w.classList.add("on"), 220 * i)));
      ts.push(setTimeout(() => s.classList.add("on"), 220 * words.length));
    } else {
      words.forEach((w) => w.classList.remove("on"));
      s.classList.remove("on");
    }
    return () => ts.forEach(clearTimeout);
  }, [active]);

  const n = parts.filter((p) => p.startsWith("[")).length;
  return (
    <Tag ref={ref as never} className={`tkws ${className}`}>
      <svg ref={svg} className="tkws-l" aria-hidden="true">
        {Array.from({ length: Math.max(0, n - 1) }, (_, i) => (
          <line key={i} />
        ))}
      </svg>
      {parts.map((p, i) => {
        if (!p.startsWith("[")) return <Fragment key={i}>{p}</Fragment>;
        const id = ++k;
        return (
          <span key={i} className={`tkw${id % 2 === 0 ? " inv" : ""}`} data-id={`ID ${String(id).padStart(2, "0")}`}>
            {p.slice(1, -1)}
          </span>
        );
      })}
    </Tag>
  );
}
