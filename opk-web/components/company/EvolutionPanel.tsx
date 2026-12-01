"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Reveal from "@/components/Reveal";

type Step = { y: string; t: string; d: string };

/**
 * 회사 소개 '출발점' 패널 — 어두운 이미지 위에 단계 카드 3장.
 * 강조(브랜드 그린)가 1996 → 확장 → Now 순서로 돌아가며, 마우스를 올리면 그 카드에 멈춘다.
 */
export default function EvolutionPanel({ steps, image }: { steps: Step[]; image: string }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 2800);
    return () => clearInterval(id);
  }, [reduce, paused, steps.length]);

  return (
    <Reveal className="relative overflow-hidden rounded-[28px] bg-[#050607]">
      <img src={image} alt="" aria-hidden className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-70 md:w-[60%]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,#050607_0%,#050607_35%,rgba(5,6,7,.55)_70%,rgba(5,6,7,.2)_100%),linear-gradient(0deg,rgba(5,6,7,.9)_0%,transparent_55%)]" />

      <div className="relative px-5 pb-5 pt-40 md:px-6 md:pb-6 md:pt-64">
        <ol className="grid gap-3 md:grid-cols-3 md:gap-4" onMouseLeave={() => setPaused(false)}>
          {steps.map((e, i) => {
            const on = i === active;
            return (
              <li key={e.t} onMouseEnter={() => { setActive(i); setPaused(true); }}
                className={`rounded-[16px] px-6 py-7 text-center backdrop-blur-md transition-colors duration-500 md:py-9 ${on ? "bg-mountain" : "bg-white/[0.08]"}`}>
                <span className={`num text-[15px] font-semibold transition-colors duration-500 ${on ? "text-mint" : "text-white/60"}`}>{e.y}</span>
                <p className="mt-3 text-[22px] font-semibold tracking-[-0.03em] text-white md:text-[26px]">{e.t}</p>
                <p className={`mt-2 text-[15px] transition-colors duration-500 ${on ? "text-white/80" : "text-white/55"}`}>{e.d}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </Reveal>
  );
}
