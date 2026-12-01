"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

/**
 * 화면 고정 구간 — 스크롤하면 한 단계씩 사진과 설명이 바뀜 (홈 '왜 OPK인가'와 같은 방식).
 * 데스크톱: 왼쪽 단계 목록 + 진행 막대, 오른쪽 사진. 모바일: 단계별 카드가 차례로 쌓임.
 */
type Step = { no: string; title: string; desc: string; photo: string };

export default function StickyProcess({ steps }: { steps: Step[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  useMotionValueEvent(scrollYProgress, "change", (v) => setCur(Math.min(steps.length - 1, Math.floor(v * steps.length))));

  return (
    <>
      {/* 데스크톱 */}
      <div ref={wrap} className="relative hidden lg:block" style={{ height: `${steps.length * 80}vh` }}>
        <div className="sticky top-[140px] grid h-[calc(100vh-180px)] grid-cols-12 gap-10">
          <ol className="col-span-5 flex flex-col justify-center">
            {steps.map((s, i) => (
              <li key={s.no} className="relative border-l border-line py-6 pl-8">
                {i === cur && <motion.span layoutId="proc-bar" className="absolute -left-px top-0 h-full w-[2px] bg-mountain" />}
                <p className={`num text-[14px] transition-colors duration-500 ${i === cur ? "text-mountain" : "text-[#b0b8c1]"}`}>{s.no}</p>
                <p className={`mt-1 text-[26px] font-semibold tracking-[-0.03em] transition-colors duration-500 ${i === cur ? "text-ink" : "text-[#b0b8c1]"}`}>{s.title}</p>
                <AnimatePresence initial={false}>
                  {i === cur && (
                    <motion.p className="max-w-sm overflow-hidden text-[17px] leading-[1.7] text-graphite" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                      <span className="block pt-3">{s.desc}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </li>
            ))}
            <div className="mt-8 h-[3px] w-48 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-mountain" style={{ width: bar }} /></div>
          </ol>
          <div className="relative col-span-7 overflow-hidden rounded-[32px] bg-ink">
            <AnimatePresence initial={false}>
              <motion.img key={steps[cur].photo} src={steps[cur].photo} alt={steps[cur].title} className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
            </AnimatePresence>
            <span className="absolute left-6 top-6 rounded-full bg-white/70 px-4 py-2 text-[15px] font-semibold text-ink backdrop-blur-md">{steps[cur].no} · {steps[cur].title}</span>
          </div>
        </div>
      </div>

      {/* 모바일 · 태블릿 */}
      <ol className="grid gap-4 lg:hidden">
        {steps.map((s, i) => (
          <motion.li key={s.no} className="overflow-hidden rounded-[24px] bg-paper-2" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.photo} alt={s.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
            <div className="p-6">
              <p className="num text-[14px] text-mountain">{s.no}</p>
              <p className="mt-1 text-[22px] font-semibold tracking-[-0.03em]">{s.title}</p>
              <p className="mt-2 text-[16px] leading-[1.7] text-graphite">{s.desc}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </>
  );
}
