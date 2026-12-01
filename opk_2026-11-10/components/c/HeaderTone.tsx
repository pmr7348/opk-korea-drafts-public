"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * 헤더 바탕은 투명 — 헤더 바로 아래 화면이 어두우면 html.hd-dark(흰 로고 · 흰 글자), 밝으면 검은 글자 (센트레빌 아스테리움 거제 참고).
 * 헤더 높이 가운데 줄의 세 점(왼쪽 로고 · 가운데 · 오른쪽 메뉴) 아래에 있는 요소에서 위로 올라가며 처음 만나는 바탕색의 밝기로 판단.
 * 사진(img)은 그 사진을 담은 상자의 바탕색을 따른다 (어두운 사진 구간은 상자 바탕도 어둡게 칠해 두었다).
 */
const lum = (c: string) => {
  const m = c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
  if (!m) return null;
  if (m[4] !== undefined && Number(m[4]) < 0.5) return null; // 거의 투명 → 더 위 상자로
  const [r, g, b] = [m[1], m[2], m[3]].map((v) => Number(v) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

function isDarkAt(x: number, y: number) {
  const stack = document.elementsFromPoint(x, y).filter((el) => !el.closest(".ch, .cm, .fab, .pl"));
  let el: Element | null = stack[0] ?? null;
  while (el && el !== document.documentElement) {
    const l = lum(getComputedStyle(el).backgroundColor);
    if (l !== null) return l < 0.45;
    el = el.parentElement;
  }
  return false;
}

export default function HeaderTone() {
  const path = usePathname();
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.querySelector<HTMLElement>(".ch-in")?.offsetHeight ?? 72;
      const y = h / 2;
      const w = window.innerWidth;
      // 11-16: 맨 위 슬라이드(html.ts-on, 어두운 사진) 위에서는 항상 흰 로고 · 흰 글자
      const dark = document.documentElement.classList.contains("ts-on") || [w * 0.08, w * 0.5, w * 0.82].filter((x) => isDarkAt(x, y)).length >= 2;
      document.documentElement.classList.toggle("hd-dark", dark);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    // 첫 화면 연출처럼 스크롤 없이 바뀌는 것도 따라가게 잠깐씩 다시 본다
    const t = window.setInterval(on, 400);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(t);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      document.documentElement.classList.remove("hd-dark");
    };
  }, [path]);
  return null;
}
