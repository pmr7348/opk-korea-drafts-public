"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import Door3D from "./Door3D";
import { products, type DoorKind } from "@/content/products";

/**
 * 홈 '도어 8종' — 여는 방식으로 3묶음.
 * 큰 그라데이션 카드 + 가운데 도어 일러스트(화면에 들어오거나 마우스를 올리면 열림) + 포함 도어 목록.
 */
type Group = {
  key: string;
  label: string;
  kind: DoorKind;
  slugs: string[];
  title: [string, string];
  link: string;
  bg: string;
};

const GROUPS: Group[] = [
  {
    key: "slide", label: "밀어서 여는 문", kind: "three",
    slugs: ["perfect-sliding", "2-doors", "synchro", "hanger-hidden"],
    title: ["옆으로 밀면 조용히 열리고", "감속 기능은 도어별로 다릅니다"],
    link: "슬라이딩 도어 4종 보기",
    bg: "radial-gradient(120% 90% at 0% 0%, #e2f2ea 0%, transparent 55%), radial-gradient(110% 90% at 100% 100%, #d5e4ee 0%, transparent 60%), linear-gradient(160deg, #f3f7f6, #e9eff2)",
  },
  {
    key: "hide", label: "사라지는 문", kind: "pocket",
    slugs: ["pocket", "folding"],
    title: ["벽 속으로 들어가거나 접혀 모여", "열어 둘 자리를 거의 차지하지 않습니다"],
    link: "포켓 도어 · 폴딩 도어 보기",
    bg: "radial-gradient(110% 90% at 100% 0%, #d9ece4 0%, transparent 55%), radial-gradient(120% 90% at 0% 100%, #e6e9f2 0%, transparent 60%), linear-gradient(200deg, #f5f7f8, #eaf0ee)",
  },
  {
    key: "turn", label: "돌아서 여는 문", kind: "pivot",
    slugs: ["pivot", "swing"],
    title: ["큰 문도 가볍게 돌아 열리고", "문틀은 깔끔하게 남깁니다"],
    link: "피벗 · 여닫이 보기",
    bg: "radial-gradient(120% 90% at 0% 100%, #d3e9df 0%, transparent 55%), radial-gradient(110% 90% at 100% 0%, #e3e8ee 0%, transparent 60%), linear-gradient(170deg, #f4f6f7, #e7eeec)",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function GroupCard({ g, i }: { g: Group; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(reduce ? 0.6 : 0.04);
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState<string | null>(null); // 목록에서 마우스를 올린 도어
  const items = g.slugs.map((s) => products.find((p) => p.slug === s)).filter(Boolean) as typeof products;

  useEffect(() => {
    if (reduce || !inView) return;
    const to = hover ? 0.85 : 0.55;
    const c = animate(open, to, { duration: hover ? 0.9 : 1.6, delay: hover ? 0 : 0.5 + i * 0.15, ease: EASE, onUpdate: setOpen });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, hover, reduce]);

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1, delay: i * 0.15, ease: EASE }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(null); }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]" style={{ background: g.bg }}>
        {/* 3D 도어 — 배경 바로 위(맨 뒤)에 두고, 모든 카드에서 같은 크기 */}
        <div className="absolute inset-x-0 top-[13%] z-0 h-[52%]">
          <Door3D slug={active ?? items[0].slug} open={open} />
        </div>

        {/* 라벨 + 화살표 */}
        <div className="absolute inset-x-6 top-6 z-10 flex items-center justify-between md:inset-x-7 md:top-7">
          <span className="rounded-full bg-white/70 px-4 py-2 text-[15px] font-semibold text-ink backdrop-blur-md">{g.label} <span className="num text-mountain">{items.length}</span></span>
          <Link href={`/systems/${items[0].slug}`} aria-label={g.link} className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-ink backdrop-blur-md transition-colors hover:bg-white">
            <svg viewBox="0 0 20 20" className="h-5 w-5 transition-transform duration-500 ease-[var(--ease-door)] group-hover:translate-x-0.5" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
          </Link>
        </div>

        {/* 포함 도어 목록 (반투명 유리 카드) */}
        <div className="absolute inset-x-5 bottom-5 z-10 rounded-[22px] bg-white/40 p-2 shadow-[0_10px_40px_-12px_rgba(14,15,16,.12)] backdrop-blur-xl md:inset-x-6 md:bottom-6">
          {items.map((p, k) => (
            <motion.div
              key={p.slug}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.7 + i * 0.15 + k * 0.08, ease: EASE }}
            >
              <Link href={`/systems/${p.slug}`} onMouseEnter={() => setActive(p.slug)} onFocus={() => setActive(p.slug)} className="flex items-center justify-between rounded-[14px] px-4 py-3 text-[16px] font-medium text-ink transition-colors hover:bg-white/80 md:text-[17px]">
                {p.name}
                <svg viewBox="0 0 20 20" className="h-4 w-4 text-stone" aria-hidden><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 카드 아래 문구 */}
      <div className="px-1 pt-7">
        <p className="text-[22px] font-semibold leading-[1.45] tracking-[-0.03em] text-ink md:text-[24px]">{g.title[0]}<br />{g.title[1]}</p>
        <Link href={`/systems/${items[0].slug}`} className="mt-3 inline-block text-[16px] text-stone transition-colors hover:text-mountain">{g.link}</Link>
      </div>
    </motion.div>
  );
}

export default function DoorGroups() {
  return (
    <div className="grid gap-12 md:grid-cols-3 md:gap-5 lg:gap-6">
      {GROUPS.map((g, i) => <GroupCard key={g.key} g={g} i={i} />)}
    </div>
  );
}
