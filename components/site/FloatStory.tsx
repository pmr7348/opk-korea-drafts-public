"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 카카오뱅크 인재영입 첫 구간 같은 스크롤 이야기 (recruit.kakaobank.com 참고).
 * 화면은 고정(sticky)되고, 스크롤에 따라
 *  1) 가운데 큰 제목 + 사진 카드(몇 초마다 바뀜) → 사진이 위로 빠지며 주변으로 카드들이 흩어지고
 *  2) 가운데 문장이 회색에서 검정으로 한 글자씩 채워지고
 *  3) 체크 목록이 한 줄씩 진해진다. 카드 묶음(group)은 장면마다 바뀐다.
 * 진행률 p: 0~1 도입, 이후 장면 하나당 1.
 */

export type FloatCard =
  | { group: number; x: number; y: number; w: number; kind: "photo"; src: string; alt?: string; ratio?: number }
  | { group: number; x: number; y: number; w: number; kind: "stat"; label: string; value: string; unit?: string; sub?: string; tone?: "green" | "sky" | "sand" | "ink" }
  | { group: number; x: number; y: number; w: number; kind: "note"; eyebrow: string; title: string; sub?: string; tone?: "green" | "sky" | "sand" | "ink" }
  | { group: number; x: number; y: number; w: number; kind: "chips"; label: string; chips: string[] };

export type FloatBeat = { group: number } & ({ kind: "line"; text: string } | { kind: "checks"; items: string[] });

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export default function FloatStory({
  id,
  cam,
  eyebrow,
  title,
  photos,
  beats,
  cards,
}: {
  id?: string;
  cam?: string;
  eyebrow?: string;
  title: React.ReactNode;
  photos: string[];
  beats: FloatBeat[];
  cards: FloatCard[];
}) {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const [shot, setShot] = useState(0);
  const total = beats.length + 1;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const k = clamp(-r.top / Math.max(1, r.height - window.innerHeight), 0, 0.9999);
      setP(k * total);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [total]);

  // 도입 사진은 몇 초마다 바뀐다
  useEffect(() => {
    if (photos.length < 2) return;
    const t = setInterval(() => setShot((s) => (s + 1) % photos.length), 2600);
    return () => clearInterval(t);
  }, [photos.length]);

  const intro = clamp(p); // 0 → 1: 사진이 올라가며 사라지고 카드가 흩어진다
  const bi = Math.min(beats.length - 1, Math.max(0, Math.floor(p - 1)));
  const bt = clamp(p - 1 - bi); // 지금 장면 안 진행률
  const group = p < 1 ? beats[0]?.group : beats[bi].group;

  return (
    <section ref={ref} id={id} data-cam={cam} className="fst" style={{ height: `${total * 100 + 60}vh` }}>
      <div className="fst-stage">
        {/* 주변 카드 — 같은 묶음끼리 함께 나타나고 사라진다 */}
        <div className="fst-cards" aria-hidden="true">
          {cards.map((c, i) => {
            const on = c.group === group;
            // 처음 묶음은 도입 진행률만큼 가운데에서 바깥 자리로 흩어진다
            const spread = c.group === beats[0]?.group ? ease(intro) : 1;
            const dx = (50 - c.x) * (1 - spread);
            const dy = (50 - c.y) * (1 - spread);
            const drift = (p - i * 0.07) * -14; // 스크롤 따라 아주 천천히 위로
            const style: React.CSSProperties = {
              left: `${c.x}%`,
              top: `${c.y}%`,
              width: c.w,
              opacity: on ? (c.group === beats[0]?.group ? clamp(intro * 1.6) : 1) : 0,
              transform: `translate(-50%, -50%) translate(${dx}vw, ${dy}vh) translateY(${drift}px) scale(${on ? 0.7 + 0.3 * spread : 0.85})`,
            };
            return (
              <div key={i} className={`fst-card fst-${c.kind}${"tone" in c && c.tone ? ` t-${c.tone}` : ""}${on ? " on" : ""}`} style={style}>
                {c.kind === "photo" && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.src} alt={c.alt ?? ""} style={{ aspectRatio: String(c.ratio ?? 1) }} loading="lazy" />
                )}
                {c.kind === "stat" && (
                  <>
                    <p className="l">{c.label}</p>
                    <p className="v">
                      {c.value}
                      {c.unit && <small>{c.unit}</small>}
                    </p>
                    {c.sub && <p className="s">{c.sub}</p>}
                  </>
                )}
                {c.kind === "note" && (
                  <>
                    <p className="l">{c.eyebrow}</p>
                    <p className="t">{c.title}</p>
                    {c.sub && <p className="s">{c.sub}</p>}
                  </>
                )}
                {c.kind === "chips" && (
                  <>
                    <p className="l">{c.label}</p>
                    <div className="cs">
                      {c.chips.map((x) => (
                        <span key={x}>{x}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* 도입: 큰 제목 + 사진 카드 */}
        <div className="fst-intro" style={{ opacity: 1 - clamp((intro - 0.55) / 0.3), transform: `translateY(${-intro * 22}vh)` }}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
          <div className="fst-shot" style={{ transform: `scale(${1 - intro * 0.25})` }}>
            {photos.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={s} src={s} alt="" className={i === shot ? "on" : ""} />
            ))}
          </div>
        </div>

        {/* 장면: 가운데 문장(한 글자씩 채움) 또는 체크 목록 */}
        {beats.map((b, i) => {
          const active = p >= 1 && i === bi;
          const t = i === bi ? bt : i < bi ? 1 : 0;
          const vis = active ? clamp(t / 0.12) * (i === beats.length - 1 ? 1 : 1 - clamp((t - 0.9) / 0.1)) : 0;
          return (
            <div key={i} className={`fst-beat fst-${b.kind}`} style={{ opacity: vis, visibility: vis > 0 ? "visible" : "hidden" }} aria-hidden={!active}>
              {b.kind === "line" ? (
                <p>
                  {Array.from(b.text).map((ch, k, arr) => (
                    <span key={k} className={k / arr.length < clamp((t - 0.05) / 0.7) ? "f" : ""}>
                      {ch}
                    </span>
                  ))}
                </p>
              ) : (
                <ul>
                  {b.items.map((it, k) => (
                    <li key={it} className={clamp((t - 0.05) / 0.75) * b.items.length > k ? "f" : ""}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
