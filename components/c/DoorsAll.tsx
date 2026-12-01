"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";
import { SPACE_INFO, STYLE_SLUG } from "@/content/site";
import CompareToggle from "@/components/c/CompareToggle";
import CardMotion from "@/components/c/CardMotion";
import Dropdown from "@/components/g/Dropdown";
import { DayEveImg, DayEveToggle } from "@/components/c/DayEve";
import { ResponsiveSidePanelBody, ResponsiveSidePanelContent, ResponsiveSidePanelFooter, ResponsiveSidePanelRoot } from "seed-design/ui/responsive-side-panel";

export type AllItem = { href: string; img: string; name: string; method: string; methodName: string; space: string; spaceOk: boolean; style: string };

const ALL = "전체";
type K = "space" | "method" | "style";

/**
 * 문 고르기(/doors/all) — 11-25: 레퍼런스(11-10 시안 DoorsCatalog) 배치를 v3 4칸 격자로
 * - 왼쪽 1칸: 여는 방식(개수, 0개는 막힘) — 폰에서는 헤더 아래 따라오는 가로 칩 줄
 * - 오른쪽 3칸: 개수 · 조건 지우기 / 공간(드롭다운) · 낮과 저녁 · 정렬(추천순 · 이름순) · 보기(3칸 · 2칸) → 느낌 칩 → 카드 3칸
 * - 카드: 사진 왼쪽 위 방식 배지, 아래 「공간 / 느낌」 + 이름. 비교함 담기 · 3D 열림 · AI 연출 이미지 그대로
 * 주소 ?space= · ?method= · ?style= 를 읽고 바꿈 → GNB 링크가 그대로 걸러져 열림. 공간 기준: 그 공간에 어울리는 방식(spaceOk)만
 */
