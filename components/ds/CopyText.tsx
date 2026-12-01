"use client";

import { useState } from "react";

/** 눌러서 복사 — 토큰 이름(var(--opk-…)) · 코드. 복사되면 잠깐 「복사됨」 */
export default function CopyText({ text, label, plain = false }: { text: string; label: string; plain?: boolean }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      window.setTimeout(() => setDone(false), 1400);
    } catch {}
  };
  return (
    <button type="button" className={`ds-copy-btn${plain ? " plain" : ""}${done ? " done" : ""}`} onClick={copy} title={`${text} 복사`}>
      <span>{done ? "복사됨" : label}</span>
      <span className="ds-sr" aria-live="polite">
        {done ? "복사했어요" : ""}
      </span>
    </button>
  );
}
