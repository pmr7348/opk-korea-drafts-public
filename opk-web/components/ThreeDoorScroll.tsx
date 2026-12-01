"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll, useReducedMotion } from "framer-motion";
import DoorArt from "./DoorArt";
import { Button } from "./ui";

// checking: 출처 확인 전 수치 · 주장. 화면 표시만 끄고 데이터는 남김(unverified).
const steps: { k: string; title: string; body: string; unverified?: string; num: string; unit: string; label: string; checking?: boolean }[] = [
  { k: "01", title: "닫혀 있을 때", body: "바닥에는 레일이 없습니다. 작은 핀 가이드 하나만 문짝을 잡아 줍니다.", num: "4~10", unit: "mm", label: "바닥 틈" },
  { k: "02", title: "밀기 시작하면", body: "벨트 연동으로 세 장이 함께 움직입니다.", unverified: "소프트 스타트로 처음 미는 힘이 약 절반입니다.", num: "60", unit: "kg", label: "문짝 하중", checking: true },
  { k: "03", title: "끝까지 열리면", body: "세 장이 한쪽으로 겹쳐 섭니다.", unverified: "세 장이 한쪽으로 겹쳐 서고, 끝에서 스스로 천천히 멈춥니다. 닫을 때도 마찬가지입니다.", num: "2-way", unit: "", label: "양방향 소프트클로징", checking: true },
];

/** Scroll-driven sequence: the 3-panel door opens as the user scrolls. */
export default function ThreeDoorScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [p, setP] = useState(reduce ? 0.6 : 0);
  useMotionValueEvent(scrollYProgress, "change", (v) => !reduce && setP(v));
  const open = Math.min(1, Math.max(0, (p - 0.08) / 0.8));
  const step = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
  const s = steps[step];

  return (
    <section ref={ref} className="relative h-[300vh] bg-paper" aria-label="3연동 중문 작동 원리">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="container-x grid w-full items-center gap-8 pt-[72px] lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <p className="eyebrow text-mountain">Perfect FG 3 Doors</p>
            <h2 className="mt-5 text-[30px] font-semibold leading-[1.15] tracking-[-0.035em] md:text-[48px]">
              세 장이 하나처럼,
              <br />
              <span className="pl-[1.2em] md:pl-[2em]">소리 없이 열립니다</span>
            </h2>
            <div className="mt-10 h-[200px] md:h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div key={s.k} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                  <p className="num text-[15px] text-stone">{s.k} / 03 · {s.title}</p>
                  <p className="mt-4 max-w-md text-[18px] leading-[1.75] text-graphite">{s.body}</p>
                  {!s.checking && <p className="mt-6 flex items-baseline gap-2">
                    <span className="num text-[52px] font-semibold leading-none text-ink md:text-[64px]">{s.num}</span>
                    <span className="num text-[18px] text-graphite">{s.unit}</span>
                    <span className="ml-3 text-[15px] text-stone">{s.label}</span>
                  </p>}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-6 flex gap-2">
              {steps.map((x, i) => (
                <span key={x.k} className="h-[2px] w-12 bg-line">
                  <span className="block h-full bg-mountain transition-[width] duration-300" style={{ width: i < step ? "100%" : i === step ? `${Math.min(100, ((p - i / 3) * 3) * 100)}%` : "0%" }} />
                </span>
              ))}
            </div>
            <div className="mt-10"><Button href="/doors/perfect-sliding" variant="line">퍼펙트 슬라이딩 도어 자세히</Button></div>
          </div>
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:col-start-7">
            <div className="relative w-full max-w-[520px]">
              <DoorArt kind="three" open={open} className="w-full" label="3연동 중문이 열리는 모습" />
              <div className="absolute right-0 top-[7%] text-right">
                <p className="num text-[13px] text-stone">OPEN</p>
                <p className="num text-[22px] font-semibold">{Math.round(open * 100)}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
