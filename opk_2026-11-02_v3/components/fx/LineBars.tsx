"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/**
 * 문장 등장 — 막대 걷힘 (GSAP 무료판 SplitText + ScrollTrigger).
 * 글이 화면에 들어오면 줄마다: 글자색 막대가 왼쪽에서 쓱 덮고 → 오른쪽으로 걷히며 글이 드러남(줄마다 조금씩 늦게),
 * 그 줄 높이에 맞춰 오른쪽 끝에 초록 블록이 계단처럼 나왔다 들어감.
 * 대상은 아래 SEL(레이아웃에 한 번 두면 모든 페이지에서). 동작 줄이기면 안 함.
 */
const SEL = [".sm-desc", ".sm-split-l h2", ".sm-band h2", ".sm-sec-head h2"].join(",");

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function LineBars() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>(SEL).forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          linesClass: "bl-line",
          autoSplit: true, // 글꼴이 늦게 오거나 폭이 바뀌면 다시 나눔
          onSplit(self) {
            el.querySelectorAll(".bl-acc").forEach((n) => n.remove());
            const bars: HTMLElement[] = [];
            const accs: HTMLElement[] = [];
            const ink = getComputedStyle(el).color; // 막대 = 원래 글자색 (글자는 잠깐 투명)
            self.lines.forEach((ln, i) => {
              const line = ln as HTMLElement;
              const bar = document.createElement("i");
              bar.className = "bl-bar";
              bar.style.background = ink;
              bar.setAttribute("aria-hidden", "true");
              line.appendChild(bar);
              bars.push(bar);
              const acc = document.createElement("i");
              acc.className = "bl-acc";
              acc.setAttribute("aria-hidden", "true");
              acc.style.top = `${line.offsetTop}px`;
              acc.style.height = `${line.offsetHeight}px`;
              acc.style.width = `${6 + ((i * 37) % 11)}%`; // 줄마다 다른 폭 → 계단
              el.appendChild(acc);
              accs.push(acc);
            });
            gsap.set(self.lines, { color: "transparent" });
            const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
            tl.fromTo(bars, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.45, ease: "power3.inOut", stagger: 0.07 })
              .fromTo(accs, { scaleX: 0, transformOrigin: "right center" }, { scaleX: 1, duration: 0.4, ease: "power3.out", stagger: 0.07 }, "<0.1")
              .set(self.lines, { color: "", stagger: 0.07 }, ">-0.05")
              .to(bars, { scaleX: 0, transformOrigin: "right center", duration: 0.6, ease: "power3.inOut", stagger: 0.07 }, "<")
              .to(accs, { scaleX: 0, duration: 0.5, ease: "power3.inOut", stagger: 0.07 }, "<0.15");
            return tl;
          },
        });
      });
    });
    return () => ctx.revert();
  }, [path]);

  return null;
}
