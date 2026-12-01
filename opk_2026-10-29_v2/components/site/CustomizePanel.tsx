"use client";

import { useEffect, useState } from "react";
import type { Design } from "@/content/site";
import Customize from "./Customize";

const EVT = "opk:customize";

/** 맞춤 옵션 — 오른쪽에서 나오는 패널. 본문은 사진 위주로 두고, 옵션은 여기서 고른다 */
/** 맞춤 옵션 열기 — 서브 버튼 한 모양(밑줄 글자 링크 .sm-link, 10-29 PM 버튼 통일) */
export function OpenCustomize({ children }: { children: React.ReactNode }) {
  return (
    <button type="button" className="sm-link" onClick={() => window.dispatchEvent(new Event(EVT))}>
      {children} <span aria-hidden="true">→</span>
    </button>
  );
}

export default function CustomizePanel({ design, methodName }: { design: Design; methodName: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(EVT, on);
    if (location.hash === "#customize") setOpen(true);
    return () => window.removeEventListener(EVT, on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button className="czp-fixed" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        </svg>
        맞춤 옵션
      </button>
      <div className={`czp-shade${open ? " on" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside className={`czp${open ? " on" : ""}`} role="dialog" aria-modal="true" aria-label="맞춤 옵션" aria-hidden={!open}>
        <div className="czp-head">
          <div>
            <p className="eyebrow">Make it yours</p>
            <h2>나만의 문으로</h2>
          </div>
          <button className="czp-close" onClick={() => setOpen(false)} aria-label="맞춤 옵션 닫기">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        <div className="czp-body">{open && <Customize design={design} methodName={methodName} />}</div>
      </aside>
    </>
  );
}
