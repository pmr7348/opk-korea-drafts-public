"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import data from "@/content/ds/search.json";
import { DS_SECTIONS } from "@/content/ds/nav";

/**
 * 문서 검색 — 위 막대 버튼 · 「/」 · Ctrl(⌘)+K 로 열기. 페이지 이름 · 설명 · 구간 제목 · 부품 구조 이름 · 토큰 이름에서 찾음
 * ↑↓ 로 고르고 Enter 로 이동, Esc 로 닫기. 목록은 scripts/ds/search.mjs 가 만든 content/ds/search.json
 */
type Hit = { href: string; title: string; sub: string; kind: "페이지" | "구간" | "토큰"; score: number };

const sectionOf = (href: string) => DS_SECTIONS.find((s) => s.pages.some((p) => p.href === href.split("#")[0]))?.title ?? "";

function search(q: string): Hit[] {
  const k = q.trim().toLowerCase().replace(/^--opk-/, "");
  if (!k) return [];
  const has = (s: string) => s.toLowerCase().includes(k);
  const hits: Hit[] = [];
  for (const p of data.pages) {
    const sec = sectionOf(p.href);
    if (has(p.title)) hits.push({ href: p.href, title: p.title, sub: sec, kind: "페이지", score: p.title.toLowerCase().startsWith(k) ? 100 : 80 });
    else if (has(p.desc) || p.keys.some(has)) hits.push({ href: p.href, title: p.title, sub: `${sec} / ${p.desc.slice(0, 48)}…`, kind: "페이지", score: 50 });
    for (const h of p.heads) if (has(h.text)) hits.push({ href: `${p.href}#${h.id}`, title: h.text, sub: `${sec} / ${p.title}`, kind: "구간", score: 60 });
  }
  for (const t of data.tokens)
    if (has(t.name) || has(t.note)) hits.push({ href: t.href, title: t.name, sub: `${t.value}${t.note ? ` / ${t.note}` : ""}`, kind: "토큰", score: has(t.name) ? 40 : 20 });
  return hits.sort((a, b) => b.score - a.score).slice(0, 30);
}

export default function DsSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => search(q), [q]);

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const typing = /input|textarea|select/i.test((e.target as HTMLElement)?.tagName ?? "");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  useEffect(() => {
    if (open) window.setTimeout(() => input.current?.focus(), 0);
    else setQ("");
  }, [open]);
  useEffect(() => setI(0), [q]);

  const go = (h?: Hit) => {
    if (!h) return;
    setOpen(false);
    router.push(h.href);
  };

  return (
    <>
      <button type="button" className="ds-search-btn" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="M13 13l4.5 4.5" />
        </svg>
        <span>검색</span>
        <kbd>/</kbd>
      </button>
      {open && (
        <div className="ds-search" role="dialog" aria-modal="true" aria-label="문서 검색" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="ds-search-box">
            <div className="ds-search-in">
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="M13 13l4.5 4.5" />
              </svg>
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="예) 버튼, 초록, stroke-field, 44px"
                aria-label="찾을 말"
                aria-controls="ds-search-list"
                aria-activedescendant={hits[i] ? `ds-hit-${i}` : undefined}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") (e.preventDefault(), setI((v) => Math.min(v + 1, hits.length - 1)));
                  else if (e.key === "ArrowUp") (e.preventDefault(), setI((v) => Math.max(v - 1, 0)));
                  else if (e.key === "Enter") go(hits[i]);
                  else if (e.key === "Escape") setOpen(false);
                }}
              />
              <button type="button" className="ds-search-close" onClick={() => setOpen(false)}>
                닫기
              </button>
            </div>
            <ul id="ds-search-list" role="listbox" className="ds-search-list">
              {q && hits.length === 0 && <li className="ds-search-empty">「{q}」에 맞는 문서가 없어요. 다른 말로 찾아 보세요.</li>}
              {hits.map((h, n) => (
                <li key={h.href + h.title + n} id={`ds-hit-${n}`} role="option" aria-selected={n === i} className={n === i ? "on" : undefined} onMouseEnter={() => setI(n)} onClick={() => go(h)}>
                  <em>{h.kind}</em>
                  <b>{h.title}</b>
                  <small>{h.sub}</small>
                </li>
              ))}
            </ul>
            {!q && <p className="ds-search-tip">페이지 이름, 구간 제목, 토큰 이름으로 찾을 수 있어요. ↑↓ 로 고르고 Enter 로 이동해요.</p>}
          </div>
        </div>
      )}
    </>
  );
}
