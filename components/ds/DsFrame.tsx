"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 실제 부품 미리보기 — /ds-frame/{demo} 를 iframe 으로(사이트 CSS 그대로). 높이는 안쪽 FrameSize 가 알려 줌.
 * 폭 버튼: 「PC」(본문 폭) / 「폰 390」. wide 를 주면 PC 는 그 폭(예: 1280)으로 그린 뒤 본문 폭에 맞게 줄여 보여 줌(헤더처럼 넓은 부품)
 */
export default function DsFrame({ demo, label, minH = 160, mobile = true, wide, bare = false }: { demo: string; label?: string; minH?: number; mobile?: boolean; wide?: number; bare?: boolean }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(minH);
  const [w, setW] = useState<"full" | "390">("full");
  const [cw, setCw] = useState(0);
  const src = `/ds-frame/${demo}`;
  const kRef = useRef(1);
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.source !== ref.current?.contentWindow) return;
      if (typeof e.data?.h === "number") {
        setH(Math.max(minH, e.data.h));
        // 높이를 알려 올 때마다 축소 비율도 다시 보냄 — load 보다 FrameSize 가 늦게 준비되면 번호 크기가 안 돌아오던 것
        ref.current?.contentWindow?.postMessage({ dsScale: kRef.current }, location.origin);
      }
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, [minH]);
  useEffect(() => {
    if (!stage.current) return;
    const ro = new ResizeObserver(([e]) => setCw(e.contentRect.width));
    ro.observe(stage.current);
    return () => ro.disconnect();
  }, []);
  // 11-24 시각 QA: 폰 폭(600 미만)에서는 줄이지 않고 그 폭 그대로(폰 헤더) — 27%로 줄어 읽을 수 없던 것
  const scaled = !!wide && w === "full" && cw >= 600 && cw < wide;
  const k = scaled ? cw / wide! : 1;
  kRef.current = k;
  // 줄인 미리보기 안의 구조 번호는 원래 크기로 보이게 축소 비율을 알려 줌(FrameSize 가 --ds-unscale 로)
  useEffect(() => {
    const send = () => ref.current?.contentWindow?.postMessage({ dsScale: k }, location.origin);
    send();
    const el = ref.current;
    el?.addEventListener("load", send);
    return () => el?.removeEventListener("load", send);
  }, [k]);
  return (
    <figure className={`ds-frame${bare ? " bare" : ""}`}>
      <div className="ds-frame-bar" hidden={bare}>
        <span>
          {label ?? "미리보기"}
          {scaled && <em className="ds-frame-scale"> {wide}px 화면을 {Math.round(k * 100)}%로</em>}
        </span>
        {mobile && (
          <span className="ds-frame-w" role="group" aria-label="미리보기 폭">
            <button type="button" aria-pressed={w === "full"} onClick={() => setW("full")}>
              PC
            </button>
            <button type="button" aria-pressed={w === "390"} onClick={() => setW("390")}>
              폰 390
            </button>
          </span>
        )}
        <a href={src} target="_blank" rel="noreferrer">
          새 창 ↗
        </a>
      </div>
      <div ref={stage} className="ds-frame-stage" style={scaled ? { height: h * k, overflow: "hidden", justifyContent: "flex-start" } : undefined}>
        <iframe
          ref={ref}
          src={src}
          title={label ?? demo}
          loading="lazy"
          style={scaled ? { height: h, width: wide, transform: `scale(${k})`, transformOrigin: "0 0", flex: "none" } : { height: h, width: w === "full" ? "100%" : 390 }}
        />
      </div>
    </figure>
  );
}
