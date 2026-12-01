"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { NewsItem } from "@/content/news";

/** 11-16 OPK 뉴스 카드 — 사진 · 분류 · 날짜 · 제목 · 한 줄, 누르면 원문(새 창). 넓은 화면 5열. search 면 위에 검색창(제목 · 요약 · 분류에서 찾기) */
export default function EntNews({ items, title, more, search }: { items: NewsItem[]; title?: string; more?: { href: string; label: string }; search?: boolean }) {
  const [q, setQ] = useState("");
  // 11-16 리마데시오 결: 제목이 있는 띠(홈 · 엔터프라이즈)는 화면 끝까지 가로로 흐르는 큰 사진 줄 + 좌우 화살표
  const strip = !!title && !search;
  const track = useRef<HTMLUListElement>(null);
  const slide = (d: number) => {
    const t = track.current;
    const card = t?.querySelector("li");
    if (!t || !card) return;
    t.scrollBy({ left: d * (card.getBoundingClientRect().width + 14), behavior: "smooth" });
  };
  const nq = q.trim().toLowerCase().replace(/\s+/g, "");
  const list = nq ? items.filter((n) => [n.title, n.summary, n.tag, n.date ?? ""].join(" ").toLowerCase().replace(/\s+/g, "").includes(nq)) : items;
  return (
    <section className={`enw${strip ? " enw-rim" : ""}`} id="news" aria-label="OPK 소식">
      {title && (
        <header className="enw-head">
          <p className="enw-kicker">NEWS</p>
          <h2>{title}</h2>
          {/* 11-16: 제목 줄 끝에 — 소식 전체 보기 · 좌우 화살표 */}
          <div className="enw-tools">
          {more && (
            <Link href={more.href} className="rst-link">
              {more.label}
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </Link>
          )}
            {strip && (
              <div className="enw-arrows">
                <button type="button" onClick={() => slide(-1)} aria-label="이전 소식">
                  <svg viewBox="0 0 20 40" width="18" height="36" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M18 2 2 20l16 18" /></svg>
                </button>
                <button type="button" onClick={() => slide(1)} aria-label="다음 소식">
                  <svg viewBox="0 0 20 40" width="18" height="36" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M2 2l16 18L2 38" /></svg>
                </button>
              </div>
            )}
          </div>
        </header>
      )}
      {search && (
        <form /* 11-23 QA brand-news #1: 돋보기를 눌러도 입력칸으로 · 지우기(×) */ className="rl-search enw-search" role="search" onSubmit={(e) => e.preventDefault()} onClick={(e) => { if (!(e.target as HTMLElement).closest("button, input")) (e.currentTarget.querySelector("input") as HTMLInputElement | null)?.focus(); }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" />
          </svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="예) 인터줌, E-Space, 전시" aria-label="OPK 소식 검색" />
          {q && (
            <button type="button" className="enw-clear" onClick={() => setQ("")} aria-label="검색어 지우기">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          )}
          <span className="enw-count" aria-live="polite">소식 {list.length}건</span>
        </form>
      )}
      {list.length === 0 && <p className="enw-empty">“{q}” 검색 결과가 없어요. 제품 이름은 영어로 적혀 있어요. 예) Perfect System, E-Space</p>}
      {!title && <h2 className="sr-only">소식 목록</h2>}{/* 10 #11: h1 다음 제목 단계 */}
      <ul className="enw-list" ref={track}>
        {list.map((n) => (
          <li key={n.slug} data-rv>
            <a href={n.href} target="_blank" rel="noreferrer">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.img} alt="" loading="lazy" />
              </figure>
              <p className="enw-meta">
                <span>{n.tag}</span>
                {n.date && <time dateTime={n.date.replace(".", "-")}>{n.date}.</time>}
              </p>
              <h3>{n.title}</h3>
              <p className="enw-sum">{n.summary}</p>
              <span className="enw-go">
                원문 보기 (영어)<span className="sr-only">, 새 창</span>
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 11L11 5M6 5h5v5" />
                </svg>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
