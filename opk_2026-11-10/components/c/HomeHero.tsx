"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 홈 첫 화면 (천만문화재단 메인 참고) — 사진이 첫 화면 전체 뒤에 깔리고, 위쪽 흰 띠의 큰 영문 글자는 뚫려 있어 그 사진이 비쳐 보인다
 * (흰 바탕 + 검은 글자를 mix-blend-mode: screen 으로 겹치면 검은 글자 자리만 투명해진다). 글줄은 옆으로 흐른다.
 * 아래는 화면 끝까지 넓은 사진이 몇 초마다 바뀌고, 왼쪽 아래에 한국어 두 줄.
 */
/** 스크롤 한 번(띠 빠짐 · 사진 한 장)에 드는 화면 높이 비율 */
const STEP = 0.6;

export default function HomeHero({ slides, words, lines }: { slides: string[]; words: string[]; lines: string[] }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLElement>(null);
  // 새로고침해도 항상 맨 위에서 시작 — 흰 띠가 아래에서 올라오는 시작 연출이 매번 보이게 (브라우저의 스크롤 위치 기억을 끈다)
  useEffect(() => {
    const prev = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    // 첫 사진이 다 불러와진 뒤에 띠가 올라오기 시작한다 (불러오는 동안 연출이 끝나 버리지 않게)
    const el = ref.current;
    const first = el?.querySelector<HTMLImageElement>(".hh-photo img");
    const start = () => requestAnimationFrame(() => el?.classList.add("ready"));
    if (!first || first.complete) start();
    else {
      first.addEventListener("load", start, { once: true });
      first.addEventListener("error", start, { once: true });
    }
    return () => {
      history.scrollRestoration = prev;
    };
  }, []);
  // 스크롤 단계: ① 뚫린 글자 띠가 천천히 위로 빠지며 뒤 사진이 다 드러나고(STEP 만큼)
  // ② 그다음 스크롤 한 번(STEP)마다 뒤 사진이 한 장씩 바뀐다. 그동안 첫 화면은 화면에 고정된다.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const step = window.innerHeight * STEP;
      const y = Math.max(0, -el.getBoundingClientRect().top);
      el.style.setProperty("--p", Math.min(1, y / step).toFixed(4));
      setI(Math.min(slides.length - 1, Math.max(0, Math.floor((y - step * 0.5) / step))));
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
  // 점을 누르면 그 사진이 나오는 스크롤 자리로
  const go = (k: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + window.innerHeight * STEP * (k + 0.75), behavior: "smooth" });
  };
  const run = [...words, ...words, ...words].map((w) => `${w}.`).join("  ");

  return (
    <section ref={ref} className="hh" aria-label="OPK" style={{ height: `calc(100svh - var(--hh) + ${(slides.length + 0.3) * STEP * 100}vh)` }}>
      <div className="hh-stage">
      <div className="hh-mq" aria-hidden="true">
        <p className="hh-mq-t">
          <span>{run}</span>
          <span>{run}</span>
        </p>
      </div>
      <h1 className="sr-only">{lines.join(" ")}</h1>
      <div className="hh-photo">
        {slides.map((s, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s} src={s} alt="" className={k === i ? "on" : ""} />
        ))}
        <div className="hh-copy" aria-hidden="true">
          {lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        {/* 사진 순서 — 01 / 04 숫자와 굵은 막대, 그리고 스크롤하면 사진이 넘어간다는 표시 */}
        <p className="hh-count" aria-hidden="true">
          <b>{String(i + 1).padStart(2, "0")}</b> / {String(slides.length).padStart(2, "0")}
        </p>
        <span className="hh-scroll" aria-hidden="true">
          Scroll
          <i />
        </span>
        <ol className="hh-dots" aria-label="사진 넘기기">
          {slides.map((s, k) => (
            <li key={s}>
              <button type="button" className={k === i ? "on" : ""} onClick={() => go(k)} aria-label={`${k + 1}번 사진`} />
            </li>
          ))}
        </ol>
        <span className="hh-staged">AI 연출 이미지</span>
      </div>
      </div>
    </section>
  );
}
