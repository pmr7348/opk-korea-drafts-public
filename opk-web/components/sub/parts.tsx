"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import HeadingReveal from "../HeadingReveal";
import { Keep, keepTogether } from "../ui";
import { contact, TBA } from "@/content/company";

/** 서브페이지 공통 조각 — 메인과 같은 디자인 언어(토스식 제목 · 둥근 그라데이션 카드 · 어두운 패널 · 카운트업 숫자) */
const EASE = [0.22, 1, 0.36, 1] as const;
export const DARK_BG = "radial-gradient(90% 70% at 50% 120%, rgba(255,255,255,.12), transparent 60%), #050505";
export const GRADS = [
  "radial-gradient(120% 90% at 0% 0%, #e2f2ea 0%, transparent 55%), radial-gradient(110% 90% at 100% 100%, #d5e4ee 0%, transparent 60%), linear-gradient(160deg, #f3f7f6, #e9eff2)",
  "radial-gradient(110% 90% at 100% 0%, #d9ece4 0%, transparent 55%), radial-gradient(120% 90% at 0% 100%, #e6e9f2 0%, transparent 60%), linear-gradient(200deg, #f5f7f8, #eaf0ee)",
  "radial-gradient(120% 90% at 0% 100%, #d3e9df 0%, transparent 55%), radial-gradient(110% 90% at 100% 0%, #e3e8ee 0%, transparent 60%), linear-gradient(170deg, #f4f6f7, #e7eeec)",
];

/* ---------- 섹션 제목 (메인과 같은 토스식 등장) ---------- */
export function Head({ eyebrow, title, lead, center, dark, className = "" }: { eyebrow?: string; title: string[]; lead?: string; center?: boolean; dark?: boolean; className?: string }) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? "text-center" : ""} ${className}`}>
      {eyebrow && <p className={`eyebrow mb-5 ${dark ? "text-mint" : "text-mountain"}`}>{eyebrow}</p>}
      <HeadingReveal className={`text-[32px] font-semibold leading-[1.22] tracking-[-0.035em] md:text-[48px] ${dark ? "text-white" : "text-ink"}`} lines={title} />
      {lead && <p className={`mt-6 text-[17px] leading-[1.75] md:text-[18px] ${center ? "mx-auto" : ""} max-w-xl ${dark ? "text-white/60" : "text-graphite"}`}>{keepTogether(lead)}</p>}
    </div>
  );
}

/* ---------- 메인과 같은 버튼 (헤더 · 푸터 · 글로벌 섹션의 둥근 사각 버튼) ---------- */
type Tone = "dark" | "soft" | "light" | "ghost";
const TONE: Record<Tone, string> = {
  dark: "bg-[#191f28] text-white hover:bg-black",
  soft: "bg-[#191f28]/[0.07] text-[#191f28] hover:bg-[#191f28]/[0.12]",
  light: "bg-white text-[#191f28] hover:bg-white/85",
  ghost: "bg-white/[0.08] text-white hover:bg-white/[0.14]",
};
export function Btn({ href, children, tone = "dark", size = "lg", className = "" }: { href: string; children: ReactNode; tone?: Tone; size?: "lg" | "md"; className?: string }) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-[14px] font-semibold transition-colors ${size === "lg" ? "h-14 px-7 text-[17px]" : "h-11 px-5 text-[15px]"} ${TONE[tone]} ${className}`;
  return /^(tel:|mailto:|https?:)/.test(href)
    ? <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>
    : <Link href={href} className={cls}>{children}</Link>;
}
export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <svg viewBox="0 0 20 20" className={`${className} transition-transform duration-500 group-hover:translate-x-0.5`} aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>;
}
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-1.5 text-[16px] font-semibold text-ink transition-colors hover:text-mountain ${className}`}>
      {children}
      <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5" aria-hidden><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
    </Link>
  );
}

/** 작은 알약 라벨 (메인 도어 카드의 'Perfect System · 도어 8종'과 같은 모양) */
export function Tag({ children, tone = "white" }: { children: ReactNode; tone?: "white" | "mint" | "dark" | "line" }) {
  const t = { white: "bg-white text-mountain shadow-[0_1px_2px_rgba(0,0,0,.04)]", mint: "bg-[#e2f2ea] text-mountain", dark: "bg-[#191f28] text-white", line: "border border-[#191f28]/10 text-[#4e5968]" }[tone];
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[14px] font-semibold ${t}`}>{children}</span>;
}

