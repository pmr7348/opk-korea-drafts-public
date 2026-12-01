"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Tabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div role="tablist" className="flex gap-1 overflow-x-auto border-b hairline [scrollbar-width:none]">
        {tabs.map((t, k) => (
          <button key={t.label} role="tab" aria-selected={i === k} onClick={() => setI(k)} className={`relative shrink-0 px-4 py-4 text-[17px] transition-colors ${i === k ? "font-semibold text-ink" : "text-stone hover:text-ink"}`}>
            {t.label}
            {i === k && <motion.span layoutId="tab-line" className="absolute inset-x-4 bottom-[-1px] h-[2px] bg-mountain" />}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="pt-8">
          {tabs[i].content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function StickyQuote({ href, label }: { href: string; label: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="fixed bottom-6 right-6 z-40 hidden md:block">
          <div className="flex items-center gap-5 border hairline bg-paper/95 py-2 pl-5 pr-2 shadow-[0_20px_40px_-20px_rgba(14,15,16,.35)] backdrop-blur">
            <span className="text-[16px] font-medium">{label}</span>
            <Link href={href} className="flex h-12 items-center bg-signal px-6 text-[17px] font-semibold text-paper hover:bg-signal-deep">이 도어 견적 문의</Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Before / after drag slider. */
export function CompareSlider({ before, after, beforeLabel = "일반 저가형 하드웨어", afterLabel = "OPK" }: { before: ReactNode; after: ReactNode; beforeLabel?: string; afterLabel?: string }) {
  const [x, setX] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const move = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setX(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div
      ref={ref}
      className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden bg-paper-2"
      onPointerDown={(e) => { drag.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => drag.current && move(e.clientX)}
      onPointerUp={() => (drag.current = false)}
      role="slider" aria-valuenow={Math.round(x)} aria-valuemin={0} aria-valuemax={100} aria-label="일반 저가형 하드웨어와 OPK 비교" tabIndex={0}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") setX((v) => Math.max(0, v - 5)); if (e.key === "ArrowRight") setX((v) => Math.min(100, v + 5)); }}
    >
      <div className="absolute inset-0">{after}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>{before}</div>
      <span className="eyebrow absolute left-4 top-4 bg-paper px-2 py-1 text-[12px] text-graphite">{beforeLabel}</span>
      <span className="eyebrow absolute right-4 top-4 bg-mountain px-2 py-1 text-[12px] text-paper">{afterLabel}</span>
      <div className="absolute inset-y-0 w-[2px] bg-mountain" style={{ left: `${x}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-mountain text-paper shadow-lg">⇆</span>
      </div>
    </div>
  );
}
