"use client";

import { useEffect, useRef, useState } from "react";
import TrackWords from "./TrackWords";
import { coverRect, drawSpots, Tracker, type Spot } from "./tracker";

/**
 * 홈 첫 화면 + 선언문 — 한 무대(화면 고정)에서 이어진다.
 * ① 스크롤 = 영상 감기: 스크롤한 만큼만 영상이 앞뒤로 움직이고, 움직이는 문 · 레일을 실시간 추적
 * ② 잠금: 가장 큰 대상 하나를 붙잡아 초록 LOCK (나머지 상자는 사라짐)
 * ③ 확대 전환: LOCK 상자가 커지며 화면이 되고, 그 상자 안에서 다음 장면(선언문 man)이 열림
 */
const SEG = [0.15, 0.76]; // 영상에서 감을 구간(길이 비율)
const P_SCRUB = 0.5; // 0 ~ 이 값: 영상 감기
const P_LOCK = 0.6; // ~ 이 값: 잠금
const P_OPEN = 0.86; // ~ 이 값: 상자가 화면으로 커짐, 그 뒤는 머묾

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const pad = (v: number, n = 2) => String(v).padStart(n, "0");

export default function TrackIntro({ src, en, ko, sub, man }: { src: string; en: string[]; ko: string[]; sub: string; man: { k: string; text: string; meta: string[] } }) {
  const sec = useRef<HTMLElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const next = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const hud = useRef<HTMLSpanElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = sec.current!;
    const cv = cvs.current!;
    const nx = next.current!;
    const bx = box.current!;
    const ctx = cv.getContext("2d")!;
    const tr = new Tracker(96, 54);
    const sm = document.createElement("canvas");
    sm.width = tr.gw;
    sm.height = tr.gh;
    const sctx = sm.getContext("2d", { willReadFrequently: true })!;
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    v.src = src;
    let ready = false;
    v.addEventListener("loadeddata", () => (ready = true));
    // 첫 프레임을 받기 위해 한 번 재생했다 멈춤
    v.play().then(() => v.pause()).catch(() => {});

    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(1.75, devicePixelRatio || 1);
      W = innerWidth;
      H = cv.parentElement!.clientHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
    };
    resize();
    addEventListener("resize", resize);

    let tCur = 0; // 부드럽게 따라가는 영상 시각
    let lock: Spot | null = null;
    let raf = 0;
    let wasOpen = false;
    const t0 = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const r = el.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50) return;
      const p = clamp(-r.top / Math.max(1, r.height - innerHeight));
      const t = (now - t0) / 1000;

      // ① 영상 감기
      if (ready && v.duration) {
        const target = v.duration * (SEG[0] + (SEG[1] - SEG[0]) * clamp(p / P_SCRUB));
        tCur += (target - tCur) * 0.18;
        if (!v.seeking && Math.abs(v.currentTime - tCur) > 1 / 40) v.currentTime = tCur;
        if (tc.current) {
          const s = v.currentTime;
          tc.current.textContent = `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}:${pad(Math.floor((s % 1) * 30))}`;
        }
      }

      // ③ 확대 정도
      const e = ease(clamp((p - P_LOCK) / (P_OPEN - P_LOCK)));
      const cw = cv.width, ch = cv.height;
      if (ready) {
        // 잠금 상자 중심 쪽으로 다가감
        const fx = lock ? lock.x + lock.w / 2 : 0.5;
        const fy = lock ? lock.y + lock.h / 2 : 0.5;
        const z = 1 + e * 1.6;
        const c = coverRect(v.videoWidth, v.videoHeight, cw, ch);
        ctx.save();
        ctx.translate(fx * cw, fy * ch);
        ctx.scale(z, z);
        ctx.translate(-fx * cw, -fy * ch);
        ctx.filter = "grayscale(1) contrast(1.08) brightness(.78)";
        ctx.drawImage(v, c.x, c.y, c.w, c.h);
        ctx.filter = "none";
        ctx.restore();

        if (p < P_SCRUB + 0.02) {
          lock = null;
          sctx.drawImage(cv, 0, 0, tr.gw, tr.gh);
          tr.step(sctx.getImageData(0, 0, tr.gw, tr.gh).data, "motion", t, 4);
          drawSpots(ctx, tr.spots, cw, ch, { invert: 0, lock: true, scale: dpr });
        } else {
          // ② 잠금 — 가장 큰 대상(없으면 가운데)을 붙잡아 고정
          if (!lock) {
            const live = tr.spots.filter((b) => b.life > 0.1).sort((a, b) => b.a - a.a);
            const b = live[0];
            lock = b ? { ...b } : { id: 1, x: 0.38, y: 0.3, w: 0.24, h: 0.4, cx: 0.5, cy: 0.5, a: 0, life: 1, age: 9 };
            // 너무 작으면 잡힌 곳 중심으로 키움 (최소 화면의 22% × 30%)
            if (b) {
              const mw = Math.max(lock.w, 0.22), mh = Math.max(lock.h, 0.3);
              lock.x = clamp(lock.cx - mw / 2, 0.02, 0.98 - mw); lock.y = clamp(lock.cy - mh / 2, 0.12, 0.96 - mh); lock.w = mw; lock.h = mh;
            }
            // 너무 납작하면 화면 비율 쪽으로 조금 키움
            if (lock.w / lock.h > 2.4) { const nh = lock.w / 2.4; lock.y = clamp(lock.y - (nh - lock.h) / 2, 0, 1 - nh); lock.h = nh; }
            if (lock.h / lock.w > 2.4) { const nw = lock.h / 2.4; lock.x = clamp(lock.x - (nw - lock.w) / 2, 0, 1 - nw); lock.w = nw; }
          }
          const fade = 1 - clamp((p - P_SCRUB) / 0.06);
          if (fade > 0) {
            ctx.globalAlpha = fade;
            drawSpots(ctx, tr.spots.filter((b) => b.id !== lock!.id), cw, ch, { invert: 0, lock: false, labels: false, lines: false, scale: dpr });
            ctx.globalAlpha = 1;
          }
        }
      }

      // 잠금 상자(DOM) — 확대하며 화면 끝까지
      const L = lock ?? { x: 0.38, y: 0.3, w: 0.24, h: 0.4 };
      const x0 = L.x * W, y0 = L.y * H, x1 = (L.x + L.w) * W, y1 = (L.y + L.h) * H;
      const bxL = x0 * (1 - e), bxT = y0 * (1 - e), bxR = x1 + (W - x1) * e, bxB = y1 + (H - y1) * e;
      const showBox = p >= P_SCRUB + 0.02 && e < 0.995;
      bx.style.opacity = showBox ? String(clamp((p - P_SCRUB - 0.02) / 0.03)) : "0";
      bx.style.transform = `translate3d(${bxL.toFixed(1)}px, ${bxT.toFixed(1)}px, 0)`;
      bx.style.width = `${(bxR - bxL).toFixed(1)}px`;
      bx.style.height = `${(bxB - bxT).toFixed(1)}px`;
      bx.classList.toggle("hold", p < P_LOCK);
      if (hud.current) hud.current.textContent = `LOCK ${pad(lock?.id ?? 1)} — ${p < P_LOCK ? "TARGET ACQUIRED" : `ZOOM ${(1 + e * 9).toFixed(1)}×`}`;

      // 다음 장면은 상자 안에서 열림
      if (p < P_LOCK) nx.style.clipPath = "inset(50% 50% 50% 50%)";
      else nx.style.clipPath = `inset(${bxT.toFixed(1)}px ${(W - bxR).toFixed(1)}px ${(H - bxB).toFixed(1)}px ${bxL.toFixed(1)}px)`;
      nx.style.visibility = p < P_LOCK ? "hidden" : "visible";

      // 첫 화면 글은 감는 동안 위로 빠짐
      el.style.setProperty("--cp", clamp((p - 0.28) / 0.2).toFixed(3));
      const isOpen = e > 0.92;
      if (isOpen !== wasOpen) {
        wasOpen = isOpen;
        setOpen(isOpen);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      v.pause();
      v.removeAttribute("src");
      v.load();
    };
  }, [src]);

  return (
    <section ref={sec} className="tki" aria-label="OPK">
      <div className="tki-stage">
        <canvas ref={cvs} className="tki-cv" role="img" aria-label="OPK 문과 레일을 따라가는 시공 영상" />
        <div className="tkh-grid" aria-hidden="true" />
        <div className="tkh-hud" aria-hidden="true">
          <span>FEED 01 — OPK MOTION LAB</span>
          <span className="tkh-rec">
            <i /> SCRUB
          </span>
          <span>
            TC <b ref={tc}>00:00:00</b>
          </span>
          <span>SCROLL TO MOVE</span>
        </div>
        <div className="tkh-copy tki-copy">
          <p className="tkh-en" aria-hidden="true">
            {en.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <div className="tkh-ko">
            <h1>
              {ko.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </h1>
            <p>{sub}</p>
          </div>
        </div>
        <span className="tkh-scroll tki-scroll" aria-hidden="true">
          SCROLL <i />
        </span>
        <div ref={box} className="tki-box" aria-hidden="true">
          <i /><i /><i /><i />
          <span ref={hud} className="tki-box-t">LOCK</span>
        </div>
        <div ref={next} className={`tki-next${open ? " open" : ""}`} data-open={open ? "1" : "0"}>
          <div className="tki-man">
            <p className="tks-k">{man.k}</p>
            <TrackWords className="tk-man-t" text={man.text} active={open} />
            <div className="tk-man-meta" aria-hidden="true">
              {man.meta.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
