"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { sections, type HomeSection } from "@/content/home";
import MenuDrawer from "@/components/site/MenuDrawer";
import ConsultFab from "@/components/site/ConsultFab";
import "./home.css";

const LOCK_MS = 1100; // 한 번 넘긴 뒤 다음 휠을 받기까지
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function FullPageHome() {
  const total = sections.length + 1; // 마지막 = 푸터
  const [index, setIndex] = useState(0);
  const [vh, setVh] = useState(0);
  const [footerH, setFooterH] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const lockRef = useRef(false);
  const indexRef = useRef(0); // 지금 섹션 — 잠금 · 이동 판단은 상태 계산 함수 밖에서 (개발 모드에서 계산 함수가 두 번 돌면 첫 휠이 씹히던 문제)
  const footerRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  /** 섹션 이동 — 잠겨 있거나 같은 자리면 무시, 아니면 이동하고 LOCK_MS 동안 잠금 */
  const go = useCallback(
    (next: number) => {
      const n = Math.max(0, Math.min(total - 1, next));
      if (lockRef.current || n === indexRef.current) return;
      lockRef.current = true;
      window.setTimeout(() => (lockRef.current = false), LOCK_MS);
      indexRef.current = n;
      setIndex(n);
    },
    [total],
  );

  // 화면 높이 · 푸터 높이
  useIsoLayoutEffect(() => {
    const measure = () => {
      setVh(window.innerHeight);
      setFooterH(footerRef.current?.offsetHeight ?? 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // 휠 · 키보드 · 터치
  useEffect(() => {
    if (menuOpen) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 8) return;
      go(indexRef.current + (e.deltaY > 0 ? 1 : -1));
    };
    const onKey = (e: KeyboardEvent) => {
      const k = e.key;
      if (["ArrowDown", "PageDown", " "].includes(k)) {
        e.preventDefault();
        go(indexRef.current + 1);
      } else if (["ArrowUp", "PageUp"].includes(k)) {
        e.preventDefault();
        go(indexRef.current - 1);
      } else if (k === "Home") go(0);
      else if (k === "End") go(total - 1);
    };
    let startY = 0;
    const onTouchStart = (e: TouchEvent) => (startY = e.touches[0].clientY);
    const onTouchMove = (e: TouchEvent) => e.preventDefault();
    const onTouchEnd = (e: TouchEvent) => {
      const dy = startY - e.changedTouches[0].clientY;
      if (Math.abs(dy) < 50) return;
      go(indexRef.current + (dy > 0 ? 1 : -1));
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [menuOpen, total, go]);

  // 보이는 섹션의 영상만 재생
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === index) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else v.pause();
    });
  }, [index]);

  const last = total - 1;
  const offset = index < last ? index * vh : (last - 1) * vh + footerH;
  const onFooter = index === last;

  return (
    <div className={`fp${onFooter ? " is-footer" : ""}`}>
      {/* 한샘몰식 고정 헤더 — 큰 로고 + 메뉴가 왼쪽 위에 고정, 섹션만 바뀐다 */}
      <header className="hh">
        <div className="hh-in">
          <h1 className="hh-logo">
            <Link href="/" aria-label="OPK 홈">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/opk-logo-white.svg" alt="OPK" />
            </Link>
          </h1>
          <ul className="hh-links">
            <li><Link href="/doors">도어</Link></li>
            <li><Link href="/brand">브랜드</Link></li>
            <li><Link href="/showroom">쇼룸</Link></li>
          </ul>
        </div>
        <ul className="hh-utils">
          <li className="hh-hide-m">
            <Link href="/enterprise" aria-label="엔터프라이즈"><BuildingIcon /><span className="tip">엔터프라이즈</span></Link>
          </li>
          <li className="hh-hide-m">
            <Link href="/showroom" aria-label="쇼룸 찾기"><PinIcon /><span className="tip">쇼룸 찾기</span></Link>
          </li>
          <li>
            <Link href="/showroom/consult" aria-label="상담 신청"><QuoteIcon /><span className="tip">상담 신청</span></Link>
          </li>
          <li>
            <button onClick={() => setMenuOpen(true)} aria-label="전체 메뉴"><MenuIcon /><span className="tip">전체 메뉴</span></button>
          </li>
        </ul>
      </header>
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div
        className="fp-track"
        style={{ transform: vh ? `translate3d(0, ${-offset}px, 0)` : `translate3d(0, ${-index * 100}vh, 0)` }}
      >
        {sections.map((s, i) => (
          <Section
            key={s.key}
            s={s}
            active={i === index}
            videoRef={(el) => (videoRefs.current[i] = el)}
          />
        ))}
        <Footer ref={footerRef} />
      </div>

      {/* 우측 인디케이터 */}
      <nav className="fp-dots" aria-label="섹션 이동">
        {sections.map((s, i) => (
          <button
            key={s.key}
            className={i === index ? "on" : ""}
            onClick={() => go(i)}
            aria-label={s.nav}
            aria-current={i === index}
          >
            <span className="tip">{s.nav}</span>
          </button>
        ))}
      </nav>

      <ConsultFab />

      {index === 0 && (
        <button className="scroll-hint" onClick={() => go(1)} aria-label="다음 섹션">
          <span>SCROLL</span>
          <i />
        </button>
      )}

    </div>
  );
}

