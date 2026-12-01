"use client";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { sections } from "@/content/site";
import HeadingReveal from "../HeadingReveal";
import { keepTogether } from "../ui";

/**
 * 서브페이지 공통 히어로 — 메인 히어로처럼: 큰 제목(토스식 등장) + 둥근 카드 미디어가 스크롤하면 화면 폭으로 펼쳐짐.
 * section 을 주면 아래에 토스식 알약 탭(하위 메뉴)이 상단에 붙음.
 */
type Media = { type: "video" | "image"; src: string; poster?: string };
const EASE = [0.37, 0.31, 0, 1] as const;

export default function SubHero({ section, current, eyebrow, title, lead, media, visual, actions, children }: {
  section?: string; current?: string; eyebrow: string; title: string[]; lead?: string;
  media?: Media; visual?: ReactNode; actions?: ReactNode; children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1, delay: d, ease: EASE },
  });

  return (
    <>
      <section className="pt-[72px]">
        <div className="container-x pb-14 pt-16 md:pb-20 md:pt-24">
          <motion.p className="eyebrow mb-6 text-mountain" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>{eyebrow}</motion.p>
          <HeadingReveal as="h1" className="text-[40px] font-semibold leading-[1.12] tracking-[-0.045em] md:text-[64px]" lines={title} />
          {lead && <motion.p className="mt-8 max-w-xl text-[18px] leading-[1.75] text-graphite md:text-[20px]" {...fade(0.35)}>{keepTogether(lead)}</motion.p>}
          {actions && <motion.div className="mt-10 flex flex-wrap gap-3" {...fade(0.5)}>{actions}</motion.div>}
          {children && <motion.div {...fade(0.6)}>{children}</motion.div>}
        </div>
        {(media || visual) && <HeroCard media={media} visual={visual} />}
      </section>
      {section && <SubNav section={section} current={current ?? ""} />}
    </>
  );
}

// 둥근 카드 → 화면 폭으로 펼쳐지는 미디어 (ref 가 항상 붙도록 미디어가 있을 때만 렌더링)
function HeroCard({ media, visual }: { media?: Media; visual?: ReactNode }) {
  const reduce = useReducedMotion();
  const card = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: card, offset: ["start end", "start 0.15"] });
  const p = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);
  const side = useTransform(p, [0, 1], [5, 0]);
  const radius = useTransform(p, [0, 1], [32, 0]);
  const clip = useMotionTemplate`inset(0 ${side}% round ${radius}px)`;
  const scale = useTransform(p, [0, 1], [1.08, 1]);
  return (
    <motion.div ref={card} className={`relative aspect-[4/3] w-full overflow-hidden md:aspect-[21/9] ${media ? "bg-ink" : ""}`} style={{ clipPath: clip, WebkitClipPath: clip }}>
      <motion.div className="absolute inset-0" style={{ scale }}>
        {media?.type === "video" && <video className="h-full w-full object-cover" src={media.src} poster={media.poster} autoPlay muted loop playsInline />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {media?.type === "image" && <img className="h-full w-full object-cover" src={media.src} alt="" />}
        {!media && visual}
      </motion.div>
    </motion.div>
  );
}

// 토스식 알약 탭
export function SubNav({ section, current }: { section: string; current: string }) {
  const sec = sections.find((s) => s.id === section);
  if (!sec) return null;
  return (
    <div className="sticky top-[72px] z-30 bg-white/85 backdrop-blur-xl">
      <nav className="container-x flex gap-1.5 overflow-x-auto py-3 [scrollbar-width:none]" aria-label={`${sec.title} 하위 메뉴`}>
        {sec.pages.filter((p) => !p.level && !p.soon).map((p) => {
          const on = current === p.path || (p.path !== sec.href && current.startsWith(p.path + "/"));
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
