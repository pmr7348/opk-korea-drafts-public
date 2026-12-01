"use client";

import { useEffect, useRef } from "react";

/**
 * 서브페이지 첫 사진 — 홈 첫 화면과 같은 문법: 사진 위 흰 띠에 큰 영문(페이지 이름)이 뚫려 있어 사진이 비쳐 보이고,
 * 스크롤하면 그 띠가 천천히 위로 빠지며 사진이 다 드러난다. 띠는 처음 열릴 때 아래에서 올라온다.
 */
export default function SubHero({ src, alt, word, note }: { src: string; alt: string; word: string; note?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      // 사진 위쪽이 화면 위 40% 지점을 지날 때부터, 사진 높이의 절반을 내려가는 동안 띠가 빠진다
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.4 - r.top) / (r.height * 0.5)));
      el.style.setProperty("--p", p.toFixed(4));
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
  const run = Array.from({ length: 6 }, () => `${word}.`).join("  ");
  return (
    <figure ref={ref} className="shx">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      <div className="shx-band" aria-hidden="true">
        <p className="shx-t">
          <span>{run}</span>
          <span>{run}</span>
        </p>
      </div>
      {note && <figcaption className="sbx-image-note">{note}</figcaption>}
    </figure>
  );
}
