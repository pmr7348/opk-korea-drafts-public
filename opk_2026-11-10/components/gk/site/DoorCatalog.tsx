"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import CompareToggle from "@/components/gk/site/CompareToggle";
import { thumb } from "@/components/gk/site/thumb";
import { Badge } from "@/design-system/custom"; // 11-26: 사진 위 꼬리표 = 디자인 시스템 부품 하나

/**
 * 시안 a-2 (11-19): 커머스식 문 디자인 목록 — 방식 · 공간 · 느낌 페이지가 모두 이 틀.
 * 왼쪽: 분류 이름(누르면 문 방식 / 공간 / 디자인 느낌 / 도어 전체로 바꿈) + 그 분류의 항목 목록(지금 항목 진하게)
 * 오른쪽: 항목 이름 · 한 줄 설명 · 개수 → [필터 +] · 정렬(추천순 / 이름순) · 보기(크게 2열 / 작게 3열) → 디자인 카드
 * 디자인 시스템(OPK): 사진 · 카드 · 칩 직각, 버튼만 알약, 자간 24px 미만 0, 회색은 R=G=B, 흰 바탕 그린 글자 #4a8a1a
 */
export type CatalogItem = { label: string; href: string; current?: boolean };
export type CatalogDesign = { key: string; img: string; title: string; sub: string; href: string; badge?: string; facets: Record<string, string> };

