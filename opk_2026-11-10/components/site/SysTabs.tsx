"use client";

import { useEffect, useState } from "react";

/** 시스템 & 하드웨어 — 구간 바로가기. 연회색 트랙 + 지금 보는 구간은 흰 알약 (스크롤 따라 바뀜) */
const tabs = [
  { id: "parts", label: "구성도" },
  { id: "options", label: "부품 선택지" },
  { id: "combo", label: "조합 표" },
  { id: "calc", label: "치수 계산" }, // 11-18 dasom-v2: gak 계산기 · 설치 조건
  { id: "install", label: "설치 조건" },
  { id: "specs", label: "대표 시스템" },
  { id: "hardware", label: "하드웨어" },
  { id: "sample", label: "샘플" },
];

export default function SysTabs() {
  const [cur, setCur] = useState("");
  useEffect(() => {
    const els = tabs.map((t) => document.getElementById(t.id)).filter((e): e is HTMLElement => !!e);
    const pick = () => {
      let id = "";
      for (const el of els) if (el.getBoundingClientRect().top < window.innerHeight * 0.4) id = el.id;
      setCur(id);
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    return () => window.removeEventListener("scroll", pick);
  }, []);
  return (
    <nav className="stx" aria-label="이 페이지 구간">
      <div className="stx-track">
        {tabs.map((t, i) => (
          <a key={t.id} href={`#${t.id}`} aria-current={cur === t.id ? "true" : undefined}>
            <em>{String(i + 1).padStart(2, "0")}</em>
            {t.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
