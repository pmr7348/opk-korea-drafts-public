"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, type ReactNode } from "react";
import "./moving-system.css";
import { runMoving } from "./moving-engine";

/**
 * OPK 무빙 시스템 — 바퀴 → 캐리지 → 댐퍼 레일 → 도어로 이어지는 3D 스크롤 연출.
 * 원본: "OPK 무빙 시스템 (1)/index.html" (엔진은 moving-engine.ts). 모델은 /public/moving/*.gltf.json
 * three.js r128(CDN)을 화면 근처에 왔을 때만 불러옵니다.
 */
const SCRIPTS = [
  "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/environments/RoomEnvironment.js",
];

function loadScript(src: string) {
  return new Promise<void>((res, rej) => {
    const ex = document.querySelector<HTMLScriptElement>(`script[data-ms="${src}"]`);
    if (ex) { if (ex.dataset.loaded) res(); else { ex.addEventListener("load", () => res()); ex.addEventListener("error", rej); } return; }
    const s = document.createElement("script");
    s.src = src; s.async = false; s.dataset.ms = src;
    s.onload = () => { s.dataset.loaded = "1"; res(); };
    s.onerror = rej;
    document.head.appendChild(s);
  });
}
export async function loadThree() {
  for (const src of SCRIPTS) await loadScript(src);
  return (window as any).THREE;
}

/** children = 다음 섹션. 열린 문 안으로 들어가 검은 화면에서 마무리 문구가 나온 뒤, 스크롤하면 이어집니다. */
export default function MovingSystem({ children }: { children?: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    let dispose: (() => void) | null = null;
    let dead = false;

    const io = new IntersectionObserver((ents) => {
      if (!ents.some((e) => e.isIntersecting)) return;
      io.disconnect();
      loadThree().then((THREE) => { if (!dead) dispose = runMoving(root, THREE); }).catch((e) => {
        root.classList.add("ms-fail"); console.error(e);
      });
    }, { rootMargin: "100% 0px" });
    io.observe(root);

    return () => { dead = true; io.disconnect(); dispose?.(); };
  }, []);

  return (
    <div className="opk-ms" ref={rootRef} aria-label="OPK 무빙 시스템">
      <div className="track" id="track">
        <div className="stage" id="stage">
          <div className="stage-in">
            <div className="glow blue" id="glowB" aria-hidden="true" />
            <div className="glow green" id="glowG" aria-hidden="true" />
            <canvas className="gl" id="gl" aria-hidden="true" />

            <div className="logo" id="logo" role="img" aria-label="OPK">
              <svg viewBox="0 0 1420 1000" aria-hidden="true">
                <defs><mask id="msOGap" maskUnits="userSpaceOnUse" x="0" y="0" width="1420" height="1000"><rect width="1420" height="1000" fill="#fff" /><rect x="235" y="560" width="83" height="240" fill="#000" /></mask></defs>
                <g id="oRing" className="oRing"><circle cx="275" cy="575" r="147.5" fill="none" stroke="var(--ms-ink)" strokeWidth="95" mask="url(#msOGap)" /></g>
                <g id="pk" className="pk">
                  <circle cx="690" cy="575" r="147" fill="none" stroke="var(--ms-ink)" strokeWidth="96" />
                  <rect x="500" y="575" width="92" height="345" rx="46" fill="var(--ms-ink)" />
                  <rect x="918" y="218" width="94" height="560" rx="47" fill="var(--ms-ink)" />
                  <path d="M1180 380 A195 195 0 0 0 1180 770 L1180 675 A100 100 0 0 1 1180 475 Z" fill="var(--ms-ink)" />
                  <path d="M1182 465 A110 110 0 0 1 1182 685 Z" fill="var(--ms-signal)" />
                  <circle cx="1250" cy="260" r="54" fill="none" stroke="var(--ms-ink)" strokeWidth="7" />
                  <text x="1250" y="286" textAnchor="middle" fontFamily="Pretendard Variable, Pretendard, sans-serif" fontWeight="500" fontSize="72" fill="var(--ms-ink)">R</text>
                </g>
              </svg>
              <span className="o" id="oslot" />
            </div>
            <div className="hero-sub" id="heroSub">슬라이딩 도어를 움직이는 작은 부품</div>

            <div className="hero-copy"><div className="scene"><h2 id="heroHead">움직임의 시작,<br />작은 바퀴 하나</h2></div></div>
            <div className="copy" aria-live="polite">
              <div className="scene"><div className="eyebrow"><i />CARRIAGE</div><h2>정교한 움직임에<br />부드러움을 더하다</h2><p>네 개의 바퀴가 알루미늄 캐리지에 자리 잡고 레일 위를 구릅니다.</p></div>
              <div className="scene side"><div className="eyebrow"><i />ASSEMBLY</div><h2>수십 개의 부품이<br />하나의 움직임으로</h2><p>바퀴, 캐리지, 댐퍼, 액티베이터가 각자의 자리에서 정확히 맞물립니다.</p></div>
              <div className="scene side"><div className="eyebrow"><i />DAMPER RAIL</div><h2>하나의 시스템으로<br />이어지다</h2><p>소프트클로징 댐퍼 레일이 캐리지와 결합해 길이 750mm의 구동부 하나가 됩니다.</p></div>
              <div className="scene side"><div className="eyebrow"><i />MOUNTED</div><h2>보이지 않는 곳에서<br />완성되는 차이</h2><p>결합된 구동부가 도어 상단에 꼭 맞게 자리 잡습니다.</p></div>
              <div className="scene side"><div className="eyebrow"><i />SOFT CLOSE</div><h2>마지막 순간까지<br />부드럽게</h2><p>도어가 끝에 닿기 전, 댐퍼가 속도를 줄여 조용히 멈춰 세웁니다.</p></div>
              <div className="scene final"><h2>OPK<br />움직임으로 완성하는 공간</h2><div className="cta"><a className="primary" href="/doors">도어 살펴보기</a><a className="ghost" href="#" id="replay">처음부터 보기</a></div></div>
            </div>

            <div className="ticks" id="ticks"><span /><span /><span /><span /><span /><span /><span /></div>
            <button className="skip" id="skip" type="button">연출 건너뛰기</button>
            <div className="hint" id="hint">SCROLL</div>
            <div className="status" id="status">3D 모델을 불러오는 중</div>
          </div>
        </div>
      </div>
      {/* 다음 섹션은 연출이 끝난 뒤 그대로 이어짐 (원본처럼 검은 화면 마무리 → 스크롤) */}
      {children}
    </div>
  );
}
