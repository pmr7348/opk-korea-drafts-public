"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 「왜 이렇게 부드럽지?」 — 부품을 추적하는 분석 화면 (화면 고정 무대)
 * 스크롤하면 질문이 하나씩 바뀌고, 오른쪽 사진 위 추적 상자가 그 답이 되는 부품으로 옮겨 가 LOCK.
 * 상자 옆으로 부품 이름(태그)이 선을 달고 붙고, 사진 아래 계기판이 그 질문의 값을 보여 준다(속도 · 연동 · 18mm · 무게).
 * 900px 이하는 그냥 목록(.tk-why-l)으로.
 */
export type WhyItem = {
  q: string;
  a: string;
  tags: string[];
  img: string;
  /** 잡을 부품 자리 [x, y, w, h] — 16:9 사진 기준 0~1 */
  box: [number, number, number, number];
  /** 함께 묶여 움직이는 다른 대상 (연동) */
  subs?: [number, number, number, number][];
  meter: "speed" | "link" | "gap" | "load";
};
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pad = (v: number) => String(v).padStart(2, "0");
const pct = (v: number) => `${(v * 100).toFixed(2)}%`;

function Meter({ kind, p }: { kind: WhyItem["meter"]; p: number }) {
  if (kind === "speed") {
    // 일정한 속도로 오다가 끝에서 부드럽게 0
    const v = (x: number) => (x < 0.55 ? 1 : Math.pow(1 - (x - 0.55) / 0.45, 2));
    const pts = Array.from({ length: 41 }, (_, i) => i / 40);
    const d = pts.map((x, i) => `${i ? "L" : "M"}${(x * 300).toFixed(1)},${(8 + (1 - v(x)) * 56).toFixed(1)}`).join(" ");
    const cur = v(p);
    return (
      <div className="tkm">
        <svg viewBox="0 0 300 70" className="tkm-g" aria-hidden="true">
          <path d={d} className="tkm-bg" />
          <path d={d} className="tkm-fg" pathLength={1} style={{ strokeDashoffset: 1 - p }} />
          <circle cx={p * 300} cy={8 + (1 - cur) * 56} r="3.5" className="tkm-dot" />
        </svg>
        <dl>
          <div><dt>DOOR SPEED</dt><dd>{(cur * 0.82).toFixed(2)} m/s</dd></div>
          <div><dt>DAMPER</dt><dd className={p > 0.55 ? "on" : ""}>{p > 0.55 ? "ENGAGED" : "STANDBY"}</dd></div>
          <div><dt>IMPACT</dt><dd>0.0 N</dd></div>
        </dl>
      </div>
    );
  }
  if (kind === "link") {
    const x = p * 0.6;
    return (
      <div className="tkm">
        <div className="tkm-link" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ left: pct(0.04 + i * 0.12 + x * (1 - i * 0.33)) }}>{pad(i + 1)}</span>
          ))}
          <i style={{ left: pct(0.04 + 0.04), width: pct(0.24 + x * 0.33 + 0.02) }} />
        </div>
        <dl>
          <div><dt>PANELS</dt><dd>03 · LINKED</dd></div>
          <div><dt>PUSHED</dt><dd>01</dd></div>
          <div><dt>TRAVEL</dt><dd>{Math.round(p * 1200)} mm</dd></div>
        </dl>
      </div>
    );
  }
  if (kind === "gap") {
    const mm = Math.round(p * 18 * 10) / 10;
    return (
      <div className="tkm">
        <div className="tkm-gap" aria-hidden="true">
          <span className="tkm-gap-c">CEILING</span>
          <i style={{ height: pct(clamp(p) * 0.9) }} />
          <span className="tkm-gap-f">FLOOR · NO THRESHOLD</span>
        </div>
        <dl>
          <div><dt>CEILING SLOT</dt><dd>{mm.toFixed(1)} mm</dd></div>
          <div><dt>FLOOR RAIL</dt><dd>NONE</dd></div>
          <div><dt>THRESHOLD</dt><dd>0 mm</dd></div>
        </dl>
      </div>
    );
  }
  const load = Math.round(p * 80);
  const hand = (p * 1.8).toFixed(1);
  return (
    <div className="tkm">
      <div className="tkm-bars" aria-hidden="true">
        <span>LOAD<i style={{ width: pct(p) }} /></span>
        <span>HAND<i style={{ width: pct(p * 0.04) }} /></span>
      </div>
      <dl>
        <div><dt>GLASS LOAD</dt><dd>{load} kg</dd></div>
        <div><dt>HAND FORCE</dt><dd>{hand} kgf</dd></div>
        <div><dt>ROLLER</dt><dd>BEARING</dd></div>
      </dl>
    </div>
  );
}

