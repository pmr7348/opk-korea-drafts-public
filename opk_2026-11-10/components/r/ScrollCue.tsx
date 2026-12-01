"use client";

import { useEffect, useState } from "react";

/**
 * 11-10: 화면 아래 가운데 고정 스크롤 표시 — 아래 화살표 두 개, mix-blend-mode: difference (어두운 사진 · 흰 여백 어디서나 보임).
 * 맨 위 슬라이드 ~ 첫인사(세로 사진 · 로고 · Close softly) 화면까지 보이고, 다음 구간(30년)으로 넘어가면 사라짐.
 * 누르면: 슬라이드 구간에서는 다음 장(TopSlides 가 방향키로 처리), 그 밖에선 한 화면 아래로.
 */
export default function ScrollCue() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const hero = document.querySelector<HTMLElement>(".rh-hero, .rpr-first");
      // 첫인사(세로 사진 · 로고 · Close softly) 화면이 끝날 때까지 = 첫 화면 고정 구간 끝
      const limit = hero ? hero.getBoundingClientRect().top + window.scrollY + hero.offsetHeight - window.innerHeight * 0.7 : window.innerHeight;
      // 11-13: 「8 ways to open」 화면에 멈춰 있는 동안(다음 구간이 덮기 시작하기 전)에도 표시
      const rm = document.querySelector<HTMLElement>(".rh .rm");
      const rs = rm?.nextElementSibling as HTMLElement | null;
      const atWays = !!rm && rm.getBoundingClientRect().top <= window.innerHeight * 0.05 && (!rs || rs.getBoundingClientRect().top > window.innerHeight * 0.02);
      setShow(window.scrollY < limit || atWays);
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
  }, []);
  const next = () => {
    const before = window.scrollY;
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", cancelable: true }));
    // 슬라이드가 처리하지 않았으면(이미 액자 화면) 한 화면 아래로
    window.setTimeout(() => {
      if (Math.abs(window.scrollY - before) < 2 && !document.documentElement.classList.contains("ts-on")) {
        const y = window.scrollY + window.innerHeight * 0.9;
        window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.2 }) : window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 60);
  };
  return (
    <button type="button" className={`scue${show ? "" : " off"}`} onClick={next} aria-label="아래로">
      <svg viewBox="0 0 28 30" aria-hidden="true">
        <path d="M4 4l10 9 10-9" />
        <path d="M4 15l10 9 10-9" />
      </svg>
    </button>
  );
}
