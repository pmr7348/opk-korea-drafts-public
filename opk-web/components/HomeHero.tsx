"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * 홈 히어로 — toss.im 처럼 처음엔 여백 + 둥근 모서리 카드로 시작해서
 * 스크롤하면 화면 전체로 꽉 차는 영상. 문구는 하단에 크게 한 줄로 펼쳐 둠.
 */
const PHRASES = ["문을 움직이는 하드웨어,", "한국에서 바로 공급합니다"];
const EASE = [0.22, 1, 0.36, 1] as const;
const TOSS = [0.37, 0.31, 0, 1] as const; // 제목 등장 (toss.im 과 같은 곡선)

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // 프리로더가 있으면 끝날 때까지 문구 등장을 미룸
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (document.documentElement.dataset.intro !== "on") { setReady(true); return; }
    const go = () => setReady(true);
    window.addEventListener("opk:intro-done", go);
    return () => window.removeEventListener("opk:intro-done", go);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // 0 → 0.45 구간에서 카드 → 풀스크린
  const p = useTransform(scrollYProgress, [0, 0.45], [reduce ? 1 : 0, 1], { clamp: true });
  const top = useTransform(p, [0, 1], [84, 0]);   // 헤더(72px) + 여백
  const side = useTransform(p, [0, 1], [20, 0]);
  const bottom = useTransform(p, [0, 1], [20, 0]);
  const radius = useTransform(p, [0, 1], [32, 0]);
  const clip = useMotionTemplate`inset(${top}px ${side}px ${bottom}px ${side}px round ${radius}px)`;
  const scale = useTransform(p, [0, 1], [1.06, 1]);
  const textY = useTransform(p, [0, 1], [-12, 0]);

  return (
    <section ref={ref} className="relative h-[220vh] bg-paper" aria-label="OPK 코리아 소개">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute inset-0 overflow-hidden bg-ink" style={{ clipPath: clip, WebkitClipPath: clip }}>
          <motion.video
            className="absolute inset-0 h-full w-full object-cover"
            style={{ scale }}
            src="/media/hero.mp4"
            poster="/media/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
          />
          {/* 하단 문구가 읽히도록 아래쪽만 살짝 어둡게 */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />

          <motion.div className="absolute inset-x-0 bottom-0 pb-[calc(20px+6vh)] md:pb-[calc(20px+7vh)]" style={{ y: textY }}>
            <div className="container-x">
              <motion.p
                className="mb-5 text-[16px] font-medium tracking-[-0.01em] text-paper md:mb-7 md:text-[20px]"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={ready ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 1, delay: 1.5, ease: EASE }}
              >
                OPK 코리아 · 중문 하드웨어 공급부터 시공 지원까지 함께합니다
              </motion.p>
              <h1 className="flex flex-col items-start text-left text-[30px] font-semibold leading-[1.25] tracking-[-0.035em] text-paper md:text-[clamp(36px,3.4vw,56px)] md:leading-[1.2]">
                {PHRASES.map((t, i) => (
                  <motion.span
                    key={t}
                    className="block whitespace-nowrap"
                    initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(16px)" }}
                    animate={ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
                    transition={{ duration: 1, delay: 0.55 + i * 0.1, ease: TOSS }}
                  >
                    {t}
                  </motion.span>
                ))}
              </h1>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
