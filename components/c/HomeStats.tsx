"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * 홈 「OPK 한눈에」 — makervil.com/en/about 참고: 괄호 라벨 + 큰 문장, 아래 숫자 카드 네 장을 위아래로 엇갈려 놓는다.
 * 카드: 위에 큰 숫자, 아래에 굵은 이름 · 설명. 회색 배경 없이 가는 선만. 화면에 들어오면 숫자가 세어 올라간다.
 */
export type HomeStat = { label: string; value: string; unit?: string; sub: string };

function Count({ value, run }: { value: string; run: boolean }) {
  const n = Number(value.replace(/,/g, ""));
  const [v, setV] = useState(Number.isFinite(n) ? 0 : NaN);
  useEffect(() => {
    if (!run || !Number.isFinite(n)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(n);
    // 1996처럼 큰 수는 끝자리 몇십만 세어 올라간다
    const from = n > 200 ? n - 40 : 0;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      setV(Math.round(from + (n - from) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, n]);
  return <>{Number.isFinite(n) ? (Number.isNaN(v) ? value : v) : value}</>;
}

export default function HomeStats({ title, desc, img, link, items }: { title: React.ReactNode; desc: string; img?: string; link: { href: string; label: string }; items: HomeStat[] }) {
  const ref = useRef<HTMLElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setRun(true), io.disconnect()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`hs${run ? " in" : ""}`}>
      <div className="hs-top">
        <p className="hs-en">(OPK in numbers)</p>
        <h2>{title}</h2>
        <div className="hs-side">
          <p className="hs-desc">{desc}</p>
          <Link href={link.href} className="sbx-more">
            {link.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <ul className="hs-grid">
        {items.map((it, i) => (
          <li key={it.label} style={{ transitionDelay: `${i * 90}ms` }}>
            <p className="hs-v">
              <Count value={it.value} run={run} />
              {it.unit && <small>{it.unit}</small>}
            </p>
            <div className="hs-b">
              <p className="hs-label">{it.label}</p>
              <p className="hs-sub">{it.sub}</p>
            </div>
          </li>
        ))}
        {img && (
          <li className="hs-ph" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} alt="" loading="lazy" />
          </li>
        )}
      </ul>
    </section>
  );
}
