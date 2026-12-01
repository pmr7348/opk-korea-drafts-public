"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ResourceAction, { track } from "./ResourceAction";
import { OpenGlyph } from "./glyphs";
import { GRADS } from "./parts";
import { doors, getDoor, type DoorKey } from "@/content/doors";
import { hasVideo, isResType, LANG_LABEL, publicResources, requestHref, RES_TYPES, type Resource, type ResType } from "@/content/resources";

/**
 * 자료실 필터 + 목록 (prd-05 4-1 · 4-2). 필터 상태는 주소(?type=&door=)에 남겨 카카오톡 공유 · 도어 상세 "전체 보기"와 이어진다.
 * 모바일: 필터는 가로로 넘기는 탭, 목록은 카드형, 영상은 화면 안에서 재생.
 */
const doorName = (k: DoorKey | "all") => (k === "all" ? "전체 도어" : getDoor(k)!.name);
const meta = (r: Resource) => [r.format, r.lang && LANG_LABEL[r.lang], r.pages && `${r.pages}쪽`, r.size, r.duration].filter(Boolean).join(" · ");

export default function ResourceBrowser() {
  const sp = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const type: ResType | "all" = isResType(sp.get("type")) ? (sp.get("type") as ResType) : "all";
  const door = (doors.some((d) => d.key === sp.get("door")) ? sp.get("door") : "all") as DoorKey | "all";
  const [playing, setPlaying] = useState<Resource | null>(null);

  const set = (next: { type?: ResType | "all"; door?: DoorKey | "all" }) => {
    const q = new URLSearchParams();
    const t = next.type ?? type, d = next.door ?? door;
    if (t !== "all") q.set("type", t);
    if (d !== "all") q.set("door", d);
    router.replace(q.size ? `${path}?${q}` : path, { scroll: false });
  };

  const byDoor = publicResources.filter((r) => door === "all" || r.door === door || r.door === "all");
  const count = (t: ResType) => byDoor.filter((r) => r.type === t).length;
  const groups = RES_TYPES.filter((t) => type === "all" || t.key === type).map((t) => ({ t, list: byDoor.filter((r) => r.type === t.key) }));
  const missing = { name: type === "all" ? "필요한 자료" : RES_TYPES.find((t) => t.key === type)!.label, door };

  return (
    <>
      {/* 필터 */}
      <div className="sticky top-[72px] z-30 -mx-5 bg-white/85 px-5 py-3 backdrop-blur-xl md:static md:mx-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
        <div role="tablist" aria-label="자료 종류" className="flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
          {([["all", "전체", byDoor.length], ...RES_TYPES.map((t) => [t.key, t.label, count(t.key)])] as [ResType | "all", string, number][]).map(([k, l, n]) => (
            <button key={k} role="tab" aria-selected={type === k} onClick={() => set({ type: k })}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-semibold transition-colors ${type === k ? "bg-[#191f28] text-white" : "bg-[#f2f4f6] text-[#4e5968] hover:bg-[#e5e8eb]"}`}>
              {l}<span className={`num text-[13px] ${type === k ? "text-white/60" : "text-[#8b95a1]"}`}>{n}</span>
            </button>
          ))}
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] md:mt-5" aria-label="도어 고르기">
          <button onClick={() => set({ door: "all" })} className={`shrink-0 rounded-[12px] border px-3.5 py-2 text-[14px] font-medium transition-colors ${door === "all" ? "border-[#191f28] text-[#191f28]" : "border-[#191f28]/10 text-[#6b7684] hover:border-[#191f28]/30"}`}>전체 도어</button>
          {doors.map((d) => (
            <button key={d.key} onClick={() => set({ door: d.key })} aria-pressed={door === d.key}
              className={`flex shrink-0 items-center gap-2 rounded-[12px] border px-3.5 py-2 text-[14px] font-medium transition-colors ${door === d.key ? "border-[#191f28] text-[#191f28]" : "border-[#191f28]/10 text-[#6b7684] hover:border-[#191f28]/30"}`}>
              <OpenGlyph kind={d.art} className="h-3.5 w-7" />{d.name.replace("(중앙)", "")}
            </button>
          ))}
        </div>
      </div>

      {/* 목록 */}
      <div className="mt-12 space-y-16 md:mt-16">
        {groups.map(({ t, list }) => (
          <section key={t.key} aria-labelledby={`g-${t.key}`}>
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h2 id={`g-${t.key}`} className="text-[24px] font-semibold tracking-[-0.03em]">{t.label} <span className="num text-[16px] font-medium text-[#8b95a1]">{list.length}</span></h2>
              <p className="hidden text-[15px] text-[#8b95a1] md:block">{t.desc}</p>
            </div>
            {list.length === 0 ? (
              <div className="flex flex-col items-start justify-between gap-4 rounded-[24px] bg-paper-2 p-6 sm:flex-row sm:items-center">
                <p className="text-[16px] text-graphite">{doorName(door)} · {t.label} 자료는 아직 준비 중입니다.</p>
                <Link href={requestHref({ name: t.label, door }, door === "all" ? undefined : doorName(door))} className="inline-flex h-10 items-center rounded-[12px] border border-[#191f28]/10 px-4 text-[14px] font-semibold text-[#4e5968] hover:border-[#191f28]/25">{t.request}</Link>
              </div>
            ) : t.key === "catalog" ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((r, i) => (
                  <motion.article key={r.id} layout className="flex flex-col rounded-[28px] bg-paper-2 p-2.5">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] p-6" style={{ background: GRADS[i % 3] }}>
                      <div className="absolute bottom-0 left-1/2 h-[82%] w-[56%] -translate-x-1/2 rounded-t-[10px] bg-white p-4 shadow-[0_20px_40px_-20px_rgba(0,23,51,.35)]">
                        <p className="text-[10px] font-bold tracking-[0.12em] text-mountain">OPK</p>
                        <p className="mt-2 line-clamp-3 text-[12px] font-semibold leading-[1.35] text-[#191f28]">{r.name}</p>
                        <div className="mt-3 h-px w-8 bg-[#191f28]/20" />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-5 px-4 pb-4 pt-5">
                      <div>
                        <p className="text-[17px] font-semibold leading-[1.4] tracking-[-0.02em]">{r.name}</p>
                        <p className="mt-1.5 text-[14px] text-[#8b95a1]">{doorName(r.door)} · {meta(r)}</p>
                      </div>
                      <ResourceAction r={r} doorName={doorName(r.door)} />
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : t.key === "video" ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((r) => (
                  <motion.article key={r.id} layout className="flex flex-col">
                    <button type="button" disabled={!r.file} onClick={() => { track("play", r); setPlaying(r); }}
                      className="group relative aspect-video overflow-hidden rounded-[22px] text-left text-white disabled:cursor-default"
                      style={{ background: "radial-gradient(90% 80% at 85% 110%, rgba(141,212,189,.25), transparent 60%), #050505" }}>
                      {/* 설치 가이드 썸네일 틀 */}
                      <span className="absolute left-4 top-4 rounded-full border border-[#8dd4bd] px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.08em] text-[#8dd4bd]">INSTALL GUIDE</span>
                      <span className="absolute bottom-4 left-4 right-16 text-[17px] font-semibold leading-[1.35]">{doorName(r.door)}</span>
                      <span className={`absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full ${r.file ? "bg-white text-[#191f28] transition-transform group-hover:scale-110" : "bg-white/10 text-white/40"}`}>
                        <svg viewBox="0 0 10 10" className="ml-0.5 h-3.5 w-3.5" aria-hidden><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg>
                      </span>
                    </button>
                    <div className="flex items-start justify-between gap-4 px-1 pt-4">
                      <div>
                        <p className="text-[16.5px] font-semibold">{r.name}</p>
                        <p className="mt-1 text-[14px] text-[#8b95a1]">{meta(r) || "준비 중"}</p>
                      </div>
                      {!r.file && <ResourceAction r={r} doorName={doorName(r.door)} size="sm" />}
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <ul className="overflow-hidden rounded-[24px] bg-paper-2">
                {list.map((r) => (
                  <motion.li key={r.id} layout className="flex flex-col gap-4 border-t border-white p-5 first:border-t-0 sm:flex-row sm:items-center md:px-7">
                    <span className="flex h-11 w-14 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#191f28]">{r.door === "all" ? <span className="text-[12px] font-semibold">전체</span> : <OpenGlyph kind={getDoor(r.door)!.art} className="h-4 w-8" />}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-semibold">{doorName(r.door)}</span>
                      <span className="mt-0.5 block text-[14px] text-[#8b95a1]">{r.kind ?? r.name} · {meta(r)}{r.note && !r.file ? ` · ${r.note}` : ""}</span>
                    </span>
                    <span className="flex shrink-0 flex-wrap gap-2">
                      {t.key === "manual" && r.door !== "all" && hasVideo(r.door) && (
                        <button type="button" onClick={() => set({ type: "video", door: r.door as DoorKey })} className="inline-flex h-11 items-center rounded-[12px] px-4 text-[15px] font-semibold text-mountain hover:bg-white">시공 영상 보기</button>
                      )}
                      <ResourceAction r={r} doorName={doorName(r.door)} />
                    </span>
                  </motion.li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* 찾는 자료가 없을 때 */}
      <div className="mt-16 flex flex-col justify-between gap-6 rounded-[28px] p-7 md:flex-row md:items-center md:p-10" style={{ background: GRADS[1] }}>
        <div>
          <p className="text-[24px] font-semibold tracking-[-0.03em] md:text-[28px]">찾는 자료가 없나요?</p>
          <p className="mt-2 text-[16px] text-graphite">필요한 자료를 알려 주세요. 자료 이름과 도어가 채워진 문의서가 열립니다.</p>
        </div>
        <Link href={requestHref(missing, door === "all" ? undefined : doorName(door))} className="inline-flex h-14 shrink-0 items-center rounded-[14px] bg-[#191f28] px-7 text-[17px] font-semibold text-white hover:bg-black">자료 요청하기</Link>
      </div>

      <Player r={playing} onClose={() => setPlaying(null)} />
    </>
  );
}

/** 페이지 안 재생 */
function Player({ r, onClose }: { r: Resource | null; onClose: () => void }) {
  useEffect(() => {
    if (!r) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [r, onClose]);
  return (
    <AnimatePresence>
      {r?.file && (
        <motion.div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal aria-label={r.name}>
          <motion.div className="w-full max-w-5xl" initial={{ y: 24, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between text-white">
              <p className="text-[16px] font-semibold">{r.name} <span className="font-normal text-white/50">· {doorName(r.door)}</span></p>
              <button onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="닫기">
                <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" /></svg>
              </button>
            </div>
            <video src={r.file} controls autoPlay playsInline className="aspect-video w-full rounded-[20px] bg-black" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
