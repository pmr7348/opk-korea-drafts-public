"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * 홈 첫 화면 (일광 THE S 첫 영상 + 센트레빌 아스테리움 히어로 참고)
 * 처음엔 흰 바탕 안에 사진이 액자처럼 들어 있고, 스크롤하면 액자가 화면 끝까지 넓어진다(--p).
 * 다 넓어지면 왼쪽 위에 작은 세 줄 + 가는 큰 두 줄, 오른쪽 아래 영문 표지, 왼쪽 아래 둥근 글자 배지(상담 신청).
 * 사진은 몇 초마다 천천히 바뀐다.
 * 더 내리면(일광 THE S처럼) 꽉 찬 사진이 줄어들어 첫인사(intro)의 왼쪽 세로 사진 자리에 앉고, 첫인사 글 · 손글씨 서명이 나타난다.
 * 단계(--p 0~1, 화면 높이 260vh 동안): 넓어짐 0~.21 · 글 머묾 ~.46 · 줄어듦 .46~.73 · 첫인사 .72~
 */
export default function RHero({ slides, lead, title, mark, intro }: { slides: string[]; lead: string[]; title: string[]; mark: [string, string]; intro?: ReactNode }) {
  const [i, setI] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  // 줄어든 사진이 앉을 자리(.ri-slot)를 재서 clip-path 목표 여백(--it/--ir/--ib/--il)으로 — 첫인사가 보일 때 .in
  useEffect(() => {
    const stage = stageRef.current;
    const hero = stage?.parentElement;
    if (!stage || !hero || !intro) return;
    let raf = 0;
    const measure = () => {
      const slot = stage.querySelector<HTMLElement>(".ri-slot");
      if (!slot) return;
      const a = stage.getBoundingClientRect();
      const b = slot.getBoundingClientRect();
      stage.style.setProperty("--it", `${b.top - a.top}px`);
      stage.style.setProperty("--il", `${b.left - a.left}px`);
      stage.style.setProperty("--ir", `${a.right - b.right}px`);
      stage.style.setProperty("--ib", `${a.bottom - b.bottom}px`);
    };
    const tick = () => {
      raf = 0;
      const p = Number(hero.style.getPropertyValue("--p") || 0);
      stage.querySelector(".ri")?.classList.toggle("in", p > 0.72);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    measure();
    tick();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", on);
    };
  }, [intro]);
  useEffect(() => {
    // 새로고침해도 맨 위에서 — 액자가 넓어지는 첫 연출이 매번 보이게
    const prev = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const t = setInterval(() => setI((k) => (k + 1) % slides.length), 5200);
    return () => {
      clearInterval(t);
      history.scrollRestoration = prev;
    };
  }, [slides.length]);

  return (
    <section className={`rh-hero${intro ? " has-intro" : ""}`} data-sp data-hero aria-label="OPK">
      <div ref={stageRef} className="rh-hero-stage">
        {intro && <div className="rh-intro">{intro}</div>}
        <div className="rh-hero-frame">
          {slides.map((s, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s} src={s} alt="" className={k === i ? "on" : ""} fetchPriority={k === 0 ? "high" : "auto"} />
          ))}
          <i className="rh-hero-shade" aria-hidden="true" />
          <p className="rh-hero-intro" aria-hidden="true">
            Close softly.
          </p>
          <div className="rh-hero-copy">
            <p className="rh-hero-lead">
              {lead.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
            <h1>
              {title.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </h1>
          </div>
          <p className="rh-hero-mark" aria-hidden="true">
            <small>{mark[0]}</small>
            {mark[1]}
          </p>
          <Link href="/showroom/consult" className="rh-badge" aria-label="쇼룸 방문 · 상담 신청">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="rh-badge-c" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
              </defs>
              <text>
                <textPath href="#rh-badge-c">OPK KOREA · SHOWROOM · CONSULT ·</textPath>
              </text>
            </svg>
            <span>
              상담
              <br />
              신청
            </span>
          </Link>
          <span className="rh-hero-scroll" aria-hidden="true">
            Scroll
            <i />
          </span>
          <span className="rh-staged">연출 이미지</span>
        </div>
      </div>
    </section>
  );
}
