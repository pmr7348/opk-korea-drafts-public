"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { sections } from "@/content/site";
import HeadingReveal from "../HeadingReveal";

/**
 * 회사 서브페이지 히어로 — 메인 히어로처럼: 큰 제목(토스식 등장) + 둥근 카드 미디어가 스크롤하면 화면 폭으로 펼쳐짐.
 * 아래에 토스식 알약 탭(서브 메뉴)이 상단에 붙음.
 */
type Media = { type: "video" | "image"; src: string; poster?: string };
const EASE = [0.37, 0.31, 0, 1] as const;

export default function CompanyHero({ current, eyebrow, title, lead, media }: {
  current: string; eyebrow: string; title: string[]; lead?: string; media?: Media;
}) {
  const reduce = useReducedMotion();
  const card = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: card, offset: ["start end", "start 0.15"] });
  const p = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);
  const side = useTransform(p, [0, 1], [5, 0]);
  const radius = useTransform(p, [0, 1], [32, 0]);
  const clip = useMotionTemplate`inset(0 ${side}% round ${radius}px)`;
  const scale = useTransform(p, [0, 1], [1.08, 1]);

  return (
    <>
      <section className="pt-[72px]">
        <div className="container-x pb-14 pt-16 md:pb-20 md:pt-24">
          <motion.p className="eyebrow mb-6 text-mountain" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>{eyebrow}</motion.p>
          <HeadingReveal as="h1" className="text-[40px] font-semibold leading-[1.12] tracking-[-0.045em] md:text-[64px]" lines={title} />
          {lead && (
            <motion.p className="mt-8 max-w-xl text-[18px] leading-[1.75] text-graphite md:text-[20px]"
              initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: 0.35, ease: EASE }}>{lead}</motion.p>
          )}
        </div>
        {media && (
          <motion.div ref={card} className="relative aspect-[4/3] w-full overflow-hidden bg-ink md:aspect-[21/9]" style={{ clipPath: clip, WebkitClipPath: clip }}>
            <motion.div className="absolute inset-0" style={{ scale }}>
              {media.type === "video"
                ? <video className="h-full w-full object-cover" src={media.src} poster={media.poster} autoPlay muted loop playsInline />
                // eslint-disable-next-line @next/next/no-img-element
                : <img className="h-full w-full object-cover" src={media.src} alt="" />}
            </motion.div>
          </motion.div>
        )}
      </section>
      <SubNav current={current} />
    </>
  );
}

// 토스식 알약 탭
export function SubNav({ current }: { current: string }) {
  const sec = sections.find((s) => s.id === "5")!;
  return (
    <div className="sticky top-[72px] z-30 bg-white/85 backdrop-blur-xl">
      <nav className="container-x flex gap-1.5 overflow-x-auto py-3 [scrollbar-width:none]" aria-label="회사 하위 메뉴">
        {sec.pages.filter((p) => !p.level && !p.soon).map((p) => {
          const on = current === p.path || current.startsWith(p.path + "/");
          return (
            <Link key={p.id} href={p.path} aria-current={on ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${on ? "bg-[#191f28] text-white" : "text-[#6b7684] hover:bg-[#f2f4f6] hover:text-[#191f28]"}`}>
              {p.title}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
