"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * 가운데 정렬 큰 항목 목록 — 화면 가운데에 온 항목 아래로 가로로 긴 사진 띠가 열린다 (레퍼런스: 일광 THE S · HISTORY).
 * 왼쪽 번호 · 가운데 큰 영문 · 오른쪽 작은 한국어 설명. 마우스를 올려도 그 항목이 열린다.
 */
export type IndexItem = { en: string; ko: string; img?: string; href?: string; links?: { label: string; href: string }[] };

export default function WdIndex({ items, label }: { items: IndexItem[]; label?: string }) {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const hover = useRef(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      if (hover.current) return;
      const mid = window.innerHeight * 0.5;
      let best = 0, d = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dd = Math.abs(r.top + 40 - mid);
        if (dd < d) (d = dd), (best = i);
      });
      setOn(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="wdi">
      {label && <p className="wdi-label">{label}</p>}
      <ol onMouseLeave={() => (hover.current = false)}>
        {items.map((it, i) => {
          const head = (
            <span className="wdi-head">
              <span className="wdi-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="wdi-en">{it.en}</span>
              <span className="wdi-ko">{it.ko}</span>
            </span>
          );
          return (
            <li
              key={it.en}
              ref={(el) => void (refs.current[i] = el)}
              className={i === on ? "on" : ""}
              onMouseEnter={() => {
                hover.current = true;
                setOn(i);
              }}
            >
              {it.href ? <Link href={it.href}>{head}</Link> : head}
              {it.links && (
                <div className="wdi-links">
                  {it.links.map((l) => (
                    <Link key={l.href} href={l.href}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}
              {it.img && (
                <div className="wdi-band" aria-hidden={i !== on}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.img} alt="" loading="lazy" />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
