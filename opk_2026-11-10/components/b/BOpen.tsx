"use client";

import { useEffect, useRef } from "react";

/**
 * 11-11: OPK 이야기 첫 화면 — 화면을 가린 문 두 짝(흰 판)이 스크롤하면 양쪽으로 미끄러져 열리고,
 * 그 사이로 사진이 드러난다. 문 판 위에는 큰 「OPK / STORY」, 열리고 나면 가운데 한 문장.
 * 처음 들어올 때도 문이 살짝 열렸다 닫히며(끝에서 천천히) 「밀어 보세요」를 알려 줌.
 */
export default function BOpen({ img, line, sub }: { img: string; line: [string, string]; sub: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.classList.add("ready");
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <section ref={ref} className="bo" aria-label="OPK 이야기">
      <div className="bo-stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bo-img" src={img} alt="" fetchPriority="high" />
        <i className="bo-shade" aria-hidden="true" />
        <div className="bo-line">
          <h1>
            <span>{line[0]}</span>
            <b>{line[1]}</b>
          </h1>
          <p>{sub}</p>
        </div>
        <div className="bo-door l" aria-hidden="true">
          <span>OPK</span>
          <i className="bo-handle" />
        </div>
        <div className="bo-door r" aria-hidden="true">
          <span>STORY</span>
          <i className="bo-handle" />
        </div>
        <p className="bo-cue" aria-hidden="true">
          <span>스크롤해서 문을 열어 보세요</span>
          <i />
        </p>
      </div>
    </section>
  );
}
