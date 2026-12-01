"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { allPages, findPage, sections, STATUS_LABEL, type Status } from "@/content/site";

const dot: Record<Status, string> = { main: "bg-mountain ring-4 ring-mountain/20", core: "bg-mountain", check: "bg-amber-500", later: "bg-stone/50" };

/**
 * Planning overlay: page ID, status, planning note + full sitemap drawer.
 * Shown in development, or in production with ?wf=1 (turn off with ?wf=0).
 */
export default function WFOverlay() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("wf");
    try {
      if (q === "1") localStorage.setItem("wf", "1");
      if (q === "0") localStorage.removeItem("wf");
      setEnabled(process.env.NODE_ENV !== "production" || localStorage.getItem("wf") === "1");
    } catch {
      setEnabled(process.env.NODE_ENV !== "production" || q === "1");
    }
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  if (!enabled) return null;
  const page = findPage(pathname);

  return (
    <>
      <div className="fixed bottom-20 left-4 z-[55] max-w-[calc(100vw-2rem)] md:bottom-5 md:left-5">
        <button onClick={() => setOpen(true)} className="flex items-center gap-3 border border-ink/15 bg-paper/95 px-4 py-2.5 text-left text-[14px] shadow-lg backdrop-blur">
          <span className={`h-2 w-2 shrink-0 rounded-full ${page ? dot[page.status] : "bg-stone"}`} />
          <span className="num font-semibold">{page?.id ?? "—"}</span>
          <span className="truncate text-graphite">{page ? `${page.title} · ${STATUS_LABEL[page.status]}` : "사이트맵에 없는 페이지"}</span>
          <span className="eyebrow text-[12px] text-mountain">Sitemap</span>
        </button>
        {page?.note && <p className="mt-2 max-w-sm border border-amber-300 bg-amber-50 px-3 py-2 text-[14px] leading-relaxed text-amber-900">기획 메모 · {page.note}</p>}
      </div>

      {open && (
        <div className="fixed inset-0 z-[70]">
          <button className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} aria-label="닫기" />
          <aside className="absolute inset-y-0 right-0 w-[min(440px,94vw)] overflow-y-auto bg-paper p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="eyebrow text-mountain">Sitemap v2.2</p>
                <p className="mt-1 text-[15px] text-graphite">총 {allPages.length}개 화면 · 클릭하면 이동</p>
              </div>
              <button onClick={() => setOpen(false)} className="border hairline px-3 py-1 text-[15px]">닫기</button>
            </div>
            <div className="mb-6 flex flex-wrap gap-3 text-[13px] text-graphite">
              {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
                <span key={s} className="flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${dot[s]}`} />{STATUS_LABEL[s]}</span>
              ))}
            </div>
            <Link href="/" className={`flex items-center gap-3 border-t hairline py-2 text-[16px] font-semibold ${pathname === "/" ? "text-mountain" : ""}`}><span className="num w-9 text-[13px] text-stone">0</span>홈</Link>
            {sections.map((s) => (
              <div key={s.id} className="border-t hairline py-3">
                <p className="mb-1 text-[16px] font-semibold">{s.inNav ? `${s.id}. ` : ""}{s.title}{!s.inNav && <span className="ml-2 text-[13px] font-normal text-stone">GNB 밖</span>}</p>
                {s.pages.map((p) => (
                  <Link key={p.id} href={p.path} className={`flex items-center gap-3 py-1.5 text-[15px] hover:text-mountain ${p.level ? "pl-5" : ""} ${pathname === p.path ? "font-semibold text-mountain" : "text-graphite"}`}>
                    <span className="num w-9 text-[13px] text-stone">{p.id}</span>
                    <span className={`h-1.5 w-1.5 rounded-full ${dot[p.status]}`} />
                    {p.title}
                  </Link>
                ))}
              </div>
            ))}
          </aside>
        </div>
      )}
    </>
  );
}
