"use client";

import { useState } from "react";

export default function Gallery({ shots }: { shots: { src: string; pos?: string; cap: string; staged?: boolean }[] }) {
  const [i, setI] = useState(0);
  const s = shots[i];
  return (
    <div>
      <div className="media gal-main">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.src} alt={s.cap} style={{ objectPosition: s.pos }} />
        {s.staged && <span className="staged-mark">AI 연출 이미지</span>}
      </div>
      <div className="gal-thumbs" role="tablist" aria-label="사진 고르기">
        {shots.map((x, n) => (
          <button key={n} role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={x.cap}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.src} alt="" style={{ objectPosition: x.pos }} />
          </button>
        ))}
      </div>
      <p className="gal-cap">
        {i + 1} / {shots.length} · {s.cap}
      </p>
    </div>
  );
}
