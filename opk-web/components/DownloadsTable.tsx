"use client";
import { useState } from "react";
import { downloads, downloadTypes } from "@/content/misc";

export default function DownloadsTable({ type }: { type?: string }) {
  const [q, setQ] = useState("");
  const [t, setT] = useState(type ?? "all");
  const rows = downloads.filter((d) => (t === "all" || d.type === t) && (d.title + d.product).toLowerCase().includes(q.toLowerCase()));
  const name = (s: string) => downloadTypes.find((x) => x.slug === s)?.name ?? s;
  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {!type && (
          <div className="flex flex-wrap gap-2">
            {[{ slug: "all", name: "전체" }, ...downloadTypes.filter((d) => !["glossary", "certificate"].includes(d.slug))].map((d) => (
              <button key={d.slug} onClick={() => setT(d.slug)} className={`h-9 border px-4 text-[15px] ${t === d.slug ? "border-ink bg-ink text-paper" : "hairline text-graphite hover:border-ink"}`}>{d.name}</button>
            ))}
          </div>
        )}
        <label className="flex h-11 items-center gap-3 border-b border-ink md:w-80">
          <svg viewBox="0 0 20 20" className="h-4 w-4 text-stone"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M13.5 13.5L18 18" stroke="currentColor" strokeWidth="1.6" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="자료 검색" placeholder="예: 카탈로그, 퍼펙트 슬라이딩" className="flex-1 bg-transparent text-[17px] outline-none placeholder:text-stone" />
        </label>
      </div>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[640px] border-t border-ink text-left text-[17px]">
          <thead><tr className="border-b hairline text-[14px] text-stone"><th className="py-4 font-normal">구분</th><th className="font-normal">자료명</th><th className="font-normal">도어</th><th className="font-normal">형식</th><th className="text-right font-normal">받기</th></tr></thead>
          <tbody>
            {rows.map((d) => (
              <tr key={d.title} className="group border-b hairline transition-colors hover:bg-paper-2">
                <td className="py-5 text-[15px] text-stone">{name(d.type)}</td>
                <td className="font-medium">{d.title}</td>
                <td className="text-graphite">{d.product}</td>
                <td className="num text-[15px]">{d.format}<span className="ml-2 text-stone">{d.size}</span></td>
                <td className="text-right">
                  {/* 파일이 연결된 자료만 버튼. 없으면 '준비 중' 배지 */}
                  {(d as typeof d & { href?: string }).href ? (
                    <a href={(d as typeof d & { href?: string }).href} className="inline-flex h-10 items-center gap-2 border border-ink px-4 text-[15px] font-semibold group-hover:bg-ink group-hover:text-paper">{d.format === "MP4" ? "재생 ▶" : "다운로드 ↓"}</a>
                  ) : (
                    <span className="inline-flex h-10 items-center px-4 text-[15px] text-stone">준비 중</span>
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="py-16 text-center text-stone">검색 결과가 없습니다. 자료명이나 도어 이름으로 다시 찾아보세요.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
