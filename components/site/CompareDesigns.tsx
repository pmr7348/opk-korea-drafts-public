"use client";

import { useState } from "react";
import type { Design } from "@/content/site";
import { SelectContent, SelectGroup, SelectItem, SelectRoot, SelectTrigger } from "seed-design/ui/select";

/** 두 디자인 비교 (가) — 1차 포함 여부 미정 */
export default function CompareDesigns({ designs }: { designs: Design[] }) {
  const [a, setA] = useState(0);
  const [b, setB] = useState(Math.min(1, designs.length - 1));
  // 폰에서 select 글이 잘려 이름만 보임 — 같은 이름이 있을 때만 공간을 덧붙임 (QA 11-23 doors-perfect-sliding#2)
  const dupName = (name: string) => designs.filter((x) => x.name === name).length > 1;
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
            {/* 11-23: SEED Select — 목록이 사이트 모양으로 열리고 체크 표시 */}
            <SelectRoot value={[String(idx)]} onValueChange={(v) => v[0] !== undefined && set(Number(v[0]))} size="medium">
              <SelectTrigger aria-label={`${n === 0 ? "왼쪽" : "오른쪽"} 디자인`} placeholder="디자인" />
              <SelectContent>
                <SelectGroup>
                  {designs.map((x, i) => (
                    <SelectItem key={x.slug} value={String(i)} label={dupName(x.name) ? `${x.name} (${x.space})` : x.name} description={x.space} />
                  ))}
                </SelectGroup>
              </SelectContent>
            </SelectRoot>
            <dl>
              <div><dt>공간</dt><dd>{d.space}</dd></div>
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
