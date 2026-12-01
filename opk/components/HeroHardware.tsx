"use client";

import { useEffect, useRef, useState } from "react";
import t from "@/messages/ko";

/**
 * 기능 1. 히어로 하드웨어 영상 — 스크롤에 맞춰 재생(화면 고정).
 *
 * 지금은 영상 원본이 없어 SVG로 같은 흐름(롤러 하강 → 레일 조립 → 천장 매립 → 연동 개폐)을 그린다.
 * 영상 담당의 이미지 시퀀스가 오면 <Scene progress={p} /> 자리를 프레임 캔버스로 바꾸면 된다.
 * 움직임 줄이기 설정·모바일(≤ 860px)에서는 고정 없이 완성 장면(정지)만 보여 준다.
 */
export default function HeroHardware() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const [isStatic, setStatic] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqSmall = window.matchMedia("(max-width: 860px)");
    const update = () => setStatic(mqMotion.matches || mqSmall.matches);
    update();
    mqMotion.addEventListener("change", update);
    mqSmall.addEventListener("change", update);
    return () => {
      mqMotion.removeEventListener("change", update);
      mqSmall.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (isStatic) {
      setP(1);
      return;
    }
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / total)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [isStatic]);

  const step = Math.min(3, Math.floor(p * 4.0001));

  return (
    <section ref={ref} className={`hero ${isStatic ? "is-static" : ""}`} aria-label="OPK 하드웨어 시스템">
      <div className="hero-sticky">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1 className="hero-title">
              {t.hero.title.map((line, i) => (
                <span key={i} className={i > 0 ? "accent-line" : ""}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="hero-sub">{t.hero.sub}</p>

            <ol className="hero-steps">
              {t.hero.steps.map((s, i) => (
                <li key={s.k} className={i === step ? "is-on" : i < step ? "is-done" : ""}>
                  <span className="hero-step-k">{s.k}</span>
                  <span>
                    <strong>{s.t}</strong>
                    <em>{s.d}</em>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="hero-visual">
            <Scene p={p} />
            <div className="hero-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${p})` }} />
            </div>
            {!isStatic && (
              <p className="hero-scroll" style={{ opacity: 1 - Math.min(1, p * 6) }}>
                <span className="hero-scroll-line" />
                {t.hero.scroll}
              </p>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

/* ---------- 장면 ---------- */

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const W = 1000;
const CEIL = 200; // 천장 면
const RAIL_H = 34;
const FLOOR = 650;
const PANEL_W = 236;
const OPEN_X = [120, 376, 632]; // 닫힘 위치(문짝 3짝)
const STACK_X = [120, 146, 172]; // 한쪽으로 겹쳐 열림

function Scene({ p }: { p: number }) {
  const a = ease(seg(p, 0.0, 0.3)); // 롤러 하강·조립
  const b = ease(seg(p, 0.32, 0.55)); // 천장 매립
  const doorIn = ease(seg(p, 0.45, 0.62)); // 문짝 등장
  const c = ease(seg(p, 0.66, 0.96)); // 연동 개폐

  const railY = lerp(300, CEIL - RAIL_H, b);
  const panelTop = railY + RAIL_H + 4;
  const panelH = FLOOR - 4 - (CEIL + 4);

  const xs = OPEN_X.map((x, i) => lerp(x, STACK_X[i], c));

  return (
    <svg className="scene" viewBox={`0 0 ${W} 700`} role="img" aria-label="행거·롤러가 상부 레일에 조립되어 천장에 매립되고 문짝이 연동되어 열리는 모습">
      <defs>
        <linearGradient id="alu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9dedb" />
          <stop offset=".5" stopColor="#9aa29e" />
          <stop offset="1" stopColor="#5f6763" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(190,214,204,.16)" />
          <stop offset="1" stopColor="rgba(190,214,204,.04)" />
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="rgba(63,138,102,.35)" />
          <stop offset="1" stopColor="rgba(63,138,102,0)" />
        </radialGradient>
        <pattern id="slab" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="14" stroke="rgba(255,255,255,.05)" strokeWidth="2" />
        </pattern>
      </defs>

      {/* 원형 모티프 (바퀴) */}
      <circle cx="760" cy="300" r="300" fill="url(#glow)" opacity={0.6 + 0.4 * a} />
      <circle cx="760" cy="300" r="250" fill="none" stroke="rgba(255,255,255,.06)" />
      <circle cx="760" cy="300" r="170" fill="none" stroke="rgba(255,255,255,.04)" />

      {/* 문짝 (쓰이는 곳으로만, 검정 프레임) */}
      <g opacity={doorIn}>
        {xs
          .map((x, i) => ({ x, i }))
          .reverse()
          .map(({ x, i }) => (
            <g key={i} transform={`translate(${x} ${panelTop})`}>
              <rect width={PANEL_W} height={panelH} fill="url(#glass)" stroke="#0b0d0c" strokeWidth="10" />
              <rect x="5" y="5" width={PANEL_W - 10} height={panelH - 10} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="1" />
              <line x1={PANEL_W * 0.18} y1={panelH * 0.2} x2={PANEL_W * 0.42} y2={panelH * 0.06} stroke="rgba(255,255,255,.08)" strokeWidth="3" />
            </g>
          ))}
      </g>

      {/* 행거·롤러 */}
      {xs.map((x, i) => {
        const drop = ease(seg(p, i * 0.05, 0.22 + i * 0.04));
        const y = lerp(-220, 0, drop) + railY;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            {[46, PANEL_W - 46].map((cx) => (
              <g key={cx}>
                <rect x={cx - 4} y={RAIL_H * 0.5} width="8" height={RAIL_H * 0.5 + 6} fill="#c7ccc9" />
                <circle cx={cx} cy={RAIL_H * 0.45} r="12" fill="#1a1f1c" stroke="#e8ebe9" strokeWidth="3" />
                <circle cx={cx} cy={RAIL_H * 0.45} r="3.5" fill="#3f8a66" />
              </g>
            ))}
            <rect x="30" y={RAIL_H + 2} width={PANEL_W - 60} height="6" rx="1" fill="#c7ccc9" />
          </g>
        );
      })}

      {/* 상부 레일 (3트랙) */}
      <g transform={`translate(0 ${railY})`}>
        <rect x="90" y="0" width="820" height={RAIL_H} fill="url(#alu)" opacity="0.55" />
        {[0, 1, 2].map((k) => (
          <rect key={k} x="90" y={3 + k * 0.5} width="820" height="2" fill="rgba(255,255,255,.35)" />
        ))}
        <rect x="90" y={RAIL_H - 2} width="820" height="2" fill="#2a302d" />
        {/* 댐퍼 */}
        <rect x="104" y="8" width="44" height="12" rx="6" fill="#3f8a66" opacity={0.4 + 0.6 * a} />
        <rect x="852" y="8" width="44" height="12" rx="6" fill="#3f8a66" opacity={0.4 + 0.6 * a} />
      </g>

      {/* 천장 (매립 시 레일이 들어감) */}
      <g>
        <rect x="0" y="0" width={W} height={CEIL - RAIL_H - 2} fill="#121614" />
        <rect x="0" y="0" width={W} height={CEIL - RAIL_H - 2} fill="url(#slab)" />
        <rect x="0" y={CEIL - RAIL_H - 2} width="90" height={RAIL_H + 2} fill="#121614" />
        <rect x="910" y={CEIL - RAIL_H - 2} width="90" height={RAIL_H + 2} fill="#121614" />
        <line x1="0" y1={CEIL} x2="90" y2={CEIL} stroke="rgba(255,255,255,.35)" />
        <line x1="910" y1={CEIL} x2={W} y2={CEIL} stroke="rgba(255,255,255,.35)" />
        <line x1="90" y1={CEIL} x2="910" y2={CEIL} stroke="rgba(255,255,255,.35)" opacity={b} strokeDasharray="4 6" />
      </g>

      {/* 바닥: 레일 없이 핀 가이드만 */}
      <line x1="0" y1={FLOOR} x2={W} y2={FLOOR} stroke="rgba(255,255,255,.28)" />
      <rect x={OPEN_X[0] + 8} y={FLOOR - 3} width="10" height="3" fill="#3f8a66" opacity={doorIn} />

      {/* 이름표 */}
      <Callout x={600} y={railY - 40} show={a > 0.85 && b < 0.4} label="행거·롤러 + 상부 레일" />
      <Callout x={600} y={CEIL - 70} show={b > 0.9 && c < 0.2} label="천장 매립 · 레일이 보이지 않음" />
      <Callout x={560} y={FLOOR - 40} show={c > 0.6} label="바닥 레일 없음 · 핀 가이드" anchorX={STACK_X[0] + 13} anchorY={FLOOR - 2} />
    </svg>
  );
}

function Callout({ x, y, show, label, anchorX, anchorY }: { x: number; y: number; show: boolean; label: string; anchorX?: number; anchorY?: number }) {
  return (
    <g className="callout" style={{ opacity: show ? 1 : 0 }}>
      {anchorX !== undefined && anchorY !== undefined && (
        <line x1={anchorX} y1={anchorY} x2={x - 8} y2={y} stroke="rgba(255,255,255,.4)" strokeDasharray="3 4" />
      )}
      <circle cx={x - 8} cy={y} r="4" fill="#3f8a66" />
      <text x={x + 6} y={y + 7} fill="#f2f2ef" fontSize="20" fontWeight="600">
        {label}
      </text>
    </g>
  );
}
