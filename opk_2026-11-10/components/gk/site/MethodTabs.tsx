"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/**
 * 11-10: 문 방식 상세 — 8가지를 탭처럼 오가는 서브탭 줄 (헤더 아래에 붙어 따라옴).
 * 탭을 누르면 맨 위로 돌아가지 않고 탭 줄 자리에서 다음 방식 내용이 바로 이어 보이게 (SmoothScroll 이 window.__keepTab 을 보고 맨 위 대신 여기로).
 */
declare global {
  interface Window {
    __keepTab?: boolean;
  }
}

/** 11-11: 공간(/doors/spaces) · 느낌(/doors/styles) 상세에도 같은 탭 — base · label 로 */
export default function MethodTabs({ items, current, base = "/doors", label = "문 방식" }: { items: { slug: string; name: string }[]; current: string; base?: string; label?: string }) {
  const ref = useRef<HTMLElement>(null);
  // 탭 줄이 헤더 아래에 붙어 있는 동안만 헤더에 흰 바탕 (html.mtabs-stuck)
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const hh = document.querySelector<HTMLElement>(".ch-in")?.offsetHeight ?? 84;
      const r = el.getBoundingClientRect();
      // 11-13: 페이지 끝 띠(쇼룸 띠)나 푸터가 탭 줄 자리까지 올라오면 탭 줄을 접고(.off) 헤더도 원래대로
      // — 예전엔 탭이 지나간 뒤에도 「붙어 있음」으로 남아, 어두운 사진 · 푸터 위에 흰 탭 줄 · 흰 헤더가 계속 떠 있었음
      const end = document.querySelector<HTMLElement>(".sub > .sub-rw") ?? document.querySelector<HTMLElement>("footer.cf2");
      const past = !!end && end.getBoundingClientRect().top <= hh + r.height;
      // 11-19: 첫 화면(머리) 아래에 탭 줄을 두지 않음 — 머리를 다 지나치면 헤더 밑에서 내려와 붙고(.show), 위로 돌아오면 다시 숨김
      const hero = document.querySelector<HTMLElement>(".sub > header.subh");
      const passed = hero ? hero.getBoundingClientRect().bottom <= hh + 8 : true;
      const show = passed && !past;
      el.classList.toggle("show", show);
      el.classList.toggle("off", past);
      document.documentElement.classList.toggle("mtabs-stuck", show);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      document.documentElement.classList.remove("mtabs-stuck");
    };
  }, []);
  // 지금 탭이 가로로 넘치면 보이게
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>("[aria-current]")?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [current]);
  return (
    <nav ref={ref} className="mtabs" aria-label={label}>
      <ul>
        {items.map((m, i) => (
          <li key={m.slug}>
            <Link href={`${base}/${m.slug}`} scroll={false} aria-current={m.slug === current ? "page" : undefined} onClick={() => (window.__keepTab = true)}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {m.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
