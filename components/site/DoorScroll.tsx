"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/**
 * 방식 페이지 첫 화면 — 스크롤하면 문이 그 방식대로 열린다.
 * 화면은 고정(sticky)되고, 섹션을 지나가는 동안 진행률(0→1)에 따라 문짝이 움직인다.
 * 유리는 흐린 유리로 그려서, 문이 열릴수록 뒤 공간이 또렷해진다.
 */

type Kind = "perfect-sliding" | "two-panel-sliding" | "bi-parting-sliding" | "pocket" | "hidden-hanger" | "folding" | "pivot" | "swing";

const PANELS: Record<Kind, number> = {
  "perfect-sliding": 3,
  "two-panel-sliding": 2,
  "bi-parting-sliding": 2,
  pocket: 1,
  "hidden-hanger": 1,
  folding: 4,
  pivot: 1,
  swing: 1,
};

/** 개구부 가로 ÷ 세로 — 문짝 한 장 폭 약 0.9m · 높이 2.2m 기준 (짝 수만큼 넓어진다) */
const OPEN_RATIO: Record<number, number> = { 1: 0.46, 2: 0.82, 3: 1.12, 4: 1.4 };

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function panelStyle(kind: Kind, i: number, n: number, p: number): React.CSSProperties {
  const w = 100 / n; // % of opening
  const base: React.CSSProperties = { left: `${i * w}%`, width: `${w}%` };
  switch (kind) {
    case "perfect-sliding": // 모두 왼쪽 첫 짝 자리로 겹친다
      return { ...base, transform: `translateX(${-i * 100 * p + i * 6 * p}%)`, zIndex: 10 - i };
    case "two-panel-sliding": // 오른쪽 짝이 왼쪽 짝 뒤로
      return { ...base, transform: `translateX(${i === 1 ? -100 * p : 0}%)`, zIndex: i === 1 ? 1 : 2 };
    case "bi-parting-sliding": // 가운데에서 양쪽으로
      return { ...base, transform: `translateX(${(i === 0 ? -1 : 1) * 96 * p}%)` };
    case "pocket": // 벽 속으로 (개구부 밖은 잘림)
      return { ...base, transform: `translateX(${-100 * p}%)` };
    case "hidden-hanger": // 매달린 채 벽 앞으로 미끄러짐
      return { ...base, transform: `translateX(${102 * p}%)` };
    case "folding": {
      // 접히며 왼쪽으로 모인다
      const k = 1 - 0.82 * p;
      const dir = i % 2 === 0 ? 1 : -1;
      return {
        left: `${i * w * k}%`,
        width: `${w}%`,
        transform: `perspective(1400px) rotateY(${dir * 72 * p}deg) scaleX(${0.4 + 0.6 * k})`,
        transformOrigin: i % 2 === 0 ? "left center" : "right center",
      };
    }
    case "pivot": // 가운데 축(약 1/3 지점)으로 회전
      return { ...base, transform: `perspective(1600px) rotateY(${-82 * p}deg)`, transformOrigin: "34% 50%" };
    case "swing": // 한쪽 경첩으로 밀어 연다
      return { ...base, transform: `perspective(1600px) rotateY(${-100 * p}deg)`, transformOrigin: "0% 50%" };
  }
}

