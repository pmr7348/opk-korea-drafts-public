"use client";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { whyOpk, type WhyItem } from "@/content/why-opk";

/**
 * 홈 '왜 OPK인가' — 일반 저가형 vs OPK 하드웨어 비교 4가지.
 * 왼쪽에 위 레일과 같은 질감의 세로 레일이 있고, 스크롤하면 롤러가 레일을 따라 굴러 내려옴.
 * 롤러가 지나간 줄은: 회색 '기존' 문장에 취소선 → 'OPK' 문장을 가리고 있던 작은 미닫이문이
 * 옆으로 밀려 열리며(소프트클로징처럼 끝에서 천천히) OPK 문장과 큰 숫자가 드러남.
 * 문구 · 사양 칩 · 숫자는 content/why-opk.ts 에서 가져옴.
 */
const SOFT_CLOSE = [0.12, 0.9, 0.2, 1] as const;
const TOSS = [0.37, 0.31, 0, 1] as const;
const R = 11; // 롤러 반지름(px) — 이동 거리만큼 굴러감

function Row({ i, t, on, rowRef }: { i: number; t: WhyItem; on: boolean; rowRef: (el: HTMLLIElement | null) => void }) {
  const s = t.stat.value ? t.stat : null;
  const specs = t.specs.filter((x): x is string => !!x);

  return (
    <li ref={rowRef} className="grid items-center gap-y-5 border-t border-line py-10 md:grid-cols-12 md:gap-x-8 md:py-12">
      {/* 이름 */}
      <div className="md:col-span-3">
        <p className={`text-[14px] font-semibold tabular-nums transition-colors duration-500 ${on ? "text-[#00523c]" : "text-[#b0b8c1]"}`}>{String(i + 1).padStart(2, "0")}</p>
        <Link href={t.href} className="group mt-2 inline-flex items-center gap-1.5 text-[22px] font-bold tracking-[-0.03em] text-ink md:text-[24px]">
          {t.name}
          <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#b0b8c1] transition-transform group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </Link>
        <p className="mt-1.5 text-[15px] text-[#8b95a1]">{t.ask}</p>
      </div>

      {/* 기존 → 미닫이문 뒤의 OPK */}
      <div className="md:col-span-6">
        <p className="flex items-baseline gap-3 text-[16px] text-[#8b95a1] md:text-[17px]">
          <span className="shrink-0 rounded-full bg-paper-2 px-2.5 py-0.5 text-[13px] font-semibold text-[#8b95a1]">일반 저가형</span>
          <span className="relative">
            {t.before}
            <motion.span aria-hidden="true" className="absolute left-0 right-0 top-[55%] h-[1.5px] origin-left bg-[#8b95a1]"
              initial={false} animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: 0.5, ease: TOSS }} />
          </span>
        </p>

        <div className="relative mt-3">
          {/* 문이 매달린 얇은 트랙 */}
          <div className="absolute -top-[5px] left-0 right-0 h-[3px] rounded-full bg-gradient-to-b from-[#eef0f2] to-[#c9ced4]" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[12px]">
            <motion.p className="flex items-baseline gap-3 px-1 py-2 text-[19px] font-semibold tracking-[-0.02em] text-ink md:text-[21px]"
              initial={false} animate={{ opacity: on ? 1 : 0.15, filter: on ? "blur(0px)" : "blur(6px)" }} transition={{ duration: 0.8, delay: on ? 0.25 : 0, ease: TOSS }}>
              <span className="shrink-0 rounded-full bg-[#00523c] px-2.5 py-0.5 text-[13px] font-semibold text-white">OPK</span>
              <span>{t.after}</span>
            </motion.p>
            {/* 미닫이문 — 롤러가 지나가면 오른쪽으로 밀려 열림 */}
            <motion.div aria-hidden="true" className="absolute inset-0 flex items-center rounded-[12px] border border-[#e1e5ea] bg-[linear-gradient(100deg,#ffffff_0%,#f3f5f7_55%,#e9ecef_100%)] shadow-[0_8px_20px_-14px_rgba(0,23,51,.35)]"
              initial={false} animate={{ x: on ? "103%" : "0%" }} transition={on ? { duration: 1.4, ease: SOFT_CLOSE } : { duration: 0.5, ease: TOSS }}>
              <span className="ml-3 h-[55%] w-[3px] rounded-full bg-[#b0b8c1]" />
              <span className="ml-3 text-[14px] font-medium text-[#b0b8c1]">스크롤하면 열려요</span>
              {/* 문 위쪽 작은 롤러 두 개 */}
              <span className="absolute -top-[6px] left-6 h-[8px] w-[8px] rounded-full border-2 border-[#4e5968] bg-white" />
              <span className="absolute -top-[6px] right-6 h-[8px] w-[8px] rounded-full border-2 border-[#4e5968] bg-white" />
            </motion.div>
          </div>
        </div>

        {/* 하드웨어 사양 칩 — 문이 열린 뒤 드러남 */}
        <motion.ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${t.name} OPK 사양`}
          initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 6 }} transition={{ duration: 0.7, delay: on ? 0.45 : 0, ease: TOSS }}>
          {specs.map((x) => (
            <li key={x} className="rounded-[8px] bg-[#00523c]/[0.06] px-2.5 py-1 text-[13px] font-medium text-[#00523c] md:text-[14px]">{x}</li>
          ))}
        </motion.ul>
      </div>

      {/* 큰 숫자 */}
      {s && (
        <motion.div className="md:col-span-3 md:text-right"
          initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 16 }} transition={{ duration: 0.9, delay: on ? 0.55 : 0, ease: TOSS }}>
          <p className="text-[40px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[52px]">
            {s.value}{s.unit && <span className="ml-1 text-[22px] font-semibold text-[#4e5968] md:text-[26px]">{s.unit}</span>}
          </p>
          <p className="mt-2 text-[15px] text-[#8b95a1]">{s.label}</p>
        </motion.div>
      )}
    </li>
  );
}

export default function TechCompare() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const [H, setH] = useState(0);
  const [stops, setStops] = useState<number[]>([]);   // 각 줄 가운데 높이(px)
  const [opened, setOpened] = useState(reduce ? whyOpk.length : 0);

  // 롤러: 목록이 화면 가운데쯤을 지나는 동안 위→아래로
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 62%", "end 62%"] });
  const y = useTransform(scrollYProgress, (p) => p * H);
  const spin = useTransform(y, (v) => `rotate(${(v / R) * (180 / Math.PI)}deg)`);

  useLayoutEffect(() => {
    const measure = () => {
      const b = box.current; if (!b) return;
      setH(b.offsetHeight);
      setStops(rows.current.map((r) => (r ? r.offsetTop + r.offsetHeight * 0.45 : 0)));
    };
    measure();
    const ro = new ResizeObserver(measure); if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  useMotionValueEvent(y, "change", (v) => {
    if (reduce) return;
    const n = stops.filter((s) => v >= s).length;
    setOpened((o) => (o === n ? o : n));
  });

  return (
    <div className="mx-auto mt-20 max-w-[1080px] md:mt-28">
      <div ref={box} className="relative pl-12 md:pl-20">
        {/* 세로 레일 (위 레일과 같은 알루미늄 질감) */}
        <div aria-hidden="true" className="absolute bottom-0 left-[14px] top-0 w-[8px] rounded-full bg-gradient-to-r from-[#eef0f2] via-[#d5d9de] to-[#b9bfc6] shadow-[1px_0_0_rgba(255,255,255,.9)_inset,2px_0_6px_-2px_rgba(0,23,51,.18)] md:left-[26px]">
          <div className="absolute inset-y-3 left-[3px] w-px bg-[#9aa1a9]/60" />
        </div>
        {/* 롤러 */}
        <motion.div aria-hidden="true" style={{ y }} className="absolute left-[18px] top-0 z-10 -translate-x-1/2 -translate-y-1/2 md:left-[30px]">
          <motion.div style={{ transform: spin }} className="relative h-[22px] w-[22px] rounded-full border-[3px] border-[#4e5968] bg-white shadow-[0_4px_10px_-4px_rgba(0,23,51,.4)]">
            <span className="absolute left-1/2 top-[1px] h-[6px] w-[2px] -translate-x-1/2 rounded-full bg-[#4e5968]" />
            <span className="absolute left-1/2 top-1/2 h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00523c]" />
          </motion.div>
        </motion.div>

        <ol className="border-b border-line">
          {whyOpk.map((t, i) => (
            <Row key={t.key} i={i} t={t} on={reduce ? true : i < opened} rowRef={(el) => { rows.current[i] = el; }} />
          ))}
        </ol>
      </div>
      <div className="mt-10 flex justify-center">
        <Link href="/technology" className="flex h-12 items-center gap-2 rounded-[14px] bg-[#191f28]/[0.06] px-6 text-[16px] font-semibold text-ink transition-colors hover:bg-[#191f28]/[0.1]">
          차이 자세히 보기
          <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        </Link>
      </div>
    </div>
  );
}
