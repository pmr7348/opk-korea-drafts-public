"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

/**
 * 11-26 a-2: 홈 쇼룸 위 「나에게 맞는 문 찾기」 — 중문 종류 8가지를 선 그림 아이콘으로(레퍼런스: 예림 홈 제품 찾기 결, 그림은 OPK 문 종류에 맞춰 새로 그림)
 * 누르면 중문 종류 목록(/doors/all?method=)에 그 종류가 걸린 채로. 아래 검색창은 사이트 검색(SiteSearch)을 그 글자로 엶(window 「opk:search」).
 */
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const ICON: Record<string, ReactNode> = {
  // 세 짝이 한쪽으로 겹침 + 위 레일
  "perfect-sliding": (<g {...S}><path d="M6 8h52" /><rect x="8" y="11" width="18" height="45" /><g className="mv mv-p1"><rect x="22" y="13" width="18" height="43" /></g><g className="mv mv-p2"><rect x="36" y="15" width="18" height="41" /></g></g>),
  // 두 짝 엇갈림 + 화살표
  "two-panel-sliding": (<g {...S}><path d="M6 8h52" /><rect x="10" y="11" width="24" height="45" /><g className="mv mv-two"><rect x="30" y="13" width="24" height="43" /><path d="M40 34h8m-3-3 3 3-3 3" /></g></g>),
  // 가운데에서 양쪽으로
  "bi-parting-sliding": (<g {...S}><path d="M6 8h52" /><g className="mv mv-bl"><rect x="8" y="11" width="22" height="45" /><path d="M26 34h-7m3-3-3 3 3 3" /></g><g className="mv mv-br"><rect x="34" y="11" width="22" height="45" /><path d="M38 34h7m-3-3 3 3-3 3" /></g></g>),
  // 벽 속으로 들어가는 문(점선 = 벽 안)
  pocket: (<g {...S}><path d="M8 10h48v46H8z" /><path d="M32 10v46" /><g className="mv mv-pk"><rect x="14" y="14" width="24" height="42" strokeDasharray="3 3" /><path d="M34 34h4" /></g></g>),
  // 위 레일이 보이는 행거 문
  "hidden-hanger": (<g {...S}><path d="M8 9h48" strokeWidth={2.5} /><path d="M18 9v4M40 9v4" /><g className="mv mv-hg"><rect x="12" y="13" width="34" height="43" /><path d="M41 32v6" /></g></g>),
  // 접히는 문(지그재그)
  folding: (<g {...S}><path d="M6 8h52" /><g className="mv mv-fd"><path d="M10 11 22 15v41L10 52zM22 15 34 11v45l-12-4M34 11l12 4v41l-12-4" /><path d="M46 15l8-4v45l-8-4" /></g></g>),
  // 가운데 축으로 도는 문
  pivot: (<g {...S}><path d="M8 8h48v48H8z" /><g className="mv mv-pv"><path d="M24 12 44 18v32L24 54z" /><circle cx="30" cy="32" r="1.8" fill="currentColor" /></g></g>),
  // 경첩 문 + 여는 호
  swing: (<g {...S}><path d="M12 8h40v48" /><g className="mv mv-sw"><rect x="12" y="8" width="26" height="48" /><path d="M33 30v6" /></g><path className="mv-arc" d="M38 56A26 26 0 0 0 58 34" strokeDasharray="3 3" /></g>),
};

export default function RDoorTypes({ title, methods }: { title: string; methods: { slug: string; name: string }[] }) {
  const [q, setQ] = useState("");
  const search = () => window.dispatchEvent(new CustomEvent("opk:search", { detail: q.trim() }));
  return (
    <section className="rdt" aria-labelledby="rdt-h">
      <h2 id="rdt-h">{title}</h2>
      <ul className="rdt-list">
        {methods.map((m) => (
          <li key={m.slug}>
            <Link href={`/doors/all?method=${m.slug}`}>
              <svg viewBox="0 0 64 64" aria-hidden="true">
                {ICON[m.slug]}
              </svg>
              <span>{m.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <form
        className="rdt-search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          search();
        }}
      >
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="예) 슬라이딩, 거실, 브론즈 유리" aria-label="문 · 공간 · 유리 검색" />
        <button type="submit" aria-label="검색">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </form>
    </section>
  );
}