export default function DoorScroll({
  kind,
  name,
  alias,
  how,
  lead,
  smooth,
  image,
  imagePos,
  frame,
  beyond,
  crumbs,
}: {
  kind: string;
  name: string;
  alias: string;
  how: string;
  lead: string;
  smooth: string;
  image: string;
  imagePos?: string;
  /** 사진 속 문틀 자리 (사진 기준 %) — 있으면 그린 문을 거기에 정확히 얹는다 */
  frame?: { x0: number; y0: number; x1: number; y1: number };
  /** 문틀 안(문 너머)에 보일 다른 방 사진 */
  beyond?: string;
  crumbs: React.ReactNode;
}) {
  const k = (kind in PANELS ? kind : "two-panel-sliding") as Kind;
  const n = PANELS[k];
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const [reduced, setReduced] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [box, setBox] = useState<React.CSSProperties | null>(null);

  // 사진이 화면을 꽉 채울 때(object-fit: cover, 가운데 기준) 문틀이 화면 어디에 오는지 계산
  useEffect(() => {
    if (!frame) return;
    const place = () => {
      const st = stageRef.current, im = imgRef.current;
      if (!st || !im || !im.naturalWidth) return;
      const W = st.clientWidth, H = st.clientHeight;
      const sc = Math.max(W / im.naturalWidth, H / im.naturalHeight);
      const w = im.naturalWidth * sc, h = im.naturalHeight * sc;
      const ox = (W - w) / 2, oy = (H - h) / 2;
      setBox({
        left: ox + (w * frame.x0) / 100,
        top: oy + (h * frame.y0) / 100,
        width: (w * (frame.x1 - frame.x0)) / 100,
        height: (h * (frame.y1 - frame.y0)) / 100,
        right: "auto",
        bottom: "auto",
        aspectRatio: "auto",
        maxWidth: "none",
      });
    };
    const im = imgRef.current;
    if (im && !im.complete) im.addEventListener("load", place, { once: true });
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [frame]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      // 앞 10% 는 닫힌 채로 머문다
      const raw = total > 0 ? -r.top / total : 0;
      setP(ease(clamp((raw - 0.08) / 0.72)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const clipped = k === "pocket" || k === "two-panel-sliding" || k === "perfect-sliding";
  const caption = p < 0.15 ? "스크롤해서 문을 열어 보세요" : p < 0.9 ? how : smooth;

  return (
    <section ref={ref} className={`ds${reduced ? " ds-static" : ""}`} aria-label={`${name} 여는 모습`}>
      <div className="ds-stage" ref={stageRef}>
        {/* 사진 · 문은 함께 살짝 줌아웃 (문틀 위치가 어긋나지 않게 같은 상자 안에서) */}
        <div className="ds-scene" style={{ transform: `scale(${1.08 - 0.08 * p})`, transformOrigin: frame ? `${(frame.x0 + frame.x1) / 2}% ${(frame.y0 + frame.y1) / 2}%` : "70% 60%" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={imgRef} className="ds-room" src={image} alt="" style={{ objectPosition: frame ? "50% 50%" : imagePos }} />

        <div
          className={`ds-opening${clipped ? " clip" : ""}${frame ? " framed" : ""}`}
          style={{ ["--shade" as string]: String(0.52 - 0.22 * p), aspectRatio: String(OPEN_RATIO[n] ?? 1), ...(frame ? box ?? { visibility: "hidden" } : null) }}
        >
          {beyond && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="ds-beyond" src={beyond} alt="" />
          )}
          {(k === "pocket" || k === "hidden-hanger" || k.includes("sliding") || k === "folding") && <span className="ds-rail" />}
          {Array.from({ length: n }, (_, i) => (
            <div key={i} className="ds-panel" style={panelStyle(k, i, n, p)}>
              <span className="ds-glass" />
              {(k === "swing" || k === "pivot" || k === "pocket" || k === "hidden-hanger") && <span className="ds-handle" />}
            </div>
          ))}
        </div>
        </div>

        <div className="ds-copy wrap">
          <div className="ds-crumbs">{crumbs}</div>
          <div className="ds-text">
            <p className="ds-alias">{alias}</p>
            <h1>{name}</h1>
            <p className="ds-lead">{lead}</p>
            <div className="ds-meter" aria-hidden="true">
              <span style={{ transform: `scaleX(${p})` }} />
            </div>
            <p className="ds-cap" aria-live="polite">
              {reduced ? how : caption}
            </p>
            {reduced && (
              <button className="btn btn-white-line" style={{ marginTop: 16 }} onClick={() => setP((v) => (v > 0.5 ? 0 : 1))}>
                {p > 0.5 ? "문 닫기" : "문 열어 보기"}
              </button>
            )}
          </div>
          <Link href="/showroom/consult" className="ds-cta btn btn-white">
            상담 신청
          </Link>
        </div>
        <span className="staged-mark" style={{ left: 16, bottom: 14 }}>AI 연출 이미지 / 움직임은 도식입니다</span>
      </div>
    </section>
  );
}
