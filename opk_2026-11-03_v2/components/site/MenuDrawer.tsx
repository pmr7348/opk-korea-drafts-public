"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { contact, enterpriseNav, nav, TAGLINE } from "@/content/site";

/** 전체 메뉴 — 화면을 덮는 큰 글씨 메뉴. 항목에 올리면 오른쪽에 하위 메뉴 · 번호 · 한 줄 소개 */
const BAND_TOTAL = 620 + 80 * 2; // 띠 3줄이 다 덮는 시간 (PageTransition과 같음)

const groups = [
  { en: "Doors", ko: "도어", href: "/doors", line: "여는 방식으로 고르는 맞춤 중문", children: nav[0].children },
  { en: "Brand", ko: "브랜드", href: "/brand", line: "1996년부터, 보이지 않는 곳까지", children: nav[1].children },
  { en: "Showroom", ko: "쇼룸", href: "/showroom", line: "가격표 대신, 실물로 고르는 곳", children: nav[2].children },
  { en: "Enterprise", ko: "엔터프라이즈", href: "/enterprise", line: "공장 · 협력업체 · 시공 기사를 위한 공간", children: enterpriseNav },
];

export default function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [ready, setReady] = useState(false); // 띠가 다 덮은 뒤 내용 표시
  const [closing, setClosing] = useState(false);

  // 닫기 — 내용이 사라진 뒤 띠 3줄이 계단식으로 걷힘
  const close = () => {
    if (closing) return;
    setReady(false);
    setClosing(true);
    window.setTimeout(onClose, 260 + BAND_TOTAL);
  };

  // 메뉴 안 링크를 누르면 글자가 아래로 스르르 내려가며 사라진다. 페이지가 바뀌면 메뉴가 닫힌다.
  const onLinkClick = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname) {
      onClose();
      return;
    }
    setLeaving(true);
    window.setTimeout(onClose, 3000); // 이동이 안 되면 그냥 닫기
  };

  useEffect(() => {
    if (!open) {
      setShown(false);
      setLeaving(false);
      setReady(false);
      setClosing(false);
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let t = requestAnimationFrame(() => (t = requestAnimationFrame(() => setShown(true))));
    const r = window.setTimeout(() => setReady(true), BAND_TOTAL - 80);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(t);
      window.clearTimeout(r);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  const g = groups[active];

  return (
    <div
      className={`fm${shown ? " in" : ""}${ready ? " ready" : ""}${leaving ? " out" : ""}${closing ? " closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="전체 메뉴"
      onClickCapture={onLinkClick}
    >
      {/* 열릴 때 — 페이지 전환과 같은 검정 띠 3줄이 계단처럼 덮는다 */}
      <div className="fm-bands" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ top: `${i * 33.334}%`, transitionDelay: `${(2 - i) * 80}ms` }} />
        ))}
      </div>
      <div className="fm-top">
        <Link href="/" className="fm-logo" aria-label="OPK 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-logo-white.svg?v=g" alt="OPK" />
        </Link>
        <button className="fm-close" onClick={close} aria-label="메뉴 닫기">
          <span>닫기</span>
          <i aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </i>
        </button>
      </div>

      <div className="fm-body">
        <ul className="fm-list">
          {groups.map((x, i) => (
            <li key={x.href} style={{ ["--i" as string]: i }} className={i === active ? "on" : ""}>
              <Link href={x.href} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} aria-label={`${x.en} ${x.ko}`}>
                <span className="fm-line-in">
                <span className="fm-arrow" aria-hidden="true">→</span>
                <span className="fm-en" aria-hidden="true">
                  {/* 글자마다 자기 축으로, 동시에 뒤집힌다 */}
                  {Array.from(x.en.toUpperCase()).map((ch, k) => (
                    <span key={k} className="fm-flip">
                      {ch}
                    </span>
                  ))}
                </span>
                <span className="fm-ko">{x.ko}</span>
                </span>
              </Link>
              <ul className="fm-sub-m">
                {x.children.map((c) => (
                  <li key={c.href + c.label}>
                    <Link href={c.href}>
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <aside className="fm-side" aria-live="polite">
          <p className="fm-line">{g.line}</p>
          <ul className="fm-sub" key={g.href}>
            {g.children.map((c) => (
              <li key={c.href + c.label}>
                <Link href={c.href}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* 번호는 숫자 띠가 스르륵 굴러가며 바뀐다 (01 → 03) */}
          <p className="fm-num" aria-label={String(active + 1).padStart(2, "0")}>
            {String(active + 1)
              .padStart(2, "0")
              .split("")
              .map((d, k) => (
                <span key={k} className="fm-digit" aria-hidden="true">
                  <span className="fm-strip" style={{ transform: `translateY(${-Number(d) * 10}%)`, transitionDelay: `${k * 60}ms` }}>
                    {"0123456789".split("").map((n) => (
                      <span key={n}>{n}</span>
                    ))}
                  </span>
                </span>
              ))}
          </p>
        </aside>
      </div>

      <div className="fm-bot">
        <span>{TAGLINE}</span>
        <Link href="/showroom/consult" className="fm-cta">
          쇼룸 방문 · 상담 신청
        </Link>
        <span>{contact.hours}</span>
      </div>
    </div>
  );
}
