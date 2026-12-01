"use client";

import { useEffect, useRef } from "react";

/**
 * 11-26 a-2: 홈 「OPK 문 디자인」 → 「어떤 느낌의 문을 찾으세요?」 사이 분위기 바꿈 구간 — 잡지 펼침면 결(레퍼런스: 예림 「color link」 구성, 글 · 사진은 OPK).
 * 큰 영문 제목 + 작은 국문 한 줄 / 왼쪽 위 글 · 왼쪽 아래 큰 세로 사진 / 오른쪽 위 작은 사진 · 오른쪽 아래 글.
 * 들어오면 사진이 천천히 드러나고(아래에서 위로 걷힘) 제목은 옆으로 살짝 밀려 들어옴.
 */
export default function RMagazine({ en, ko, lead, tail, big, small }: { en: string; ko: string; lead: string[]; tail: string[]; big: { img: string; alt: string }; small: { img: string; alt: string } }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return el.classList.add("in");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.add("in");
        io.disconnect();
      }
    }, { rootMargin: "0px 0px -15% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className="rmag" aria-label={`${en} ${ko}`}>
      <header className="rmag-head">
        <p className="rmag-en">{en}</p>
        <h2 className="rmag-ko">{ko}</h2>
      </header>
      <div className="rmag-body">
        <div className="rmag-lead">
          {lead.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <figure className="rmag-big">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={big.img} alt={big.alt} loading="lazy" />
        </figure>
        <figure className="rmag-small">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={small.img} alt={small.alt} loading="lazy" />
        </figure>
        <div className="rmag-tail">
          {tail.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
