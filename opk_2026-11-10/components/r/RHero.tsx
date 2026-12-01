"use client";

import Link from "next/link";
import Btn from "./Btn";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/**
 * 홈 첫 화면 (일광 THE S 첫 영상 + 센트레빌 아스테리움 히어로 참고)
 * 처음엔 흰 바탕 안에 사진이 액자처럼 들어 있고, 스크롤하면 액자가 화면 끝까지 넓어진다(--p).
 * 다 넓어지면 왼쪽 위에 작은 세 줄 + 가는 큰 두 줄, 오른쪽 아래 영문 표지, 왼쪽 아래 둥근 글자 배지(상담 신청).
 * 사진은 몇 초마다 천천히 바뀐다.
 * 더 내리면(일광 THE S처럼) 꽉 찬 사진이 줄어들어 첫인사(intro)의 왼쪽 세로 사진 자리에 앉고, 첫인사 글 · 손글씨 서명이 나타난다.
 * 단계(--p 0~1, 화면 높이 260vh 동안): 넓어짐 0~.21 · 글 머묾 ~.46 · 줄어듦 .46~.73 · 첫인사 .72~
 */
/** 11-10: 엔터프라이즈 홈도 같은 첫 화면 — word(사진 위 큰 영문) · badge(둥근 배지) · staged(「연출 이미지」 표시)를 바꿀 수 있게. 기본값은 홈 그대로 */
export type HeroBadge = { href: string; ring: string; text: [string, string]; label: string };
const HOME_BADGE: HeroBadge = { href: "/showroom/consult", ring: "OPK KOREA / SHOWROOM / CONSULT / ", text: ["상담", "신청"], label: "상담 신청" };

