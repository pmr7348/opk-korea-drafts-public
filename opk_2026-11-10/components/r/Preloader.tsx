"use client";

import { useEffect, useRef, useState } from "react";
import { O_D, REST_D } from "./logoPath";

/**
 * 첫 방문 프리로더 — (11-27) o 바퀴가 굴러 들어오며 로고가 생겨나고, 아래 선이 0 → 100으로 차면 흰 막이 위로 걷힌다.
 * 걷히면 홈 첫 화면(액자 속 사진)이 바로 이어진다. 페이지를 새로 불러올 때(첫 접속 · 새로고침)마다 — 레이아웃에 있어서 사이트 안 이동 때는 다시 나오지 않는다.
 * 최소 2.4초는 보여 주고, 페이지가 늦어도 최대 6초면 걷힌다.
 */
const MIN = 2700; // 11-19: o 회전이 끝난 뒤 걷히게 2.4 → 2.7초
const MAX = 6000;

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"run" | "out" | "gone">("run");
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("pl-lock");
    const t0 = performance.now();
    let done = false;
    let raf = 0;
    // 숫자 · 선 — 시간과 페이지 불러오기 중 늦은 쪽을 따라간다
    const tick = () => {
      const loaded = document.readyState === "complete";
      const t = performance.now() - t0;
      const p = Math.min(1, loaded ? t / MIN : Math.min(0.9, t / MAX));
      ref.current?.style.setProperty("--pl", p.toFixed(3));
      const n = ref.current?.querySelector(".pl-n");
      if (n) n.textContent = String(Math.round(p * 100)).padStart(3, "0");
      if (p >= 1 || t > MAX) return finish();
      raf = requestAnimationFrame(tick);
    };
    const finish = () => {
      if (done) return;
      done = true;
      setState("out");
      html.classList.remove("pl-lock");
      window.scrollTo(0, 0);
      setTimeout(() => setState("gone"), 1300);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("pl-lock");
    };
  }, []);

  if (state === "gone") return null;
  return (
    <>
      <div ref={ref} className={`pl${state === "out" ? " out" : ""}`} aria-hidden="true">
        {/* 11-27 a-2: 연필 스케치 → 바퀴 모션. o(바퀴)가 오른쪽 끝에서 레일 위를 굴러 들어오며, 지나간 자리에 p · k 가 생겨남.
            마지막은 OPK 댐퍼처럼 천천히 멈춤(soft close). 레일 선은 바퀴가 멈춘 뒤 사라짐 */}
        <svg className="pl-logo" viewBox="-6 -6 365 207">
          <defs>
            {/* 원래 로고 색 — 검정 + k 반원만 초록 (반원 평평한 면 x≈320 / 353) */}
            <linearGradient id="pl-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="353" y2="0">
              <stop offset="0.906" stopColor="#151715" />
              <stop offset="0.906" stopColor="#6eb92b" />
            </linearGradient>
            {/* 바퀴 가운데보다 오른쪽만 보이게 — 바퀴와 같은 움직임으로 왼쪽으로 열림 */}
            <clipPath id="pl-wake">
              <rect className="pl-wake" x="56" y="-10" width="320" height="220" />
            </clipPath>
          </defs>
          <path className="pl-rail" d="M-4 152.2H357" pathLength={1} />
          <path className="pl-rest" d={REST_D} fillRule="evenodd" fill="url(#pl-grad)" clipPath="url(#pl-wake)" />
          <g className="pl-roll">
            <path className="pl-o" d={O_D} fill="#151715" />
          </g>
        </svg>
        <div className="pl-bar">
          <span>OPK KOREA / SINCE 1996</span>
          <i />
          <b className="pl-n">000</b>
        </div>
      </div>
    </>
  );
}
