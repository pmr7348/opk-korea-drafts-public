"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { liveMethods, resources, TBA } from "@/content/site";
import { thumb } from "@/components/site/thumb";

/**
 * 자료실 목록 (11/05 PM 2차 · 시안 반영) — 위 분류 탭 · 아래 방식 칩으로 거르고, 자료는 썸네일 카드(형식 · 재생 시간 · 언어 · 용량).
 * 준비 중 자료는 「먼저 받기」→ 파트너 문의(자료 이름을 문의 내용에 담아 넘김)
 */
export default function ResourceList() {
  const cats = useMemo(() => ["전체", ...Array.from(new Set(resources.map((r) => r.cat)))], []);
  const methods = useMemo(() => liveMethods.filter((m) => resources.some((r) => r.method === m.slug)), []);
  const [cat, setCat] = useState("전체");
  const [method, setMethod] = useState<string>();
  // 11-16: 자료 검색 — 제목 · 분류 · 형식 · 언어 · 방식 이름에서 찾음
  const [q, setQ] = useState("");
  // 11-16: 보기 바꾸기 — 표지 격자 / 목록
  const [view, setView] = useState<"grid" | "list">("grid");
  const nq = q.trim().toLowerCase().replace(/\s+/g, "");
  const hit = (r: (typeof resources)[number]) =>
    !nq || [r.title, r.cat, r.format, (r as { lang?: string }).lang ?? "", liveMethods.find((m) => m.slug === r.method)?.name ?? ""].join(" ").toLowerCase().replace(/\s+/g, "").includes(nq);
  const list = resources.filter((r) => (cat === "전체" || r.cat === cat) && (!method || r.method === method) && hit(r));
  const count = (c: string) => resources.filter((r) => c === "전체" || r.cat === c).length;
  // 11-16: 처음엔 두 줄(8개)만 바로 보이고, 「더 보기」로 8개씩 — 새로 붙는 카드는 차례로 올라옴
  const PAGE = 8;
  const [shown, setShown] = useState(PAGE);
  const [from, setFrom] = useState(PAGE); // 이번에 새로 붙은 카드의 시작 번호(이 번호부터 등장 효과)
  const [loading, setLoading] = useState(false);
  const timer = useRef(0);
  useEffect(() => {
    setShown(PAGE);
    setFrom(PAGE);
  }, [cat, method, nq]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const more = () => {
    if (loading) return;
    setLoading(true);
    // 잠깐 불러오는 느낌(점 세 개) 뒤에 붙임
    timer.current = window.setTimeout(() => {
      setFrom(shown);
      setShown((n) => n + PAGE);
      setLoading(false);
    }, 450);
  };
  const vis = list.slice(0, shown);
  const left = list.length - vis.length;

  return (
    <div className="rl" data-no-sxr>
      <form className="rl-search" role="search" onSubmit={(e) => e.preventDefault()}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 5 5" />
        </svg>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="자료 이름 / 방식 / 형식으로 찾기 (예: 카탈로그, 포켓, 영상)" aria-label="자료 검색" />
        {q && (
          <button type="button" onClick={() => setQ("")} aria-label="검색어 지우기">
            지우기
          </button>
        )}
      </form>
      <div className="rl-tabs" role="tablist" aria-label="분류">
        {cats.map((c) => (
          <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>
            {c} <small>{count(c)}</small>
          </button>
        ))}
      </div>
      <div className="rl-bar">
        <div className="dl-chips rl-chips" role="group" aria-label="방식으로 거르기">
          <button type="button" className={!method ? "on" : ""} aria-pressed={!method} onClick={() => setMethod(undefined)}>
            모든 방식
          </button>
          {methods.map((m) => (
            <button key={m.slug} type="button" className={method === m.slug ? "on" : ""} aria-pressed={method === m.slug} onClick={() => setMethod(m.slug)}>
              {m.name}
            </button>
          ))}
        </div>
        <div className="rl-right">
          <p className="rl-count">
            <b>{list.length}</b>건
          </p>
          <div className="rl-view" role="group" aria-label="보기">
            <button type="button" className={view === "grid" ? "on" : undefined} aria-pressed={view === "grid"} onClick={() => setView("grid")} aria-label="표지로 보기">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><rect x="2" y="2" width="5" height="5" /><rect x="9" y="2" width="5" height="5" /><rect x="2" y="9" width="5" height="5" /><rect x="9" y="9" width="5" height="5" /></svg>
            </button>
            <button type="button" className={view === "list" ? "on" : undefined} aria-pressed={view === "list"} onClick={() => setView("list")} aria-label="목록으로 보기">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" /></svg>
            </button>
          </div>
        </div>
      </div>
      <ul className={`rc${view === "list" ? " rc-list" : ""}`}>
        {vis.map((r, k) => (
          <li key={r.title} className={k >= from ? "rc-new" : undefined} style={k >= from ? ({ ["--i" as string]: k - from } as React.CSSProperties) : undefined}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.thumb.startsWith("/media/ent/") ? r.thumb : thumb(r.thumb)} alt="" loading="lazy" decoding="async" />
              <span className="kr-f">{r.format}</span>
              {r.dur && (
                <span className="kr-d">
                  <i aria-hidden="true">▶</i> {r.dur}
                </span>
              )}
            </figure>
            <div className="rc-t">
              <p className="rc-cat">
                {r.cat}
                {r.method && <> / {liveMethods.find((m) => m.slug === r.method)?.name}</>}
              </p>
              <b>{r.title}</b>
              <p className="rc-meta">{[r.format, r.lang, r.size].filter((v) => v && v !== TBA).join(" / ")}</p>
              {r.ready ? (
                r.url ? (
                  <a className="rc-go" href={r.url} target="_blank" rel="noopener noreferrer">
                    원문 PDF 열기 →
                  </a>
                ) : (
                  <a className="rc-go">내려받기 →</a>
                )
              ) : (
                <Link className="rc-go" href={`/enterprise/contact?${new URLSearchParams({ memo: `「${r.title}」 자료를 먼저 받고 싶습니다.` })}`}>
                  <em>요청</em> 먼저 받기 →
                </Link>
              )}
            </div>
          </li>
        ))}
        {list.length === 0 && <li className="rc-empty">이 조건의 자료를 준비하고 있어요. 파트너 문의에 적어 주시면 먼저 보내 드립니다.</li>}
      </ul>
      {left > 0 && (
        <div className="rl-more">
          <p className="rl-more-bar" aria-hidden="true">
            <i style={{ width: `${(vis.length / list.length) * 100}%` }} />
          </p>
          <p className="rl-more-n">
            <b>{vis.length}</b> / {list.length}
          </p>
          <button type="button" className={`rl-more-btn${loading ? " is-loading" : ""}`} onClick={more} aria-busy={loading}>
            {loading ? (
              <span className="rl-dots" aria-label="불러오는 중">
                <i />
                <i />
                <i />
              </span>
            ) : (
              <>
                더 보기 <span aria-hidden="true">+</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
