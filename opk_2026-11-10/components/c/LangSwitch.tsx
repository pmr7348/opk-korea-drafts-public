"use client";

import { useEffect, useRef, useState } from "react";
import { getLang, setLang, type Lang } from "@/components/site/I18n";

/**
 * 11-16: 헤더 「상담 신청」 옆 언어 바꾸기 (KO ▾ → 한국어 · English · 中文)
 * 11-16: 고르면 이 사이트를 그 언어로 번역해 보여 줌(components/site/I18n). 고른 언어는 다음에 와도 그대로.
 */
const LANGS: { id: Lang; code: string; label: string }[] = [
  { id: "ko", code: "KO", label: "한국어" },
  { id: "en", code: "EN", label: "English" },
  { id: "zh", code: "中文", label: "中文" },
];

export default function LangSwitch() {
  const [open, setOpen] = useState(false);
  const [lang, setL] = useState<Lang>("ko");
  useEffect(() => setL(getLang()), []);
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
  const cur = LANGS.find((l) => l.id === lang) ?? LANGS[0];
  return (
    <div className={`ch-lang${open ? " open" : ""}`} ref={ref}>
      <button type="button" className="ch-lang-btn" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-haspopup="listbox" aria-label={`언어 선택, 지금 ${cur.label}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
        {cur.code}
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 4.5 6 7.5 9 4.5" />
        </svg>
      </button>
      <ul className="ch-lang-list" role="listbox" aria-label="언어">
        {LANGS.map((l) => (
          <li key={l.code} role="option" aria-selected={l.id === lang}>
            {l.id === lang ? (
              <span className="on" data-no-i18n>
                {l.label}
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" /></svg>
              </span>
            ) : (
              <button type="button" className="ch-lang-opt" lang={l.id === "zh" ? "zh-CN" : l.id} data-no-i18n onClick={() => {
                  setLang(l.id);
                  setL(l.id);
                  setOpen(false);
                }}>
                {l.label}
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
