"use client";

import { useEffect, useRef, useState } from "react";
import type { Design } from "@/content/gk/site";
import Customize from "./Customize";
import { BtnInner } from "./SubBtn";

const EVT = "opk:customize";

/**
 * 맞춤 옵션 — 11-17: 오른쪽 좁은 패널 → 화면 가운데 모달 (왼쪽 실사 미리보기 · 오른쪽 옵션 · 아래 고정 띠).
 * 부드러운 스크롤(Lenis)이 모달 안 휠까지 가로채 옵션이 안 내려가던 것 → 열리면 Lenis 를 멈추고 스크롤 칸에 data-lenis-prevent.
 * 폰: 전체 화면 시트.
 */
export function OpenCustomize({ children }: { children: React.ReactNode }) {
  return (
    <button type="button" className="btn2 btn2-line" onClick={() => window.dispatchEvent(new Event(EVT))}>
      <BtnInner>{children}</BtnInner>
    </button>
  );
}

type Lenis = { stop: () => void; start: () => void };

export default function CustomizePanel({ design, methodName }: { design: Design; methodName: string }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(EVT, on);
    if (location.hash === "#customize") setOpen(true);
    return () => window.removeEventListener(EVT, on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const w = window as unknown as { __lenis?: Lenis };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    w.__lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      w.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button className="czp-fixed" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {/* 11-20 QA: 네 모서리(전체 화면처럼 읽힘) → 조절 막대(맞춤) */}<path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" />
        </svg>
        내 문 맞춰 보기
      </button>
      <div className={`czm-shade${open ? " on" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div className={`czm${open ? " on" : ""}`} role="dialog" aria-modal="true" aria-label="내 문 맞춰 보기" aria-hidden={!open}>
        <div className="czm-head">
          <div>
            <p className="czm-eyebrow" aria-hidden="true">Customize</p>
            <h2>
              내 문 맞춰 보기 <span>{methodName} / {design.name}</span>
            </h2>
          </div>
          <button ref={closeRef} className="czm-close" onClick={() => setOpen(false)} aria-label="닫기">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        {open && <Customize design={design} methodName={methodName} />}
      </div>
    </>
  );
}
