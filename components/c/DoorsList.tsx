"use client";

import Link from "next/link";
import CardMotion from "@/components/c/CardMotion";
import DoorSketch from "@/components/site/DoorSketch";
import { useMemo, useRef, useState } from "react";
import { scrollToEl } from "@/components/site/formScroll";
import { thumb } from "@/components/site/thumb";
import { TabsList, TabsRoot, TabsTrigger } from "seed-design/ui/tabs";
import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";

/** 도어 목록 — 천만문화재단 공지사항처럼 위에 분류 칩, 아래 카드 4열. 공간 칩으로 방식 · 디자인을 거른다 */
export type DoorItem = { href: string; img: string; title: string; sub: string; badge: string; spaces: string[]; sketch?: string; motion?: string; motionName?: string };

export default function DoorsList({ spaces, methods, designs }: { spaces: readonly string[]; methods: DoorItem[]; designs: DoorItem[] }) {
  const [space, setSpace] = useState<string>("전체");
  const countRef = useRef<HTMLParagraphElement>(null);
  // 칩을 누르면 결과 목록 첫 줄이 보이게 — 목록이 화면 아래에 있을 때만 (QA 11-23 doors#3)
  const pick = (s: string) => {
    setSpace(s);
    const el = countRef.current;
    if (el && el.getBoundingClientRect().top > window.innerHeight * 0.6) requestAnimationFrame(() => scrollToEl(el, 16));
  };
  const [view, setView] = useState<"methods" | "designs">("methods");
  const list = useMemo(() => {
    const src = view === "methods" ? methods : designs;
    return space === "전체" ? src : src.filter((d) => d.spaces.includes(space));
  }, [space, view, methods, designs]);

  return (
    <section className="dl">
      <div className="dl-bar">
        {/* 11-23: SEED Tabs(보기 전환) · ChipTabs(공간 거르기) — 키보드 화살표 이동 · 탭 의미 포함, 모양은 OPK */}
        <TabsRoot className="dl-tabs-seed" value={view} onValueChange={(v) => setView(v as "methods" | "designs")}>
          <TabsList aria-label="보기">
            <TabsTrigger value="methods">
              여는 방식 <small>{methods.length}</small>
            </TabsTrigger>
            <TabsTrigger value="designs">
              디자인 <small>{designs.length}</small>
            </TabsTrigger>
          </TabsList>
        </TabsRoot>
        <ChipTabsRoot className="dl-chiptabs" value={space} onValueChange={(v) => pick(v)} variant="neutralSolid" size="medium">
          <ChipTabsList aria-label="공간">
            {["전체", ...spaces].map((s) => (
              <ChipTabsTrigger key={s} value={s}>
                {s}
              </ChipTabsTrigger>
            ))}
          </ChipTabsList>
        </ChipTabsRoot>
      </div>
      <p className="dl-count" ref={countRef}>
        <b>{list.length}</b>개
      </p>
      <ul className="dl-grid">
        {list.map((it) => (
          <li key={it.href}>
            <Link href={it.href}>
              <figure className={it.sketch ? "door-sketch-card" : undefined}>
                {it.sketch ? <DoorSketch method={it.sketch} /> : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumb(it.img)} alt="" loading="lazy" decoding="async" />
                )}
                {!it.sketch && it.motion && <CardMotion method={it.motion} methodName={it.motionName} />}
              </figure>
              {/* 상세 페이지 카드(SubCards)와 같은 모양: 사진 아래 라벨 + → (QA 11-23 시각 home C1) */}
              <p className="sg-card-k">
                <span>{it.badge}</span>
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M2 8h12M9 3l5 5-5 5" />
                </svg>
              </p>
              <h3>{it.title}</h3>
              <p>{it.sub}</p>
            </Link>
          </li>
        ))}
        {list.length === 0 && <li className="dl-empty">이 공간에 맞는 항목을 준비 중입니다.</li>}
      </ul>
    </section>
  );
}
