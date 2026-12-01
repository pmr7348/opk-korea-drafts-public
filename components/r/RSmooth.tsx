"use client";

import Btn from "./Btn";
import { useCallback, useRef, useState } from "react";
import { useStep } from "./ScrollVars";

/**
 * 왜 이렇게 부드럽지? (일광 THE S 「OPEN CITY」 아래 돌아가는 목록 참고)
 * 화면에 고정된 채, 스크롤 한 단계마다 큰 영문 줄이 한 칸씩 올라간다. 가운데(지금) 줄만 진하고, 바로 아래에 사진 띠 + 답 한 줄.
 * 위 · 아래 이웃 줄은 흐리게, 그 밖은 숨김.
 */
export type SmoothItem = { en: string; q: string; a: string; img: string };

export default function RSmooth({ label, title, items, link }: { label: string; title: string; items: SmoothItem[]; link: { href: string; label: string } }) {
  const ref = useRef<HTMLElement>(null);
  const [k, setK] = useState(0);
  useStep(ref, useCallback((n: number) => setK(n), []));
  return (
    <section ref={ref} className="rs" data-sp data-steps={items.length} style={{ height: `${(items.length + 1) * 70}vh` }} aria-label={title}>
      <div className="rs-stage">
        <p className="rs-label">{label}</p>
        <h2 className="sr-only">{title}</h2>
        <div className="rs-list">
          {items.map((it, i) => {
            const d = i - k;
            return (
              <div key={it.en} className={`rs-row${d === 0 ? " on" : Math.abs(d) === 1 ? " near" : ""}`} style={{ "--d": d, "--b": d > 0 ? 1 : 0 } as React.CSSProperties} aria-hidden={d !== 0}>
                <span className="rs-no">{String(i + 1).padStart(2, "0")}</span>
                <b>{it.en}</b>
                <small>{it.q}</small>
              </div>
            );
          })}
          <div className="rs-band">
            {items.map((it, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={it.en} src={it.img} alt="" loading="lazy" className={i === k ? "on" : ""} />
            ))}
            <p key={k}>{items[k].a}</p>
          </div>
        </div>
        <p className="rs-count" aria-hidden="true">
          <b>{String(k + 1).padStart(2, "0")}</b> / {String(items.length).padStart(2, "0")}
        </p>
        <Btn href={link.href} className="rs-more">{link.label}</Btn>
      </div>
    </section>
  );
}
