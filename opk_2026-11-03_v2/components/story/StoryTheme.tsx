"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * 홈 배경색 바꾸기 (GSAP ScrollTrigger, scrub) — 색은 body 의 CSS 변수(--st-bg · --st-ink …)로 두고 GSAP 가 그 변수를 돌림.
 *  사진 「o」가 도면으로 넘어갈 때(#ch-1996) 미색 → 먹색 제도판,
 *  2장(단면도)까지 먹색을 이어 가고, 3장(#ch-doors)이 올라오면 다시 미색. 스크롤을 되돌리면 색도 되돌아감.
 */
const LIGHT = { "--st-bg": "#f4f2ee", "--st-ink": "#161716", "--st-dim": "rgba(22, 23, 22, 0.58)", "--st-line": "rgba(22, 23, 22, 0.14)", "--logo-inv": 1 };
const DARK = { "--st-bg": "#151716", "--st-ink": "#efede8", "--st-dim": "rgba(239, 237, 232, 0.6)", "--st-line": "rgba(239, 237, 232, 0.16)", "--logo-inv": 0 };

export default function StoryTheme() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const body = document.body;
      gsap.fromTo(body, { ...LIGHT }, {
        ...DARK,
        ease: "none",
        scrollTrigger: { trigger: "#ch-1996", start: "top 109%", end: "top 10%", scrub: 0.8 },
      });
      gsap.fromTo(body, { ...DARK }, {
        ...LIGHT,
        ease: "none",
        immediateRender: false,
        scrollTrigger: { trigger: "#ch-doors", start: "top 95%", end: "top 40%", scrub: 0.8 },
      });
    });
    return () => ctx.revert();
  }, []);
  return null;
}
