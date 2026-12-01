"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { designs, entMenu, liveMethods, nav, SPACE_INFO, STYLE_SLUG, STYLES } from "@/content/site";
import { news } from "@/content/news";

/**
 * 11-16: 헤더 검색 — 돋보기를 누르면 위에서 흰 판이 내려오고, 입력하는 대로 사이트 안을 찾음(브라우저 안, 서버 없음).
 * 찾는 곳: 메뉴 · 문 방식 8 · 디자인 · 공간 · 엔터프라이즈 페이지 · 뉴스. 결과는 묶음별 최대 6개, Enter = 첫 결과, Esc = 닫기.
 */
type Item = {
  cat: string;
  title: string;
  desc?: string;
  href: string;
  ext?: boolean;
  kw: string;
};

const norm = (s: string) => s.toLowerCase().replace(/[\s·・/\-_,.()「」]/g, "");

function buildIndex(): Item[] {
  const out: Item[] = [];
  const add = (
    cat: string,
    title: string,
    href: string,
    desc = "",
    more = "",
    ext = false,
  ) =>
    out.push({
      cat,
      title,
      desc,
      href,
      ext,
      kw: norm(`${title} ${desc} ${more}`),
    });
  for (const g of nav) {
    add("메뉴", g.label, g.href);
    for (const c of g.children)
      add("메뉴", `${g.label} / ${c.label}`, c.href, c.desc ?? "");
  }
  for (const m of liveMethods)
    add(
      "문 방식",
      m.name,
      `/doors/${m.slug}`,
      m.how,
      `${m.en} ${m.alias} ${m.fits.join(" ")}`,
    );
  for (const d of designs) {
    const m = liveMethods.find((x) => x.slug === d.method);
    add(
      "디자인",
      `${d.name} / ${m?.name ?? ""}`,
      `/doors/${d.method}/${d.slug}`,
      `${d.space} / ${d.mood}`,
      `${d.en} ${d.base.frame} ${d.base.glass} ${d.base.handle}`,
    );
  }
  for (const [k, v] of Object.entries(SPACE_INFO))
    add("공간", k, `/doors/spaces/${v.slug}`, v.lead, v.en);
  // 11-23 QA _common #6: 메뉴에 있는 디자인 느낌 · 디자인 비교 · 맞는 문 찾기 · 디자인 전체가 검색에 안 걸리던 것
  for (const st of STYLES) add("디자인 느낌", st.key, `/doors/styles/${STYLE_SLUG[st.key]}`, st.desc, st.en);
  add("도어", "디자인 비교", "/doors/compare", "비교함에 담은 디자인을 나란히", "비교 compare");
  add("도어", "맞는 문 찾기", "/doors#finder", "몇 가지만 고르면 맞는 방식을 알려 드려요", "추천 finder 찾기");
  add("도어", "디자인 전체 보기", "/doors/designs?style=전체", `디자인 ${designs.length}개`, "전체 목록 all");
  add(
    "엔터프라이즈",
    "엔터프라이즈",
    "/enterprise",
    "B2B / 파트너 / 시스템 & 하드웨어",
  );
  for (const e of entMenu) add("엔터프라이즈", e.label, e.href, e.desc);
  add(
    "엔터프라이즈",
    "파트너 문의",
    "/enterprise/contact",
    "샘플 / 견적 / 자료 요청",
  );
  for (const n of news) add("OPK 소식", n.title, n.href, n.summary, n.tag, true);
  return out;
}

const HOT = ["포켓도어", "피벗", "거실", "욕실", "쇼룸", "샘플", "E-Space"];

export default function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const index = useMemo(buildIndex, []);
  // 11-16: 검색 판을 헤더 밖(body)으로 — 헤더 안에 있으면 화면 반쪽 폭에 갇혀 보였음
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const results = useMemo(() => {
    const k = norm(q);
    if (!k) return [];
    return index.filter((it) => it.kw.includes(k));
  }, [q, index]);
  const groups = useMemo(() => {
    const m = new Map<string, Item[]>();
    for (const r of results) {
      const a = m.get(r.cat) ?? [];
      if (a.length < 6) a.push(r);
      m.set(r.cat, a);
    }
    return [...m.entries()];
  }, [results]);

  // 11-26: 홈 「나에게 맞는 문 찾기」 검색창에서 글자를 넣고 누르면 이 검색 판을 그 글자로 엶
  useEffect(() => {
    const on = (e: Event) => {
      setQ(String((e as CustomEvent).detail ?? ""));
      setOpen(true);
    };
    window.addEventListener("opk:search", on);
    return () => window.removeEventListener("opk:search", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open]);

  const go = (it: Item) => {
    setOpen(false);
    setQ("");
    if (it.ext) window.open(it.href, "_blank", "noopener");
    else router.push(it.href);
  };

  return (
    <>
      <button
        type="button"
        className="ch-search-btn"
        onClick={() => setOpen(true)}
        aria-label="검색"
        aria-expanded={open}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 5 5" />
        </svg>
      </button>
      {mounted &&
        createPortal(
          <div
            className={`ss${open ? " open" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label="사이트 검색"
            aria-hidden={!open}
          >
            <button
              type="button"
              className="ss-dim"
              onClick={() => setOpen(false)}
              aria-label="검색 닫기"
              tabIndex={-1}
            />
            <div className="ss-panel">
              <form
                className="ss-form"
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (results[0]) go(results[0]);
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="m15.5 15.5 5 5" />
                </svg>
                <input
                  ref={input}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="예) 포켓도어, 거실, 쇼룸"
                  aria-label="검색어"
                  tabIndex={open ? 0 : -1}
                />
                <button
                  type="button"
                  className="ss-x"
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                >
                  닫기
                </button>
              </form>
              {!q && (
                <div className="ss-hot">
                  <small>자주 찾는 말</small>
                  <ul>
                    {HOT.map((h) => (
                      <li key={h}>
                        <button
                          type="button"
                          onClick={() => setQ(h)}
                          tabIndex={open ? 0 : -1}
                        >
                          {h}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {q && (
                <div className="ss-res" aria-live="polite">
                  {groups.length === 0 ? (
                    <>
                      {/* 11-19 문구 검수 04-26: 결과 없음 → 무엇이 없는지 + 자주 찾는 말로 다시 */}
                      <p className="ss-empty">
                        “{q}”에 맞는 결과가 없어요. 아래 자주 찾는 말로 다시 볼까요?
                      </p>
                      <div className="ss-hot">
                        <ul>
                          {HOT.map((h) => (
                            <li key={h}>
                              <button type="button" onClick={() => setQ(h)} tabIndex={open ? 0 : -1}>
                                {h}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    groups.map(([cat, items]) => (
                      <section key={cat}>
                        <h3>{cat}</h3>
                        <ul>
                          {items.map((it) => (
                            <li key={it.href + it.title}>
                              <Link
                                href={it.href}
                                target={it.ext ? "_blank" : undefined}
                                rel={it.ext ? "noreferrer" : undefined}
                                onClick={() => {
                                  setOpen(false);
                                  setQ("");
                                }}
                                tabIndex={open ? 0 : -1}
                              >
                                <b>{it.title}</b>
                                {it.desc && <span>{it.desc}</span>}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