export default function TrackWhy({ items }: { items: WhyItem[] }) {
  const sec = useRef<HTMLElement>(null);
  const [st, setSt] = useState({ i: 0, p: 0 });
  const [seek, setSeek] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const el = sec.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = clamp(-r.top / Math.max(1, r.height - innerHeight));
      const f = p * items.length;
      const i = Math.min(items.length - 1, Math.floor(f));
      const lp = clamp((f - i) / 0.8);
      setSt((s) => (s.i === i && Math.abs(s.p - lp) < 0.004 ? s : { i, p: lp }));
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [items.length]);

  // 질문이 바뀌면 잠깐 「찾는 중」
  useEffect(() => {
    if (st.i === last.current) return;
    last.current = st.i;
    setSeek(true);
    const t = setTimeout(() => setSeek(false), 700);
    return () => clearTimeout(t);
  }, [st.i]);

  const it = items[st.i];
  const [bx, by, bw, bh] = it.box;
  const flip = bx + bw > 0.62;

  return (
    <section ref={sec} className="tkw2" style={{ height: `${(items.length + 0.6) * 100}vh` }}>
      <div className="tkw2-stage">
        <ol className="tkw2-q">
          {items.map((m, k) => (
            <li key={m.q} className={k === st.i ? "on" : ""}>
              <p className="tkw2-n">Q.{pad(k + 1)}</p>
              <div>
                <h3>{m.q}</h3>
                <p>{m.a}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="tkw2-r">
          <div className="tkw2-f">
            {items.map((m, k) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={m.img + k} src={m.img} alt="" className={k === st.i ? "on" : ""} />
            ))}
            {/* 함께 움직이는 대상 */}
            {items.map((m, k) =>
              (m.subs ?? []).map((s, j) => (
                <span key={`${k}-${j}`} className={`tkw2-sub${k === st.i && !seek ? " on" : ""}`} style={{ left: pct(s[0]), top: pct(s[1]), width: pct(s[2]), height: pct(s[3]) }}>
                  <em>ID {pad(k * 10 + j + 2)}</em>
                </span>
              )),
            )}
            <div className={`tkw2-box${seek ? " seek" : ""}${flip ? " flip" : ""}${by > 0.55 ? " up" : ""}`} style={{ left: pct(bx), top: pct(by), width: pct(bw), height: pct(bh) }}>
              <i /><i /><i /><i />
              <span className="tkw2-lab">{seek ? "SEARCHING…" : `LOCK ${pad(st.i * 10 + 1)} — ${it.tags[0]}`}</span>
              <ul className="tkw2-tags">
                {it.tags.map((t, k) => (
                  <li key={t} style={{ transitionDelay: `${0.15 + k * 0.1}s` }}>{t}</li>
                ))}
              </ul>
            </div>
            <span className="tkw2-hud" aria-hidden="true">
              <span>ANALYSIS {pad(st.i + 1)}/{pad(items.length)}</span>
              <span>{`${bx.toFixed(3)} ${by.toFixed(3)} · ${bw.toFixed(2)}×${bh.toFixed(2)}`}</span>
            </span>
          </div>
          <Meter kind={it.meter} p={seek ? 0 : st.p} />
        </div>
      </div>
    </section>
  );
}
