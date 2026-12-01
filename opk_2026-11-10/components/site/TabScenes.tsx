"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * 무신사 Impact 구간처럼 — 화면 가득한 사진, 왼쪽 위 탭 목록, 왼쪽 아래 큰 문장, 오른쪽 아래 버튼.
 * 스크롤하면 탭이 하나씩 넘어가며 사진과 문장이 바뀐다. 탭을 누르면 그 자리로 스크롤.
 */
export type TabScene = { tab: string; title: string; desc?: string; photo: string };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function TabScenes({ id, cam, scenes, cta }: { id?: string; cam?: string; scenes: TabScene[]; cta?: { href: string; label: string } }) {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const k = clamp(-r.top / Math.max(1, r.height - window.innerHeight), 0, 0.9999);
      setI(Math.floor(k * scenes.length));
      setP(k);
    };
    // 11-16: 스크롤 때 바로 계산(가벼움) — 프레임을 기다리지 않아 탭이 늦게 바뀌지 않음
    const on = () => update();
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [scenes.length]);

  const go = (k: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((k + 0.5) / scenes.length) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section ref={ref} id={id} data-cam={cam} className="tsc" style={{ height: `${scenes.length * 100 + 20}vh` }}>
      <div className="tsc-stage">
        {scenes.map((s, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s.photo + k} src={s.photo} alt="" className={`tsc-bg${k === i ? " on" : ""}`} style={{ transform: `scale(${1.08 - 0.08 * clamp(p * scenes.length - k)})` }} />
        ))}
        <div className="tsc-shade" />
        <ol className="tsc-tabs">
          {scenes.map((s, k) => (
            <li key={s.tab}>
              <button type="button" className={k === i ? "on" : ""} onClick={() => go(k)} aria-current={k === i ? "true" : undefined}>
                {s.tab}
              </button>
            </li>
          ))}
        </ol>
        <div className="tsc-copy">
          {scenes.map((s, k) => (
            <div key={s.tab} className={`tsc-text${k === i ? " on" : ""}`} aria-hidden={k !== i}>
              <h3>{s.title}</h3>
              {s.desc && <p>{s.desc}</p>}
            </div>
          ))}
          {/* 11-16: 버튼은 글 아래 — 홈 첫 화면과 같은 자리 */}
          {cta && (
            <Link href={cta.href} className="tsc-cta">
              {cta.label} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
