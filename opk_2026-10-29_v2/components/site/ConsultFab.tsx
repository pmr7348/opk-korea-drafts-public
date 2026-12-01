"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/content/site";

/**
 * 오른쪽 아래 상담 버튼 1개 (11/05 PM 레퍼런스) — 검은 알약 「상담」 → 누르면 위로 세 줄이 펼쳐짐:
 * 쇼룸 방문 · 상담 신청(초록 점, 주 행동) · 카카오톡 상담(노란 점) · 전화 상담. 열리면 아래 버튼은 흰 테두리 「× 상담」.
 * 카카오 · 전화가 아직 없으면 누를 수 없는 줄로 「채널 준비 중」 · 「번호 확인 중」을 정직하게 보여 준다. 진입 팝업은 쓰지 않는다.
 * 페이지 끝 상담 띠(.sm-band) · 푸터가 화면에 보이면 숨는다 — 같은 행동 버튼이 겹쳐 보이지 않게.
 */
export default function ConsultFab() {
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setHide(seen.size > 0);
    });
    document.querySelectorAll(".sm-band, footer").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (hide) setOpen(false);
  }, [hide]);

  // 홈 문 도면 구간의 아래 검은 이전 · 다음 바(.mdr-bar.bot.on)가 화면 아래에 떠 있으면 그 위로 올림 — 화살표와 겹치지 않게
  const [lift, setLift] = useState(0);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const bar = document.querySelector<HTMLElement>(".mdr-bar.bot.on");
      const r = bar?.getBoundingClientRect();
      setLift(r && r.top < innerHeight && r.bottom > innerHeight - 4 ? Math.round(innerHeight - r.top) : 0);
    };
    const on = () => !raf && (raf = requestAnimationFrame(check));
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    window.addEventListener("transitionend", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      window.removeEventListener("transitionend", on);
    };
  }, []);

  return (
    <div className={`fab cfab${open ? " open" : ""}${hide ? " off" : ""}${lift ? " lift" : ""}`} ref={ref} style={lift ? { ["--lift" as string]: `${lift}px` } : undefined}>
      <div className="fab-menu" id="fab-menu" hidden={!open}>
        <Link href="/showroom/consult" onClick={() => setOpen(false)} style={{ ["--i" as string]: 2 }}>
          <i className="cfab-dot g" aria-hidden="true" />
          쇼룸 방문 · 상담 신청
        </Link>
        {contact.kakao ? (
          <a href={contact.kakao} target="_blank" rel="noreferrer" style={{ ["--i" as string]: 1 }}>
            <i className="cfab-dot y" aria-hidden="true" />
            카카오톡 상담
          </a>
        ) : (
          <span className="fab-row" aria-disabled="true" style={{ ["--i" as string]: 1 }}>
            <i className="cfab-dot y" aria-hidden="true" />
            카카오톡 상담 <small>· 채널 준비 중</small>
          </span>
        )}
        {contact.phone ? (
          <a href={`tel:${contact.phone}`} style={{ ["--i" as string]: 0 }}>
            전화 상담 <small>· {contact.phone}</small>
          </a>
        ) : (
          <span className="fab-row" aria-disabled="true" style={{ ["--i" as string]: 0 }}>
            전화 상담 <small>· 번호 확인 중</small>
          </span>
        )}
      </div>
      <button className="fab-main" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="fab-menu" aria-label={open ? "상담 메뉴 닫기" : "상담 메뉴 열기"} tabIndex={hide ? -1 : 0}>
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5h16v11H9l-5 4z" />
          </svg>
        )}
        상담
      </button>
    </div>
  );
}
