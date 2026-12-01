"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * 고정 사진 + 차례로 올라오는 글 — 스크롤리텔링의 기본 장면.
 * 한쪽에 사진이 화면에 붙어 있고(sticky), 다른 쪽 글 덩어리가 하나씩 화면 가운데를 지날 때마다
 * 사진이 그 단계의 것으로 바뀐다(겹쳐 서서히). 사진 구석에 「02 / 04」와 단계 막대.
 */
export type Step = { k?: string; title: ReactNode; body: ReactNode; img: string; tag?: string };

export default function StorySteps({ steps, side = "left", label }: { steps: Step[]; side?: "left" | "right"; label?: string }) {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className={`sst sst-${side}`}>
      <div className="sst-media">
        <div className="sst-frame">
          {steps.map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s.img + i} src={s.img} alt="" className={i === on ? "on" : i < on ? "past" : ""} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
          ))}
          <p className="sst-count">
            <b>{String(on + 1).padStart(2, "0")}</b> / {String(steps.length).padStart(2, "0")}
            {label && <span> — {label}</span>}
          </p>
          {/* 로고 o 모양 진행 고리 — 단계만큼 차오름 */}
          <span className="sst-ring o-ring" aria-hidden="true" style={{ ["--f" as string]: (on + 1) / steps.length }} />
        </div>
      </div>
      <div className="sst-text">
        {steps.map((s, i) => (
          <div key={i} ref={(el) => { refs.current[i] = el; }} data-i={i} className={`sst-step${i === on ? " on" : ""}`}>
            {s.k && <p className="sst-k">{s.k}</p>}
            <h3>{s.title}</h3>
            <div className="sst-body">{s.body}</div>
            {s.tag && <p className="sst-tag">{s.tag}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
