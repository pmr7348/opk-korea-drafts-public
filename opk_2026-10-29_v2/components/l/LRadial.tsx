"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { band, clamp01, ease, fitCanvas, loopWhenVisible, seeded } from "./rand";

/**
 * 첫 화면 (seunghyuk.com 결) — 가운데 검은 점(= 로고의 점 · 문을 움직이는 롤러, 10-29 오후 네모 → 점)에서 문 방식 · 부품 키워드로 가는 선이 뻗는다.
 * 선은 마우스가 가까이 오면 끌려가듯 휘었다가 용수철처럼 돌아온다. 네모도 마우스를 살짝 따라간다.
 * 스크롤하면 선 · 글자가 사라지며 네모가 커져 화면을 덮고 → 다음 검은 구간(LTrack)으로 이어진다.
 */
type N = { t: string; href?: string; major: boolean };
const NODES: N[] = [
  { t: "PERFECT SLIDING", href: "/doors/perfect-sliding", major: true },
  { t: "ROLLER", major: false },
  { t: "POCKET", href: "/doors/pocket", major: true },
  { t: "SOFT CLOSE", major: false },
  { t: "HIDDEN HANGER", href: "/doors/hidden-hanger", major: true },
  { t: "18MM", major: false },
  { t: "PIVOT", href: "/doors/pivot", major: true },
  { t: "GLASS", major: false },
  { t: "FOLDING", href: "/doors/folding", major: true },
  { t: "DAMPER", major: false },
  { t: "SWING", href: "/doors/swing", major: true },
  { t: "RAIL", major: false },
  { t: "SHOWROOM", href: "/showroom", major: true },
  { t: "SYNC", major: false },
  { t: "SINCE 1996", href: "/brand", major: true },
  { t: "FRAME", major: false },
];

/** 각도 · 거리 (늘 같은 배치) */
const rnd = seeded(29);
const GEO = NODES.map((n, i) => ({
  a: (i / NODES.length) * Math.PI * 2 - Math.PI / 2 + (rnd() - 0.5) * 0.32,
  r: n.major ? 0.82 + rnd() * 0.2 : 0.42 + rnd() * 0.24,
  w: rnd() * Math.PI * 2,
}));

export default function LRadial() {
  const sec = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const sq = useRef<HTMLDivElement>(null);
  const labs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const el = sec.current!;
    const c = cv.current!;
    let { ctx, W, H } = fitCanvas(c);
    const onResize = () => ({ ctx, W, H } = fitCanvas(c));
    const st = NODES.map(() => ({ ox: 0, oy: 0, vx: 0, vy: 0 }));
    let mx = -1e4;
    let my = -1e4;
    let cx = W / 2;
    let cy = H / 2;
    let t0 = -1;
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const onLeave = () => ((mx = -1e4), (my = -1e4));

    const frame = (now: number) => {
      // 프리로더가 걷힌 뒤부터 선이 자란다
      if (document.documentElement.classList.contains("pl-lock")) return;
      if (t0 < 0) t0 = now;
      const tt = (now - t0) / 1000;
      const rect = el.getBoundingClientRect();
      const p = clamp01(-rect.top / Math.max(1, rect.height - H));
      const fade = 1 - band(p, 0.18, 0.5);
      const hasM = mx > -1e3;
      cx += ((hasM ? W / 2 + (mx - W / 2) * 0.05 : W / 2) - cx) * 0.06;
      cy += ((hasM ? H / 2 + (my - H / 2) * 0.05 : H / 2) - cy) * 0.06;
      const rx = W < 700 ? W * 0.2 : Math.min(W * 0.4, 640);
      const ry = W < 700 ? H * 0.36 : Math.min(H * 0.33, 330);

      ctx.clearRect(0, 0, W, H);
      NODES.forEach((n, i) => {
        const g = GEO[i];
        const grow = ease((tt - 0.15 - i * 0.045) / 1.3);
        const a = g.a + Math.sin(tt * 0.35 + g.w) * 0.012;
        const ex = cx + Math.cos(a) * rx * g.r;
        const ey = cy + Math.sin(a) * ry * g.r * 1.15;
        // 선 가운데가 마우스 쪽으로 끌린다 → 용수철
        const midx = (cx + ex) / 2;
        const midy = (cy + ey) / 2;
        const d = Math.hypot(mx - midx, my - midy);
        const pull = hasM ? Math.max(0, 1 - d / 240) : 0;
        const s = st[i];
        s.vx += ((mx - midx) * 0.45 * pull - s.ox) * 0.09;
        s.vy += ((my - midy) * 0.45 * pull - s.oy) * 0.09;
        s.vx *= 0.8;
        s.vy *= 0.8;
        s.ox += s.vx;
        s.oy += s.vy;

        const lx = cx + (ex - cx) * grow;
        const ly = cy + (ey - cy) * grow;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(cx + (midx - cx) * grow + s.ox * grow, cy + (midy - cy) * grow + s.oy * grow, lx, ly);
        ctx.strokeStyle = `rgba(17,17,17,${(n.major ? 0.78 : 0.24) * fade})`;
        ctx.lineWidth = n.major ? 0.9 : 0.6;
        ctx.stroke();

        const lab = labs.current[i];
        if (lab) {
          const cos = Math.cos(a);
          const ax = cos < -0.25 ? "calc(-100% - 10px)" : cos > 0.25 ? "10px" : "-50%";
          const ay = Math.abs(cos) <= 0.25 ? (Math.sin(a) < 0 ? "calc(-100% - 8px)" : "8px") : "-50%";
          lab.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0) translate(${ax}, ${ay})`;
          lab.style.opacity = String(band(grow, 0.6, 1) * fade);
        }
      });

      // 네모 — 처음엔 작은 점, 스크롤하면 화면을 덮을 만큼
      const box = sq.current;
      if (box) {
        const size = 16 + Math.pow(band(p, 0.12, 0.92), 2.4) * Math.hypot(W, H) * 1.05;
        box.style.transform = `translate3d(${(cx - size / 2).toFixed(1)}px, ${(cy - size / 2).toFixed(1)}px, 0)`;
        box.style.width = box.style.height = `${size.toFixed(1)}px`;
      }
      el.style.setProperty("--p", p.toFixed(3));
    };

    const stop = loopWhenVisible(el, frame);
    window.addEventListener("resize", onResize);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section ref={sec} className="lr" aria-label="OPK Korea — 문이 움직이는 방식">
      <div className="lr-stage">
        <canvas ref={cv} className="lr-cv" aria-hidden="true" />
        <div ref={sq} className="lr-sq" aria-hidden="true" />
        {NODES.map((n, i) =>
          n.href ? (
            <Link key={n.t} href={n.href} ref={(e) => void (labs.current[i] = e)} className="lr-lab major">
              {n.t}
            </Link>
          ) : (
            <span key={n.t} ref={(e) => void (labs.current[i] = e)} className="lr-lab" aria-hidden="true">
              {n.t}
            </span>
          ),
        )}
        <h1 className="lr-h1">OPK Korea — 한 번 달면, 더는 신경 쓰지 않는 문</h1>
        <p className="lr-c lr-c-l">Door systems — Paju, Korea</p>
        <p className="lr-c lr-c-b">( Scroll to enter ↓ )</p>
        <p className="lr-c lr-c-r">Since 1996</p>
      </div>
    </section>
  );
}
