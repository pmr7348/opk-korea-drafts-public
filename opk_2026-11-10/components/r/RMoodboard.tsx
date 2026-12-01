"use client";

import Link from "next/link";
import { useRef } from "react";
import { useAutoRail } from "./useAutoRail";

/**
 * 11-26 a-2: 홈 무드보드 — 「이런 느낌의 문」을 사진으로 먼저 보여 주는 구간.
 * 11-26 D-74: 엇갈린 4칸 판 → 리마데시오 COLLECTION 결의 꽉 찬 가로 넘김(화면 끝에서 끝까지 사진이 틈 없이 · PC 두 장 + 다음 장이 살짝).
 * 사진 아래 느낌 이름 · 한 줄 · 글 링크, 사진 위 양옆 유리 화살표. 손가락 · 트랙패드로도 넘김(scroll-snap).
 * 누르면 「문 고르기」(/doors/all)에 그 느낌이 걸린 채로 열림. 사진은 AI 연출 이미지(public/media/mood).
 */
export type MoodItem = { img: string; style: string; alt: string; tall?: boolean };

export default function RMoodboard({ items, kicker = "MOODBOARD", title, desc }: { items: MoodItem[]; kicker?: string; title: string; desc?: string }) {
  const rail = useRef<HTMLUListElement>(null);
  const go = useAutoRail(rail, 4500); // 11-27: 저절로 넘어감(올려 두면 · 만지는 중엔 멈춤), 끝에서 처음으로
  return (
    <section className="rmood" aria-labelledby="rmood-h">
      <div className="rmood-head">
        <p className="rmood-k">{kicker}</p>
        <h2 id="rmood-h">{title}</h2>
        {desc && <p className="rmood-d">{desc}</p>}
      </div>
      <div className="rmood-wrap">
        <ul ref={rail} className="rmood-rail">
          {items.map((it) => {
            const cap = it.alt.replace(/\s*\(AI 연출 이미지\)\s*$/, "");
            const href = `/doors/all?style=${encodeURIComponent(it.style)}`;
            return (
              <li key={it.img} className="rmood-sl">
                <Link href={href} className="rmood-ph" tabIndex={-1} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.img} alt="" loading={items.indexOf(it) < 4 ? "eager" : "lazy"} decoding="async" />
                </Link>
                <div className="rmood-cap">
                  <h3>{it.style}</h3>
                  <p>{cap}</p>
                  <Link href={href} className="rmood-more" aria-label={`${it.style} 느낌 문 디자인 보기 — ${it.alt}`}>
                    이 느낌 문 보기
                    <svg viewBox="0 0 24 12" aria-hidden="true">
                      <path d="M0 6h22m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
        <button type="button" className="rmood-arr is-prev" aria-label="이전 사진" onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m14.5 5-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" className="rmood-arr is-next" aria-label="다음 사진" onClick={() => go(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9.5 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
