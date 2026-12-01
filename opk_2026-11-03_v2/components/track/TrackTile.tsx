"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import TrackFeed from "./TrackFeed";

/**
 * 추적 화면 카드 — 평소엔 흑백 · 상자만, 마우스를 올리면 색이 돌아오고 ID 라벨 · 반전 칸이 붙는다(LOCK).
 * 위 왼쪽 CAM 번호, 위 오른쪽 LIVE 점, 아래 글(children). href 가 없으면 링크 없는 칸(숫자 구간 사진 등).
 */
export default function TrackTile({ href, src, kind = "video", cam, children, className = "", always = true }: { href?: string; src: string; kind?: "video" | "image"; cam: string; children?: ReactNode; className?: string; always?: boolean }) {
  const [on, setOn] = useState(false);
  const [n, setN] = useState(0);
  const Tag = (href ? Link : "div") as typeof Link;
  const link = (href ? { href } : {}) as { href: string };
  return (
    <Tag {...link} className={`tkt${on ? " on" : ""} ${className}`} onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)} onFocus={() => setOn(true)} onBlur={() => setOn(false)}>
      <TrackFeed
        src={src}
        kind={kind}
        max={on ? 4 : 2}
        invert={on ? 0.2 : 0}
        labels={on}
        track={always || on}
        filter={on ? "contrast(1.05)" : "grayscale(1) contrast(1.1) brightness(.85)"}
        onStats={(s) => setN(s.n)}
      />
      <span className="tkt-hud" aria-hidden="true">
        <span>{cam}</span>
        <span className="tkt-live">
          <i /> {on ? `LOCK · ${String(n).padStart(2, "0")}` : `TRK ${String(n).padStart(2, "0")}`}
        </span>
      </span>
      {children && <span className="tkt-body">{children}</span>}
    </Tag>
  );
}
