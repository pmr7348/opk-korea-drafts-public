"use client";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * toss.im 제목 등장 효과: 줄마다 투명 0→1 · 블러 16px→0 · 아래 24px→0, 1초,
 * cubic-bezier(0.37, 0.31, 0, 1), 줄마다 0.1초 차이. 화면에 처음 들어올 때 한 번만 재생.
 */
const EASE = [0.37, 0.31, 0, 1] as const;
export type RevealLine = string | { text: string; className?: string };

export default function HeadingReveal({ lines, as = "h2", className = "", lineClassName = "block" }: {
  lines: RevealLine[]; as?: "h1" | "h2" | "h3"; className?: string; lineClassName?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -18% 0px" }); // 처음 한 번만 재생
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag ref={ref} className={className} aria-label={lines.map((l) => (typeof l === "string" ? l : l.text)).join(" ")}>
      {lines.map((l, i) => {
        const text = typeof l === "string" ? l : l.text;
        const cls = typeof l === "string" ? lineClassName : l.className ?? lineClassName;
        return (
          <motion.span key={i} aria-hidden className={cls}
            initial={reduce ? false : { opacity: 0, filter: "blur(16px)", y: 24 }}
            animate={reduce || inView ? { opacity: 1, filter: "blur(0px)", y: 0 } : { opacity: 0, filter: "blur(16px)", y: 24 }}
            transition={{ duration: 1, delay: i * 0.1, ease: EASE }}>
            {text.split(" ").map((w, k, a) => <span key={k} className="inline-block">{w}{k < a.length - 1 ? " " : ""}</span>)}
          </motion.span>
        );
      })}
    </Tag>
  );
}
