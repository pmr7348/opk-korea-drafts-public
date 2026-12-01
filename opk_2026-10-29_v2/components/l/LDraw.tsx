"use client";

import { useEffect, useRef } from "react";
import { clamp01 } from "./rand";
import { fpProgress } from "./LFull";

/**
 * 스크롤로 그려지는 선 도면 — 천장 · 레일 · 롤러 두 개 · 유리문 · 댐퍼 · 바닥(레일 없음).
 * 선마다 정해진 순서(--s)대로 그려지고, 다 그려지면 문이 왼쪽으로 미끄러져 열리며 끝에서 댐퍼 앞에 멈춘다.
 * 부모에 data-draw-pin 이 있으면 그 구간(화면 고정) 스크롤로 진행한다.
 * 지시선 + 작은 대문자 주석(ROLLER · DAMPER · 18MM · NO FLOOR RAIL). 모양은 l.css .ld
 */
export default function LDraw() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      // 화면에 고정된 구간([data-draw-pin]) 안이면 그 구간 스크롤로, 아니면 도면이 화면을 지나가는 정도로
      const pin = el.closest("[data-draw-pin]");
      const r = (pin ?? el).getBoundingClientRect();
      const fp = fpProgress(el);
      const p = fp !== null ? fp : pin ? clamp01((-r.top + vh * 0.25) / Math.max(1, r.height - vh * 0.75)) : clamp01((vh * 0.85 - r.top) / (r.height + vh * 0.35));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const on = () => !raf && (raf = requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const L = (d: string, s: number, cls = "") => <path d={d} pathLength={1} className={`ld-l ${cls}`} style={{ ["--s" as string]: s }} />;
  return (
    <svg ref={ref} className="ld" viewBox="0 0 600 720" role="img" aria-label="천장에 숨은 레일과 롤러, 바닥 레일 없는 슬라이딩 도어 도면">
      {/* 천장 · 천장 홈 · 레일 */}
      {L("M10 70 H590", 0)}
      {L("M60 70 V96 H540 V70", 0.05)}
      {L("M70 96 H530", 0.1, "thin")}
      {/* 18mm 치수선 */}
      {L("M560 70 V96 M552 70 H568 M552 96 H568", 0.18, "thin")}
      <text x="574" y="88" className="ld-t" style={{ ["--s" as string]: 0.22 }}>18MM</text>
      {/* 바닥 — 레일 없음 */}
      {L("M10 690 H590", 0.12)}
      {L("M120 700 H300", 0.5, "dash")}
      <text x="120" y="716" className="ld-t" style={{ ["--s" as string]: 0.55 }}>NO FLOOR RAIL</text>
      {/* 댐퍼 (왼쪽 끝) */}
      {L("M66 100 H104 V116 H66 Z M70 108 l6 -5 l6 10 l6 -10 l6 10 l6 -5", 0.3)}
      {L("M84 116 V150 H20", 0.62, "thin")}
      <text x="20" y="166" className="ld-t" style={{ ["--s" as string]: 0.66 }}>DAMPER — SOFT STOP</text>
      {/* 문 + 롤러 — 다 그려지면 왼쪽으로 열린다 */}
      <g className="ld-door">
        {L("M250 100 H470 V122 H250 Z", 0.24)}
        <circle cx="285" cy="111" r="9" pathLength={1} className="ld-l" style={{ ["--s" as string]: 0.28 }} />
        <circle cx="435" cy="111" r="9" pathLength={1} className="ld-l" style={{ ["--s" as string]: 0.3 }} />
        {L("M240 126 H480 V682 H240 Z", 0.34)}
        {L("M258 144 H462 V664 H258 Z", 0.4, "thin")}
        {L("M450 360 V460", 0.46)}
        {L("M300 160 L420 320 M330 160 L440 290", 0.5, "thin glass")}
        {L("M435 111 L520 40", 0.62, "thin")}
        <text x="524" y="38" className="ld-t" style={{ ["--s" as string]: 0.66 }}>ROLLER</text>
      </g>
      <text x="10" y="40" className="ld-t ld-h" style={{ ["--s" as string]: 0 }}>FIG. 01 — PERFECT SLIDING, SECTION</text>
    </svg>
  );
}
