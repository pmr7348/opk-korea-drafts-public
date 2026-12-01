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
  return (
    <section ref={ref} className="rp" data-sp data-steps={items.length} data-tail={100} style={{ height: `${items.length * 80 + 60 + 100}vh` }} aria-label="공간으로 찾아보기">
      <div className="rp-stage">
        <div className="rp-text">
          <div key={k} className="rp-swap">
            <p className="rp-en">{it.en}</p>
            <h2>
              <span>{head[0]}</span>
              <b>{head[1]}</b>
            </h2>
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
          <span className="rh-staged">연출 이미지</span>
        </div>
      </div>
    </section>
  );
}
