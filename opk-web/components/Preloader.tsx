"use client";
import { useLayoutEffect, useRef, useState } from "react";

/**
 * 홈 첫 화면 프리로더 — opk 로고가 나타났다가, 'o'의 동그란 구멍을 중심으로 크게 확대되며
 * 그 구멍 너머로 뒤의 히어로 영상이 보이고, 구멍이 화면 전체를 덮으면 사라짐.
 * 같은 탭에서는 한 번만 보여 줌 (sessionStorage). 끝날 때 'opk:intro-done' 이벤트를 보냄 → 히어로 문구 등장.
 */
const KEY = "opk-intro-seen-v2";
const O = { x: 275, y: 575, r: 100 };           // 로고 좌표계에서 o의 중심과 안쪽 반지름
const io4 = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
const out3 = (t: number) => 1 - (1 - t) ** 3;
const cl = (v: number) => Math.min(1, Math.max(0, v));

export default function Preloader() {
  const [on, setOn] = useState(true);
  const svg = useRef<SVGSVGElement>(null);
  const hole = useRef<SVGGElement>(null);
  const logo = useRef<SVGGElement>(null);
  const pk = useRef<SVGGElement>(null);
  const bg = useRef<SVGRectElement>(null);
  const mrect = useRef<SVGRectElement>(null);

  useLayoutEffect(() => {
    const html = document.documentElement;
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) { setOn(false); return; }

    html.dataset.intro = "on";
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);

    const INTRO = 650, HOLD = 450, ZOOM = 1250;
    let raf = 0, fired = false;
    const t0 = performance.now();

    const frame = (now: number) => {
      const vw = window.innerWidth, vh = window.innerHeight;
      svg.current!.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
      bg.current!.setAttribute("width", String(vw)); bg.current!.setAttribute("height", String(vh));
      mrect.current!.setAttribute("width", String(vw)); mrect.current!.setAttribute("height", String(vh));

      const Lw = Math.min(vw * 0.46, 300), k = Lw / 1420;
      const left = vw / 2 - Lw / 2, top = vh / 2 - (1000 * k) / 2;
      const cx0 = left + O.x * k, cy0 = top + O.y * k;
      const S = (1.08 * Math.hypot(vw, vh) / 2) / (O.r * k);   // 구멍이 화면 대각선을 덮는 배율

      const t = now - t0;
      const a = out3(cl(t / INTRO));                      // 등장
      const z = io4(cl((t - INTRO - HOLD) / ZOOM));       // 확대
      const s = (1 + (S - 1) * z) * k;
      const ox = cx0 + (vw / 2 - cx0) * z, oy = cy0 + (vh / 2 - cy0) * z + (1 - a) * 14;
      const tf = `translate(${ox} ${oy}) scale(${s}) translate(${-O.x} ${-O.y})`;
      hole.current!.setAttribute("transform", tf);
      logo.current!.setAttribute("transform", tf);
      logo.current!.style.opacity = String(a);
      pk.current!.style.opacity = String(1 - cl(z * 3));  // p·k 글자는 확대 초반에 사라짐

      if (!fired && t > INTRO + HOLD + ZOOM * 0.35) { fired = true; window.dispatchEvent(new Event("opk:intro-done")); }
      if (t < INTRO + HOLD + ZOOM) raf = requestAnimationFrame(frame);
      else finish();
    };
    const finish = () => {
      try { sessionStorage.setItem(KEY, "1"); } catch {}   // 끝까지 본 뒤에만 기록 (개발 모드 이중 실행 대비)
      html.style.overflow = prevOverflow;
      delete html.dataset.intro;
      if (!fired) window.dispatchEvent(new Event("opk:intro-done"));
      setOn(false);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); html.style.overflow = prevOverflow; delete html.dataset.intro; };
  }, []);

  if (!on) return null;
  return (
    <div className="fixed inset-0 z-[70]" aria-hidden="true">
      <svg ref={svg} className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <defs>
          <mask id="opkIntroHole" maskUnits="userSpaceOnUse" x="-10000" y="-10000" width="20000" height="20000">
            <rect ref={mrect} x="0" y="0" width="100%" height="100%" fill="#fff" />
            <g ref={hole}><circle cx={O.x} cy={O.y} r={O.r} fill="#000" /></g>
          </mask>
        </defs>
        {/* 흰 배경 — o 안쪽만 뚫려 뒤가 보임 */}
        <rect ref={bg} x="0" y="0" width="100%" height="100%" fill="#ffffff" mask="url(#opkIntroHole)" />
        <g ref={logo} style={{ opacity: 0 }}>
          <circle cx={O.x} cy={O.y} r="147.5" fill="none" stroke="#16181b" strokeWidth="95" />
          <g ref={pk}>
            <circle cx="690" cy="575" r="147" fill="none" stroke="#16181b" strokeWidth="96" />
            <rect x="500" y="575" width="92" height="345" rx="46" fill="#16181b" />
            <rect x="918" y="218" width="94" height="560" rx="47" fill="#16181b" />
            <path d="M1180 380 A195 195 0 0 0 1180 770 L1180 675 A100 100 0 0 1 1180 475 Z" fill="#16181b" />
            <path d="M1182 465 A110 110 0 0 1 1182 685 Z" fill="#7ab648" />
          </g>
        </g>
      </svg>
    </div>
  );
}
