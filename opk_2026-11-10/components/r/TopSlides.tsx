"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { sections, type HomeSection } from "@/content/home";
import { nav } from "@/content/site";
import "./top-slides.css";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/**
 * 11-10 합치기: 홈 맨 위에 opk_2026-10-26 메인(한샘몰식 풀페이지) 슬라이드 3장 → 그 아래 frame(시안 6 「액자」) 홈이 이어짐.
 * 페이지 맨 위(scrollY 0)에 있을 때만 휠 · 키 · 터치 한 번에 한 장씩 넘김.
 * 3장째에서 한 번 더 내리면 같은 1초 움직임으로 frame 액자 첫 화면(Close softly)에 딱 멈춤 → 그 뒤는 보통 스크롤.
 * 액자 첫 화면에서 위로 굴리면 같은 움직임으로 3장째로 돌아오고, 맨 위에서 위로 굴리면 슬라이드를 거꾸로 넘김.
 * 슬라이드가 화면에 있는 동안은 frame 헤더(.ch)를 숨기고(html.ts-on) 1026 큰 로고 헤더를 보여 줌.
 * 어떤 장을 쓸지는 KEYS (content/home.ts 의 key).
 */
const KEYS = ["round", "hero", "film", "custom", "signature"]; // 11-27 다솜님: SIGNATURE 장 다시 살려 맨 뒤로(글 · 사진 원래 짝 그대로) // 11-26 a-2: 맨 앞 원형 문 이미지 자리(round) 추가 · 첫 화면 글(hero)은 두 번째 그대로 · 흰 문 영상(film)은 세 번째로 // 11-19: 맨 앞에 흰색 문 영상 장(film) 추가 — 기존 세 장은 그대로 // 11-10 정리: space · ways 는 아래 RSpaces · RMethods 와 문구가 겹쳐 뺌
// 11-16: 넘김 잠금 1.1s → .75s, 움직임 1s → .9s · 덜 끈적한 곡선 — 마우스가 「걸리는」 느낌 줄임
const LOCK_MS = 750;
const GLIDE_S = 0.9;

