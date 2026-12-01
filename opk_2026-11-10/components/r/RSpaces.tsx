"use client";

import Btn from "./Btn";
import { useCallback, useRef, useState } from "react";
import { useStep } from "./ScrollVars";

/**
 * 공간으로 찾아보기 (센트레빌 아스테리움 「Premium Educare」 참고)
 * 화면에 고정 — 왼쪽은 영문 작은 제목 · 큰 두 줄 · 가는 큰 번호와 선 · 갈색 제목 · 설명 (단계마다 흐림 → 또렷하게 바뀜),
 * 오른쪽 사진은 다음 단계 사진이 비스듬한 면으로 펼쳐지며 앞 사진을 덮는다.
 */
export type SpaceItem = { en: string; title: string; desc: string; img: string; href: string };

export default function RSpaces({ head, items }: { head: [string, string]; items: SpaceItem[] }) {
  const ref = useRef<HTMLElement>(null);
  const [k, setK] = useState(0);
  useStep(ref, useCallback((n: number) => setK(n), []));
  const it = items[k];
  // 11-10: 좌우 화살표 — 그 단계가 보이는 스크롤 위치로 (ScrollVars 진행도 계산과 같은 식)
  const goStep = (n: number) => {
    const el = ref.current;
    if (!el) return;
    const t = Math.max(0, Math.min(items.length - 1, n));
    const vh = window.innerHeight;
    const head = (Number(el.dataset.head || 0) * vh) / 100;
    const tail = (Number(el.dataset.tail || 0) * vh) / 100;
    const span = el.offsetHeight - vh - tail - head;
    const top = el.getBoundingClientRect().top + window.scrollY + head + ((t + 0.5) / items.length) * span;
    const w = window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } };
    if (w.__lenis) w.__lenis.scrollTo(top, { duration: 1.1 });
    else window.scrollTo({ top, behavior: "smooth" });
  };
  return (
    <section ref={ref} className="rp" data-sp data-steps={items.length} data-tail={100} data-cover data-head={85} style={{ height: `calc(${items.length * 80 + 60 + 100}vh + 85svh)` }} aria-label="공간으로 찾아보기">
      <div className="rp-stage" data-cover-stage>
        <div className="rp-text">
          {/* 11-10: 제목은 단계가 바뀌어도 그대로 (바뀌는 묶음 밖) */}
          <h2 className="rp-head">
            <span>{head[0]}</span>
            <b>{head[1]}</b>
          </h2>
          <div key={k} className="rp-swap">
            <p className="rp-en">{it.en}</p>
            <p className="rp-no">
              <span>{String(k + 1).padStart(2, "0")}</span>
              <i />
            </p>
            <h3>{it.title}</h3>
            <p className="rp-desc">{it.desc}</p>
            <Btn href={it.href}>자세히 보기</Btn>
          </div>
          <ol className="rp-dots" aria-hidden="true">
            {items.map((s, i) => (
              <li key={s.en} className={i === k ? "on" : ""}>
                {s.en}
              </li>
            ))}
          </ol>
        </div>
        <div className="rp-photo">
          {items.map((s, i) => (
            // 미리 다 받아 둔다 — 면적 0으로 숨어 있는 다음 사진이 늦게 받아져 펼쳐질 때 빈 화면이 보이지 않게
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s.img + i} src={s.img} alt="" decoding="async" className={i < k ? "past" : i === k ? "on" : ""} style={{ zIndex: i }} />
          ))}
          <span className="rp-tag">SPACE {String(k + 1).padStart(2, "0")}</span>
          <span className="rh-staged">AI 연출 이미지</span>
        </div>
        <div className="rp-arrows">
          <button type="button" onClick={() => goStep(k - 1)} disabled={k === 0} aria-label="이전 공간">
            <svg viewBox="0 0 64 16" aria-hidden="true"><path d="M63 8H1M9 1L1 8l8 7" /></svg>
          </button>
          <span className="rp-count"><b>{String(k + 1).padStart(2, "0")}</b> / {String(items.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => goStep(k + 1)} disabled={k === items.length - 1} aria-label="다음 공간">
            <svg viewBox="0 0 64 16" aria-hidden="true"><path d="M1 8h62M55 1l8 7-8 7" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
