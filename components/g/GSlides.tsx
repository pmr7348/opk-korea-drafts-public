"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * 꽉 찬 사진 슬라이드 (nice.co.kr 「Rating·Data → Payment·Business …」) — 화면에 고정된 채 스크롤로 넘어간다.
 * 들어올 때: 첫 사진이 격자 2~3칸 크기 상자에서 화면 끝까지 넓어진다(--e).
 * 다음 장: 새 사진이 아래에서 위로 덮고, 큰 영문 두 줄(2칸에서 시작 · 3칸에서 시작, 계단식) · 한글 이름(2칸) · 설명(3칸)이 바뀐다.
 * 오른쪽 여백 칸에 점 목록(지금 장 = 동그라미).
 */
export type Slide = { href: string; img: string; en: [string, string]; name: string; desc: string };

const INTRO = 0.6; // 넓어지는 데 쓰는 스크롤 (화면 높이 배수)
const STEP = 0.62; // 한 장에 머무는 스크롤 — 11-23: 8장이 되어 0.9 → 0.62 (전체 길이 비슷하게)

export default function GSlides({ slides }: { slides: Slide[] }) {
  const ref = useRef<HTMLElement>(null);
  const [k, setK] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const s = -el.getBoundingClientRect().top;
      el.style.setProperty("--e", Math.min(1, Math.max(0, s / (INTRO * vh))).toFixed(4));
      setK(Math.min(slides.length - 1, Math.max(0, Math.floor((s - INTRO * vh) / (STEP * vh) + 0.5))));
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
  }, [slides.length]);

  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (INTRO + (i - 0.2) * STEP) * window.innerHeight + 2, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="gs" style={{ height: `${(1 + INTRO + (slides.length - 0.4) * STEP) * 100}svh` }} aria-label="여는 방식">
      <div className="gs-stage">
        <div className="gs-frame">
          {slides.map((s, i) => (
            <figure key={s.href} className={`gs-img${i <= k ? " on" : ""}`} style={{ zIndex: i }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt="" loading={i ? "lazy" : "eager"} />
            </figure>
          ))}
        </div>
        {slides.map((s, i) => (
          <div key={s.href} className={`gs-txt g4${i === k ? " on" : ""}`} aria-hidden={i !== k}>
            <h3 className="gs-en">
              <span>{s.en[0]}</span>
              <span>{s.en[1]}</span>
            </h3>
            <p className="gs-name">{s.name}</p>
            <div className="gs-desc">
              <p>{s.desc}</p>
              {/* 11-27: 장마다 같던 「VIEW MORE」 이름 → 보이는 글은 그대로, 뒤에 숨은 글로 문 이름(음성 조작은 「VIEW MORE」 그대로 통함) */}
              <Link href={s.href} className="g-more" tabIndex={i === k ? 0 : -1}>
                VIEW MORE
                <span className="sr-only">, {s.name}</span>
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M2 8h12M9 3l5 5-5 5" />
                </svg>
              </Link>
            </div>
          </div>
        ))}
        <ol className="gs-dots">
          {slides.map((s, i) => (
            <li key={s.href}>
              <button className={i === k ? "on" : ""} onClick={() => go(i)} aria-label={`${s.name} 보기`} aria-current={i === k ? "true" : undefined} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
