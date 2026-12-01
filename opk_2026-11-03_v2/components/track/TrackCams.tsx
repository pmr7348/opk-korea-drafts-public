"use client";

import { useEffect, useRef, useState } from "react";
import TrackFeed from "./TrackFeed";
import TrackTile from "./TrackTile";

/**
 * 문 방식 = 추적 카메라 여덟 대 — 화면 고정 무대.
 * 처음엔 CAM 01 한 화면이 화면 가득(추적 중) → 스크롤하면 줄어들어 격자 첫 칸에 들어가 앉고,
 * 그다음 CAM 02 ~ 08 이 차례로 신호가 들어오며 켜진다. 900px 이하는 그냥 격자.
 */
export type Cam = { href: string; src: string; en: string; ko: string; how: string };
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const pad = (v: number) => String(v).padStart(2, "0");

export default function TrackCams({ cams, head }: { cams: Cam[]; head: React.ReactNode }) {
  const sec = useRef<HTMLElement>(null);
  const ov = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const sig = useRef<HTMLSpanElement>(null);
  const oh = useRef<HTMLSpanElement>(null);
  const [lit, setLit] = useState(cams.length);
  const [full, setFull] = useState(true);

  useEffect(() => {
    const el = sec.current!;
    const o = ov.current!;
    const g = grid.current!;
    const mq = matchMedia("(max-width: 900px)");
    let raf = 0;
    let lastLit = -1;
    let lastFull: boolean | null = null;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (mq.matches) {
        if (lastLit !== cams.length) setLit((lastLit = cams.length));
        o.style.visibility = "hidden";
        return;
      }
      const r = el.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50) return;
      const p = clamp(-r.top / Math.max(1, r.height - innerHeight));
      const first = g.firstElementChild as HTMLElement | null;
      if (!first) return;
      const stage = o.parentElement!.getBoundingClientRect();
      const c = first.getBoundingClientRect();
      const W = stage.width, H = stage.height;
      // 0 ~ .45 : 화면 가득 → 첫 칸
      const e = ease(clamp(p / 0.45));
      const cell = { l: c.left - stage.left, t: c.top - stage.top, w: c.width, h: c.height };
      const sEnd = Math.max(cell.w / W, cell.h / H);
      const s = 1 + (sEnd - 1) * e;
      const cx = W / 2 + (cell.l + cell.w / 2 - W / 2) * e;
      const cy = H / 2 + (cell.t + cell.h / 2 - H / 2) * e;
      const tx = cx - (s * W) / 2;
      const ty = cy - (s * H) / 2;
      // 보이는 범위(무대 좌표) — 화면 전체에서 칸으로
      const vl = cell.l * e, vt = cell.t * e, vr = W + (cell.l + cell.w - W) * e, vb = H + (cell.t + cell.h - H) * e;
      const il = (vl - tx) / s, it = (vt - ty) / s, ir = W - (vr - tx) / s, ib = H - (vb - ty) / s;
      o.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
      o.style.clipPath = `inset(${it.toFixed(1)}px ${ir.toFixed(1)}px ${ib.toFixed(1)}px ${il.toFixed(1)}px)`;
      o.style.visibility = e >= 0.999 ? "hidden" : "visible";
      const h = oh.current;
      if (h) {
        h.style.transform = `translate3d(${vl.toFixed(1)}px, ${vt.toFixed(1)}px, 0)`;
        h.style.width = `${(vr - vl).toFixed(1)}px`;
        h.style.visibility = o.style.visibility;
      }
      const isFull = e < 0.999;
      if (isFull !== lastFull) setFull((lastFull = isFull));
      // .45 ~ .85 : 나머지 칸이 차례로 켜짐
      const n = e < 0.999 ? 0 : 1 + Math.floor(clamp((p - 0.45) / 0.4) * (cams.length - 1) + 0.0001);
      if (n !== lastLit) setLit((lastLit = n));
      if (sig.current) sig.current.textContent = `SIGNAL ${pad(Math.max(1, n))}/${pad(cams.length)}`;
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [cams.length]);

  return (
    <section ref={sec} className="tks tk-cams tkc2">
      <div className="tkc2-stage">
        {head}
        <div ref={grid} className="tk-cams-g">
          {cams.map((m, i) => (
            <div key={m.href} className={`tkc2-cell${i < lit ? " lit" : ""}${i === 0 && full ? " hide" : ""}`} style={{ ["--d" as string]: `${(i % 4) * 0.04}s` }}>
              <TrackTile href={m.href} src={m.src} cam={`CAM ${pad(i + 1)}`} always={false}>
                <span className="tkt-en">{m.en}</span>
                <span className="tkt-ko">{m.ko}</span>
                <span className="tkt-how">{m.how}</span>
              </TrackTile>
              <span className="tkc2-off" aria-hidden="true">
                CAM {pad(i + 1)} — NO SIGNAL
              </span>
            </div>
          ))}
        </div>
        <div ref={ov} className="tkc2-ov" aria-hidden="true">
          <TrackFeed src={cams[0].src} max={3} invert={0} filter="grayscale(1) contrast(1.08) brightness(.8)" />
        </div>
        <span ref={oh} className="tkc2-ov-hud" aria-hidden="true">
          <span>CAM 01 — {cams[0].en}</span>
          <span ref={sig}>SIGNAL 01/{pad(cams.length)}</span>
        </span>
      </div>
    </section>
  );
}