/* ───────────────── Section ───────────────── */

function Section({
  s,
  active,
  videoRef,
}: {
  s: HomeSection;
  active: boolean;
  videoRef: (el: HTMLVideoElement | null) => void;
}) {
  return (
    <section className={`sec${active ? " is-active" : ""}`} aria-label={s.nav}>
      <div className="sec-bg">
        {s.media.type === "video" ? (
          <video ref={videoRef} src={s.media.src} poster={s.media.poster} muted loop playsInline preload="metadata" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={s.media.src} alt="" style={{ objectPosition: s.media.position }} />
        )}
      </div>
      <div className="sec-shade" />

      <div className="sec-inner">
        <div className="sec-top" />

        <div className="sec-copy">
          <p className="copy-eyebrow anim" style={{ ["--d" as string]: "0.3s" }}>
            {s.brand ?? "OPK"}
          </p>
          <p className="copy-title anim" style={{ ["--d" as string]: "0.45s" }}>
            {lines(s.title)}
          </p>
          <p className="copy-desc anim" style={{ ["--d" as string]: "0.6s" }}>
            {lines(s.desc)}
          </p>
          <Link className="copy-cta anim" href={s.cta.href} style={{ ["--d" as string]: "0.75s" }}>
            {s.cta.label}
            <Arrow />
          </Link>
        </div>
      </div>

      {s.staged && <span className="staged">AI 연출 이미지</span>}
    </section>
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

/* ───────────────── Footer (마지막 화면) ───────────────── */

const Footer = ({ ref }: { ref: React.Ref<HTMLElement> }) => (
  <footer className="ft" ref={ref}>
    <div className="ft-inner">
      <div className="ft-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/opk-logo-white.svg" alt="OPK" className="ft-logo" />
        <ul className="ft-links">
          <li><Link href="/doors">도어</Link></li>
          <li><Link href="/brand">브랜드</Link></li>
          <li><Link href="/showroom">쇼룸</Link></li>
          <li><Link href="/enterprise">엔터프라이즈</Link></li>
          <li><Link href="/privacy"><b>개인정보처리방침</b></Link></li>
        </ul>
      </div>
      <div className="ft-body">
        <dl className="ft-info">
          <div><dt>상호</dt><dd>(주)오피케이코리아</dd></div>
          <div><dt>대표</dt><dd>확인 중</dd></div>
          <div><dt>사업자등록번호</dt><dd>확인 중</dd></div>
          <div><dt>주소</dt><dd>확인 중</dd></div>
          <div><dt>이메일</dt><dd>확인 중</dd></div>
        </dl>
        <div className="ft-cs">
          <p className="ft-cs-label">OPK</p>
          <p className="ft-cs-num">한 번 달면, 더는 신경 쓰지 않는 문</p>
          <p className="ft-cs-time">평일 09:00 – 18:00 (주말 / 공휴일 휴무)</p>
        </div>
      </div>
      <p className="ft-copy">© 2026 OPK Korea. All rights reserved.</p>
    </div>
  </footer>
);

/* ───────────────── Icons ───────────────── */

const sv = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const SearchIcon = () => (<svg {...sv}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>);
const LoginIcon = () => (<svg {...sv}><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" /><path d="M10 16l4-4-4-4" /><path d="M14 12H4" /></svg>);
const PinIcon = () => (<svg {...sv}><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>);
const QuoteIcon = () => (<svg {...sv}><path d="M7 3.5h7l4.5 4.5v12.5H7z" /><path d="M14 3.5V8h4.5" /><path d="M10 12.5h5.5M10 16h5.5" /></svg>);
const BuildingIcon = () => (<svg {...sv}><path d="M4 20V6l8-3v17M12 9l8 3v8M3 20h18M7 9h2M7 13h2M7 17h2M15 15h2" /></svg>);
const MenuIcon = () => (<svg {...sv}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
const CloseIcon = () => (<svg {...sv} width={28} height={28}><path d="M5 5l14 14M19 5 5 19" /></svg>);
const Arrow = () => (<svg {...sv} width={18} height={18}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
const PhoneIcon = () => (<svg {...sv} width={20} height={20}><path d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" /></svg>);
const KakaoIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" aria-hidden>
    <path fill="currentColor" d="M12 4C6.8 4 2.6 7.3 2.6 11.4c0 2.6 1.7 4.9 4.3 6.2l-1 3.6c-.1.3.3.6.6.4l4.2-2.8c.4 0 .9.1 1.3.1 5.2 0 9.4-3.3 9.4-7.4S17.2 4 12 4Z" />
  </svg>
);
