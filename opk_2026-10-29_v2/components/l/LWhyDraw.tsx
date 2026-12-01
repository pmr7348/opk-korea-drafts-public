"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 「왜 이렇게 부드럽지?」 왼쪽 그림 — 오른쪽 질문(.hl-why-r li) 중 화면 가운데에 가장 가까운 번호를 따라,
 * 그 원리를 선 도면으로 새로 그리고(.md-l 그려짐, home-l.css) 다 그려지면 움직인다(Web Animations).
 *  Q1 댐퍼 — 문이 빠르게 오다 댐퍼에 닿아 천천히 멈춤 · Q2 연동 — 앞 문을 밀면 벨트로 이어진 뒷문이 따라옴
 *  Q3 바닥 레일 없음 — 천장 홈 18mm 안 레일 · 롤러, 바닥은 평평 · Q4 롤러 — 베어링 롤러가 굴러 무게를 받음
 */
const W = 600;
const H = 440;

function L({ d, s, cls = "" }: { d: string; s: number; cls?: string }) {
  return <path d={d} pathLength={1} className={`md-l ${cls}`} style={{ ["--s" as string]: s }} />;
}
function C({ cx, cy, r, s }: { cx: number; cy: number; r: number; s: number }) {
  return <circle cx={cx} cy={cy} r={r} pathLength={1} className="md-l" style={{ ["--s" as string]: s }} />;
}
function T({ x, y, s, children, a = "start" }: { x: number; y: number; s: number; children: string; a?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={a} className="md-t" style={{ ["--s" as string]: s }}>
      {children}
    </text>
  );
}
const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y} H${x + w} V${y + h} H${x} Z`;
const zig = (x: number, y: number, w: number, n: number, a: number) =>
  `M${x} ${y} ` + Array.from({ length: n }, (_, i) => `l${w / n / 2} ${i % 2 ? a : -a} l${w / n / 2} ${i % 2 ? -a : a}`).join(" ");

function Fig({ k }: { k: number }) {
  if (k === 0)
    return (
      <>
        <T x={20} y={34} s={0}>FIG. Q.01 — DAMPER, SOFT STOP</T>
        <L d="M40 110 H560 M40 132 H560" s={0.02} />
        <L d={rect(470, 96, 74, 50)} s={0.12} />
        <g data-mv="piston">
          <L d={`M470 121 H420 M420 108 V134 ${zig(478, 121, 56, 6, 9)}`} s={0.2} />
        </g>
        <g data-mv="door">
          <C cx={176} cy={121} r={10} s={0.28} />
          <C cx={330} cy={121} r={10} s={0.3} />
          <L d={`${rect(140, 140, 230, 250)} ${rect(154, 154, 202, 222)} M340 240 V300`} s={0.34} />
        </g>
        <L d="M40 404 H560" s={0.4} />
        <T x={544} y={176} s={0.6} a="end">DAMPER</T>
        <T x={40} y={430} s={0.66}>FAST → SLOW → STOP</T>
      </>
    );
  if (k === 1)
    return (
      <>
        <T x={20} y={34} s={0}>FIG. Q.02 — SYNC, PUSH ONE</T>
        <L d="M40 120 H560 M40 142 H560" s={0.02} />
        {/* 연동 벨트 + 도르래 */}
        <C cx={90} cy={78} r={14} s={0.1} />
        <C cx={510} cy={78} r={14} s={0.12} />
        <L d="M90 64 H510 M90 92 H510" s={0.16} cls="thin" />
        <g data-mv="back">
          <L d={`${rect(290, 150, 200, 240)} ${rect(304, 164, 172, 212)} M300 92 V150`} s={0.26} />
          <circle cx="300" cy="92" r="5" className="md-dot" style={{ ["--s" as string]: 0.4 }} />
        </g>
        <g data-mv="front">
          <L d={`${rect(110, 156, 200, 240)} ${rect(124, 170, 172, 212)} M286 250 V310 M200 64 V156`} s={0.34} />
          <circle cx="200" cy="64" r="5" className="md-dot g" style={{ ["--s" as string]: 0.44 }} />
        </g>
        <L d="M40 404 H560" s={0.42} />
        <T x={40} y={430} s={0.6}>PUSH ONE — THE OTHER FOLLOWS</T>
      </>
    );
  if (k === 2)
    return (
      <>
        <T x={20} y={34} s={0}>FIG. Q.03 — CEILING TRACK, SECTION</T>
        {/* 천장 · 홈(18mm) · 레일 · 롤러 */}
        <L d="M40 80 H220 V112 H380 V80 H560" s={0.02} />
        <L d="M232 104 H368" s={0.1} cls="thin" />
        <L d="M396 80 V112 M388 80 H404 M388 112 H404" s={0.14} cls="thin" />
        <T x={412} y={70} s={0.3}>18MM</T>
        <g data-mv="door">
          <C cx={270} cy={100} r={6} s={0.18} />
          <C cx={330} cy={100} r={6} s={0.2} />
          <L d={`M270 106 V122 M330 106 V122 ${rect(200, 122, 200, 270)} ${rect(214, 136, 172, 242)} M372 230 V290`} s={0.26} />
        </g>
        <L d="M40 404 H560" s={0.4} cls="axis" />
        <T x={40} y={430} s={0.6}>FLOOR — FLAT, NO RAIL</T>
      </>
    );
  return (
    <>
      <T x={20} y={34} s={0}>FIG. Q.04 — ROLLER, BEARING</T>
      {/* 유리문 아래 끝 · 무게 화살표 */}
      <g data-mv="glass">
        <L d={`${rect(220, 60, 160, 54)} M300 114 V134`} s={0.06} />
      </g>
      <L d="M470 70 V150 M460 136 L470 150 L480 136" s={0.1} cls="thin" />
      <T x={484} y={100} s={0.3}>WEIGHT</T>
      {/* 롤러 — 바깥 · 베어링 고리 · 볼 · 바퀴살(돈다) */}
      <C cx={300} cy={220} r={86} s={0.14} />
      <C cx={300} cy={220} r={50} s={0.2} />
      {/* 회전 중심 = 롤러 중심 (안 주면 SVG 원점 기준으로 돌아 화면 밖으로 나감) */}
      <g data-mv="spin" style={{ transformBox: "view-box", transformOrigin: "300px 220px" }}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return <circle key={i} cx={300 + Math.cos(a) * 68} cy={220 + Math.sin(a) * 68} r={7} pathLength={1} className="md-l" style={{ ["--s" as string]: 0.26 + i * 0.01 }} />;
        })}
        <L d="M300 170 V270 M250 220 H350" s={0.36} cls="thin" />
      </g>
      <circle cx="300" cy="220" r="6" className="md-dot g" style={{ ["--s" as string]: 0.4 }} />
      <L d="M60 306 H540 M60 316 H540" s={0.42} />
      <L d="M90 220 H170 M156 210 L170 220 L156 230" s={0.5} cls="thin" />
      <T x={90} y={200} s={0.6}>LIGHT HAND</T>
      <T x={40} y={430} s={0.66}>THE ROLLER CARRIES THE WEIGHT</T>
    </>
  );
}

/** 다 그려진 뒤의 움직임 — [요소, 키프레임, 옵션] */
function motion(k: number, q: (s: string) => Element | null) {
  const loop = { iterations: Infinity, direction: "alternate" as const };
  if (k === 0)
    return [
      q('[data-mv="door"]')?.animate(
        [{ transform: "translateX(-140px)" }, { transform: "translateX(40px)", offset: 0.55, easing: "cubic-bezier(.1,.9,.2,1)" }, { transform: "translateX(70px)", offset: 0.85 }, { transform: "translateX(70px)" }],
        { duration: 2600, ...loop, easing: "cubic-bezier(.4,0,1,1)" },
      ),
      q('[data-mv="piston"]')?.animate(
        [{ transform: "translateX(0px)" }, { transform: "translateX(0px)", offset: 0.55 }, { transform: "translateX(30px)", offset: 0.85 }, { transform: "translateX(30px)" }],
        { duration: 2600, ...loop },
      ),
    ];
  if (k === 1)
    return [
      q('[data-mv="front"]')?.animate([{ transform: "translateX(0px)" }, { transform: "translateX(-60px)", offset: 0.15 }, { transform: "translateX(-60px)" }], { duration: 2400, ...loop, easing: "cubic-bezier(.65,0,.25,1)" }),
      q('[data-mv="back"]')?.animate([{ transform: "translateX(0px)" }, { transform: "translateX(0px)", offset: 0.15 }, { transform: "translateX(-170px)" }], { duration: 2400, ...loop, easing: "cubic-bezier(.65,0,.25,1)" }),
    ];
  if (k === 2) return [q('[data-mv="door"]')?.animate([{ transform: "translateX(-90px)" }, { transform: "translateX(90px)" }], { duration: 3200, ...loop, easing: "cubic-bezier(.65,0,.35,1)" })];
  return [
    q('[data-mv="spin"]')?.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], { duration: 4200, iterations: Infinity }),
    q('[data-mv="glass"]')?.animate([{ transform: "translateX(-30px)" }, { transform: "translateX(30px)" }], { duration: 2100, ...loop, easing: "ease-in-out" }),
  ];
}

export default function LWhyDraw({ count }: { count: number }) {
  const [cur, setCur] = useState(0);
  const svg = useRef<SVGSVGElement>(null);

  // 오른쪽 질문 중 화면 가운데에 가장 가까운 번호
  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      const items = Array.from(document.querySelectorAll<HTMLElement>(".hl-why-r li"));
      if (!items.length) return;
      const mid = window.innerHeight * 0.5;
      let best = 0;
      let bd = Infinity;
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + Math.min(r.height, 160) / 2 - mid);
        if (d < bd) ((bd = d), (best = i));
      });
      setCur(Math.min(count - 1, best));
      items.forEach((el, i) => el.classList.toggle("on", i === best));
    };
    const on = () => !raf && (raf = requestAnimationFrame(pick));
    pick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [count]);

  // 그려진 뒤(약 1.3초) 움직임 시작
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const q = (s: string) => svg.current?.querySelector(s) ?? null;
    let anims: (Animation | undefined)[] = [];
    const t = setTimeout(() => (anims = motion(cur, q)), 1300);
    return () => {
      clearTimeout(t);
      anims.forEach((a) => a?.cancel());
    };
  }, [cur]);

  return (
    <div className="lwd" aria-hidden="true">
      <svg key={cur} ref={svg} viewBox={`0 0 ${W} ${H}`} className="lwd-svg">
        <Fig k={cur} />
      </svg>
      <p className="l-cap lwd-n">
        <i className="l-dot g" /> Q.{String(cur + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
      </p>
    </div>
  );
}
