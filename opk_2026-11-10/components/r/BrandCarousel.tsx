"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { BrandCard } from "./EntBrands";

/**
 * 11-16: 브랜드 카드 넘기기 — 가운데 카드 하나가 크게, 양옆 카드는 흐리게 살짝 보임. 4초마다 자동으로 다음 카드,
 * 마우스를 올리거나 키보드 초점이 있으면 멈춤. 아래 점 · 좌우 화살표로도 넘김. 터치는 좌우로 밀기.
 * 11-16: 무한 루프 — 카드 목록을 세 벌(앞 복제 · 진짜 · 뒤 복제) 깔고 가운데 벌에서 움직임.
 * 마지막 카드 다음엔 뒤 복제의 첫 카드로 그대로 오른쪽으로 넘어간 뒤, 움직임이 끝나면 보이지 않게 진짜 첫 카드 자리로 순간 이동.
 */
const AUTO_MS = 4000;

export default function BrandCarousel({ items }: { items: BrandCard[] }) {
  const n = items.length;
  const loop = n > 1;
  const all = loop ? [...items, ...items, ...items] : items;
  // pos: 세 벌 중 위치(가운데 벌 = n ~ 2n-1). 처음은 가운데 벌의 가운데 카드
  const [pos, setPos] = useState(loop ? n + Math.floor(n / 2) : 0);
  const [jump, setJump] = useState(false); // true 인 한 프레임은 움직임 없이 자리만 옮김
  const [hold, setHold] = useState(false);
  const cur = ((pos % n) + n) % n;
  const sx = useRef(0);
  const busy = useRef(false);

  const go = useCallback(
    (to: number) => {
      if (busy.current) return;
      busy.current = true;
      setJump(false);
      setPos(to);
    },
    [],
  );
  const next = useCallback(() => go(pos + 1), [go, pos]);
  const prev = useCallback(() => go(pos - 1), [go, pos]);
  // 점: 지금 카드에서 가장 가까운 방향으로
  const goIdx = (k: number) => {
    if (k === cur) return;
    go(pos + (k - cur));
  };

  // 움직임이 끝나면 — 복제 벌에 있으면 가운데 벌 같은 카드로 순간 이동
  const settle = useCallback(() => {
    busy.current = false;
    if (loop && (pos >= 2 * n || pos < n)) {
      setJump(true);
      setPos(n + (((pos % n) + n) % n));
    }
  }, [loop, pos, n]);
  const onEnd = (e: React.TransitionEvent) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    settle();
  };
  // 순간 이동 다음 프레임에 움직임 다시 켬
  useEffect(() => {
    if (!jump) return;
    const t = window.setTimeout(() => setJump(false), 60);
    return () => window.clearTimeout(t);
  }, [jump]);
  // 혹시 transitionend 를 못 받으면(탭 숨김 등) — 움직임 시간(.9초) 뒤에 같은 정리
  useEffect(() => {
    if (jump) return;
    const t = window.setTimeout(settle, 1000);
    return () => window.clearTimeout(t);
  }, [pos, jump, settle]);

  useEffect(() => {
    if (hold || !loop || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(next, AUTO_MS);
    return () => window.clearTimeout(t);
  }, [pos, hold, loop, next]);

  return (
    <div
      className="bcr"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
      onTouchStart={(e) => (sx.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - sx.current;
        if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
      }}
    >
      <ul className={`bcr-track${jump ? " bcr-jump" : ""}`} style={{ "--i": pos } as React.CSSProperties} onTransitionEnd={onEnd} aria-live="polite">
        {all.map((b, k) => {
          const on = k === pos;
          const body = (
            <>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.img} alt="" loading="lazy" />
              </figure>
              <div className="bcr-txt">
                <p className="bcr-sub">{b.sub}</p>
                <p className="bcr-logo">
                  {b.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={b.logo} alt={b.name} />
                  ) : (
                    <b>{b.name}</b>
                  )}
                </p>
                <p className="bcr-quote">{b.desc}</p>
                {b.href && (
                  <span className="bcr-more">
                    파트너 조건 보기
                    <i aria-hidden="true">→</i>
                  </span>
                )}
              </div>
            </>
          );
          return (
            <li key={`${k}-${b.name}`} className={on ? "on" : undefined} aria-hidden={!on} onClick={() => !on && go(k)}>
              {b.href ? (
                <Link href={b.href} tabIndex={on ? 0 : -1}>
                  {body}
                </Link>
              ) : (
                <div>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="bcr-nav">
        <button type="button" onClick={prev} aria-label="이전 브랜드">
          <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg>
        </button>
        <ol className="bcr-dots">
          {items.map((b, k) => (
            <li key={b.name}>
              <button type="button" className={k === cur ? "on" : undefined} onClick={() => goIdx(k)} aria-label={`${k + 1}번째 브랜드`} aria-current={k === cur}>
                <i key={k === cur ? pos : undefined} style={k === cur && !hold ? ({ animationDuration: `${AUTO_MS}ms` } as React.CSSProperties) : undefined} />
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={next} aria-label="다음 브랜드">
          <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
        </button>
      </div>
    </div>
  );
}
