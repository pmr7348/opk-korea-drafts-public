"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Door3D from "./Door3D";
import HeadingReveal from "./HeadingReveal";
import { getDoor } from "@/content/doors";

/**
 * 홈 '도어 8종' — 가로로 흐르는 카드 8장 (toss.im 광고 섹션 구성 참고).
 * 데스크톱: 화면에 고정된 채 세로 스크롤만큼 카드 줄이 왼쪽으로 이동. 모바일: 손가락으로 가로 스크롤.
 * 데스크톱은 섹션이 화면 한 장에 고정되므로, 노트북처럼 낮은 화면에서는 카드 폭 · 제목 크기를 화면 높이에 맞춰 줄인다.
 * 카드: 흰 테두리 카드 안에 부드러운 그라데이션 + 3D 도어(마우스를 올리면 더 열림), 아래에 '이럴 때라면 / 도어 이름'.
 */
const DOORS: { slug: string; need: string }[] = [
  { slug: "perfect-sliding", need: "넓은 공간을 나누고 싶다면" },
  { slug: "two-panel-sliding", need: "벽이 좁다면" },
  { slug: "bi-parting-sliding", need: "가운데서 시원하게 열고 싶다면" },
  { slug: "hidden-hanger", need: "레일을 숨기고 싶다면" },
  { slug: "pocket", need: "문을 열어 둘 자리가 없다면" },
  { slug: "folding", need: "개구부 전체를 열고 싶다면" },
  { slug: "pivot", need: "공간에 포인트를 주고 싶다면" },
  { slug: "swing", need: "익숙한 방문이 필요하다면" },
];
const BG = [
  "radial-gradient(120% 90% at 0% 0%, #e2f2ea 0%, transparent 55%), radial-gradient(110% 90% at 100% 100%, #d5e4ee 0%, transparent 60%), linear-gradient(160deg, #f3f7f6, #e9eff2)",
  "radial-gradient(110% 90% at 100% 0%, #d9ece4 0%, transparent 55%), radial-gradient(120% 90% at 0% 100%, #e6e9f2 0%, transparent 60%), linear-gradient(200deg, #f5f7f8, #eaf0ee)",
  "radial-gradient(120% 90% at 0% 100%, #d3e9df 0%, transparent 55%), radial-gradient(110% 90% at 100% 0%, #e3e8ee 0%, transparent 60%), linear-gradient(170deg, #f4f6f7, #e7eeec)",
];
const EASE = [0.22, 1, 0.36, 1] as const;

function Card({ slug, need, i }: { slug: string; need: string; i: number }) {
  const p = getDoor(slug)!;
  const ref = useRef<HTMLAnchorElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(reduce ? 0.6 : 0.04);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (reduce || !inView) return;
    const c = animate(open, hover ? 0.85 : 0.5, { duration: hover ? 0.9 : 1.6, delay: hover ? 0 : 0.3 + (i % 4) * 0.12, ease: EASE, onUpdate: setOpen });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, hover, reduce]);

  return (
    <Link ref={ref} href={`/doors/${slug}`} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className="group block w-[78vw] max-w-[340px] shrink-0 snap-start rounded-[32px] bg-white p-2.5 shadow-[0_1px_0_rgba(0,0,0,.02)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 md:w-[340px] lg:w-[clamp(240px,calc(90vh-410px),360px)] lg:max-w-none">
      <div className="relative aspect-[311/350] overflow-hidden rounded-[24px]" style={{ background: BG[i % 3] }}>
        <div className="absolute inset-x-0 top-[8%] h-[84%]"><Door3D slug={p.model3d} open={open} /></div>
        <span className="absolute left-4 top-4 rounded-full bg-white/70 px-3 py-1 text-[13px] font-semibold tabular-nums text-[#4e5968] backdrop-blur-md">{String(i + 1).padStart(2, "0")}</span>
      </div>
      <div className="px-4 pb-5 pt-5">
        <p className="text-[15px] text-[#6b7684]">{need}</p>
        <p className="mt-1.5 flex items-center justify-between text-[20px] font-bold tracking-[-0.03em] text-ink">
          {p.name}
          <svg viewBox="0 0 20 20" className="h-5 w-5 text-[#b0b8c1] transition-all duration-500 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </p>
      </div>
    </Link>
  );
}

export default function DoorCarousel() {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [wide, setWide] = useState(false);
  const { scrollYProgress } = useScroll({ target: sec, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist], { clamp: true });

  useLayoutEffect(() => {
    const measure = () => {
      const w = window.matchMedia("(min-width: 1024px)").matches;
      setWide(w);
      const t = track.current; if (!t) return;
      setDist(w ? Math.max(0, t.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure); if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  return (
    <section ref={sec} id="applications" className="relative scroll-mt-0 bg-paper-2" style={wide ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className={wide ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-[72px]" : "py-24 md:py-32"}>
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex rounded-full bg-white px-3 py-1 text-[14px] font-semibold text-mountain shadow-[0_1px_2px_rgba(0,0,0,.04)]">Perfect System · 도어 8종</span>
            <HeadingReveal className="mt-5 text-[30px] font-bold leading-[1.3] tracking-[-0.035em] text-ink md:text-[42px] lg:[@media(max-height:799px)]:text-[36px]" lines={["어떻게 열리는 문이", "필요하세요?"]} />
          </div>
          <div className="md:max-w-[360px] md:pb-2">
            <p className="text-[17px] leading-[1.7] text-graphite md:text-[18px]">상황에 맞는 도어를 골라 보세요. 들어가는 하드웨어를 바로 확인할 수 있습니다.</p>
            <Link href="/doors" className="mt-4 inline-flex items-center gap-1.5 text-[16px] font-semibold text-ink hover:text-mountain">
              도어 시스템 전체
              <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </Link>
          </div>
        </div>

        <div className={wide ? "mt-12 [@media(max-height:799px)]:mt-8" : "mt-10 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"}>
          <motion.div ref={track} style={wide ? { x } : undefined}
            className="flex w-max gap-4 px-5 md:px-10 lg:gap-5 lg:pl-[max(64px,calc((100vw-1320px)/2+64px))] lg:pr-[max(64px,calc((100vw-1320px)/2+64px))]">
            {DOORS.map((d, i) => (
              <motion.div key={d.slug} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px -5% -10% 0px" }}
                transition={{ duration: 0.9, delay: (i % 4) * 0.08, ease: EASE }}>
                <Card slug={d.slug} need={d.need} i={i} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
