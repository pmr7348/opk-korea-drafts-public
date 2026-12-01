"use client";

import { useState } from "react";
import RippleFeed from "./RippleFeed";

/**
 * 왜 이렇게 부드럽지? — 왼쪽 질문 넷, 고르면 오른쪽 수면 가운데에 큰 물방울이 떨어지며 그 부품 사진/영상으로 바뀐다.
 */
export type WhyRow = { q: string; a: string; tags: string[]; src: string; kind: "video" | "image" };

export default function RippleWhy({ items }: { items: WhyRow[] }) {
  const [on, setOn] = useState(0);
  const cur = items[on];
  return (
    <div className="rpy">
      <ol className="rpy-l">
        {items.map((it, i) => (
          <li key={it.q} className={i === on ? "on" : ""}>
            <button type="button" onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-expanded={i === on}>
              <span className="rpy-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="rpy-q">{it.q}</span>
            </button>
            <div className="rpy-a" aria-hidden={i !== on}>
              <div>
                <p>{it.a}</p>
                <ul>
                  {it.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="rpy-r">
        <RippleFeed src={cur.src} kind={cur.kind} className="rpy-f" label={cur.q} strength={0.08} idle={4} />
        <p className="rpy-cap">
          <span>{String(on + 1).padStart(2, "0")}</span> {cur.tags[0]}
        </p>
      </div>
    </div>
  );
}
