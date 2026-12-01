"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * 11-26 a-2: 도어 메인(/doors) 첫머리 잡지식 이야기 — 레퍼런스 예림 「도어」 페이지 결, 내용 · 사진은 OPK(AI 연출 사진).
 * PC(901 이상): 이 구간에 들어오면 화면이 고정되고, 세로로 스크롤하는 만큼 이야기가 옆으로 넘어감(가로 넘김).
 *   넘어가는 동안 오른쪽 사진 묶음과 왼쪽 글이 살짝 돌아가며(rotateY) 바뀜 — 각 장의 「지금 자리에서 얼마나 떨어졌나」(--d, -1 ~ 1)로 움직임.
 * 폰: 고정 없이 위아래로 쌓음.
 * 이야기마다 사진 구성은 다름(layout: duo · bleed · zigzag · wide), 글 자리는 늘 왼쪽.
 */
export type StoryShot = { img: string; cap: string };
export type Story = {
  layout: "duo" | "bleed" | "zigzag" | "wide";
  kicker: string;
  title: [string, string];
  desc: string;
  link: { href: string; label: string };
  shots: StoryShot[];
};

export default function DoorStory({ stories }: { stories: Story[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const w = wrap.current;
    const t = track.current;
    if (!w || !t) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const n = stories.length;
    const tick = () => {
      raf = 0;
      const slides = t.querySelectorAll<HTMLElement>(".dsh-slide");
      if (window.innerWidth <= 900) {
        t.style.transform = "";
        slides.forEach((s) => s.style.setProperty("--d", "0"));
        return;
      }
      const r = w.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      const pos = p * (n - 1); // 0 ~ n-1
      t.style.transform = `translate3d(${(-pos * 100) / n}%, 0, 0)`; // 11-26: 한 장 = 보이는 폭(스크롤바 뺀) — 100vw 는 스크롤바만큼 넘쳐서
      slides.forEach((s, i) => {
        const d = reduce ? 0 : Math.max(-1, Math.min(1, i - pos));
        s.style.setProperty("--d", String(d));
        s.style.setProperty("--ad", String(Math.abs(d))); // 11-27: 사진 드러남 정도(0 = 다 보임)
      });
      // 11-27: 사진 모양 — 세로로 긴 사진은 위 · 아래에서, 가로로 긴 사진은 옆에서 밀려 나오게(.is-tall / .is-wide)
      t.querySelectorAll<HTMLElement>(".dsh-pic").forEach((p) => {
        const tall = p.offsetHeight > p.offsetWidth;
        p.classList.toggle("is-tall", tall);
        p.classList.toggle("is-wide", !tall);
      });
      setCur(Math.round(pos));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [stories.length]);
  return (
    <div ref={wrap} className="dsh" data-no-sxr /* 11-27: 사이트 공통 흐려지며 나타남(디졸브)을 빼고 이 구간 자체 드러남만 */ style={{ ["--n" as string]: stories.length }}>
      <div className="dsh-stage">
        <div ref={track} className="dsh-track">
          {stories.map((s, i) => (
            <section key={s.kicker} className={`dsh-slide dsh-${s.layout}`} aria-label={s.title.join(" ")}>
              <div className="dsh-txt">
                <p className="dsh-no">
                  <b>{String(i + 1).padStart(2, "0")}</b> / {String(stories.length).padStart(2, "0")}
                </p>
                <p className="dsh-k">{s.kicker}</p>
                <h2>
                  <span>{s.title[0]}</span>
                  <b>{s.title[1]}</b>
                </h2>
                <p className="dsh-d">{s.desc}</p>
                <Link className="dsh-more" href={s.link.href}>
                  {s.link.label}
                  <svg viewBox="0 0 24 12" aria-hidden="true">
                    <path d="M0 6h22m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </Link>
              </div>
              <div className="dsh-pics">
                {s.shots.map((p, k) => (
                  <figure key={p.img} className={`dsh-pic dsh-pic-${k}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={`${p.cap} (AI 연출 이미지)`} loading="lazy" />
                    <figcaption>{p.cap}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ))}
        </div>
        <ol className="dsh-dots" aria-hidden="true">
          {stories.map((s, i) => (
            <li key={s.kicker} className={i === cur ? "on" : undefined} />
          ))}
        </ol>
      </div>
    </div>
  );
}
