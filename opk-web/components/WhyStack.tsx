"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { whyOpk, type WhyItem } from "@/content/why-opk";

/**
 * 홈 '왜 OPK인가' — 두산로보틱스 Solutions처럼 한 장에 한 가지 차이만 크게.
 * 넓고 높은 화면(stack: 768px 이상 · 높이 760px 이상): 카드는 내용 높이만큼만(화면보다 낮게) 위에 붙고(sticky),
 * 다음 카드가 아래에서 올라와 덮음 — 앞 카드의 윗부분(태그 · 큰 숫자)이 반쯤 남아 보이다 차례로 가려짐.
 * 배경은 흰색 → 연회색 → OPK 그린 → 잉크 순으로 짙어짐. 모바일 · 낮은 화면은 sticky 없이 차례로 쌓임(잘림 방지).
 * 문구 · 사양 칩 · 숫자 · 사진은 content/why-opk.ts 에서 가져옴. (이전 목록형 비교는 TechCompare)
 */
const TOSS = [0.37, 0.31, 0, 1] as const;

const THEMES = [
  { bg: "bg-paper", text: "text-ink", sub: "text-[#6b7684]", pill: "bg-[#f2f4f6] text-[#4e5968]", chip: "bg-[#00523c]/[0.06] text-[#00523c]", opk: "bg-[#00523c] text-white" },
  { bg: "bg-[#f2f4f6]", text: "text-ink", sub: "text-[#6b7684]", pill: "bg-white text-[#4e5968]", chip: "bg-[#00523c]/[0.07] text-[#00523c]", opk: "bg-[#00523c] text-white" },
  { bg: "bg-[#00523c]", text: "text-white", sub: "text-white/60", pill: "bg-white/[0.14] text-white", chip: "bg-white/[0.1] text-white/90", opk: "bg-white text-[#00523c]" },
  { bg: "bg-[#0e0f10]", text: "text-white", sub: "text-white/55", pill: "bg-white/[0.12] text-white", chip: "bg-white/[0.08] text-white/85", opk: "bg-[#8dd4bd] text-[#0e0f10]" },
];

function Card({ i, t }: { i: number; t: WhyItem }) {
  const th = THEMES[i % THEMES.length];
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-25% 0px" });
  const on = reduce || inView;

  const s = t.stat.value ? t.stat : null;
  const specs = t.specs.filter((x): x is string => !!x);

  return (
    <section ref={ref} aria-labelledby={`why-${t.key}`}
      className={`relative overflow-hidden ${th.bg} ${th.text} ${i > 0 ? "rounded-t-[28px] md:rounded-t-[40px]" : ""} stack:sticky stack:top-0`}>
      <div className="container-x grid grid-cols-1 items-center gap-10 py-20 md:grid-cols-12 md:gap-8 md:py-24">
        {/* 왼쪽: 태그 · 큰 숫자 · 비교 */}
        <div className="min-w-0 md:col-span-6 lg:col-span-5">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold md:text-[14px] ${th.pill}`}>
            <span className="tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span>{t.name}
          </span>

          <motion.p className="mt-6 font-semibold leading-[0.9] tracking-[-0.055em] tabular-nums"
            initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 40 }} transition={{ duration: 1, ease: TOSS }}>
            {s ? (
              <>
                <span className="text-[96px] md:text-[clamp(88px,min(10vw,15svh),120px)]">{s.value}</span>
                {s.unit && <span className="ml-1 text-[40px] tracking-[-0.03em] md:text-[clamp(34px,min(3.6vw,5.5svh),44px)]">{s.unit}</span>}
              </>
            ) : <span className="text-[64px] md:text-[clamp(80px,7vw,112px)]">{t.name}</span>}
          </motion.p>
          {s && <p className={`mt-3 text-[15px] md:text-[16px] ${th.sub}`}>{s.label}</p>}

          <h3 id={`why-${t.key}`} className="mt-10 text-[18px] font-bold stack:mt-[min(2.5rem,4svh)] leading-[1.45] tracking-[-0.025em] md:text-[20px]">
            <span className={`mr-2 inline-block translate-y-[-3px] rounded-full px-2.5 py-0.5 align-middle text-[12px] font-bold tracking-normal ${th.opk}`}>OPK</span>
            {t.after}
          </h3>
          <p className={`mt-3 flex items-baseline gap-2.5 text-[15px] md:text-[16px] ${th.sub}`}>
            <span className="shrink-0 text-[13px] font-semibold">일반 저가형</span>
            {/* 취소선: 줄마다 따로 그어짐(두 줄로 넘어가도) */}
            <span>
              <span className={`bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat [background-position:0_58%] [box-decoration-break:clone] transition-[background-size] duration-700 ease-[cubic-bezier(.37,.31,0,1)] ${on ? "[background-size:100%_1.5px] delay-500" : "[background-size:0%_1.5px]"}`}>{t.before}</span>
            </span>
          </p>

          <ul className="mt-7 flex flex-wrap gap-1.5 stack:mt-[min(1.75rem,3svh)]" aria-label={`${t.name} OPK 사양`}>
            {specs.map((x) => <li key={x} className={`rounded-[8px] px-2.5 py-1 text-[13px] font-medium md:text-[14px] ${th.chip}`}>{x}</li>)}
          </ul>

          <Link href={t.href} className="group mt-9 stack:mt-[min(2.25rem,4svh)] inline-flex items-center gap-1.5 text-[16px] font-semibold">
            {t.ask}
            <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
          </Link>
        </div>

        {/* 오른쪽: 사진 */}
        <motion.div className="relative aspect-[4/3] overflow-hidden rounded-[20px] md:col-span-6 md:col-start-7 md:aspect-auto md:h-[min(46svh,440px)] md:rounded-[24px] lg:col-span-6 lg:col-start-7"
          initial={false} animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.96 }} transition={{ duration: 1.1, delay: on ? 0.15 : 0, ease: TOSS }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.image.src} alt={t.image.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}

export default function WhyStack() {
  return (
    <div className="mt-20 md:mt-28">
      {whyOpk.map((t, i) => <Card key={t.key} i={i} t={t} />)}
    </div>
  );
}
