"use client";

import Link from "next/link";
import DoorSketch from "@/components/site/DoorSketch";
import DoorPlan from "@/components/site/DoorPlan";
import { useMemo, useState } from "react";
import { thumb } from "@/components/site/thumb";
import CompareToggle from "@/components/site/CompareToggle";

/** 도어 목록 — 천만문화재단 공지사항처럼 위에 분류 칩, 아래 카드 4열. 공간 칩으로 방식 · 디자인을 거른다 */
export type DoorItem = { href: string; img: string; title: string; sub: string; badge: string; spaces: string[]; sketch?: string; plan?: string; cmp?: string };

export default function DoorsList({ spaces, methods, designs }: { spaces: readonly string[]; methods: DoorItem[]; designs: DoorItem[] }) {
  const [space, setSpace] = useState<string>("전체");
  const [view, setView] = useState<"methods" | "designs">("methods");
  const list = useMemo(() => {
    const src = view === "methods" ? methods : designs;
    return space === "전체" ? src : src.filter((d) => d.spaces.includes(space));
  }, [space, view, methods, designs]);

  return (
    <section className="dl">
      <div className="dl-bar">
        <div className="dl-tabs" role="tablist" aria-label="보기">
          <button role="tab" aria-selected={view === "methods"} className={view === "methods" ? "on" : ""} onClick={() => setView("methods")}>
            문 방식 <small>{methods.length}</small>
          </button>
          <button role="tab" aria-selected={view === "designs"} className={view === "designs" ? "on" : ""} onClick={() => setView("designs")}>
            디자인 <small>{designs.length}</small>
          </button>
        </div>
        <div className="dl-chips" role="group" aria-label="공간">
          <span className="dl-chips-k" aria-hidden="true">공간</span>
          {["전체", ...spaces].map((s) => (
            <button key={s} className={space === s ? "on" : ""} aria-pressed={space === s} onClick={() => setSpace(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <p className="dl-count">
        <b>{list.length}</b>개
      </p>
      <ul className={`dl-grid is-${view}`}>
        {list.map((it) => (
          <li key={it.href} className={it.cmp ? "has-ctg" : undefined}>
            {it.cmp && <CompareToggle id={it.cmp} name={it.title} />}
            <Link href={it.href}>
              <figure className={it.sketch ? "door-sketch-card" : undefined}>
                {it.sketch ? <DoorSketch method={it.sketch} /> : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumb(it.img)} alt="" loading="lazy" decoding="async" />
                )}
                <span className="sbx-badge">{it.badge}</span>
              </figure>
              {it.plan && <DoorPlan method={it.plan} />}
              <h3>{it.title}</h3>
              <p>{it.sub}</p>
            </Link>
          </li>
        ))}
        {list.length === 0 && <li className="dl-empty">이 공간에 맞는 디자인을 준비하고 있어요.</li>}
      </ul>
    </section>
  );
}