export default function DoorsAll({ items, methods, spaces, styles }: { items: AllItem[]; methods: { key: string; label: string }[]; spaces: string[]; styles: string[] }) {
  const sp = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const space = sp.get("space") ?? ALL;
  const method = sp.get("method") ?? ALL;
  const style = sp.get("style") ?? ALL;
  const [sort, setSort] = useState<"rec" | "name">("rec");
  const [big, setBig] = useState(false);
  // 11-25 폰: 공간 · 느낌 · 정렬은 「거르기」 시트 한 곳으로(SEED 반응형 옆 패널 = 폰에서는 아래 시트) — 카드 위 조작 줄 6 → 2
  const [sheet, setSheet] = useState(false);
  const sideRef = useRef<HTMLElement>(null);

  const set = (k: K, v: string) => {
    const q = new URLSearchParams(sp.toString());
    if (v === ALL) q.delete(k);
    else q.set(k, v);
    router.replace(`${path}${q.toString() ? `?${q}` : ""}`, { scroll: false });
  };
  const reset = () => router.replace(path, { scroll: false });
  // 시트 「초기화」: 공간 · 느낌만 풀고 여는 방식은 그대로(시트 밖에서 고른 값)
  const clearSheet = () => {
    const q = new URLSearchParams(sp.toString());
    q.delete("space");
    q.delete("style");
    router.replace(`${path}${q.toString() ? `?${q}` : ""}`, { scroll: false });
  };

  const inSpace = (it: AllItem, s: string) => it.space === s && it.spaceOk;
  const list = useMemo(() => {
    const L = items
      .map((it, i) => ({ it, i }))
      .filter(({ it }) => (space === ALL || inSpace(it, space)) && (method === ALL || it.method === method) && (style === ALL || it.style === style));
    if (sort === "name") L.sort((a, b) => a.it.name.localeCompare(b.it.name, "ko") || a.i - b.i);
    return L.map(({ it }) => it);
  }, [items, space, method, style, sort]);

  // 다른 조건은 그대로 두고 이 값을 골랐을 때 몇 개인지
  const count = (k: K, v: string) =>
    items.filter(
      (it) =>
        (k === "space" ? inSpace(it, v) : it[k] === v) &&
        (k === "space" || space === ALL || inSpace(it, space)) &&
        (k === "method" || method === ALL || it.method === method) &&
        (k === "style" || style === ALL || it.style === style),
    ).length;
  const allCount = (k: K) =>
    items.filter(
      (it) => (k === "space" || space === ALL || inSpace(it, space)) && (k === "method" || method === ALL || it.method === method) && (k === "style" || style === ALL || it.style === style),
    ).length;

  const any = space !== ALL || method !== ALL || style !== ALL;
  const nPicked = (space !== ALL ? 1 : 0) + (style !== ALL ? 1 : 0) + (sort !== "rec" ? 1 : 0);
  // 폰 가로 칩 줄: 고른 방식이 잘려 보이지 않게 가운데로(처음 들어올 때 · 바꿀 때)
  useEffect(() => {
    const ul = sideRef.current?.querySelector("ul");
    const on = ul?.querySelector<HTMLElement>("button[aria-pressed='true']");
    if (!ul || !on || ul.scrollWidth <= ul.clientWidth) return;
    ul.scrollTo({ left: on.offsetLeft - (ul.clientWidth - on.offsetWidth) / 2, behavior: "smooth" });
  }, [method]);
  const short = (l: string) => l.replace(/\s*도어$/, "");
  const methodLabel = methods.find((m) => m.key === method)?.label;
  const spaceInfo = space !== ALL ? SPACE_INFO[space as keyof typeof SPACE_INFO] : undefined;

  return (
    <section className="da da2" aria-label="문 고르기">
      <div className="g4 da2-wrap">
        <aside ref={sideRef} className="da2-side" aria-label="여는 방식">
          <p className="da2-side-t">여는 방식</p>
          <ul>
            {[{ key: ALL, label: ALL, n: allCount("method") }, ...methods.map((m) => ({ ...m, n: count("method", m.key) }))].map((o) => (
              <li key={o.key}>
                <button type="button" aria-pressed={method === o.key} disabled={o.n === 0 && method !== o.key} onClick={() => set("method", o.key)}>
                  <span className="da2-l">{o.label}</span>
                  <span className="da2-ls">{short(o.label)}</span>
                  <em>{o.n}</em>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="da2-main">
          {/* 폰 전용 한 줄: 개수 / 아침 · 저녁 / 거르기 */}
          <div className="da2-mbar">
            <p className="da2-count" aria-live="polite">
              <span>
                디자인 <b>{list.length}</b>개
              </span>
            </p>
            <DayEveToggle />
            <button type="button" className="da2-fbtn" aria-haspopup="dialog" aria-expanded={sheet} onClick={() => setSheet(true)}>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M3 5h14M6 10h8M8.5 15h3" />
              </svg>
              거르기
              {nPicked > 0 && <em>{nPicked}</em>}
            </button>
          </div>
          {(space !== ALL || style !== ALL || sort !== "rec") && (
            <ul className="da2-picked" aria-label="고른 조건">
              {space !== ALL && (
                <li>
                  <button type="button" onClick={() => set("space", ALL)} aria-label={`공간 ${space} 지우기`}>
                    {space} <span aria-hidden="true">×</span>
                  </button>
                </li>
              )}
              {style !== ALL && (
                <li>
                  <button type="button" onClick={() => set("style", ALL)} aria-label={`느낌 ${style} 지우기`}>
                    {style} <span aria-hidden="true">×</span>
                  </button>
                </li>
              )}
              {sort !== "rec" && (
                <li>
                  <button type="button" onClick={() => setSort("rec")} aria-label="이름순 정렬 지우기">
                    이름순 <span aria-hidden="true">×</span>
                  </button>
                </li>
              )}
              <li>
                <button type="button" className="da2-picked-all" onClick={() => { clearSheet(); setSort("rec"); }}>
                  모두 지우기
                </button>
              </li>
            </ul>
          )}
          <div className="da2-bar">
            <p className="da2-count" aria-live="polite">
              <span>
                디자인 <b>{list.length}</b>개
              </span>
              {any && (
                <button type="button" className="da-reset" onClick={reset}>
                  조건 지우기
                </button>
              )}
            </p>
            <div className="da2-tools">
              <Dropdown
                className="opk-dd-sm da2-space"
                label="공간"
                value={space}
                onChange={(v) => set("space", v)}
                options={[{ value: ALL, label: `공간 전체 (${allCount("space")})` }, ...spaces.map((s) => ({ value: s, label: `${s} (${count("space", s)})` }))]}
              />
              <DayEveToggle />
              <div className="da2-sort" role="group" aria-label="정렬">
                <button type="button" aria-pressed={sort === "rec"} onClick={() => setSort("rec")}>
                  추천순
                </button>
                <button type="button" aria-pressed={sort === "name"} onClick={() => setSort("name")}>
                  이름순
                </button>
              </div>
              <div className="da2-view" role="group" aria-label="보기">
                <button type="button" aria-pressed={!big} aria-label="작게 보기 (3칸)" onClick={() => setBig(false)}>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z" />
                  </svg>
                </button>
                <button type="button" aria-pressed={big} aria-label="크게 보기 (2칸)" onClick={() => setBig(true)}>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M3 3h14v6H3zM3 11h14v6H3z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="da2-chips">
            <p className="da-k">느낌</p>
            <ChipTabsRoot className="dl-chiptabs" value={style} onValueChange={(v) => set("style", v)} variant="neutralSolid" size="medium">
              <ChipTabsList aria-label="느낌">
                {[{ key: ALL, n: allCount("style") }, ...styles.map((s) => ({ key: s, n: count("style", s) }))].map((o) => (
                  <ChipTabsTrigger key={o.key} value={o.key} disabled={o.n === 0 && style !== o.key}>
                    {o.key} <em className="da2-n">{o.n}</em>
                  </ChipTabsTrigger>
                ))}
              </ChipTabsList>
            </ChipTabsRoot>
          </div>

          {(method !== ALL || spaceInfo || (style !== ALL && STYLE_SLUG[style])) && (
            <p className="da-guide">
              {method !== ALL && methodLabel && (
                <Link href={`/doors/${method}`}>
                  {methodLabel} 자세히 알아보기 <span aria-hidden="true">→</span>
                </Link>
              )}
              {spaceInfo && (
                <Link href={`/doors/spaces/${spaceInfo.slug}`}>
                  {space} 문 고르는 법 보기 <span aria-hidden="true">→</span>
                </Link>
              )}
              {style !== ALL && STYLE_SLUG[style] && (
                <Link href={`/doors/styles/${STYLE_SLUG[style]}`}>
                  {style} 만드는 법 보기 <span aria-hidden="true">→</span>
                </Link>
              )}
            </p>
          )}

          {list.length ? (
            <ul className={`sg-cards da2-grid${big ? " is-big" : ""}`}>
              {list.map((it) => (
                <li key={it.href} className="has-ctg">
                  <Link href={it.href}>
                    <figure>
                      <DayEveImg src={it.img} />
                      <span className="da2-badge">{it.methodName}</span>
                      <figcaption className="sg-note" aria-hidden="true">AI 연출 이미지</figcaption>
                      <CardMotion method={it.method} methodName={it.methodName} />
                    </figure>
                    <p className="sg-card-k">
                      <span className="da2-k-pc">
                        {it.space} / {it.style}
                      </span>
                      {/* 폰: 사진 위 방식 배지 대신 여기 */}
                      <span className="da2-k-m">{it.methodName}</span>
                      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                        <path d="M2 8h12M9 3l5 5-5 5" />
                      </svg>
                    </p>
                    <h3>{it.name}</h3>
                    {/* 11-27: 사진 표시는 이름 끝에 — 카드 이름이 「AI 연출 이미지」로 시작하던 것 */}
                    <span className="sr-only">, 사진은 AI 연출 이미지</span>
                  </Link>
                  <CompareToggle id={it.href.replace(/^\/doors\//, "")} name={it.name} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="da-empty">
              <p>고른 조건에 맞는 문이 아직 없어요. 조건을 하나 지우거나, 상담을 신청하면 우리 집에 맞춰 함께 찾아 드려요.</p>
              <button type="button" className="da-reset" onClick={reset}>
                조건 지우기
              </button>
            </div>
          )}
        </div>
      </div>

      <ResponsiveSidePanelRoot open={sheet} onOpenChange={setSheet} sidePanelRootProps={{ size: "small" }}>
        <ResponsiveSidePanelContent className="opk-czp da2-sheet" layerIndex={93} title="거르기" showHandle>
          <ResponsiveSidePanelBody>
            {[
              { k: "space" as const, t: "공간", cur: space, opts: [{ key: ALL, n: allCount("space") }, ...spaces.map((s) => ({ key: s, n: count("space", s) }))] },
              { k: "style" as const, t: "느낌", cur: style, opts: [{ key: ALL, n: allCount("style") }, ...styles.map((s) => ({ key: s, n: count("style", s) }))] },
            ].map((g) => (
              <fieldset key={g.k} className="da2-sg">
                <legend>{g.t}</legend>
                <ul>
                  {g.opts.map((o) => (
                    <li key={o.key}>
                      <button type="button" aria-pressed={g.cur === o.key} disabled={o.n === 0 && g.cur !== o.key} onClick={() => set(g.k, o.key)}>
                        {o.key} <em>{o.n}</em>
                      </button>
                    </li>
                  ))}
                </ul>
              </fieldset>
            ))}
            <fieldset className="da2-sg">
              <legend>정렬</legend>
              <ul>
                {(["rec", "name"] as const).map((v) => (
                  <li key={v}>
                    <button type="button" aria-pressed={sort === v} onClick={() => setSort(v)}>
                      {v === "rec" ? "추천순" : "이름순"}
                    </button>
                  </li>
                ))}
              </ul>
            </fieldset>
          </ResponsiveSidePanelBody>
          <ResponsiveSidePanelFooter className="da2-sheet-foot">
            <button type="button" className="da2-sheet-reset" disabled={nPicked === 0} onClick={() => { clearSheet(); setSort("rec"); }}>
              초기화
            </button>
            <button type="button" className="da2-sheet-go" onClick={() => setSheet(false)} disabled={list.length === 0}>
              디자인 {list.length}개 보기
            </button>
          </ResponsiveSidePanelFooter>
        </ResponsiveSidePanelContent>
      </ResponsiveSidePanelRoot>
    </section>
  );
}