export default function TopSlides() {
  const slides = KEYS.map((k) => sections.find((s) => s.key === k)).filter(Boolean) as HomeSection[];
  const last = slides.length - 1;
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(true);
  const idxRef = useRef(0);
  const lockRef = useRef(false);
  const lastScrollRef = useRef(0);
  const jumpRef = useRef(0); // 로고로 맨 위 이동 중 — 이 동안 자동 넘김 판정 쉼
  const rootRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const go = useCallback(
    (next: number) => {
      const n = Math.max(0, Math.min(last, next));
      if (lockRef.current || n === idxRef.current) return;
      lockRef.current = true;
      window.setTimeout(() => (lockRef.current = false), LOCK_MS);
      idxRef.current = n;
      setIndex(n);
    },
    [last],
  );

  // 슬라이드가 화면을 덮고 있으면 frame 헤더 숨김
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = rootRef.current?.getBoundingClientRect();
      if (!r) return;
      const hh = document.querySelector<HTMLElement>(".ch-in")?.offsetHeight ?? 84;
      const on = r.bottom > hh;
      document.documentElement.classList.toggle("ts-on", on);
      setInView(r.bottom > 0);
    };
    const onScroll = () => {
      lastScrollRef.current = performance.now();
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.documentElement.classList.remove("ts-on");
    };
  }, []);

  // 맨 위에서만 한 장씩 넘김 + 마지막 장 ↔ frame 액자 첫 화면도 같은 움직임(1초, 슬라이드와 같은 곡선)으로 한 번에
  useEffect(() => {
    const menuOpen = () => !!document.querySelector(".cm.open");
    // 액자 첫 화면 자리 = 슬라이드 구간이 화면 위로 다 올라간 스크롤 위치
    const target = () => {
      const el = rootRef.current;
      return el ? Math.round(el.getBoundingClientRect().bottom + window.scrollY) : window.innerHeight;
    };
    const atTop = () => window.scrollY <= 1;
    // 슬라이드 맨 위 ~ 액자 첫 화면 사이(이 구간은 보통 스크롤 대신 한 번에 이동)
    const inGate = () => window.scrollY > 1 && window.scrollY <= target() + 2;
    let anim = 0;
    let animating = false;
    // 슬라이드 넘김과 같은 cubic-bezier(0.6, 0, 0.2, 1) (11-16: 0.77 · 0.18 → 덜 끈적하게)
    const ease = (t: number) => {
      const bz = (u: number, p1: number, p2: number) => 3 * (1 - u) * (1 - u) * u * p1 + 3 * (1 - u) * u * u * p2 + u * u * u;
      let lo = 0, hi = 1, u = t;
      for (let k = 0; k < 24; k++) {
        u = (lo + hi) / 2;
        if (bz(u, 0.6, 0.2) < t) lo = u;
        else hi = u;
      }
      return bz(u, 0, 1);
    };
    const glide = (to: number) => {
      cancelAnimationFrame(anim);
      const lenis = window.__lenis;
      if (lenis) {
        animating = true;
        lockRef.current = true;
        lenis.scrollTo(to, {
          duration: GLIDE_S,
          easing: ease,
          lock: true,
          force: true,
          onComplete: () => {
            animating = false;
            window.setTimeout(() => (lockRef.current = false), 150);
          },
        });
        return;
      }
      const from = window.scrollY;
      const t0 = performance.now();
      const dur = GLIDE_S * 1000;
      animating = true;
      lockRef.current = true;
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / dur);
        window.scrollTo({ top: from + (to - from) * ease(t), behavior: "instant" as ScrollBehavior });
        if (t < 1) anim = requestAnimationFrame(tick);
        else {
          animating = false;
          // 휠 관성이 이어져 바로 다음 동작으로 넘어가지 않게 잠깐 더 잠금
          window.setTimeout(() => (lockRef.current = false), 150);
        }
      };
      anim = requestAnimationFrame(tick);
    };
    // 아래로 굴러 내려온 관성으로 바로 슬라이드가 거꾸로 넘어가지 않게, 방금 스크롤했으면 위로 넘김은 쉼
    const settled = () => performance.now() - lastScrollRef.current > 350;
    /** dir 방향으로 처리했으면 true (= 기본 스크롤 막기) */
    const step = (dir: 1 | -1) => {
      if (menuOpen()) return false;
      if (animating) return true;
      if (atTop()) {
        const i = idxRef.current;
        if (dir > 0 && i < last) return go(i + 1), true;
        if (dir < 0 && i > 0) return settled() ? (go(i - 1), true) : true;
        if (dir > 0 && i === last) {
          if (!lockRef.current) glide(target()); // 마지막 장 → 액자 첫 화면까지 한 번에 (Close softly 블러 등장은 RHero 가 화면 진입으로)
          return true;
        }
        return false;
      }
      if (inGate()) {
        if (lockRef.current) return true;
        if (dir < 0) {
          // 액자 첫 화면(또는 그 사이)에서 위로 → 마지막 장으로 한 번에 (멈칫 없이 바로)
          idxRef.current = last;
          setIndex(last);
          glide(0);
          return true;
        }
        // 사이에 걸쳐 있을 때 아래로 → 액자 첫 화면에 맞춤 (이미 그 자리면 보통 스크롤)
        if (window.scrollY < target() - 2) return glide(target()), true;
      }
      return false;
    };
    // 11-16: 휠 한 번(한 동작) = 한 장. 트랙패드 · 휠 관성으로 이어지는 이벤트(간격 220ms 안)는 같은 동작으로 보고 다시 넘기지 않음
    // → 넘긴 직후 남은 관성이 잠금에 막혀 「걸리는」 느낌이 들던 것 없앰
    let wheelAt = 0;
    let used = false;
    /** 이 방향 휠을 슬라이드 쪽에서 받아야 하는 자리인지 (부수 효과 없이) */
    const owns = (dir: 1 | -1) => {
      if (menuOpen()) return false;
      if (animating) return true;
      if (atTop()) return dir > 0 || idxRef.current > 0;
      if (inGate()) return !(dir > 0 && window.scrollY >= target() - 2);
      return false;
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 2) return;
      const now = performance.now();
      const fresh = now - wheelAt > 220;
      wheelAt = now;
      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      const mark = () => {
        e.preventDefault();
        (e as WheelEvent & { __opk?: boolean }).__opk = true; // SmoothScroll(Lenis)가 건너뜀
      };
      if (!fresh && used) {
        if (owns(dir)) mark();
        return;
      }
      if (Math.abs(e.deltaY) < 4) return;
      used = step(dir);
      if (used) mark();
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t?.closest("input, textarea, select, [contenteditable]")) return;
      const k = e.key;
      const dir = ["ArrowDown", "PageDown", " "].includes(k) ? 1 : ["ArrowUp", "PageUp"].includes(k) ? -1 : 0;
      if (dir && step(dir as 1 | -1)) e.preventDefault();
    };
    let startY = 0;
    let fired = false;
    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      fired = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (menuOpen()) return;
      if (animating) return e.preventDefault();
      if (!atTop() && !inGate()) return;
      const dy = startY - e.touches[0].clientY;
      if (Math.abs(dy) < 6) return;
      const dir = dy > 0 ? 1 : -1;
      const i = idxRef.current;
      const onTarget = inGate() && window.scrollY >= target() - 2;
      // 액자 첫 화면에서 아래로는 보통 스크롤 / 첫 장에서 위로는 그대로
      if ((onTarget && dir > 0) || (atTop() && dir < 0 && i === 0)) return;
      e.preventDefault();
      if (!fired && Math.abs(dy) > 40) {
        fired = true;
        step(dir);
      }
    };
    // 위로 올라오던 관성(Lenis)이 슬라이드와 액자 사이에서 멈추지 않게 — 그 사이로 들어오는 순간 마지막 장까지 한 번에
    let lastY = window.scrollY;
    const onScrollGate = () => {
      const y = window.scrollY;
      const up = y < lastY;
      lastY = y;
      if (animating || menuOpen() || performance.now() - jumpRef.current < 800) return;
      if (up && y > 1 && y < target() - 2) {
        idxRef.current = last;
        setIndex(last);
        glide(0);
      }
    };
    window.addEventListener("scroll", onScrollGate, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      cancelAnimationFrame(anim);
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("scroll", onScrollGate);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [go, last]);

  // 로고를 누르면(맨 위로) 첫 장으로
  useEffect(() => {
    const onTop = () => {
      jumpRef.current = performance.now();
      idxRef.current = 0;
      setIndex(0);
    };
    window.addEventListener("opk:top", onTop);
    return () => window.removeEventListener("opk:top", onTop);
  }, []);

  // 보이는 장의 영상만 재생 (슬라이드 구간을 벗어나면 모두 멈춤)
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === index && inView) {
        if (v.paused) v.play().catch(() => {});
      } else v.pause();
    });
  }, [index, inView]);
  useEffect(() => {
    const v = videoRefs.current[index];
    if (v) v.currentTime = 0;
  }, [index]);

  const openMenu = () => document.querySelector<HTMLButtonElement>(".ch-burger")?.click();

  return (
    <section ref={rootRef} className="ts" aria-label="OPK 첫 화면">
      <div className="ts-track" style={{ transform: `translate3d(0, ${-index * 100}%, 0)` }}>
        {slides.map((s, i) => (
          <Slide key={s.key} s={s} n={i + 1} active={i === index} videoRef={(el) => (videoRefs.current[i] = el)} />
        ))}
      </div>

      {/* 1026 메인 고정 헤더 — 큰 로고 + 메뉴 (이 구간 안에서만) */}
      <header className="ts-hh">
        <div className="ts-hh-in">
          <p className="ts-hh-logo">
            <Link
              href="/"
              aria-label="OPK 홈"
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new Event("opk:top"));
                window.__lenis ? window.__lenis.scrollTo(0, { immediate: true, force: true }) : window.scrollTo(0, 0);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/opk-system-logo-white.svg" alt="OPK SYSTEM" />
            </Link>
          </p>
          {/* 11-10: 올리면 하위 페이지가 흰 상자로 */}
          <ul className="ts-hh-links">
            {nav.map((g) => (
              <li key={g.href} className="ts-hh-g">
                <Link href={g.href}>{g.label}</Link>
                <div className="ts-drop">
                  <ul>
                    {g.children.map((c) => (
                      <li key={c.href + c.label}>
                        <Link href={c.href}>{c.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <ul className="ts-hh-utils">
          <li className="ts-hide-m">
            <Link href="/enterprise" aria-label="엔터프라이즈"><BuildingIcon /><span className="ts-tip">엔터프라이즈</span></Link>
          </li>
          <li className="ts-hide-m">
            <Link href="/showroom" aria-label="쇼룸 안내"><PinIcon /><span className="ts-tip">쇼룸 안내</span></Link>
          </li>
          <li>
            <Link href="/showroom/consult" aria-label="상담 신청"><QuoteIcon /><span className="ts-tip">상담 신청</span></Link>
          </li>
          <li>
            <button type="button" onClick={openMenu} aria-label="전체 메뉴"><MenuIcon /><span className="ts-tip">전체 메뉴</span></button>
          </li>
        </ul>
      </header>

      <nav className="ts-dots" aria-label="첫 화면 이동">
        {slides.map((s, i) => (
          <button key={s.key} type="button" className={i === index ? "on" : ""} onClick={() => go(i)} aria-label={s.nav} aria-current={i === index}>
            <span className="ts-tip">{s.nav}</span>
          </button>
        ))}
      </nav>

      <button
        type="button"
        className="ts-hint"
        onClick={() => (index < last ? go(index + 1) : window.scrollTo({ top: rootRef.current?.offsetHeight ?? window.innerHeight, behavior: "smooth" }))}
        aria-label="다음"
      >
        <span>SCROLL</span>
        <i />
      </button>
    </section>
  );
}

function Slide({ s, n, active, videoRef }: { s: HomeSection; n: number; active: boolean; videoRef: (el: HTMLVideoElement | null) => void }) {
  return (
    <div className={`ts-sec${active ? " is-active" : ""}${s.bare ? " is-bare" : ""}`} aria-label={s.nav} aria-hidden={!active}>
      <div className="ts-bg">
        {s.media.type === "video" ? (
          <video ref={videoRef} src={s.media.src} poster={s.media.poster} muted loop playsInline preload="metadata" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={s.media.src} alt="" style={{ objectPosition: s.media.position }} />
        )}
      </div>
      <div className="ts-shade" />
      {s.bare && s.title && (
        // 11-19: 영상 장 — 슬로건만(영문 큰 줄 · 국문 한 줄), 다른 장과 같은 왼쪽 아래 자리
        <div className="ts-inner">
          <div className="ts-copy ts-rim ts-film">
            <p className="ts-film-en ts-anim" style={{ ["--d" as string]: "0.35s" }}>{lines(s.title)}</p>
            <p className="ts-film-ko ts-anim" style={{ ["--d" as string]: "0.6s" }}>{s.desc}</p>
          </div>
        </div>
      )}
      {!s.bare && (
      <div className="ts-inner">
        {/* 11-16 리마데시오 결: 왼쪽 아래 — 대문자 한 줄(이름 + 번호) · 가벼운 큰 줄 · 한 문단 · 작은 테두리 알약 */}
        <div className="ts-copy ts-rim">
          <p className="ts-eyebrow ts-anim" style={{ ["--d" as string]: "0.3s" }}>
            {(s.brand ?? "OPK KOREA").toUpperCase()} {String(n).padStart(2, "0")}
          </p>
          <p className="ts-title ts-anim" style={{ ["--d" as string]: "0.45s" }}>{lines(s.title)}</p>
          <p className="ts-desc ts-anim" style={{ ["--d" as string]: "0.6s" }}>{lines(s.desc)}</p>
          <Link className="ts-cta ts-anim" href={s.cta.href} tabIndex={active ? 0 : -1} style={{ ["--d" as string]: "0.75s" }}>
            {s.cta.label}
            <Arrow />
          </Link>
        </div>
      </div>
      )}
      {s.staged && <AiBadge className="ts-staged" />}
    </div>
  );
}

function lines(t: string) {
  return t.split("\n").map((l, i, a) => (
    <span key={i}>
      {l}
      {i < a.length - 1 && (
        <>
          {" "}
          <br />
        </>
      )}
    </span>
  ));
}

const sv = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const PinIcon = () => (<svg {...sv}><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>);
const QuoteIcon = () => (<svg {...sv}><path d="M7 3.5h7l4.5 4.5v12.5H7z" /><path d="M14 3.5V8h4.5" /><path d="M10 12.5h5.5M10 16h5.5" /></svg>);
const BuildingIcon = () => (<svg {...sv}><path d="M4 20V6l8-3v17M12 9l8 3v8M3 20h18M7 9h2M7 13h2M7 17h2M15 15h2" /></svg>);
const MenuIcon = () => (<svg {...sv}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
const Arrow = () => (<svg {...sv} width={18} height={18}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
