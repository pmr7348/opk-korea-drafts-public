"use client";

import { useState } from "react";
import AsciiFeed from "./AsciiFeed";

/**
 * 왜 이렇게 부드럽지? — 왼쪽 질문 넷(터미널 명령처럼 > Q.01), 고른 질문의 답이 한 글자씩 찍히고
 * 오른쪽 아스키 화면이 그 부품 영상/사진으로 바뀐다. 올리거나 누르면 바뀜.
 */
export type WhyRow = { q: string; a: string; tags: string[]; src: string; kind: "video" | "image" };

export default function AsciiWhy({ items }: { items: WhyRow[] }) {
  const [on, setOn] = useState(0);
  const cur = items[on];
  return (
    <div className="asy">
      <ol className="asy-l">
        {items.map((it, i) => (
          <li key={it.q} className={i === on ? "on" : ""}>
            <button type="button" onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-expanded={i === on}>
              <span className="asy-n">&gt; Q.{String(i + 1).padStart(2, "0")}</span>
              <span className="asy-q">{it.q}</span>
            </button>
            <div className="asy-a" hidden={i !== on}>
              <p key={on}>{it.a}</p>
              <ul>
                {it.tags.map((t) => (
                  <li key={t}>[{t}]</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <div className="asy-r">
        <p className="asy-k">
          <span>FEED</span> {String(on + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")} — {cur.tags[0]}
        </p>
        <AsciiFeed key={cur.src} src={cur.src} kind={cur.kind} cols={110} className="asy-f" label={cur.q} />
      </div>
    </div>
  );
}