export default function RHero({ slides, lead, title, mark, intro, endPhoto, word = "Close softly.", badge = HOME_BADGE, staged = true, eyebrow, short, cta }: { slides: string[]; lead: string[]; title: string[]; mark: [string, string]; intro?: ReactNode; endPhoto?: string; word?: string; badge?: HeroBadge | null; staged?: boolean; eyebrow?: string; short?: boolean; cta?: { href: string; label: string } }) {
  const [i, setI] = useState(0);
  // 11-23 QA enterprise #6: 5.2초마다 넘어가는데 멈출 수 없던 것 → 멈춤 / 재생 버튼(움직임 줄이기 설정이면 처음부터 멈춤)
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) setPaused(true); }, []);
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
      stage.querySelector(".ri")?.classList.toggle("in", p > 0.62);
    };
    let late = 0;
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
      clearTimeout(late);
      late = window.setTimeout(tick, 120); // ScrollVars 가 --p 를 바꾼 뒤에도 한 번
    };
    measure();
    tick();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(late);
      ro.disconnect();
      window.removeEventListener("scroll", on);
    };
  }, [intro]);
  // 11-10: 처음 이 화면에 도착하면 「Close softly.」가 흐림 → 또렷하게 (슬라이드에서 넘어오는 순간 · 그냥 스크롤로 와도)
  useEffect(() => {
    const hero = stageRef.current?.parentElement;
    if (!hero) return;
    const play = () => {
      hero.classList.remove("intro-in");
      void hero.offsetWidth; // 애니메이션 다시 시작
      hero.classList.add("intro-in");
    };
    window.addEventListener("opk:hero-in", play);
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          // 화면에 들어올 때마다 한 번 (나가면 다음에 다시)
          if (e.isIntersecting) !hero.classList.contains("intro-in") && play();
          else hero.classList.remove("intro-in");
        }),
      { threshold: 0.35 },
    );
    io.observe(stageRef.current!);
    return () => {
      window.removeEventListener("opk:hero-in", play);
      io.disconnect();
    };
  }, []);
  useEffect(() => {
    // 새로고침해도 맨 위에서 — 액자가 넓어지는 첫 연출이 매번 보이게
    const prev = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => {
      history.scrollRestoration = prev;
    };
  }, []);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((k) => (k + 1) % slides.length), 5200);
    return () => clearInterval(t);
  }, [slides.length, paused]);

  return (
    <section className={`rh-hero${intro ? " has-intro" : ""}${eyebrow ? " rh-slide-look" : ""}${short ? " rh-short" : ""}`} data-sp data-hero aria-label="OPK">
      <div ref={stageRef} className="rh-hero-stage">
        {intro && <div className="rh-intro">{intro}</div>}
        {/* 11-10: 액자 상태에서는 사진 안 SCROLL 이 잘려 안 보여서 — 사진 아래 흰 여백에 따로 (넓어지면 사라짐) */}
        <span className="rh-scroll-out" aria-hidden="true">
          Scroll
          <i />
        </span>
        <div className="rh-hero-frame">
          {slides.map((s, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s} src={s} alt="" className={k === i ? "on" : ""} fetchPriority={k === 0 ? "high" : "auto"} />
          ))}
          {/* 11-10: 줄어들어 첫인사 세로 자리에 다 앉으면(--u) 이 사진으로 바뀜 */}
          {intro && endPhoto && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={endPhoto} alt="" className="rh-hero-end" loading="lazy" />
          )}
          <i className="rh-hero-shade" aria-hidden="true" />
          <p className="rh-hero-intro" aria-hidden="true">
            {word}
          </p>
          <div className="rh-hero-copy">
            {/* 11-16: eyebrow 가 있으면 맨 위 슬라이드와 같은 글 구성(작은 초록 표지 → 제목 → 설명, 왼쪽 아래) — 순서는 CSS(.rh-slide-look) */}
            {eyebrow && <p className="rh-hero-eyebrow">{eyebrow}</p>}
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
            {/* 11-16: 둥근 글자 배지 대신 제목 아래 알약 버튼 (엔터프라이즈 「파트너 문의」) */}
            {cta && (
              <div className="rh-hero-cta">
                <Btn href={cta.href} look="light">{cta.label}</Btn>
              </div>
            )}
          </div>
          <p className="rh-hero-mark" aria-hidden="true">
            <small>{mark[0]}</small>
            {mark[1]}
          </p>
          {/* 11-16: badge={null} 이면 둥근 상담 배지 없음 (홈) */}
          {badge && (
          <Link href={badge.href} className="rh-badge" aria-label={badge.label}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="rh-badge-c" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
              </defs>
              <text>
                {/* 11-10: 원 둘레(2π·46 ≈ 289)에 글자를 꽉 맞춰 CONSULT 뒤 빈칸 없이 */}
                <textPath href="#rh-badge-c" textLength="288" lengthAdjust="spacing">{badge.ring}</textPath>
              </text>
            </svg>
            <span>
              {badge.text[0]}
              <br />
              {badge.text[1]}
            </span>
          </Link>
          )}
          <span className="rh-hero-scroll" aria-hidden="true">
            Scroll
            <i />
          </span>
          {staged && <AiBadge className="rh-staged" />}
          {/* 11-16: 짧은 첫 화면(엔터프라이즈) — 아래 가는 사진 인디케이터, 지금 장은 5.2초 동안 차오름 · 누르면 그 장으로 */}
          {short && slides.length > 1 && (
            <div className="rh-ind" role="tablist" aria-label="첫 화면 사진">
              {slides.map((s, k) => (
                <button key={s} type="button" role="tab" aria-selected={k === i} aria-label={`사진 ${k + 1}`} className={k === i ? "on" : undefined} onClick={() => setI(k)}>
                  <i />
                </button>
              ))}
              <button type="button" className="rh-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? "사진 넘김 다시 시작" : "사진 넘김 멈춤"} aria-pressed={paused}>
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">{paused ? <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /> : <path d="M3 1.5v9M9 1.5v9" stroke="currentColor" strokeWidth="1.8" />}</svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
