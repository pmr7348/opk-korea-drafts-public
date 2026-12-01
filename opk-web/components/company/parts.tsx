"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import HeadingReveal from "../HeadingReveal";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- 섹션 제목 (메인과 같은 토스식 등장) ---------- */
export function Head({ eyebrow, title, lead, center, dark }: { eyebrow?: string; title: string[]; lead?: string; center?: boolean; dark?: boolean }) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? "text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow mb-5 ${dark ? "text-mint" : "text-mountain"}`}>{eyebrow}</p>}
      <HeadingReveal className={`text-[32px] font-semibold leading-[1.22] tracking-[-0.035em] md:text-[48px] ${dark ? "text-white" : "text-ink"}`} lines={title} />
      {lead && <p className={`mt-6 text-[17px] leading-[1.75] md:text-[18px] ${center ? "mx-auto" : ""} max-w-xl ${dark ? "text-white/60" : "text-graphite"}`}>{lead}</p>}
    </div>
  );
}

/* ---------- 숫자가 0부터 올라가는 통계 ---------- */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const m = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  const target = m ? Number(m[2].replace(/,/g, "")) : 0;
  const [n, setN] = useState(reduce || !m ? target : 0);
  useEffect(() => {
    if (!inView || reduce || !m) return;
    const c = animate(0, target, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);
  if (!m) return <span ref={ref}>{value}</span>;
  return <span ref={ref} className="tabular-nums">{m[1]}{target >= 1000 && !/^\d{4}$/.test(m[2]) ? n.toLocaleString("en-US") : n}{m[3]}</span>;
}
export function Stats({ items, dark }: { items: [string, string, string?][]; dark?: boolean }) {
  return (
    <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
      {items.map(([v, l, u]) => (
        <div key={l} className={`border-l pl-5 md:pl-6 ${dark ? "border-white/15" : "border-line"}`}>
          <dt className={`text-[15px] ${dark ? "text-white/55" : "text-graphite"}`}>{l}</dt>
          <dd className={`num mt-3 flex items-baseline gap-1 text-[34px] font-semibold leading-none tracking-[-0.03em] md:text-[48px] ${dark ? "text-white" : "text-ink"}`}>
            <CountUp value={v} />{u && <span className={`text-[16px] font-medium ${dark ? "text-white/55" : "text-graphite"}`}>{u}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- 메인 도어 카드와 같은 그라데이션 링크 카드 ---------- */
const GRADS = [
  "radial-gradient(120% 90% at 0% 0%, #e2f2ea 0%, transparent 55%), radial-gradient(110% 90% at 100% 100%, #d5e4ee 0%, transparent 60%), linear-gradient(160deg, #f3f7f6, #e9eff2)",
  "radial-gradient(110% 90% at 100% 0%, #d9ece4 0%, transparent 55%), radial-gradient(120% 90% at 0% 100%, #e6e9f2 0%, transparent 60%), linear-gradient(200deg, #f5f7f8, #eaf0ee)",
  "radial-gradient(120% 90% at 0% 100%, #d3e9df 0%, transparent 55%), radial-gradient(110% 90% at 100% 0%, #e3e8ee 0%, transparent 60%), linear-gradient(170deg, #f4f6f7, #e7eeec)",
];
export function LinkCards({ items }: { items: { href: string; label: string; title: [string, string]; visual?: ReactNode }[] }) {
  return (
    <div className="grid gap-12 md:grid-cols-3 md:gap-5 lg:gap-6">
      {items.map((c, i) => (
        <motion.div key={c.href} className="group flex flex-col" initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 1, delay: i * 0.12, ease: EASE }}>
          <Link href={c.href} className="relative flex aspect-[4/3] overflow-hidden rounded-[28px]" style={{ background: GRADS[i % 3] }}>
            <span className="absolute left-6 top-6 rounded-full bg-white/70 px-4 py-2 text-[15px] font-semibold text-ink backdrop-blur-md">{c.label}</span>
            <span className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-ink backdrop-blur-md transition-colors group-hover:bg-white">
              <svg viewBox="0 0 20 20" className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-0.5" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </span>
            <div className="absolute inset-0 flex items-end justify-center pb-6 transition-transform duration-[1.2s] ease-[var(--ease-door)] group-hover:scale-[1.04]">{c.visual}</div>
          </Link>
          <p className="px-1 pt-6 text-[21px] font-semibold leading-[1.45] tracking-[-0.03em] text-ink md:text-[23px]">{c.title[0]}<br />{c.title[1]}</p>
        </motion.div>
      ))}
    </div>
  );
}
// 링크 카드용 큰 숫자 비주얼
export const BigWord = ({ children }: { children: ReactNode }) => <span className="select-none text-[72px] font-bold leading-none tracking-[-0.05em] text-[#191f28]/[0.08] md:text-[96px]">{children}</span>;

/* ---------- 토스식 어두운 패널 카드 ---------- */
export function DarkCards({ items, cols = 4 }: { items: { no?: string; title: string; desc: string; tag?: string }[]; cols?: 2 | 3 | 4 }) {
  const g = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <div className={`grid gap-4 ${g}`}>
      {items.map((c, i) => (
        <motion.div key={c.title} className="relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[24px] p-6 text-white md:p-7"
          style={{ background: "radial-gradient(90% 70% at 50% 120%, rgba(255,255,255,.12), transparent 60%), #050505" }}
          initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}>
          <div className="flex items-center justify-between">
            <span className="num text-[14px] text-white/40">{c.no ?? String(i + 1).padStart(2, "0")}</span>
            {c.tag && <span className="rounded-full border border-[#8dd4bd] px-2.5 py-1 text-[12px] font-medium text-[#8dd4bd]">{c.tag}</span>}
          </div>
          <div className="rounded-[18px] border border-white/[0.08] bg-[linear-gradient(131deg,rgba(255,255,255,.07),rgba(255,255,255,.02))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.06)]">
            <p className="text-[19px] font-semibold tracking-[-0.02em]">{c.title}</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-white/55">{c.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- 가로로 끌어서 보는 사진 갤러리 ---------- */
/** images: 사진마다 alt를 주려면 { src, alt }로 넘김. 문자열만 넘기면 기본 alt를 씀 */
export function Gallery({ images }: { images: (string | { src: string; alt: string })[] }) {
  return (
    <div className="overflow-x-auto pb-2 [scrollbar-width:none]">
      <div className="flex w-max snap-x snap-mandatory gap-4">
        {images.map((img, i) => {
          const { src, alt } = typeof img === "string" ? { src: img, alt: `OPK 생산 현장 사진 ${i + 1}` } : img;
          return (
          <motion.div key={src} className="snap-start overflow-hidden rounded-[24px]" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.06, ease: EASE }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} loading="lazy" className="h-[260px] w-[360px] object-cover transition-transform duration-[1.2s] hover:scale-[1.05] md:h-[380px] md:w-[520px]" />
          </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- 연혁: 왼쪽에 지금 연도가 크게 붙어 있고, 오른쪽 목록이 스크롤에 따라 진행 ---------- */
export function Timeline({ items }: { items: [string, string][] }) {
  const [cur, setCur] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 0.6", "end 0.6"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div ref={wrap} className="grid gap-10 lg:grid-cols-12">
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-[200px]">
          <p className="text-[15px] text-graphite">OPK History</p>
          <motion.p key={items[cur][0]} className="num mt-3 text-[96px] font-bold leading-none tracking-[-0.05em] text-ink"
            initial={{ opacity: 0, y: 24, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.7, ease: [0.37, 0.31, 0, 1] }}>
            {items[cur][0]}
          </motion.p>
          <div className="mt-8 h-[3px] w-48 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-mountain" style={{ width: fill }} /></div>
        </div>
      </div>
      <ol className="relative lg:col-span-7">
        <span className="absolute bottom-3 left-[7px] top-3 w-px bg-line" />
        <motion.span className="absolute left-[7px] top-3 w-px origin-top bg-mountain" style={{ height: fill }} />
        {items.map(([y, t], i) => <TimelineItem key={y + i} y={y} t={t} active={i <= cur} onEnter={() => setCur(i)} />)}
      </ol>
    </div>
  );
}
function TimelineItem({ y, t, active, onEnter }: { y: string; t: string; active: boolean; onEnter: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => { if (inView) onEnter(); }, [inView, onEnter]);
  return (
    <motion.li ref={ref} className="relative pb-14 pl-12 last:pb-0" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.8, ease: EASE }}>
      <span className={`absolute left-0 top-[10px] h-[15px] w-[15px] rounded-full border-2 transition-colors duration-500 ${active ? "border-mountain bg-mountain" : "border-line bg-white"}`} />
      <p className={`num text-[28px] font-semibold tracking-[-0.03em] transition-colors duration-500 md:text-[34px] ${active ? "text-ink" : "text-stone"}`}>{y}</p>
      <p className="mt-2 max-w-lg text-[17px] leading-[1.7] text-graphite md:text-[18px]">{t}</p>
    </motion.li>
  );
}

/* ---------- 어두운 정보 패널 (연락처 등) ---------- */
export function InfoPanel({ title, rows, note }: { title: string; rows: [string, string][]; note?: string }) {
  return (
    <div className="rounded-[28px] p-6 text-white md:p-8" style={{ background: "radial-gradient(90% 70% at 50% 120%, rgba(255,255,255,.12), transparent 60%), #050505" }}>
      <p className="text-[13px] text-white/45">{title}</p>
      <dl className="mt-5 divide-y divide-white/[0.07]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between py-4 text-[16px]"><dt className="text-white/60">{k}</dt><dd className="font-medium text-white/85">{v}</dd></div>
        ))}
      </dl>
      {note && <p className="mt-4 text-[13px] text-white/40">{note}</p>}
    </div>
  );
}
