"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { allPages } from "@/content/site";
import { doors, getDoor } from "@/content/doors";
import { publicResources } from "@/content/resources";

type Hit = { kind: string; title: string; sub: string; href: string };
const index: Hit[] = [
  ...doors.map((d) => ({ kind: "도어", title: d.name, sub: `${d.alias} · ${d.lead}`, href: `/doors/${d.key}` })),
  ...publicResources.map((r) => ({ kind: "자료", title: r.name, sub: `${r.format} · ${r.door === "all" ? "전체" : getDoor(r.door)!.name}`, href: `/resources?type=${r.type}${r.door === "all" ? "" : `&door=${r.door}`}` })),
  ...allPages.filter((p) => !p.path.startsWith("/doors/")).map((p) => ({ kind: "페이지", title: p.title, sub: p.section, href: p.path })),
];

export default function SearchClient() {
  const [q, setQ] = useState("");
  useEffect(() => { setQ(new URLSearchParams(window.location.search).get("q") ?? "3연동"); }, []);
  const hits = q.trim() ? index.filter((h) => (h.title + h.sub).toLowerCase().includes(q.trim().toLowerCase())) : [];
  const kinds = ["도어", "자료", "페이지"];
  return (
    <>
      <label className="mt-16 flex items-center gap-4 border-b-2 border-ink pb-4">
        <svg viewBox="0 0 20 20" className="h-7 w-7"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M13.5 13.5L18 18" stroke="currentColor" strokeWidth="1.4" /></svg>
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} aria-label="사이트 검색" placeholder="예: 3연동, 시공 설명서" className="min-w-0 flex-1 bg-transparent text-[28px] font-semibold tracking-tight outline-none placeholder:text-stone/50 md:text-[44px]" />
      </label>
      <p className="mt-6 text-[16px] text-stone">{q ? <>‘{q}’ 검색 결과 <span className="num text-ink">{hits.length}</span>건</> : "검색어를 입력해 주세요"}</p>
      {q.trim() && hits.length === 0 && <p className="mt-12 text-[17px] text-graphite">검색 결과가 없습니다. 도어 이름이나 자료 종류로 다시 찾아보세요.</p>}
      <div className="mt-12 space-y-16">
        {kinds.map((k) => {
          const list = hits.filter((h) => h.kind === k);
          if (!list.length) return null;
          return (
            <div key={k}>
              <p className="eyebrow mb-4 text-[13px] text-mountain">{k} · {list.length}</p>
              <div className="border-t border-ink">
                {list.map((h) => (
                  <Link key={h.href + h.title} href={h.href} className="flex flex-col gap-1 border-b hairline py-5 hover:bg-paper-2 md:flex-row md:items-center md:gap-8 md:px-4">
                    <span className="text-[18px] font-semibold md:w-72">{h.title}</span>
                    <span className="text-[16px] text-stone">{h.sub}</span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
