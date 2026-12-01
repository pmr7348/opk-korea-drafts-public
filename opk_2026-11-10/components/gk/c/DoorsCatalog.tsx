"use client";

import Link from "next/link";
import CompareToggle from "@/components/gk/site/CompareToggle";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

/**
 * 11-20 시안: 도어 한 화면 목록 (예림 · 영림 결)
 * - 왼쪽: 여는 방식 · 공간 · 느낌 (묶음마다 하나 고르기, 「전체」로 풀기) — 주소 ?method= · ?space= · ?style= 에 남아 공유 · 뒤로 가기 됨
 * - 오른쪽: 개수 · 정렬(추천순 / 가격 낮은순) · 디자인 격자
 * - 카드에 마우스를 올리면 그 방식의 3D 열림 영상 재생, 떼면 처음으로 (터치 화면은 카드가 화면 가운데 오면 재생)
 */
export type CatalogItem = {
  href: string; img: string; pos?: string; name: string;
  method: string; methodName: string; space: string; style: string;
  /** 11-20 확인 검수: 공간 걸러 보기는 공간별 페이지와 같은 기준 — 사진 속 공간이 그 방식이 「어울리는 공간」일 때만 그 공간으로 셈 */
  spaceOk: boolean;
  order: number; motion?: string; poster?: string; // 11-20: 가격은 이 목록에서 뺌 (사용자 요청)
};
type Opt = { key: string; label: string; how?: string };

