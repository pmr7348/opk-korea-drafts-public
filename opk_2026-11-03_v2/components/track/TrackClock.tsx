"use client";

import { useEffect, useState } from "react";

/** 헤더 · 화면 구석의 작은 계기판 글 — 파주 좌표와 지금 시각(KST) */
export default function TrackClock({ className = "" }: { className?: string }) {
  const [t, setT] = useState("--:--:--");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const on = () => setT(f.format(new Date()));
    on();
    const id = setInterval(on, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={`tkk ${className}`}>
      PAJU 37.76N 126.78E · <b>{t}</b> KST
    </span>
  );
}
