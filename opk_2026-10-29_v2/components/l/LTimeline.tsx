"use client";

import { useEffect, useRef } from "react";
import { clamp01 } from "./rand";
import { fpProgress } from "./LFull";

/**
 * 1996 → 2027 연표 — 가로 한 줄 위에 한 해마다 점 하나(31개 + 계획 1). 스크롤하면 선이 왼쪽부터 그어지고 점이 차례로 찍힌다.
 * 큰 점 = 일어난 일(설립 · 30년 · 쇼룸), 지금(2026)은 로고 초록 점, 계획(2027)은 점선 · 빈 점.
 */
const FROM = 1996;
const TO = 2027;
const EVENTS = [
  { y: 1996, en: "Founded", ko: "롤러 · 댐퍼 부품 회사로 시작 — 이후 30년, 연구 · 금형 · 가공 · 조립을 한곳에서" },
  { y: 2026, en: "Paju showroom", ko: "한국 직영 쇼룸 준비 중", now: true },
  { y: 2027, en: "OPK Korea launch", ko: "계획 — 확정되지 않음", plan: true },
];

export default function LTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 화면 아래 95% 에서 시작해 화면 높이 45% 만큼 내리면 다 찬다 — 다 찬 모습을 오래 보도록(10-29)
      el.style.setProperty("--p", (fpProgress(el) ?? clamp01((vh * 0.95 - r.top) / (vh * 0.45))).toFixed(4));
    };
    const on = () => !raf && (raf = requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const years = Array.from({ length: TO - FROM + 1 }, (_, i) => FROM + i);
  const at = (y: number) => ((y - FROM) / (TO - FROM)) * 100;
  return (
    <div ref={ref} className="ltl" role="list" aria-label="1996년부터의 연표">
      <div className="ltl-axis" aria-hidden="true">
        <i className="ltl-line" />
        {years.map((y) => (
          <i key={y} className={`ltl-yr${y % 5 === 0 || y === FROM ? " t" : ""}${y > 2026 ? " plan" : ""}`} style={{ left: `${at(y)}%`, ["--k" as string]: (y - FROM) / (TO - FROM) }}>
            {(y % 5 === 0 || y === FROM) && <b>{y}</b>}
          </i>
        ))}
      </div>
      {EVENTS.map((e, i) => (
        <div
          key={e.y}
          role="listitem"
          className={`ltl-ev${e.now ? " now" : ""}${e.plan ? " plan" : ""}${i % 2 ? " up" : ""}${e.y > 2010 ? " end" : ""}`}
          style={{ left: `${at(e.y)}%`, ["--k" as string]: (e.y - FROM) / (TO - FROM) }}
        >
          <i className="ltl-dot" aria-hidden="true" />
          <i className="ltl-stem" aria-hidden="true" />
          <p className="ltl-y">{e.y}</p>
          <p className="ltl-en">{e.en}</p>
          <p className="ltl-ko">{e.ko}</p>
        </div>
      ))}
    </div>
  );
}