/** 숫자 · 사실 아래 출처 */
export function Source({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return <p className={`mt-6 text-[13px] leading-relaxed ${dark ? "text-white/40" : "text-[#8b95a1]"}`}>{children}</p>;
}

/* ---------- 숫자가 0부터 올라가는 통계 ---------- */
export function CountUp({ value }: { value: string }) {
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
export function Stats({ items, dark, cols = 4 }: { items: [string, string, string?][]; dark?: boolean; cols?: 2 | 3 | 4 }) {
  const g = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" }[cols];
  return (
    <dl className={`grid grid-cols-2 gap-y-10 ${g}`}>
      {items.map(([v, l, u]) => (
        <div key={l} className={`min-w-0 border-l pl-5 md:pl-6 ${dark ? "border-white/15" : "border-line"}`}>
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
export function LinkCards({ items, cols = 3 }: { items: { href: string; label: string; title: [string, string?]; visual?: ReactNode; image?: string; desc?: string }[]; cols?: 2 | 3 }) {
  return (
    <div className={`grid gap-12 md:gap-x-5 md:gap-y-14 lg:gap-x-6 lg:gap-y-16 ${cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
      {items.map((c, i) => (
        <motion.div key={c.href} className="group flex flex-col" initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 1, delay: (i % 3) * 0.12, ease: EASE }}>
          <Link href={c.href} className="relative flex aspect-[4/3] overflow-hidden rounded-[28px]" style={{ background: GRADS[i % 3] }}>
            {c.image && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-door)] group-hover:scale-[1.05]" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent" />
              </>
            )}
            <span className="absolute left-6 top-6 rounded-full bg-white/70 px-4 py-2 text-[15px] font-semibold text-ink backdrop-blur-md">{c.label}</span>
            <span className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-ink backdrop-blur-md transition-colors group-hover:bg-white">
              <ArrowIcon className="h-5 w-5" />
            </span>
            {c.visual && <div className="absolute inset-0 flex items-end justify-center pb-6 transition-transform duration-[1.2s] ease-[var(--ease-door)] group-hover:scale-[1.04]">{c.visual}</div>}
          </Link>
          <p className="px-1 pt-6 text-[21px] font-semibold leading-[1.45] tracking-[-0.03em] text-ink md:text-[23px]">{c.title[0]}{c.title[1] && <><br />{c.title[1]}</>}</p>
          {c.desc && <p className="px-1 pt-2 text-[16px] leading-[1.7] text-graphite">{c.desc}</p>}
        </motion.div>
      ))}
    </div>
  );
}
// 링크 카드용 큰 글자 비주얼
export const BigWord = ({ children }: { children: ReactNode }) => <span className="select-none text-[72px] font-bold leading-none tracking-[-0.05em] text-[#191f28]/[0.08] md:text-[96px]">{children}</span>;

/* ---------- 토스식 어두운 패널 카드 ---------- */
export function DarkCards({ items, cols = 4 }: { items: { no?: string; title: string; desc: string; tag?: string; icon?: ReactNode }[]; cols?: 2 | 3 | 4 | 5 }) {
  const g = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4", 5: "md:grid-cols-3 lg:grid-cols-5" }[cols];
  return (
    <div className={`grid gap-4 ${g}`}>
      {items.map((c, i) => (
        <motion.div key={c.title + i} className="relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[24px] p-6 text-white md:p-7" style={{ background: DARK_BG }}
          initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}>
          <div className="flex items-center justify-between">
            {c.icon ? <span className="text-mint">{c.icon}</span> : <span className="num text-[14px] text-white/40">{c.no ?? String(i + 1).padStart(2, "0")}</span>}
            {c.tag && <span className="rounded-full border border-[#8dd4bd] px-2.5 py-1 text-[12px] font-medium text-[#8dd4bd]">{c.tag}</span>}
          </div>
          <div className="mt-8 rounded-[18px] border border-white/[0.08] bg-[linear-gradient(131deg,rgba(255,255,255,.07),rgba(255,255,255,.02))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.06)]">
            <p className="text-[19px] font-semibold tracking-[-0.02em]">{c.title}</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-white/55">{c.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- 밝은 정보 카드 (paper-2 바탕, 아이콘 + 제목 + 숫자) ---------- */
export function SoftCard({ icon, title, value, unit, desc, i = 0, className = "" }: { icon?: ReactNode; title: string; value?: string; unit?: string; desc?: string; i?: number; className?: string }) {
  return (
    <motion.div className={`flex flex-col rounded-[24px] bg-paper-2 p-6 md:p-8 ${className}`} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}>
      {icon && <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-white text-mountain shadow-[0_1px_2px_rgba(0,0,0,.04)]">{icon}</span>}
      <p className={`text-[15px] text-[#6b7684] ${icon ? "mt-8" : ""}`}>{title}</p>
      {value && (
        <p className="mt-2 flex flex-wrap items-baseline gap-x-1.5 text-ink">
          <span className="num text-[30px] font-semibold leading-tight tracking-[-0.035em] md:text-[36px]"><CountUp value={value} /></span>
          {unit && <span className="text-[15px] font-medium text-[#4e5968]">{unit}</span>}
        </p>
      )}
      {desc && <p className="mt-3 text-[16px] leading-[1.7] text-graphite">{desc}</p>}
    </motion.div>
  );
}

/* ---------- 단계 (거래 시작 · 방문하면 하는 일) ---------- */
export function Steps({ items, dark }: { items: { no: string; title: string; desc: string }[]; dark?: boolean }) {
  const cols = { 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[items.length as 3 | 4] ?? "md:grid-cols-3";
  return (
    <ol className={`relative grid gap-4 ${cols}`}>
      {items.map((s, i) => (
        <motion.li key={s.no} className={`relative flex flex-col rounded-[24px] p-6 md:p-7 ${dark ? "bg-white/[0.05] text-white" : "bg-paper-2"}`}
          initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}>
          <div className="flex items-center gap-3">
            <span className={`num flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-semibold ${dark ? "bg-mint text-[#050505]" : "bg-[#191f28] text-white"}`}>{s.no}</span>
            {i < items.length - 1 && <span className={`hidden h-px flex-1 lg:block ${dark ? "bg-white/15" : "bg-[#191f28]/10"}`} />}
          </div>
          <p className={`mt-8 text-[20px] font-semibold tracking-[-0.03em] ${dark ? "text-white" : "text-ink"}`}>{s.title}</p>
          <p className={`mt-2 text-[15.5px] leading-[1.7] ${dark ? "text-white/55" : "text-graphite"}`}>{s.desc}</p>
        </motion.li>
      ))}
    </ol>
  );
}

/* ---------- 다음 페이지 안내 ---------- */
export function NextPage({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <section className="pb-6">
      <div className="container-x">
        <Link href={href} className="group relative flex flex-col justify-between gap-10 overflow-hidden rounded-[28px] p-7 md:flex-row md:items-end md:p-12" style={{ background: GRADS[1] }}>
          <div>
            <span className="rounded-full bg-white/70 px-3 py-1 text-[14px] font-semibold text-[#4e5968] backdrop-blur-md">다음 페이지</span>
            <p className="mt-6 text-[17px] text-graphite md:text-[18px]">{label}</p>
            <p className="mt-2 text-[34px] font-semibold tracking-[-0.04em] text-ink md:text-[52px]">{title}</p>
          </div>
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#191f28] text-white transition-transform duration-500 ease-[var(--ease-door)] group-hover:translate-x-2">
            <ArrowIcon className="h-6 w-6" />
          </span>
        </Link>
      </div>
    </section>
  );
}

/* ---------- 상담 배너 (회사 페이지는 기업 상담, 나머지는 페이지별 문의) — 어두운 패널 + OPK KOREA 원형 모티프 ---------- */
export function ConsultBanner({ eyebrow = "Contact", title, lead, actions, id }: {
  eyebrow?: string; title: string[]; lead?: string; actions: { href: string; label: string }[]; id?: string;
}) {
  return (
    <section id={id} className="scroll-mt-[140px] py-24 md:py-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[32px] px-6 py-14 md:px-14 md:py-20" style={{ background: "radial-gradient(70% 80% at 85% 110%, rgba(141,212,189,.16), transparent 60%), radial-gradient(90% 70% at 10% 0%, rgba(255,255,255,.07), transparent 60%), #050505" }}>
          {/* 원형 모티프 */}
          <svg viewBox="0 0 400 400" className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] text-mint opacity-[0.12] md:-right-10" aria-hidden>
            {[60, 110, 160, 200].map((r) => <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" strokeWidth="1" />)}
          </svg>
          <div className="relative grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5 text-mint">{eyebrow}</p>
              <HeadingReveal className="text-[30px] font-semibold leading-[1.25] tracking-[-0.035em] text-white md:text-[44px]" lines={title} />
              {lead && <p className="mt-6 max-w-lg text-[17px] leading-[1.75] text-white/60">{lead}</p>}
              <div className="mt-10 flex flex-wrap gap-3">
                {actions.map((a, i) => <Btn key={a.href + a.label} href={a.href} tone={i === 0 ? "light" : "ghost"}>{a.label}{i === 0 && <ArrowIcon />}</Btn>)}
              </div>
            </div>
            <dl className="divide-y divide-white/[0.08] rounded-[24px] border border-white/[0.08] bg-white/[0.04] px-6 lg:col-span-4 lg:col-start-9">
              {([["대표 전화", contact.phone], ["이메일", contact.email], ["카카오톡", contact.kakao]] as const).map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 py-5 text-[16px]">
                  <dt className="text-white/55">{k}</dt>
                  <dd className={v ? "font-semibold text-white" : "text-white/40"}>
                    {v ? (k === "카카오톡" && !v.startsWith("http") ? v : <a href={k === "대표 전화" ? `tel:${v}` : k === "이메일" ? `mailto:${v}` : v}>{v}</a>) : TBA}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 연혁: 왼쪽에 지금 연도가 크게 붙어 있고, 오른쪽 목록이 스크롤에 따라 진행 ---------- */
export function Timeline({ items }: { items: { year: string; event: string; photo?: string }[] }) {
  const [cur, setCur] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 0.6", "end 0.6"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div ref={wrap} className="grid gap-10 lg:grid-cols-12">
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-[200px]">
          <p className="text-[15px] text-graphite">OPK History</p>
          <motion.p key={items[cur].year} className="num mt-3 text-[96px] font-bold leading-none tracking-[-0.05em] text-ink"
            initial={{ opacity: 0, y: 24, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.7, ease: [0.37, 0.31, 0, 1] }}>
            {items[cur].year}
          </motion.p>
          <div className="mt-8 h-[3px] w-48 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-mountain" style={{ width: fill }} /></div>
        </div>
      </div>
      <ol className="relative lg:col-span-7">
        <span className="absolute bottom-3 left-[7px] top-3 w-px bg-line" />
        <motion.span className="absolute left-[7px] top-3 w-px origin-top bg-mountain" style={{ height: fill }} />
        {items.map((it, i) => <TimelineItem key={it.year + i} {...it} active={i <= cur} onEnter={() => setCur(i)} />)}
      </ol>
    </div>
  );
}
function TimelineItem({ year, event, photo, active, onEnter }: { year: string; event: string; photo?: string; active: boolean; onEnter: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => { if (inView) onEnter(); }, [inView, onEnter]);
  return (
    <motion.li ref={ref} className="relative pb-20 pl-12 last:pb-0" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.8, ease: EASE }}>
      <span className={`absolute left-0 top-[10px] h-[15px] w-[15px] rounded-full border-2 transition-colors duration-500 ${active ? "border-mountain bg-mountain" : "border-line bg-white"}`} />
      <p className={`num text-[28px] font-semibold tracking-[-0.03em] transition-colors duration-500 md:text-[34px] ${active ? "text-ink" : "text-stone"}`}>{year}</p>
      <p className="mt-2 max-w-lg text-[17px] leading-[1.7] text-graphite md:text-[18px]">{event}</p>
      {photo && (
        <div className="mt-6 aspect-[16/9] max-w-lg overflow-hidden rounded-[20px] bg-paper-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
      )}
    </motion.li>
  );
}

/* ---------- 어두운 정보 패널 (연락처 등) ---------- */
export function InfoPanel({ title, rows, note, children }: { title: string; rows: [string, string | null][]; note?: string; children?: ReactNode }) {
  return (
    <div className="rounded-[28px] p-6 text-white md:p-8" style={{ background: DARK_BG }}>
      <p className="text-[13px] text-white/45">{title}</p>
      <dl className="mt-5 divide-y divide-white/[0.07]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-6 py-4 text-[16px]"><dt className="shrink-0 text-white/60">{k}</dt><dd className={`text-right ${v ? "font-medium text-white/90" : "text-white/40"}`}>{v ? <Keep text={v} /> : TBA}</dd></div>
        ))}
      </dl>
      {note && <p className="mt-4 text-[13px] text-white/40">{note}</p>}
      {children}
    </div>
  );
}

/* ---------- 가로로 끌어서 보는 카드 줄 ---------- */
export function Rail({ children }: { children: ReactNode }) {
  return (
    <div className="snap-x snap-mandatory overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex w-max gap-4 px-5 md:px-10 lg:gap-5 lg:pl-[max(64px,calc((100vw-1320px)/2+64px))] lg:pr-[max(64px,calc((100vw-1320px)/2+64px))]">{children}</div>
    </div>
  );
}
