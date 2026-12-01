"use client";

import Link from "next/link";
import DoorSketch from "@/components/gk/site/DoorSketch";
import DoorPlan from "@/components/gk/site/DoorPlan";
import DoorMotion from "@/components/gk/site/DoorMotion";
import { MOTION } from "@/content/gk/motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { thumb } from "@/components/gk/site/thumb";
import CompareToggle from "@/components/gk/site/CompareToggle";
import { cardHover } from "@/content/gk/site";
import { COMPARE_MAX, useCompare } from "@/components/site/compareStore";
import { Badge } from "@/design-system/custom"; // 11-26: 사진 위 꼬리표 = 디자인 시스템 부품 하나

/** 도어 목록 — 천만문화재단 공지사항처럼 위에 분류 칩, 아래 카드 4열. 공간 칩으로 방식 · 디자인을 거른다 */
export type DoorItem = { href: string; img: string; title: string; sub: string; subAll?: string; badge: string; spaces: string[]; sketch?: string; plan?: string; cmp?: string };

export default function DoorsList({ spaces, methods, designs, initial = "methods", hideMethods = false, hideTabs = false, groupLabel = "공간", param = "space", heading }: { spaces: readonly string[]; methods: DoorItem[]; designs: DoorItem[]; initial?: "methods" | "spaces" | "designs"; hideMethods?: boolean; hideTabs?: boolean; groupLabel?: string; param?: string; heading?: { title: string; desc?: string } }) {
  // 11-10: 세 관점 — 방식으로(8가지) · 공간으로(공간 고르면 그 공간 디자인) · 디자인으로(디자인 전체)
  const [space, setSpace] = useState<string>("전체");
  const [view, setView] = useState<"methods" | "spaces" | "designs">(initial);
  // 같은 페이지 안에서 ?space= 만 바뀌어도(위 공간 카드) 다시 읽음
  const params = useSearchParams();
  // 처음 열 때(메뉴로 들어옴)는 페이지 맨 위에서 시작 — 목록 자리로 내려가는 건 같은 페이지 안에서 카드를 눌러 바뀔 때만
  const lastQ = useRef<string | null>(null);
  // 11-10: 메뉴의 세 관점(방식 · 공간 · 디자인)에서 바로 열기 — /doors?view=designs · /doors?space=거실
  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(params?.toString() ?? window.location.search);
      const v = q.get("view");
      const sp = q.get(param);
      if (v === "designs" || v === "methods" || v === "spaces") setView(v);
      // 11-10: 메뉴 「공간 전체」 → 공간별 탭의 「전체」
      if (v === "spaces" && !sp) setSpace("전체");
      if (sp === "전체") {
        setSpace("전체");
        setView("spaces");
      } else if (sp && spaces.includes(sp)) {
        setSpace(sp);
        setView("spaces");
      }
      // 페이지 이동 뒤 맨 위로 올리는 것(SmoothScroll)보다 늦게 목록 자리로
      // 첫 방문이면 프리로더가 끝나며 맨 위로 올리므로, 그게 끝난 뒤에 내려감
      const go = (n = 0) => {
        if (document.documentElement.classList.contains("pl-lock") && n < 80) return window.setTimeout(() => go(n + 1), 100);
        window.setTimeout(() => {
          const el = document.querySelector<HTMLElement>(".dl");
          if (!el) return;
          // 탭 줄이 헤더 바로 아래 붙는 높이 (탭 누를 때와 같은 자리)
          const hh = document.querySelector<HTMLElement>(".ch-in")?.offsetHeight ?? 84;
          const head = el.querySelector<HTMLElement>(".dl-head");
          const y = (head ? head.getBoundingClientRect().bottom : el.getBoundingClientRect().top + parseFloat(getComputedStyle(el).paddingTop)) + window.scrollY - hh;
          const w = window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } };
          if (w.__lenis) w.__lenis.scrollTo(y, { duration: 1 });
          else window.scrollTo({ top: y, behavior: "smooth" });
        }, 300);
      };
      const qs = q.toString();
      const changed = lastQ.current !== null && lastQ.current !== qs;
      lastQ.current = qs;
      if (changed && sp) window.setTimeout(() => go(), 50);
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, [spaces, params, param]);
  // 11-10: 탭 없는 공간 목록(/doors/designs)은 방식 상세 서브탭(.mtabs)과 같은 줄 — 헤더 아래 붙으면 헤더 흰 바탕
  const tabsRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!hideTabs) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = tabsRef.current;
      if (!el) return;
      const hh = document.querySelector<HTMLElement>(".ch-in")?.offsetHeight ?? 84;
      document.documentElement.classList.toggle("mtabs-stuck", el.getBoundingClientRect().top <= hh + 1);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      document.documentElement.classList.remove("mtabs-stuck");
    };
  }, [hideTabs]);
  // 탭을 고르면 탭 줄이 헤더 바로 아래 붙은 자리(첫 줄 카드가 보이는 높이)로 — 위에서 눌러도, 아래에서 눌러도 같은 높이
  // 탭 줄은 sticky 라 붙어 있을 땐 제자리를 못 재므로, 목록 구간(.dl) 맨 위를 기준으로 잼
  const pick = (sp: string) => {
    setSpace(sp);
    toListTop();
  };
  // 11-16: 탭 · 페이지 번호를 누르면 목록 맨 위(탭 줄이 헤더 아래 붙는 자리)로
  const toListTop = () => {
    const sec = (tabsRef.current ?? gridRef.current)?.closest<HTMLElement>(".dl");
    if (!sec) return;
    const hh = document.querySelector<HTMLElement>(".ch-in")?.offsetHeight ?? 84;
    // 목록 제목(.dl-head)이 있으면 그 아래가 탭 줄 자리
    const head = sec.querySelector<HTMLElement>(".dl-head");
    const base = head ? head.getBoundingClientRect().bottom : sec.getBoundingClientRect().top + parseFloat(getComputedStyle(sec).paddingTop);
    const top = Math.round(base + window.scrollY - hh);
    if (Math.abs(window.scrollY - top) < 2) return;
    const w = window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } };
    if (w.__lenis) w.__lenis.scrollTo(top, { duration: 0.8, force: true });
    else window.scrollTo({ top, behavior: "smooth" });
  };
  // 11-10: 비교 기능 알리기 — 목록 위 안내 한 줄 · 처음 한 번만 첫 카드 버튼 옆 말풍선
  const cmp = useCompare();
  const [hint, setHint] = useState(false);
  useEffect(() => {
    let seen = true;
    try {
      seen = localStorage.getItem("opk-cmp-hint") === "1";
    } catch {}
    if (seen) return;
    // 목록이 화면에 들어온 뒤에 띄우고 8초 뒤(또는 하나 담으면) 닫음 — 다시는 안 띄움
    let t = 0;
    const done = () => {
      setHint(false);
      try {
        localStorage.setItem("opk-cmp-hint", "1");
      } catch {}
    };
    const grid = document.querySelector(".dl-grid");
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      setHint(true);
      t = window.setTimeout(done, 8000);
    }, { rootMargin: "0px 0px -30% 0px" });
    if (grid) io.observe(grid);
    window.addEventListener("opk:compare", done);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
      window.removeEventListener("opk:compare", done);
    };
  }, []);
  const list = useMemo(() => {
    if (view === "methods") return methods;
    if (view === "designs") return designs;
    if (space === "전체") return designs;
    return designs.filter((d) => d.spaces.includes(space));
  }, [space, view, methods, designs]);
  // 11-16: 디자인 목록 페이지네이션 — 한 번에 16장(넓은 화면 4줄, PM 요청: 2줄은 적어서), 탭 · 보기를 바꾸면 1쪽으로. 16장 이하면 번호 줄 없음
  const PER = 16;
  const gridRef = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [space, view]);
  const pages = Math.max(1, Math.ceil(list.length / PER));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * PER, cur * PER);
  const goPage = (p: number) => {
    if (p < 1 || p > pages || p === cur) return;
    setPage(p);
    toListTop();
  };

  return (
    <section className="dl" id="all-designs">
      {/* 11-11: 목록 제목 — 탭 줄 위 가운데 큰 제목 (예: 방식별 문 디자인) */}
      {heading && (
        <header className="dl-head" data-rv>
          <h2>{heading.title}</h2>
          {heading.desc && <p>{heading.desc}</p>}
        </header>
      )}
      <div className="dl-bar">
        {!hideTabs && <div className="dl-tabs" role="tablist" aria-label="보는 방법">
          {([
            ["designs", "디자인 전체", designs.length],
            ["spaces", "공간별", spaces.length],
            ["methods", "방식으로", methods.length],
          ] as const).filter(([k]) => !(hideMethods && k === "methods")).map(([k, label, count]) => (
            <button key={k} role="tab" aria-selected={view === k} className={view === k ? "on" : ""} onClick={() => setView(k)}>
              {label} <small>{count}</small>
            </button>
          ))}
        </div>}
        {view === "spaces" && hideTabs && (
          <nav ref={tabsRef} className="mtabs dl-mtabs" aria-label={groupLabel}>
            <ul>
              {["전체", ...spaces].map((sp, i) => (
                <li key={sp}>
                  <button type="button" aria-current={space === sp ? "true" : undefined} onClick={() => pick(sp)}>
                    {i > 0 && <span aria-hidden="true">{String(i).padStart(2, "0")}</span>}
                    {sp}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {view === "spaces" && !hideTabs && (
          <div className="dl-chips" role="group" aria-label="공간">
            {["전체", ...spaces].map((sp) => (
              <button key={sp} className={space === sp ? "on" : ""} aria-pressed={space === sp} onClick={() => setSpace(sp)}>
                {sp}
              </button>
            ))}
          </div>
        )}
      </div>
      {list.some((it) => it.cmp) && (
        <p className="dl-cmp">
          <span>
            카드 오른쪽 위 <b>[+]</b>를 눌러 디자인을 담아 보세요. <b>2~{COMPARE_MAX}개</b>를 담으면 나란히 비교할 수 있어요.
          </span>
          {cmp.list.length > 0 && <em>지금 {cmp.list.length}개 담음</em>}
        </p>
      )}
      {/* 11-23 QA doors-designs #4: 탭을 숨긴 목록(디자인 모음)에서는 걸러도 결과 개수가 안 보이던 것 → 항상, 고른 것 이름과 함께 */}
      <p className="dl-count" aria-live="polite">
        {hideTabs && view === "spaces" && space !== "전체" && <span>{space} </span>}
        <b>{list.length}</b>개
      </p>
      <ul ref={gridRef} className={`dl-grid is-${view === "methods" ? "methods" : "designs"}`}>
        {shown.map((it, n) => (
          <li key={it.href} className={it.cmp ? "has-ctg" : undefined}>
            {it.cmp && <CompareToggle id={it.cmp} name={it.title} />}
            {it.cmp && n === 0 && cur === 1 && hint && (
              <span className="dl-hint" role="note">
                {/* 11-13: 말풍선 다듬기 — 초록 점 + 굵은 한 줄 + 작은 설명 */}
                <i aria-hidden="true" />
                <b>마음에 드는 디자인을 담아 보세요</b>
                <small>[+]를 누르면 비교함에 담겨요</small>
              </span>
            )}
            <Link href={it.href}>
              <figure className={it.sketch ? "door-sketch-card" : undefined}>
                {it.sketch ? <DoorSketch method={it.sketch} /> : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumb(it.img)} alt="" loading="lazy" decoding="async" />
                )}
                {/* 11-10: 방식 카드는 메인 8가지처럼 올리면 같은 방식의 다른 컷 */}
                {!it.sketch && it.plan && cardHover[it.plan] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumb(cardHover[it.plan])} alt="" loading="lazy" decoding="async" className="dl-hover" />
                )}
                <Badge className="sbx-badge">{it.badge}</Badge>
                {/* 11-10: 평면 움직임 그림 — 평소 숨기고 올리면 사진 위에 */}
                {/* 11-16: 3D 동작 영상이 있으면 평면 그림 대신 */}
                {it.plan && (MOTION[it.plan] ? <DoorMotion method={it.plan} /> : <DoorPlan method={it.plan} />)}
              </figure>
              <h3>{it.title}</h3>
              {/* 11-16: 「전체」 탭은 여러 방식이 섞여 subAll(방식 이름), 탭을 고르면 sub — 비어 있으면 설명 줄 없음 */}
              {(space === "전체" && it.subAll ? it.subAll : it.sub) && <p>{space === "전체" && it.subAll ? it.subAll : it.sub}</p>}
            </Link>
          </li>
        ))}
        {list.length === 0 && <li className="dl-empty">고른 조건에 맞는 디자인이 아직 없어요. [전체]를 눌러 다른 디자인을 볼까요?</li>}
      </ul>
      {pages > 1 && (
        <nav className="dl-pager" aria-label="디자인 목록 쪽">
          <button type="button" className="dl-pg-arrow" onClick={() => goPage(cur - 1)} disabled={cur === 1} aria-label="이전 쪽">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
          </button>
          <ol>
            {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
              <li key={p}>
                <button type="button" onClick={() => goPage(p)} aria-current={p === cur ? "page" : undefined} aria-label={`${p}쪽`}>
                  {p}
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="dl-pg-arrow" onClick={() => goPage(cur + 1)} disabled={cur === pages} aria-label="다음 쪽">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
          </button>
          <p className="dl-pg-count" aria-live="polite">
            {list.length}개 중 {(cur - 1) * PER + 1}~{Math.min(cur * PER, list.length)}
          </p>
        </nav>
      )}
    </section>
  );
}
