"use client";

import Dropdown from "@/components/g/Dropdown"; // 11-19: 디자인 고르기 — 공통 드롭다운
import { useState } from "react";
import type { Design } from "@/content/site";

/** 두 디자인 비교 (가) — 1차 포함 여부 미정 */
export default function CompareDesigns({ designs }: { designs: Design[] }) {
  const [a, setA] = useState(0);
  const [b, setB] = useState(Math.min(1, designs.length - 1));
  const sides = [
    { idx: a, set: setA, id: "cmp-a" },
    { idx: b, set: setB, id: "cmp-b" },
  ];
  return (
    <div className="cmp">
      {sides.map(({ idx, set, id }, n) => {
        const d = designs[idx];
        return (
          <div className="cmp-side" key={id}>
            <div className="media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.image.src} alt={d.name} style={{ objectPosition: d.image.pos }} />
              <span className="staged-mark">AI 연출 이미지</span>
            </div>
            <label htmlFor={id} className="sr-only" style={{ position: "absolute", left: -9999 }}>
              {n === 0 ? "왼쪽" : "오른쪽"} 디자인
            </label>
            <Dropdown id={id} value={String(idx)} onChange={(v) => set(Number(v))} options={designs.map((x, i) => ({ value: String(i), label: `${x.space} / ${x.name}` }))} />
            <dl>
              <div><dt>프레임</dt><dd>{d.base.frame}</dd></div>
              <div><dt>유리</dt><dd>{d.base.glass}</dd></div>
              <div><dt>손잡이</dt><dd>{d.base.handle}</dd></div>
              <div><dt>간살</dt><dd>{d.base.pattern}</dd></div>
            </dl>
          </div>
        );
      })}
    </div>
  );
}
