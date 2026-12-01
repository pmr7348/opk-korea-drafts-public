"use client";
import Link from "next/link";
import { requestHref, RES_TYPES, type Resource } from "@/content/resources";

/** 받기 횟수 집계 — 1차는 이벤트만 남김 (분석 도구 연결 시 dataLayer 로 수집) */
export function track(event: "download" | "play" | "request", r: Pick<Resource, "id" | "name" | "type" | "door">) {
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer ||= []).push({ event: `resource_${event}`, resource_id: r.id, resource_type: r.type, door: r.door });
  window.dispatchEvent(new CustomEvent("opk:resource", { detail: { event, ...r } }));
}

/** 자료 한 건의 행동 버튼 — 파일이 있으면 받기, 없으면 자료 · 도면 · 영상 요청 */
export default function ResourceAction({ r, doorName, onPlay, size = "md" }: { r: Resource; doorName?: string; onPlay?: () => void; size?: "md" | "sm" }) {
  const h = size === "sm" ? "h-10 px-4 text-[14px]" : "h-11 px-5 text-[15px]";
  if (!r.file) {
    return (
      <Link href={requestHref(r, doorName)} onClick={() => track("request", r)}
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-[12px] border border-[#191f28]/10 font-semibold text-[#4e5968] transition-colors hover:border-[#191f28]/25 hover:text-[#191f28] ${h}`}>
        {RES_TYPES.find((t) => t.key === r.type)?.request}
      </Link>
    );
  }
  if (r.type === "video" && onPlay) {
    return (
      <button type="button" onClick={() => { track("play", r); onPlay(); }} className={`inline-flex shrink-0 items-center gap-2 rounded-[12px] bg-[#191f28] font-semibold text-white transition-colors hover:bg-black ${h}`}>
        <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" aria-hidden><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg>재생
      </button>
    );
  }
  return (
    <a href={r.file} download onClick={() => track("download", r)} className={`inline-flex shrink-0 items-center gap-1.5 rounded-[12px] bg-[#191f28] font-semibold text-white transition-colors hover:bg-black ${h}`}>
      받기
      <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M10 3v10M5 9l5 5 5-5M4 17h12" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
    </a>
  );
}
