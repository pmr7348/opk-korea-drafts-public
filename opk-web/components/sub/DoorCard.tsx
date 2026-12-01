"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import Door3D from "../Door3D";
import { OpenGlyph } from "./glyphs";
import { GRADS } from "./parts";
import type { Door } from "@/content/doors";

/**
 * 도어 카드 — 홈 '도어 8종' 카드와 같은 모양: 흰 테두리 카드 + 그라데이션 + 3D 도어(마우스를 올리면 더 열림).
 * 아래에 열리는 모양 아이콘 · 현장 용어 · 이름 · 열리는 방식 한 줄 (이름을 몰라도 모양으로 찾게).
 */
/** 목록 상단 메인 카드 — 가장 많이 찾는 퍼펙트 슬라이딩을 크게 */
export function MainDoorCard({ door }: { door: Door }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(reduce ? 0.6 : 0.04);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (reduce || !inView) return;
    const c = animate(open, hover ? 0.9 : 0.55, { duration: hover ? 0.9 : 1.8, delay: hover ? 0 : 0.3, ease: [0.22, 1, 0.36, 1], onUpdate: setOpen });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, hover, reduce]);
  return (
    <Link ref={ref} href={`/doors/${door.key}`} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className="group grid overflow-hidden rounded-[36px] bg-white p-2.5 ring-1 ring-[#191f28]/[0.04] lg:grid-cols-12">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] lg:col-span-7 lg:aspect-auto lg:min-h-[480px]" style={{ background: GRADS[0] }}>
        <div className="absolute inset-x-0 top-[6%] h-[88%]"><Door3D slug={door.model3d} open={open} /></div>
        <span className="absolute left-5 top-5 rounded-full bg-[#191f28] px-3.5 py-1.5 text-[14px] font-semibold text-white">메인 시스템</span>
      </div>
      <div className="flex flex-col justify-between gap-10 p-6 md:p-10 lg:col-span-5">
        <div>
          <span className="flex items-center gap-3 text-[#191f28]"><OpenGlyph kind={door.art} className="h-6 w-11" /><span className="text-[15px] text-[#8b95a1]">{door.alias}</span></span>
          <p className="mt-4 text-[32px] font-bold leading-[1.2] tracking-[-0.04em] text-ink md:text-[40px]">{door.name}</p>
          <p className="mt-3 text-[18px] text-[#4e5968]">{door.how}</p>
        </div>
        <div>
          {door.keySpec && (
            <div className="flex items-baseline justify-between border-t border-[#191f28]/10 pt-5">
              <span className="text-[15px] text-[#6b7684]">{door.keySpec[0]}</span>
              <span className="num text-[24px] font-semibold tracking-[-0.03em]">{door.keySpec[1]}</span>
            </div>
          )}
          <span className="mt-8 flex h-14 items-center justify-between rounded-[14px] bg-[#191f28] px-6 text-[17px] font-semibold text-white transition-colors group-hover:bg-black">
            하드웨어 · 사양 보기
            <svg viewBox="0 0 20 20" className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function DoorCard({ door, i, size = "md" }: { door: Door; i: number; size?: "md" | "sm" }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(reduce ? 0.6 : 0.04);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (reduce || !inView) return;
    const c = animate(open, hover ? 0.85 : 0.45, { duration: hover ? 0.9 : 1.6, delay: hover ? 0 : 0.3 + (i % 4) * 0.12, ease: [0.22, 1, 0.36, 1], onUpdate: setOpen });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, hover, reduce]);

  return (
    <Link ref={ref} href={`/doors/${door.key}`} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className={`group block shrink-0 snap-start rounded-[32px] bg-white p-2.5 shadow-[0_1px_0_rgba(0,0,0,.02)] ring-1 ring-[#191f28]/[0.04] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 ${size === "sm" ? "w-[78vw] max-w-[300px] md:w-[300px]" : "w-full"}`}>
      <div className="relative aspect-[311/330] overflow-hidden rounded-[24px]" style={{ background: GRADS[i % 3] }}>
        <div className="absolute inset-x-0 top-[8%] h-[84%]"><Door3D slug={door.model3d} open={open} /></div>
        <span className="absolute left-4 top-4 rounded-full bg-white/70 px-3 py-1 text-[13px] font-semibold tabular-nums text-[#4e5968] backdrop-blur-md">{String(i + 1).padStart(2, "0")}</span>
        <span className="absolute right-4 top-4 flex h-9 items-center rounded-full bg-white/70 px-2.5 text-[#191f28] backdrop-blur-md" title="열리는 모양(위에서 본 모습)"><OpenGlyph kind={door.art} className="h-5 w-9" /></span>
      </div>
      <div className="px-4 pb-5 pt-5">
        <p className="text-[14px] text-[#8b95a1]">{door.alias}</p>
        <p className="mt-1 flex items-center justify-between gap-3 text-[20px] font-bold tracking-[-0.03em] text-ink">
          {door.name}
          <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-[#b0b8c1] transition-all duration-500 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </p>
        <p className="mt-2 text-[15px] text-[#4e5968]">{door.how}</p>
      </div>
    </Link>
  );
}
