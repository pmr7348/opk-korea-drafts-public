"use client";

import Link from "next/link";
import { useState } from "react";
import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";
import CardMotion from "@/components/c/CardMotion";
import CompareToggle from "@/components/c/CompareToggle";
import { DayEveImg, DayEveToggle } from "@/components/c/DayEve";

export type SpaceItem = {
  name: string;
  en: string;
  lead: string;
  tips: { k: string; v: string }[];
  img: string;
  href?: string;
  designs: { href: string; title: string; method: string; img: string; motion?: string }[];
};

/**
 * 공간마다 어울리는 문 — 기획(dasom-v2) 홈 「RSpaceTabs」 내용을 v3 결로 (11-23)
 * 공간 칩(SEED ChipTabs) → 왼쪽 2칸 공간 사진 + 설명 · 고르는 법 / 오른쪽 2칸 그 공간 문 4개
 */
export default function GSpaces({ spaces }: { spaces: SpaceItem[] }) {
  const [cur, setCur] = useState(spaces[0]?.name ?? "");
  const sp = spaces.find((s) => s.name === cur) ?? spaces[0];
  if (!sp) return null;
  return (
    <div className="gsp">
      <div className="gsp-bar">
      <ChipTabsRoot className="dl-chiptabs gsp-tabs" value={cur} onValueChange={setCur} variant="neutralSolid" size="medium">
        <ChipTabsList aria-label="공간">
          {spaces.map((s) => (
            <ChipTabsTrigger key={s.name} value={s.name}>
              {s.name}
            </ChipTabsTrigger>
          ))}
        </ChipTabsList>
      </ChipTabsRoot>
      <DayEveToggle />
      </div>
      <div className="g4 gsp-body" key={sp.name}>
        <figure className="gsp-ph">
          <DayEveImg src={sp.img} alt={`${sp.name} 예시`} small={false} />
          <figcaption className="sg-note">AI 연출 이미지</figcaption>
        </figure>
        <div className="gsp-txt">
          <p className="gsp-en">{sp.en}</p>
          <h3>{sp.name}</h3>
          <p className="gsp-lead">{sp.lead}</p>
          <dl className="gsp-tips">
            {sp.tips.map((t) => (
              <div key={t.k}>
                <dt>{t.k}</dt>
                <dd>{t.v}</dd>
              </div>
            ))}
          </dl>
          {sp.href && (
            <Link href={sp.href} className="gsp-more">
              {sp.name} 문 고르는 법 보기 <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        <ul className="gsp-doors">
          {sp.designs.slice(0, 4).map((d) => (
            <li key={d.href} className="has-ctg">
              <Link href={d.href}>
                <figure>
                  <DayEveImg src={d.img} />
                  {d.motion && <CardMotion method={d.motion} methodName={d.method} />}
                </figure>
                <p className="sg-card-k">
                  <span>{d.method}</span>
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M2 8h12M9 3l5 5-5 5" />
                  </svg>
                </p>
                <h4>{d.title}</h4>
              </Link>
              {/* 11-25: 홈에서도 비교 시작 — 문 전체 보기 카드와 같은 「비교함에 담기」(카드 링크 밖 형제) */}
              <CompareToggle id={d.href.replace(/^\/doors\//, "")} name={d.title} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
