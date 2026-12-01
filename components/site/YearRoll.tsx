"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 무신사 회사 소개(corp.musinsa.com)의 연혁처럼 — 검은 화면에 아주 큰 얇은 연도가 계량기처럼 굴러가고,
 * 뒤에는 그 시절 사진이 어둡게 깔리고, 아래에 한 줄 설명. 스크롤로 진행한다.
 * stops: 연도마다 머무는 자리. 사이 구간에서는 연도가 한 해씩 굴러 올라간다.
 */
export type YearStop = { year: number; caption: string; photo: string };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** 계량기 한 칸 — v는 연속값(예: 7.4면 7과 8 사이) */
function Wheel({ v }: { v: number }) {
  const d = ((v % 10) + 10) % 10;
  return (
    <span className="yr-wheel">
      {/* 9 → 0으로 넘어갈 때 끊기지 않게 맨 끝에 0을 하나 더 */}
      <span className="yr-strip" style={{ transform: `translateY(${(-d * 100) / 11}%)` }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, k) => (
          <span key={k}>{n}</span>
        ))}
      </span>
    </span>
  );
}

export default function YearRoll({ id, cam, stops, segments }: { id?: string; cam?: string; stops: YearStop[]; segments?: { from: number; caption: string; photo: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const n = stops.length;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(clamp(-r.top / Math.max(1, r.height - window.innerHeight)));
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
    };
  }, []);

  // 구간: 머묾(hold) — 굴러감(roll) — 머묾 … 각 연도마다 같은 길이
  const span = n - 1;
  const x = p * span; // 0 → n-1
  const i = Math.min(span - 1, Math.floor(x));
  const f = x - i;
  const t = ease(clamp((f - 0.3) / 0.5)); // 앞 30%는 머물고, 가운데 50% 동안 굴러간다
  const a = stops[Math.max(0, i)], b = stops[Math.min(n - 1, i + 1)];
  const year = n === 1 ? a.year : a.year + (b.year - a.year) * t;
  // 지금 보일 설명 · 사진: 굴러가는 중간에는 segments(있으면)가 끼어든다
  const rolling = n > 1 && t > 0.05 && t < 0.95;
  const seg = rolling && segments?.find((s) => s.from === a.year);
  const cur = seg ? { caption: seg.caption, photo: seg.photo } : t >= 0.95 ? b : a;
  const photos = [...stops.map((s) => s.photo), ...(segments ?? []).map((s) => s.photo)];

  // 자리마다 계량기 값: 일의 자리는 연속, 윗자리는 아랫자리가 9→0으로 넘어갈 때만 함께 굴러간다
  const places = String(Math.round(Math.max(...stops.map((s) => s.year)))).length;
  const wheels = Array.from({ length: places }, (_, k) => {
    const pow = Math.pow(10, places - 1 - k);
    const whole = Math.floor(year / pow);
    const rem = year - whole * pow; // 아랫자리 나머지
    const carry = pow === 1 ? rem : clamp(rem - (pow - 1)); // 마지막 한 칸 동안만 같이 굴러감
    return whole + carry;
  });

  return (
    <section ref={ref} id={id} data-cam={cam} className="yr" style={{ height: `${n * 110 + 40}vh` }} aria-label={`${stops[0].year}년부터 ${stops[n - 1].year}년까지`}>
      <div className="yr-stage">
        {Array.from(new Set(photos)).map((src) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt="" className={`yr-bg${src === cur.photo ? " on" : ""}`} />
        ))}
        <div className="yr-shade" />
        <p className="yr-num" aria-hidden="true">
          {wheels.map((v, k) => (
            <Wheel key={k} v={v} />
          ))}
        </p>
        <p className="sr-only">{Math.round(year)}</p>
        <p className="yr-cap" key={cur.caption}>
          {cur.caption}
        </p>
      </div>
    </section>
  );
}