export default function DoorCatalog({
  groupLabel,
  groups,
  items,
  title,
  lead,
  designs,
  facets,
}: {
  groupLabel: string;
  groups: CatalogItem[];
  items: CatalogItem[];
  title: string;
  lead?: string;
  designs: CatalogDesign[];
  /** 필터에 쓸 항목 — 예: [{ key: "space", label: "공간" }, { key: "style", label: "디자인 느낌" }] */
  facets: { key: string; label: string }[];
}) {
  const [menu, setMenu] = useState(false);
  const menuBox = useRef<HTMLDivElement>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [sort, setSort] = useState<"rec" | "name">("rec");
  const [view, setView] = useState<"lg" | "sm">("sm"); // 11-19: 기본 3열

  useEffect(() => {
    if (!menu) return;
    const out = (e: MouseEvent) => {
      if (!menuBox.current?.contains(e.target as Node)) setMenu(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("mousedown", out);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", out);
      document.removeEventListener("keydown", esc);
    };
  }, [menu]);

  // 11-20 QA: 태블릿 · 휴대폰 칩 줄에서 지금 보는 항목(포켓 · 여닫이 등)이 화면 밖에 있던 것 → 줄 안에서만 가운데로(페이지는 안 움직임)
  const itemsRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const ul = itemsRef.current?.querySelector("ul");
    const cur = ul?.querySelector<HTMLElement>("a[aria-current]");
    if (!ul || !cur || ul.scrollWidth <= ul.clientWidth) return;
    const u = ul.getBoundingClientRect(), c = cur.getBoundingClientRect();
    ul.scrollLeft += c.left - u.left - (u.width - c.width) / 2;
  }, [items]);

  const options = useMemo(
    () => Object.fromEntries(facets.map((f) => [f.key, Array.from(new Set(designs.map((d) => d.facets[f.key]).filter(Boolean)))])),
    [designs, facets],
  );
  const list = useMemo(() => {
    let l = designs.filter((d) => facets.every((f) => !picked[f.key] || d.facets[f.key] === picked[f.key]));
    if (sort === "name") l = [...l].sort((a, b) => a.title.localeCompare(b.title, "ko"));
    return l;
  }, [designs, facets, picked, sort]);
  const active = Object.values(picked).filter(Boolean).length;

  return (
    <div className="dc">
      <aside className="dc-side">
        <div ref={menuBox} className={`dc-group${menu ? " open" : ""}`}>
          <button type="button" className="dc-group-btn" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu((o) => !o)}>
            {groupLabel}
            {/* 11-23 QA doors-perfect-sliding #4: 제목처럼 보여 누를 수 있는 줄 몰랐던 것 → 「바꾸기」 글 + 꺾쇠 */}
            <span className="dc-group-hint">바꾸기</span>
            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
              <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {menu && (
            <ul className="dc-group-list" role="menu" data-lenis-prevent>
              {groups.map((g) => (
                <li key={g.href} role="none">
                  <Link role="menuitem" href={g.href} className={g.current ? "on" : undefined} onClick={() => setMenu(false)}>
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav ref={itemsRef} className="dc-items" aria-label={groupLabel}>
          <ul>
            {items.map((it) => (
              <li key={it.href}>
                <Link href={it.href} aria-current={it.current ? "page" : undefined} scroll={false}>
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <section className="dc-main" aria-label={`${title} 디자인`}>
        <header className="dc-head">
          <h1>{title}</h1>
          {lead && <p>{lead}</p>}
        </header>

        <div className="dc-bar">
          <button type="button" className={`dc-filter-btn${filterOpen ? " open" : ""}`} aria-expanded={filterOpen} onClick={() => setFilterOpen((o) => !o)}>
            필터
            <i aria-hidden="true" />
            {active > 0 && <em>{active}</em>}
          </button>
          <span className="dc-count">디자인 {list.length}개</span>
          <div className="dc-tools">
            <div className="dc-sort" role="group" aria-label="정렬">
              {(
                [
                  ["rec", "추천순"],
                  ["name", "이름순"],
                ] as const
              ).map(([k, t]) => (
                <button key={k} type="button" aria-pressed={sort === k} onClick={() => setSort(k)}>
                  {t}
                </button>
              ))}
            </div>
            <div className="dc-view" role="group" aria-label="보기">
              <button type="button" aria-pressed={view === "sm"} aria-label="작게 보기 (3열)" onClick={() => setView("sm")}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M2.5 2.5h6v6h-6zM11.5 2.5h6v6h-6zM2.5 11.5h6v6h-6zM11.5 11.5h6v6h-6z" />
                </svg>
              </button>
              <button type="button" aria-pressed={view === "lg"} aria-label="크게 보기 (2열)" onClick={() => setView("lg")}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M2.5 2.5h15v6.5h-15zM2.5 11h15v6.5h-15z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className={`dc-filters${filterOpen ? " open" : ""}`} aria-hidden={!filterOpen} inert={!filterOpen}>
          <div className="dc-filters-in">
            {facets.map((f) => (
              <div key={f.key} className="dc-facet">
                <b>{f.label}</b>
                <div role="group" aria-label={f.label}>
                  {["", ...(options[f.key] ?? [])].map((v) => (
                    <button key={v || "all"} type="button" aria-pressed={(picked[f.key] ?? "") === v} onClick={() => setPicked((p) => ({ ...p, [f.key]: v }))}>
                      {v || "전체"}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {/* 11-23 QA doors-perfect-sliding #5: 고르는 순간 적용되는데 닫는 버튼이 없어 「필터 —」를 다시 눌러야 하던 것 → 아래에 지우기 · 「n개 보기」(닫고 목록으로) */}
            <div className="dc-filter-foot">
              {active > 0 && (
                <button type="button" className="dc-reset" onClick={() => setPicked({})}>
                  필터 지우기
                </button>
              )}
              <button type="button" className="dc-apply" onClick={() => setFilterOpen(false)}>
                디자인 {list.length}개 보기
              </button>
            </div>
          </div>
        </div>

        {list.length ? (
          <ul className={`dc-grid dc-grid-${view}`}>
            {list.map((d) => (
              <li key={d.key} className="has-ctg">
                <Link href={d.href}>
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumb(d.img)} alt="" loading="lazy" decoding="async" />
                    {d.badge && <Badge className="dc-badge">{d.badge}</Badge>}
                  </figure>
                  <h3>{d.title}</h3>
                  <p>{d.sub}</p>
                </Link>
                <CompareToggle id={d.key} name={`${d.title} ${d.sub}`} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="dc-empty">
            고른 조건에 맞는 디자인이 없어요.{" "}
            <button type="button" onClick={() => setPicked({})}>
              필터 지우기
            </button>
          </p>
        )}
      </section>
    </div>
  );
}
