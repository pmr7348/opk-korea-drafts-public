import Link from "next/link";
import HeadingReveal from "./HeadingReveal";
import type { ReactNode } from "react";
import Reveal from "./Reveal";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`container-x ${className}`}>{children}</div>;
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform duration-500 ease-[var(--ease-door)] group-hover:translate-x-1 ${className}`} aria-hidden>
      <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

type BtnProps = { href: string; children: ReactNode; variant?: "primary" | "line" | "text" | "light"; className?: string };
export function Button({ href, children, variant = "primary", className = "" }: BtnProps) {
  const base = "group inline-flex items-center justify-center gap-3 text-[17px] font-semibold transition-colors duration-300";
  const v = {
    primary: "h-[56px] px-8 bg-signal text-paper hover:bg-signal-deep",
    line: "h-[52px] px-7 border border-ink text-ink hover:bg-ink hover:text-paper",
    light: "h-[52px] px-7 border border-paper/40 text-paper hover:bg-paper hover:text-ink",
    text: "text-ink hover:text-mountain",
  }[variant];
  return (
    <Link href={href} className={`${base} ${v} ${className}`}>
      {children}
      <Arrow />
    </Link>
  );
}

/** Two-line staggered title — second line pushed right, echoing the stepped OPK logo. */
export function StepTitle({ lines, as = "h2", className = "", size = "lg" }: { lines: [string, string?]; as?: "h1" | "h2"; className?: string; size?: "xl" | "lg" | "md" }) {
  const Tag = as;
  const s = { xl: "text-[40px] md:text-[64px] leading-[1.08]", lg: "text-[32px] md:text-[44px] lg:text-[52px] leading-[1.15]", md: "text-[26px] md:text-[34px] leading-[1.2]" }[size];
  return (
    <HeadingReveal as={Tag} className={`font-semibold tracking-[-0.035em] ${s} ${className}`}
      lines={[lines[0], ...(lines[1] ? [{ text: lines[1], className: "block pl-[1.2em] md:pl-[2em]" }] : [])]} />
  );
}

export function SectionHead({ eyebrow, title, lead, action, className = "" }: { eyebrow: string; title: [string, string?]; lead?: string; action?: ReactNode; className?: string }) {
  return (
    <Reveal className={`mb-12 grid gap-8 md:mb-16 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="lg:col-span-7">
        <p className="eyebrow mb-5 text-mountain">{eyebrow}</p>
        <StepTitle lines={title} />
      </div>
      <div className="lg:col-span-5 lg:pb-2">
        {lead && <p className="max-w-md text-[18px] leading-[1.75] text-graphite">{lead}</p>}
        {action && <div className="mt-6">{action}</div>}
      </div>
    </Reveal>
  );
}

export function Pending({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-stone/60 px-2.5 py-0.5 text-[14px] text-stone">{children}</span>;
}

// 시간·연락처 같은 짧은 값 — " · " 와 "(" 앞에서만 줄이 바뀌도록 덩어리마다 nowrap
export function Keep({ text }: { text: string }) {
  const parts = text.split(/(?<= ·) |(?=\()/); // "·"는 앞 덩어리 끝에 붙이고, 괄호 앞은 띄우지 않고 <wbr>
  return <>{parts.map((p, i) => <span key={i}>{i ? (p.startsWith("(") ? <wbr /> : " ") : null}<span className="whitespace-nowrap">{p}</span></span>)}</>;
}

// 문장 속에서 한 덩어리로 읽혀야 하는 곳이 줄바꿈으로 갈라지지 않게
// "레일·롤러"(붙여 쓴 가운뎃점), "010-1234-5678"(숫자 사이 하이픈) → U+2060 word joiner, "(법무 검토 후 확정)"(짧은 괄호 안) → no-break space
export const keepTogether = (s: string) =>
  s.replace(/(?<=\S)·(?=\S)/g, "⁠·⁠")
    .replace(/(?<=\d)-(?=\d)/g, "-⁠")
    .replace(/\([^()]{1,16}\)/g, (m) => m.replace(/ /g, " "));

export function Chip({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <span className={`inline-flex h-9 items-center border px-4 text-[15px] transition-colors ${active ? "border-ink bg-ink text-paper" : "hairline bg-transparent text-graphite hover:border-ink"}`}>
      {children}
    </span>
  );
}

export function Breadcrumb({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-2 text-[15px] text-stone">
      <Link href="/" className="hover:text-ink">홈</Link>
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-2">
          <span aria-hidden>/</span>
          {it.href ? <Link href={it.href} className="hover:text-ink">{it.label}</Link> : <span className="text-ink">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-2xl space-y-5 text-[18px] leading-[1.8] text-graphite">{children}</div>;
}
