"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/content/site";

/** 모든 화면 오른쪽 아래 상담 버튼 1개 (전화 · 카카오 · 상담 신청). 진입 팝업은 쓰지 않는다 */
export default function ConsultFab() {
  const [open, setOpen] = useState(false);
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

  return (
    <div className="fab" ref={ref}>
      {open && (
        <div className="fab-menu" id="fab-menu">
          <Link href="/showroom/consult" onClick={() => setOpen(false)}>
            쇼룸 방문 · 상담 신청
          </Link>
          <a href={contact.kakao ?? "#"} className="fab-kakao" onClick={(e) => !contact.kakao && e.preventDefault()}>
            카카오톡 상담 {!contact.kakao && <small>· 채널 준비 중</small>}
          </a>
          {contact.phone ? (
            <a href={`tel:${contact.phone}`}>전화 {contact.phone}</a>
          ) : (
            <span className="fab-row">
              전화 상담 <small>· 번호 확인 중</small>
            </span>
          )}
        </div>
      )}
      <button className="fab-main" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="fab-menu">
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
