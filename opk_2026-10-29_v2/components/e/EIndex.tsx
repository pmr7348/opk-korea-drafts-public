"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { mix } from "./Mix";

/**
 * 목차형 줄 목록 — 잡지 차례처럼 번호 · 큰 이름(산세리프 + 세리프 이탤릭) · 짧은 설명 · 화살표.
 * 줄에 올리면 그 줄의 사진이 마우스를 따라다닌다 (터치 기기에선 사진 없이 목록만).
 */
export type IndexRow = { href: string; name: string; desc: string; tag: string; img: string };

export default function EIndex({ rows }: { rows: IndexRow[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(-1);

  const move = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    box.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
    box.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div className="e-idx" onMouseMove={move} onMouseLeave={() => setCur(-1)}>
      <ol>
        {rows.map((r, i) => (
          <li key={r.href} data-rv style={{ ["--d" as string]: `${i * 0.05}s` }}>
            <Link href={r.href} onMouseEnter={() => setCur(i)} className={cur === i ? "on" : cur >= 0 ? "dim" : undefined}>
              <span className="e-idx-n">({String(i + 1).padStart(2, "0")})</span>
              <span className="e-idx-t">{mix(r.name)}</span>
              <span className="e-idx-d">{r.desc}</span>
              <span className="e-idx-g">{r.tag} ↗</span>
            </Link>
          </li>
        ))}
      </ol>
      <div ref={box} className={`e-idx-ph${cur >= 0 ? " on" : ""}`} aria-hidden="true">
        {rows.map((r, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={r.href} src={r.img} alt="" className={cur === i ? "on" : undefined} loading="lazy" />
        ))}
      </div>
    </div>
  );
}
