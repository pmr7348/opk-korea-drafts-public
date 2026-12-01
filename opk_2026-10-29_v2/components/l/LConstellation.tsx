"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { band, clamp01, fitCanvas, loopWhenVisible, seeded } from "./rand";

/**
 * 검은 구간 2 — 「연결망」. 문 방식 8가지 · 부품 이름이 별처럼 떠 있고, 가는 선으로 서로 이어진다.
 * 천천히 떠다니며 마우스 쪽으로 깊이감 있게 기울고(가까운 점일수록 많이), 이름에 올리면 그 점의 선만 밝아진다.
 * 스크롤하면 살짝 다가오며 돌고, 끝에서는 바탕이 연회색 종이로 밝아져 아래 구간으로 이어진다.
 */
type L = { t: string; href?: string; big?: boolean };
const LABELS: L[] = [
  { t: "PERFECT SLIDING", href: "/doors/perfect-sliding", big: true },
  { t: "TWO-PANEL", href: "/doors/two-panel-sliding" },
  { t: "BI-PARTING", href: "/doors/bi-parting-sliding" },
  { t: "POCKET", href: "/doors/pocket", big: true },
  { t: "HIDDEN HANGER", href: "/doors/hidden-hanger", big: true },
  { t: "FOLDING", href: "/doors/folding" },
  { t: "PIVOT", href: "/doors/pivot", big: true },
  { t: "SWING", href: "/doors/swing" },
  { t: "ROLLER" },
  { t: "DAMPER" },
  { t: "RAIL" },
  { t: "GLASS" },
  { t: "SHOWROOM", href: "/showroom" },
];

type P = { x: number; y: number; z: number; w: number; lab: number };
function build() {
  const rnd = seeded(1029);
  const pts: P[] = [];
  LABELS.forEach((_, i) => pts.push({ x: (rnd() - 0.5) * 1.7, y: (rnd() - 0.5) * 1.05, z: 0.55 + rnd() * 0.45, w: rnd() * 6.28, lab: i }));
  for (let i = 0; i < 110; i++) pts.push({ x: (rnd() - 0.5) * 2.2, y: (rnd() - 0.5) * 1.5, z: 0.15 + rnd() * 0.85, w: rnd() * 6.28, lab: -1 });
  const edges: [number, number, boolean][] = [];
  const near = (i: number, k: number, pool: (j: number) => boolean) =>
    pts
      .map((q, j) => ({ j, d: Math.hypot(q.x - pts[i].x, q.y - pts[i].y) }))
      .filter((o) => o.j !== i && pool(o.j))
      .sort((a, b) => a.d - b.d)
      .slice(0, k)
      .map((o) => o.j);
  pts.forEach((q, i) => {
    if (q.lab >= 0) near(i, 6, () => true).forEach((j) => edges.push([i, j, true]));
    else near(i, 2, (j) => pts[j].lab < 0).forEach((j) => j > i && edges.push([i, j, false]));
  });
  return { pts, edges };
}
const NET = build();

export default function LConstellation() {
  const sec = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const labs = useRef<(HTMLElement | null)[]>([]);
  const hot = useRef(-1);

  useEffect(() => {
    const el = sec.current!;
    const c = cv.current!;
    let { ctx, W, H } = fitCanvas(c);
    const onResize = () => ({ ctx, W, H } = fitCanvas(c));
    let mx = 0;
    let my = 0;
    let sx = 0;
    let sy = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    const pos = new Array(NET.pts.length).fill(0).map(() => ({ x: 0, y: 0 }));

    const frame = (now: number) => {
      const rect = el.getBoundingClientRect();
      const p = clamp01(-rect.top / Math.max(1, rect.height - H));
      sx += (mx - sx) * 0.05;
      sy += (my - sy) * 0.05;
      const zoom = 0.9 + p * 0.35;
      const rot = (p - 0.5) * 0.18;
      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      // 폰(세로 화면)은 가로 · 세로를 따로 늘려 화면을 채운다
      const Sx = (W < 700 ? W * 0.62 : Math.min(W, H * 1.6) * 0.5) * zoom;
      const Sy = (W < 700 ? H * 0.6 : Math.min(W, H * 1.6) * 0.5) * zoom;
      const out = 1 - band(p, 0.78, 0.98);
      const t = now / 1000;

      NET.pts.forEach((q, i) => {
        const x0 = q.x + Math.sin(t * 0.13 + q.w) * 0.018 - sx * q.z * 0.12;
        const y0 = q.y + Math.cos(t * 0.11 + q.w) * 0.018 - sy * q.z * 0.12;
        pos[i].x = W / 2 + (x0 * cr - y0 * sr) * Sx;
        pos[i].y = H / 2 + (x0 * sr + y0 * cr) * Sy;
      });

      ctx.clearRect(0, 0, W, H);
      const h = hot.current;
      for (const [a, b, strong] of NET.edges) {
        const lit = h >= 0 && (NET.pts[a].lab === h || NET.pts[b].lab === h);
        ctx.strokeStyle = `rgba(255,255,255,${((lit ? 0.6 : strong ? 0.13 : 0.06) * out).toFixed(3)})`;
        ctx.lineWidth = lit ? 0.9 : 0.6;
        ctx.beginPath();
        ctx.moveTo(pos[a].x, pos[a].y);
        ctx.lineTo(pos[b].x, pos[b].y);
        ctx.stroke();
      }
      NET.pts.forEach((q, i) => {
        const tw = 0.55 + 0.45 * Math.sin(t * 1.3 + q.w * 3);
        const r = q.lab >= 0 ? 2.2 : q.z * 1.5;
        ctx.fillStyle = `rgba(255,255,255,${((q.lab >= 0 ? 0.95 : 0.35 + q.z * 0.5) * tw * out).toFixed(3)})`;
        ctx.fillRect(pos[i].x - r / 2, pos[i].y - r / 2, r, r);
        const lab = q.lab >= 0 ? labs.current[q.lab] : null;
        if (lab) {
          lab.style.transform = `translate3d(${(pos[i].x + 8).toFixed(1)}px, ${(pos[i].y - 7).toFixed(1)}px, 0)`;
          lab.style.opacity = String(out);
        }
      });
      el.style.setProperty("--p", p.toFixed(3));
      el.style.setProperty("--q", band(p, 0.82, 1).toFixed(3));
    };
    const stop = loopWhenVisible(el, frame);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove);
    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section ref={sec} className="lk" data-tone="dark" aria-label="Methods & parts">
      <div className="lk-stage">
        <canvas ref={cv} className="lk-cv" aria-hidden="true" />
        {LABELS.map((l, i) => {
          const common = {
            ref: (e: HTMLElement | null) => void (labs.current[i] = e),
            className: `lk-lab${l.big ? " big" : ""}${l.href ? " link" : ""}`,
            onPointerEnter: () => (hot.current = i),
            onPointerLeave: () => (hot.current = -1),
          };
          return l.href ? (
            <Link key={l.t} href={l.href} {...common}>
              {l.t}
            </Link>
          ) : (
            <span key={l.t} {...common} aria-hidden="true">
              {l.t}
            </span>
          );
        })}
        <p className="lk-k">(02) — Eight ways to open, one system</p>
        <p className="lk-c">Hover a name to trace its lines</p>
      </div>
    </section>
  );
}
