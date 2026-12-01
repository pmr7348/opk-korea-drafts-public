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

export default function RSmooth({ label, title, items, link, cover = true, coverNext = true, heading }: { label: string; title: string; items: SmoothItem[]; link: { href: string; label: string }; cover?: boolean; coverNext?: boolean; heading?: [string, string] }) {
  // coverNext=false (11-16 홈): 다음 구간이 덮으며 올라오지 않으니 끝 고정 시간(85svh)도 없음
  const ref = useRef<HTMLElement>(null);
  const [k, setK] = useState(0);
  useStep(ref, useCallback((n: number) => setK(n), []));
  return (
    // 11-16: cover=false — 앞 구간(8가지 방식) 위를 덮으며 올라오지 않고 그냥 이어짐 (홈: 사이에 무드보드 · 30년 세 칸이 들어가서)
    <section ref={ref} className={`rs${heading ? " rs-centered" : ""}`} data-sp data-steps={items.length} data-cover={cover || undefined} data-head={cover ? 85 : undefined} data-tail={coverNext ? 85 : undefined} style={{ height: `calc(${(items.length + 1) * 50}vh + ${(cover ? 85 : 0) + (coverNext ? 85 : 0)}svh)` }} aria-label={title}>
      <div className="rs-stage" data-cover-stage={cover || undefined}>
        {/* 11-16: heading 이 있으면 위에 보이는 제목(표지 · 큰 줄 · 작은 줄), 없으면 예전처럼 왼쪽 위 작은 표지 */}
        {heading ? (
          // 11-16: 다른 구간 제목과 같은 결 — 왼쪽 정렬, 초록 표지 + 지금 몇 번째인지(01 / 05), 아래 가는 선
          <div className="rs-head">
            <p className="rs-head-k">
              <span>WHY SO SMOOTH</span>
              <span className="rs-head-n" aria-hidden="true">
                <b>{String(k + 1).padStart(2, "0")}</b> / {String(items.length).padStart(2, "0")}
              </span>
            </p>
            <h2>{heading[0]}</h2>
            <p>{heading[1]}</p>
          </div>
        ) : (
          <>
            <p className="rs-label">{label}</p>
            <h2 className="sr-only">{title}</h2>
          </>
        )}
        <div className="rs-list">
          {items.map((it, i) => {
            const d = i - k;
            return (
              <div key={it.en} className={`rs-row${d === 0 ? " on" : Math.abs(d) === 1 ? " near" : ""}${d < 0 ? " prev" : ""}`} style={{ "--d": d, "--b": d > 0 ? 1 : 0 } as React.CSSProperties} aria-hidden={d !== 0}>
                <span className="rs-no">{String(i + 1).padStart(2, "0")}</span>
                <b>{it.q}</b>
                <small>{it.en}</small>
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
