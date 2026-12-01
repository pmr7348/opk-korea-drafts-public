"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/design-system/custom"; // 11-26: 사진 위 꼬리표 = 디자인 시스템 부품 하나

/**
 * 11-17: 「왜 이렇게 부드럽지?」 — 한 줄씩 돌아가던 문장 목록(RSmooth) 대신, 화면에 고정된 채 세로 스크롤만큼 카드 줄이 옆으로 흐른다 (레퍼런스 toss.im 「상품마다 판매 전략이 다르듯」).
 * 카드 = 사진(크게) · 영문 라벨 · 고객 말투 제목 · 이유. 왼쪽 위 제목 · 진행 눈금.
 * 폰(≤ 900px) · 움직임 줄이기: 고정 없이 손가락으로 가로 넘김.
 */
export type SmoothCard = { en: string; q: string; a: string; img: string };

export default function RSmoothCards({ label, title, items, link }: { label: string; title: [string, string]; items: SmoothCard[]; link: { href: string; label: string } }) {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [dist, setDist] = useState(0); // 카드 줄이 옆으로 갈 거리(px) — 섹션 높이 = 화면 + 이 거리
  const [k, setK] = useState(0);

  useEffect(() => {
    const s = sec.current, t = track.current;
    if (!s || !t) return;
    const pin = () => window.matchMedia("(min-width: 901px)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const measure = () => {
      if (!pin()) { setDist(0); t.style.transform = ""; return; }
      setDist(Math.max(0, t.scrollWidth - window.innerWidth));
    };
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!pin()) return;
      const r = s.getBoundingClientRect();
      const span = s.offsetHeight - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      const d = Math.max(0, t.scrollWidth - window.innerWidth);
      t.style.transform = `translate3d(${-p * d}px, 0, 0)`;
      setK(Math.min(items.length - 1, Math.round(p * (items.length - 1))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    measure(); update();
    const ro = new ResizeObserver(() => { measure(); on(); });
    ro.observe(t);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [items.length]);

  return (
    <section ref={sec} className="rsc" style={dist ? { height: `calc(100svh + ${dist}px)` } : undefined} aria-label={title.join(" ")}>
      <div className="rsc-stage">
        <div className="rsc-top">
          <div>
            <p className="rsc-label">{label}</p>
            {/* 11-19: 모든 구간 머리 = 영문 초록 라벨 + 두 줄 제목(「이제 한국에서」 기준) */}
            <h2 className="rsc-head">
              <span>{title[0]}</span>
              <b>{title[1]}</b>
            </h2>
          </div>
          <Link className="rsc-more" href={link.href}>
            {link.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul ref={track} className="rsc-track">
          {items.map((it, i) => (
            <li key={it.en} className={i === k ? "on" : ""}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.img} alt="" loading="lazy" />
                <Badge className="rsc-no">{String(i + 1).padStart(2, "0")}</Badge>
              </figure>
              <div className="rsc-txt">
                <p className="rsc-en">{it.en}</p>
                <h3>{it.q}</h3>
                <p className="rsc-a">{it.a}</p>
              </div>
            </li>
          ))}
        </ul>
        <ol className="rsc-ticks" aria-hidden="true">
          {items.map((it, i) => (
            <li key={it.en} className={i === k ? "on" : ""} />
          ))}
        </ol>
      </div>
    </section>
  );
}
