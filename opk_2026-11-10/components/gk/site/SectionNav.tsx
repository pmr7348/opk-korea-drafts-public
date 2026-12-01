"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 11-20 QA(2단계 B): 디자인 상세 구간 막대 — 모바일 19,000px · 구간 17개라 중간에서 길을 잃던 것.
 * 갤러리 아래부터 헤더 바로 밑에 붙어 따라옴(틈 없이 · 등장 효과 없음). 붙어 있는 동안 헤더도 흰 바탕(html.mtabs-stuck, 방식 탭과 같은 규칙).
 * 항목은 페이지에 실제로 있는 구간만(선택자로 찾음). 지금 보는 구간에 밑줄, 칩 줄 안에서 그 항목이 보이게 가로로 따라 움직임.
 */
export default function SectionNav({ items }: { items: { label: string; sel: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const [list, setList] = useState(items);
  const [cur, setCur] = useState(-1);
  const [stuck, setStuck] = useState(false);
  const hh = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 64;

  useEffect(() => {
    setList(items.filter((x) => document.querySelector(x.sel)));
  }, [items]);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const h = hh();
        // 11-26 폰 재검수: 기준선이 탭 바로 아래(약 140px)라 다음 구간 제목이 화면 가운데에 보여도 이전 탭이 켜져 있던 것 → 화면 위 40% 지점(그보다 위면 탭 아래)
        const navLine = h + el.offsetHeight + 24;
        const line = Math.max(navLine, window.innerHeight * 0.4);
        let k = -1;
        list.forEach((x, i) => {
          const s = document.querySelector(x.sel);
          if (s && s.getBoundingClientRect().top <= line) k = i;
        });
        // 마지막 구간을 지나 페이지 끝(쇼룸 띠 · 푸터)에 오면 막대 놓아 줌
        const last = list.length ? document.querySelector(list[list.length - 1].sel) : null;
        const band = document.querySelector(".sub > .sub-rw, .sbr-band, footer");
        const past = (!!last && last.getBoundingClientRect().bottom < navLine) || (!!band && band.getBoundingClientRect().top < navLine);
        const st = el.getBoundingClientRect().top <= h + 1 && !past;
        setCur(past ? -1 : k);
        setStuck(st);
        el.classList.toggle("off", past);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    // 부드러운 스크롤(Lenis)이 한 번에 크게 옮길 때 창 scroll 이벤트가 빠지는 경우가 있어 Lenis 신호도 같이 들음
    const lenis = (window as unknown as { __lenis?: { on: (e: string, f: () => void) => void; off: (e: string, f: () => void) => void } }).__lenis;
    lenis?.on("scroll", on);
    // 쇼룸 띠 · 푸터 · 각 구간이 화면에 들고 날 때도 다시 계산(스크롤 이벤트가 빠져도 막대가 띠 위에 남지 않게)
    const io = new IntersectionObserver(on);
    document.querySelectorAll(".sub > .sub-rw, .sbr-band, footer").forEach((x) => io.observe(x));
    list.forEach((x) => { const s = document.querySelector(x.sel); if (s) io.observe(s); });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      lenis?.off("scroll", on);
      io.disconnect();
    };
  }, [list]);

  useEffect(() => {
    document.documentElement.classList.toggle("mtabs-stuck", stuck);
    return () => document.documentElement.classList.remove("mtabs-stuck");
  }, [stuck]);

  // 지금 항목이 칩 줄 밖이면 줄 안에서만 가로로 옮김(페이지는 안 움직임)
  useEffect(() => {
    const ul = ref.current?.querySelector("ul");
    const a = ul?.querySelectorAll<HTMLElement>("a")[cur];
    if (!ul || !a) return;
    const u = ul.getBoundingClientRect(), r = a.getBoundingClientRect();
    if (r.left < u.left + 8 || r.right > u.right - 8) ul.scrollTo({ left: ul.scrollLeft + r.left - u.left - 20, behavior: "smooth" });
  }, [cur]);

  const go = (e: React.MouseEvent, sel: string) => {
    e.preventDefault();
    const s = document.querySelector<HTMLElement>(sel);
    const el = ref.current;
    if (!s || !el) return;
    const y = s.getBoundingClientRect().top + window.scrollY - hh() - el.offsetHeight + 1;
    const w = window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } };
    if (w.__lenis) w.__lenis.scrollTo(y, { duration: 0.9 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  if (!list.length) return null;
  return (
    <nav ref={ref} className={`snav${stuck ? " is-stuck" : ""}`} aria-label="이 페이지 구간">
      <ul>
        {list.map((x, i) => (
          <li key={x.sel}>
            <a href={`#${x.sel.replace(/^\./, "")}`} aria-current={i === cur ? "location" : undefined} onClick={(e) => go(e, x.sel)}>
              {x.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
