"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SHOW_DRAFT } from "@/content/draft";

/**
 * 감속 비교 데모 — 같은 힘으로 밀었을 때 일반 저가형은 끝에서 부딪히고, OPK는 끝에서 천천히 멈춤.
 * (영상 확보 전 시안. 쇼룸 촬영본이 생기면 영상으로 교체 가능)
 */
const W = 62; // 문짝 폭 (%)

function Lane({ label, opk, closed, sub }: { label: string; opk?: boolean; closed: boolean; sub: string }) {
  const reduce = useReducedMotion();
  const x = closed ? 100 - W : 0;
  return (
    <div className={`rounded-[24px] p-5 md:p-6 ${opk ? "bg-[#191f28] text-white" : "bg-paper-2"}`}>
      <div className="flex items-center justify-between">
        <p className="text-[16px] font-semibold">{label}</p>
        <p className={`text-[13px] ${opk ? "text-mint" : "text-[#8b95a1]"}`}>{sub}</p>
      </div>
      <div className="relative mt-5 h-[120px]">
        {/* 레일 */}
        <div className={`absolute inset-x-0 top-0 h-[6px] rounded-full ${opk ? "bg-white/20" : "bg-[#d5d9de]"}`} />
        {/* 문틀 끝 */}
        <div className={`absolute right-0 top-0 h-full w-[6px] rounded-full ${opk ? "bg-white/25" : "bg-[#b9bfc6]"}`} />
        <motion.div className={`absolute top-[10px] h-[104px] rounded-[6px] border-2 ${opk ? "border-white bg-white/[0.08]" : "border-[#191f28] bg-white"}`}
          style={{ width: `${W}%` }}
          initial={false}
          animate={{ left: `${x}%`, ...(opk || !closed || reduce ? {} : { rotate: [0, -1.2, 0.8, -0.4, 0] }) }}
          transition={opk
            ? { left: { duration: 2.2, ease: [0.12, 0.9, 0.2, 1] } } // 빠르게 들어와 끝에서 길게 감속
            : { left: { duration: 0.75, ease: [0.55, 0, 1, 0.6] }, rotate: { delay: 0.72, duration: 0.45 } }}
        />
        {!opk && closed && !reduce && (
          <motion.span key="bang" className="absolute right-[10px] top-[40px] text-[13px] font-bold text-signal" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: [0, 1, 0], scale: [0.6, 1.1, 1] }} transition={{ delay: 0.72, duration: 0.9 }}>쾅!</motion.span>
        )}
      </div>
    </div>
  );
}

export default function SoftCloseDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const [closed, setClosed] = useState(false);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!inView || !auto) return;
    const t = setInterval(() => setClosed((c) => !c), 3200);
    const first = setTimeout(() => setClosed(true), 400);
    return () => { clearInterval(t); clearTimeout(first); };
  }, [inView, auto]);
  return (
    <div ref={ref}>
      <div className="grid gap-3 md:grid-cols-2">
        <Lane label="일반 저가형 하드웨어" sub="끝에서 부딪힘" closed={closed} />
        <Lane label="OPK 감속 도어" opk sub="끝에서 천천히 멈춤" closed={closed} />
      </div>
      <button type="button" onClick={() => { setAuto(false); setClosed((c) => !c); }}
        className="mt-4 inline-flex h-11 items-center gap-2 rounded-[12px] bg-[#191f28]/[0.07] px-5 text-[15px] font-semibold text-[#191f28] transition-colors hover:bg-[#191f28]/[0.12]">
        {closed ? "문 열기" : "같은 힘으로 닫아 보기"}
      </button>
      <p className="mt-3 text-[13px] text-[#8b95a1]">움직임 설명용 그림입니다. 감속 여부는 도어별로 다릅니다.{SHOW_DRAFT && <> <span className="inline-block">쇼룸 촬영 영상으로 교체할 예정입니다.</span></>}</p>
    </div>
  );
}