function Card({ it, touch }: { it: CatalogItem; touch: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLAnchorElement>(null);
  const [on, setOn] = useState(false);
  const play = () => { const el = v.current; if (!el) return; setOn(true); el.currentTime = 0; el.play().catch(() => {}); };
  const stop = () => { const el = v.current; setOn(false); if (el) { el.pause(); } };
  // 터치 화면: 카드가 화면 가운데쯤 오면 재생, 벗어나면 멈춤
  useEffect(() => {
    if (!touch || !box.current) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { rootMargin: "-35% 0px -35% 0px" });
    io.observe(box.current);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [touch]);
  return (
    <li className="has-ctg">
      <Link ref={box} href={it.href} className={`dcat-card${on ? " is-on" : ""}`} onMouseEnter={touch ? undefined : play} onMouseLeave={touch ? undefined : stop} onFocus={play} onBlur={stop}>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={it.img} alt={`${it.space}에 단 ${it.methodName}, ${it.name}`} loading="lazy" style={it.pos ? { objectPosition: it.pos } : undefined} />
          {it.motion && <video ref={v} src={it.motion} poster={it.poster} muted playsInline loop preload="none" aria-hidden="true" />}
          <span className="dcat-badge">{it.methodName}</span>
          {it.motion && <span className="dcat-hint" aria-hidden="true">열리는 모습</span>}
        </figure>
        <p className="dcat-k">{it.space} / {it.style}</p>
        <h3>{it.name}</h3>
      </Link>
      {/* 11-26: 다른 디자인 목록처럼 비교함 담기(+) — 링크 밖에 둬서 눌러도 상세로 넘어가지 않게 */}
      <CompareToggle id={it.href.slice("/doors/".length)} name={`${it.name} ${it.methodName}`} />
    </li>
  );
}

/** 11-26 a-2: 공간 고르기 — 브라우저 기본 select 목록 대신 사이트 결 드롭다운. 알약 칸 + 꺾쇠 → 아래로 흰 목록(옅은 선 · 직각), 개수, 0개는 막힘, 고른 것 진하게 + 진초록 체크. 바깥 · Esc 닫힘 */
function SpaceMenu({ value, opts, onPick }: { value: string; opts: { key: string; label: string; n: number }[]; onPick: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", out);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", esc); };
  }, [open]);
  const cur = opts.find((o) => o.key === value) ?? opts[0];
  return (
    <div ref={box} className={`dcat-dd${open ? " open" : ""}${value ? " on" : ""}`}>
      <button type="button" className="dcat-dd-btn" aria-haspopup="listbox" aria-expanded={open} aria-label={`공간: ${cur.label}`} onClick={() => setOpen((o) => !o)}>
        <span>{cur.label}</span>
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
      </button>
      {open && (
        <ul className="dcat-dd-list" role="listbox" aria-label="공간" data-lenis-prevent>
          {opts.map((o) => (
            <li key={o.key || "all"}>
              <button type="button" role="option" aria-selected={value === o.key} disabled={o.n === 0 && value !== o.key} onClick={() => { onPick(o.key); setOpen(false); }}>
                <span>{o.label}</span>
                <em>{o.n}</em>
                <svg className="dcat-dd-ck" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" /></svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const PER = 16; // 11-26 a-2: 한 쪽에 4열 × 4줄

// 11-26: 예전 주소(/doors/designs?space=전체)로 넘어온 「전체」는 조건 없음으로
// 11-26: 공간 · 느낌은 영문 이름(living · warm-tone)으로 와도 한글 이름으로 (예전 주소 넘김)
const ALIAS: Record<string, string> = { living: "거실", between: "방 사이", dress: "드레스룸", bath: "욕실", entrance: "현관", kitchen: "주방", "light-minimal": "밝은 미니멀", "black-line": "블랙 라인", "soft-privacy": "은은한 가림", "warm-tone": "웜 톤", "art-point": "아트 포인트" };
const q = (v: string | null) => (!v || v === "전체" ? "" : ALIAS[v] ?? v);

export default function DoorsCatalog({ items, methods, spaces, styles, styleDesc = {}, spaceDesc = {} }: { items: CatalogItem[]; methods: Opt[]; spaces: string[]; styles: string[]; styleDesc?: Record<string, string>; spaceDesc?: Record<string, string> }) {
  const sp = useSearchParams();
  const router = useRouter();
  const [method, setMethod] = useState(q(sp.get("method")));
  const [space, setSpace] = useState(q(sp.get("space")));
  const [style, setStyle] = useState(q(sp.get("style")));
  const [sort, setSort] = useState<"rec" | "name">("rec");
  // 11-20: 보기 — 작게(3열) / 크게(2열), 레퍼런스 draft-a-2 결
  const [big, setBig] = useState(false);
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [method, space, style, sort]);
  // 11-20: 태블릿 · 모바일 — 「여는 방식」 칩 줄이 헤더 아래 붙어 따라옴(sticky). 붙었는지 알아 이름표 접기 · 아래 선
  const sideRef = useRef<HTMLElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = sideRef.current;
        if (!el || window.innerWidth > 1024) return setStuck(false);
        const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 61;
        const r = el.getBoundingClientRect();
        setStuck(r.top <= hh + 1 && r.bottom > hh + 1 && window.scrollY > 0);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  // 11-20: 붙어 있는 동안 헤더도 같은 흰 바탕(html.mtabs-stuck) — 방식 탭(MethodTabs)과 같은 규칙. 유리 헤더 + 흰 칩 줄이 두 층으로 갈라져 보이던 것
  useEffect(() => {
    document.documentElement.classList.toggle("mtabs-stuck", stuck);
    return () => document.documentElement.classList.remove("mtabs-stuck");
  }, [stuck]);
  // 고른 칩이 칩 줄 안에서 보이게 · 붙은 상태에서 방식을 바꾸면 목록 맨 위로
  const pickMethod = (v: string) => {
    setMethod(v);
    const el = sideRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.querySelector<HTMLElement>("button[aria-pressed='true']")?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      if (stuck) {
        const main = el.parentElement?.querySelector<HTMLElement>(".dcat-main");
        const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 61;
        if (main) window.scrollTo({ top: main.getBoundingClientRect().top + window.scrollY - hh - el.offsetHeight - 8, behavior: "smooth" });
      }
    });
  };
  // 11-20: 공간 바텀시트(모바일) — 열리면 뒤 페이지 스크롤 · 부드러운 스크롤(Lenis) 멈춤, Esc · 바깥 누르면 닫힘, 닫으면 버튼으로 초점
  const [sheet, setSheet] = useState(false);
  const sheetBtn = useRef<HTMLButtonElement>(null);
  const sheetFirst = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!sheet) return;
    const w = window as unknown as { __lenis?: { stop: () => void; start: () => void } };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    w.__lenis?.stop();
    const t = window.setTimeout(() => sheetFirst.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheet(false);
    window.addEventListener("keydown", onKey);
    const btn = sheetBtn.current;
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      w.__lenis?.start();
      window.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [sheet]);
  const [touch, setTouch] = useState(false);
  useEffect(() => { setTouch(window.matchMedia("(hover: none)").matches); }, []);
  // 11-20 QA: 같은 페이지에서 메뉴(메가 메뉴 · 전체 메뉴)로 ?method= 등만 바뀌면 컴포넌트가 그대로 남아 처음 조건을 계속 보여 줌
  // → 주소가 바뀌면 고른 값도 주소를 따라감 (아래 「주소에 남김」과 같은 값이면 다시 그리지 않음)
  useEffect(() => {
    setMethod(q(sp.get("method")));
    setSpace(q(sp.get("space")));
    setStyle(q(sp.get("style")));
  }, [sp]);
  // 고른 값을 주소에 남김 (공유 · 뒤로 가기)
  useEffect(() => {
    const q = new URLSearchParams();
    if (method) q.set("method", method);
    if (space) q.set("space", space);
    if (style) q.set("style", style);
    const s = q.toString();
    router.replace(s ? `?${s}` : "?", { scroll: false });
  }, [method, space, style, router]);

  const list = useMemo(() => {
    const inSpace = (d: CatalogItem, s: string) => d.space === s && d.spaceOk;
    const L = items.filter((d) => (!method || d.method === method) && (!space || inSpace(d, space)) && (!style || d.style === style));
    return [...L].sort((a, b) =>
      sort === "name" ? a.name.localeCompare(b.name, "ko") || a.order - b.order : a.order - b.order,
    );
  }, [items, method, space, style, sort]);
  const count = (k: "method" | "space" | "style", v: string) =>
    items.filter(
      (d) =>
        d[k] === v &&
        (k !== "space" || d.spaceOk) &&
        (k === "method" || !method || d.method === method) &&
        (k === "space" || !space || (d.space === space && d.spaceOk)) &&
        (k === "style" || !style || d.style === style),
    ).length;

  // 11-26 a-2: 공간 드롭다운 항목(공간 전체 + 공간별 개수)
  const spaceOpts = [{ key: "", label: "공간 전체", n: items.filter((d) => (!method || d.method === method) && (!style || d.style === style)).length }, ...spaces.map((s) => ({ key: s, label: s, n: count("space", s) }))];
  // 11-26 a-2: 쪽 나눔 — 조건 · 정렬이 바뀌면 1쪽으로
  const pages = Math.max(1, Math.ceil(list.length / PER));
  const pg = Math.min(page, pages);
  const shown = list.slice((pg - 1) * PER, pg * PER);
  const go = (n: number) => {
    setPage(n);
    requestAnimationFrame(() => {
      const main = document.querySelector<HTMLElement>(".dcat-main");
      const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 61;
      if (main) window.scrollTo({ top: main.getBoundingClientRect().top + window.scrollY - hh - 24, behavior: "smooth" });
    });
  };
  // 11-26 a-2: 제목 줄 — 고른 조건 하나면 그 이름과 한 줄 설명, 여럿이면 이름을 / 로, 없으면 「문 고르기」
  const mOpt = methods.find((m) => m.key === method);
  const parts = [mOpt?.label, space ? `${space} 문` : "", style].filter(Boolean) as string[];
  const topTitle = parts.length ? parts.join(" / ") : "중문 종류";
  const topDesc = parts.length === 1 ? (mOpt?.how ?? (space ? spaceDesc[space] : styleDesc[style]) ?? "") : parts.length ? "고른 조건에 맞는 디자인만 모았어요." : "중문 종류와 공간, 느낌으로 걸러 보세요.";
  // 11-26: 「전체」 옆 개수 — 그 묶음만 풀었을 때(다른 묶음 조건은 그대로) 보이는 디자인 수
  const countAll = (k: "method" | "space" | "style") =>
    items.filter((d) => (k === "method" || !method || d.method === method) && (k === "space" || !space || (d.space === space && d.spaceOk)) && (k === "style" || !style || d.style === style)).length;
  const groups: { k: "method" | "space" | "style"; t: string; opts: Opt[]; val: string; set: (v: string) => void }[] = [
    { k: "method", t: "중문 종류", opts: methods, val: method, set: pickMethod },
    { k: "space", t: "공간", opts: spaces.map((s) => ({ key: s, label: s })), val: space, set: setSpace },
    { k: "style", t: "느낌", opts: styles.map((s) => ({ key: s, label: s })), val: style, set: setStyle },
  ];
  const picked = groups.filter((g) => g.val);
  const reset = () => { setMethod(""); setSpace(""); setStyle(""); };

  return (
    <>
    {/* 11-26 a-2: 얇은 제목 줄 — 사진 · 버튼 없이 경로 · 제목 · 한 줄. 제목은 고른 조건을 따라감(퍼펙트 슬라이딩 도어 / 웜 톤 / 거실 문 …) */}
    <header className="dcat-top">
      <nav className="dcat-crumb" aria-label="현재 위치">
        <Link href="/doors">도어</Link>
        <span aria-hidden="true">›</span>
        <span>중문 종류</span>
      </nav>
      <h1>{topTitle}</h1>
      {topDesc && <p>{topDesc}</p>}
    </header>
    {/* data-no-sxr: 사이트 공통 「차례로 나타남」(SubFx)을 빼서, 걸러 보기로 목록이 바뀌어도 카드가 바로 보이게 */}
    <section className="px-sec dcat" aria-label="중문 종류" data-no-sxr>
      {/* 11-20: 왼쪽은 「여는 방식」만 — 공간 · 느낌은 목록 위 칩 줄로 (레퍼런스 draft-a-2 /doors/[method] 결) */}
      <aside ref={sideRef} className={`dcat-side${stuck ? " is-stuck" : ""}`} aria-label="중문 종류">
        {groups.filter((g) => g.k === "method").map((g) => (
          <fieldset key={g.k} className="dcat-g">
            <legend>{g.t}</legend>
            <ul>
              <li>
                <button type="button" aria-pressed={!g.val} onClick={() => g.set("")}>전체 <em>{countAll(g.k)}</em></button>
              </li>
              {g.opts.map((o) => {
                const n = count(g.k, o.key);
                return (
                  <li key={o.key}>
                    <button type="button" aria-pressed={g.val === o.key} disabled={n === 0 && g.val !== o.key} onClick={() => g.set(g.val === o.key ? "" : o.key)}>
                      {o.label} <em>{n}</em>
                    </button>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </aside>
      <div className="dcat-main">
        <div className="dcat-bar">
          <p className="dcat-count" aria-live="polite">
            <span>
              디자인 <b>{list.length}</b>개
            </span>
            {picked.length > 0 && (
              <button type="button" className="dcat-reset" onClick={reset}>
                조건 지우기
              </button>
            )}
          </p>
          <div className="dcat-tools">
            <div className="dcat-sort" role="group" aria-label="정렬">
              <button type="button" aria-pressed={sort === "rec"} onClick={() => setSort("rec")}>추천순</button>
              <button type="button" aria-pressed={sort === "name"} onClick={() => setSort("name")}>이름순</button>            </div>
            <div className="dcat-view" role="group" aria-label="보기">
              <button type="button" aria-pressed={!big} aria-label="작게 보기 (4열)" onClick={() => setBig(false)}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z" /></svg>
              </button>
              <button type="button" aria-pressed={big} aria-label="크게 보기 (2열)" onClick={() => setBig(true)}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3h14v6H3zM3 11h14v6H3z" /></svg>
              </button>
            </div>
          </div>
        </div>
        {/* 느낌 칩 줄 — 개수 · 0개는 막힘 · 고른 칩은 검정 (공간은 위 선택 칸으로) */}
        <div className="dcat-chips">
          {/* 11-26 a-2: 공간을 느낌 앞으로 — 같은 줄 왼쪽. PC 는 드롭다운, 터치 화면은 바텀시트 버튼 */}
          <div className="dcat-space">
            <SpaceMenu value={space} onPick={setSpace} opts={spaceOpts} />
            <button ref={sheetBtn} type="button" className="dcat-sheet-btn" aria-haspopup="dialog" aria-expanded={sheet} onClick={() => setSheet(true)}>
              {space || "공간 전체"}
            </button>
          </div>
          {groups.filter((g) => g.k === "style").map((g) => (
            <div key={g.k} className="dcat-chiprow" role="group" aria-label={g.t}>
              <span className="dcat-chipk">{g.t}</span>
              <ul>
                <li>
                  <button type="button" aria-pressed={!g.val} onClick={() => g.set("")}>전체 <em>{countAll(g.k)}</em></button>
                </li>
                {g.opts.map((o) => {
                  const n = count(g.k, o.key);
                  return (
                    <li key={o.key}>
                      <button type="button" aria-pressed={g.val === o.key} disabled={n === 0 && g.val !== o.key} onClick={() => g.set(g.val === o.key ? "" : o.key)}>
                        {o.label} <em>{n}</em>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        {/* 11-26 a-2: 「○○ 자세히 알아보기」 뺌 — 이 목록 안에서 다 봄(방식을 고르면 그 디자인만) */}
        {list.length ? (
          <ul className={`dcat-grid${big ? " is-big" : ""}`}>
            {shown.map((it) => (
              <Card key={it.href} it={it} touch={touch} />
            ))}
          </ul>
        ) : (
          <div className="dcat-empty" data-pager-anchor>
            <p>고른 조건에 맞는 디자인이 없어요.</p>
            <button type="button" onClick={reset}>조건 지우기</button>
          </div>
        )}
        {pages > 1 && (
          <nav className="dcat-pager" aria-label="쪽 넘기기">
            <div className="dcat-pager-in">
              <button type="button" className="dcat-pg-arrow" aria-label="이전 쪽" disabled={pg === 1} onClick={() => go(pg - 1)}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} type="button" className="dcat-pg-n" aria-current={n === pg ? "page" : undefined} onClick={() => go(n)}>
                  {n}
                </button>
              ))}
              <button type="button" className="dcat-pg-arrow" aria-label="다음 쪽" disabled={pg === pages} onClick={() => go(pg + 1)}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
              </button>
            </div>
            <p className="dcat-pg-info">{list.length}개 중 {(pg - 1) * PER + 1}~{Math.min(pg * PER, list.length)}</p>
          </nav>
        )}
      </div>
      {sheet && (
        <div className="dcat-sheet" data-lenis-prevent>
          <button type="button" className="dcat-sheet-dim" aria-label="닫기" tabIndex={-1} onClick={() => setSheet(false)} />
          <div className="dcat-sheet-in" role="dialog" aria-modal="true" aria-labelledby="dcat-sheet-h">
            <div className="dcat-sheet-head">
              <p id="dcat-sheet-h">공간</p>
              <button type="button" className="dcat-sheet-x" aria-label="닫기" onClick={() => setSheet(false)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
            <ul>
              {[{ key: "", label: "공간 전체", n: items.filter((d) => (!method || d.method === method) && (!style || d.style === style)).length }, ...spaces.map((s) => ({ key: s, label: s, n: count("space", s) }))].map((o, k) => (
                <li key={o.key || "all"}>
                  <button
                    ref={k === 0 ? sheetFirst : undefined}
                    type="button"
                    aria-pressed={space === o.key}
                    disabled={o.n === 0 && space !== o.key}
                    onClick={() => { setSpace(o.key); setSheet(false); }}
                  >
                    <span>{o.label}</span>
                    <em>{o.n}</em>
                    {space === o.key && (
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
    </>
  );
}
