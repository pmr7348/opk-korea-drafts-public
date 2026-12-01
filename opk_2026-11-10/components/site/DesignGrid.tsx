"use client";

import Link from "next/link";
import { useState } from "react";
import type { Design } from "@/content/site";

export default function DesignGrid({ designs }: { designs: Design[] }) {
  const spaces = Array.from(new Set(designs.map((d) => d.space)));
  const [space, setSpace] = useState<string>("전체");
  const shown = space === "전체" ? designs : designs.filter((d) => d.space === space);
  return (
    <>
      <div className="chips" role="group" aria-label="공간 고르기" style={{ marginBottom: 28 }}>
        {["전체", ...spaces].map((s) => (
          <button key={s} className={`chip${s === space ? " on" : ""}`} aria-pressed={s === space} onClick={() => setSpace(s)}>
            {s}
          </button>
        ))}
      </div>
      <ul className="grid g4">
        {shown.map((d) => (
          <li key={d.slug}>
            <Link href={`/doors/${d.method}/${d.slug}`} className="dcard">
              <div className="media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.image.src} alt={`${d.space} / ${d.name}`} style={{ objectPosition: d.image.pos }} loading="lazy" />
                <span className="staged-mark">AI 연출 이미지</span>
              </div>
              <p className="space">{d.space}</p>
              <h3>{d.name}</h3>
              <p>{d.mood}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
