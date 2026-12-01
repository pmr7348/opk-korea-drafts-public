"use client";
import { useEffect, useState } from "react";
import { techSections } from "@/content/tech";

/**
 * 기술 페이지 보조 메뉴 — 현재 섹션 표시.
 * side: 데스크톱 왼쪽 고정 목록 / top: 모바일 · 태블릿 상단 가로 탭
 */
const IDS = techSections.filter((s) => s.id !== "intro").map((s) => s.id);

function useActive() {
  const [active, setActive] = useState<string>(IDS[0]);
  useEffect(() => {
    const els = IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function TechNav({ variant }: { variant: "side" | "top" }) {
  const active = useActive();
  const items = techSections.filter((s) => s.id !== "intro");
  if (variant === "top") {
    return (
      <div className="sticky top-[72px] z-30 bg-white/85 backdrop-blur-xl lg:hidden">
        <nav className="container-x flex gap-1.5 overflow-x-auto py-3 [scrollbar-width:none]" aria-label="기술 섹션">
          {items.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${active === s.id ? "bg-[#191f28] text-white" : "text-[#6b7684] hover:bg-[#f2f4f6]"}`}>{s.title}</a>
          ))}
        </nav>
      </div>
    );
  }
  const n = items.findIndex((s) => s.id === active);
  return (
    <nav className="sticky top-[120px] hidden lg:block" aria-label="기술 섹션">
      <p className="text-[14px] font-medium text-[#8b95a1]">일반 저가형 하드웨어와 다른 네 가지</p>
      <ol className="relative mt-6 border-l border-line">
        <span className="absolute -left-px top-0 w-[2px] bg-mountain transition-all duration-500 ease-[var(--ease-door)]" style={{ height: `${((n + 1) / items.length) * 100}%` }} />
        {items.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className={`flex items-baseline gap-3 py-3 pl-6 text-[17px] transition-colors ${active === s.id ? "font-semibold text-ink" : "text-[#8b95a1] hover:text-ink"}`}>
              <span className="num text-[13px]">0{i + 1}</span>{s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
