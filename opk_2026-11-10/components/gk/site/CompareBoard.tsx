"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { methodGuide } from "@/content/gk/methodGuide";
import { designs, getMethod, glassView, methodCompare, options } from "@/content/gk/site";
import { thumb } from "@/components/gk/site/thumb";
import { SubLink } from "@/components/gk/site/SubBtn";
import { COMPARE_MAX, useCompare } from "@/components/site/compareStore";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/**
 * 디자인 비교 본문 (11/05 PM 레퍼런스 4번) — 비교함에 담은 디자인(최대 3)을 같은 줄에서 견줌.
 * 줄: 문 방식 · 어울리는 공간 · 기본 구성 · 안이 보이는 정도 · 바닥 · 열 때 필요한 자리 · 공사 · (열마다) 이 디자인으로 상담 · 자세히 보기.
 * 바닥 · 자리 · 공사는 방식 상세 「다른 방식과 비교」와 같은 methodCompare (일부 본사 확인 중).
 * PC: 왼쪽 줄 이름 + 열. 폰: 열이 옆으로 밀리는 칸, 줄 이름은 칸 안에 작게.
 */
const label = (key: "frame" | "glass" | "handle" | "pattern") => options.find((o) => o.key === key)?.label ?? key;

export default function CompareBoard() {
  const { list, remove, clear, restore } = useCompare();
  // 11-20 QA(2단계 E): 「모두 빼기」가 확인 · 되돌리기 없이 바로 비우던 것 → 6초 동안 「되돌리기」
  const [undo, setUndo] = useState<string[] | null>(null);
  const undoT = useRef(0);
  const clearAll = () => {
    setUndo(list);
    clear();
    window.clearTimeout(undoT.current);
    undoT.current = window.setTimeout(() => setUndo(null), 6000);
  };
  const doUndo = () => {
    if (undo) restore(undo);
    setUndo(null);
  };
  // 11-20 QA(2단계 E): 휴대폰에서 열이 옆으로 밀리는데 몇 번째를 보는지 알 수 없던 것 → 「1–2 / 3」 + 앞뒤 버튼
  const scRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ a: number; b: number; over: boolean }>({ a: 1, b: 1, over: false });
  useEffect(() => {
    const sc = scRef.current;
    if (!sc) return;
    const on = () => {
      const head = sc.querySelector<HTMLElement>(".cb-head");
      const w = head?.getBoundingClientRect().width || sc.clientWidth;
      const k = sc.querySelector<HTMLElement>(".cb-headk")?.getBoundingClientRect().width || 0;
      const a = Math.min(list.length, Math.max(1, Math.round(sc.scrollLeft / w) + 1));
      const b = Math.min(list.length, a + Math.max(1, Math.floor((sc.clientWidth - k + 8) / w)) - 1);
      setPos({ a, b, over: sc.scrollWidth > sc.clientWidth + 4 });
    };
    on();
    sc.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { sc.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [list.length]);
  const step = (d: number) => {
    const sc = scRef.current;
    const w = sc?.querySelector<HTMLElement>(".cb-head")?.getBoundingClientRect().width || 0;
    sc?.scrollBy({ left: d * w, behavior: "smooth" });
  };
  const cols = list
    .map((id) => {
      const [ms, ds] = id.split("/");
      const d = designs.find((x) => x.method === ms && x.slug === ds);
      const m = getMethod(ms);
      return d && m ? { id, d, m, c: methodCompare[m.slug] } : null;
    })
    .filter((x): x is NonNullable<typeof x> => !!x);

  if (cols.length === 0)
    return (
      <div className="cb-empty">
        {undo && (
          <p className="cb-undo" role="status">
            비교함을 모두 비웠어요.{" "}
            <button type="button" onClick={doUndo}>
              되돌리기
            </button>
          </p>
        )}
        <p>아직 담은 디자인이 없어요.</p>
        <p className="cb-empty-s">디자인 사진 오른쪽 위 [+]를 누르면 비교함에 담겨요. 2개나 {COMPARE_MAX}개를 담으면 여기서 나란히 볼 수 있어요.</p>
        <SubLink href="/doors/designs">디자인 보러 가기</SubLink>
      </div>
    );

  const consult = (x: (typeof cols)[number]) =>
    `/showroom/consult?${new URLSearchParams({
      door: `${x.m.name} / ${x.d.name}`,
      opts: `${label("frame")}: ${x.d.base.frame} / ${label("glass")}: ${x.d.base.glass} / ${label("handle")}: ${x.d.base.handle} / ${label("pattern")}: ${x.d.base.pattern} (기본 구성)`,
    })}`;

  const rows: { k: string; v: (x: (typeof cols)[number]) => React.ReactNode }[] = [
    { k: "여는 방법", v: (x) => <span className="cb-dark">{x.m.how}</span> }, // 14 #12: 방식 이름은 바로 위 머리에 있음
    // 02 검수 21: 비교할 때 가장 먼저 보는 값 (가) PH-016
    { k: "가격 (설치비 포함)", /* 11-19 C (가) PH-040 · PH-016 — 14 #8: 금액을 앞에 굵게, 기준 크기는 아래 작게 */ v: (x) => <PriceCell p={methodGuide[x.m.slug]?.price} /> },
    // 14 #11: 「실측 뒤」를 살리고 기간 숫자를 앞에
    { k: "제작과 설치", v: (x) => <span className="cb-dark">{methodGuide[x.m.slug] ? `실측 뒤 제작 ${methodGuide[x.m.slug].install.make.replace(/^실측 후\s*/, "")}, 설치 ${methodGuide[x.m.slug].install.day.replace(/^(.+ 공사)(?:까지| 포함)\s*(.+)$/, "$2 ($1 포함)")}` : "실측 때 확인"}</span> },
    { k: "어울리는 공간", v: (x) => <span className="cb-dark">{x.m.fits.join(", ")}</span> },
    { k: "기본 구성", v: (x) => <span className="cb-dark">{`${x.d.base.frame} 프레임, ${x.d.base.handle}, ${x.d.base.pattern}`}</span> },
    {
      k: "안이 보이는 정도",
      v: (x) => {
        const g = glassView[x.d.base.glass];
        return (
          <>
            <b>{x.d.base.glass}</b>
            {g && (
              <span className="gv">
                {g.n !== undefined && (
                  <span className="gv-dots" role="img" aria-label={`다섯 칸 중 ${g.n}칸`}>
                    {[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= g.n! ? "on" : undefined} />)}
                  </span>
                )}
                {g.t}
              </span>
            )}
          </>
        );
      },
    },
    { k: "바닥", v: (x) => <span className="cb-dark">{x.c?.floor ?? "실측 때 확인"}</span> },
    { k: "열 때 필요한 자리", v: (x) => <span className="cb-dark">{x.c?.room ?? "실측 때 확인"}</span> },
    { k: "공사", v: (x) => <span className="cb-dark">{x.c?.work ?? "실측 때 확인"}</span> },
  ];

  return (
    <div className="cb">
      <div className="cb-top">
        <p>
          <b>{cols.length}</b> / {COMPARE_MAX}
          {cols.length === 1 && <span> / 하나 더 담으면 나란히 비교할 수 있어요</span>}
          {cols.length === 2 && <span> / 하나 더 담을 수 있어요</span>}
        </p>
        {pos.over && (
          <span className="cb-pos" aria-live="polite">
            <button type="button" onClick={() => step(-1)} disabled={pos.a <= 1} aria-label="앞 디자인">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
            </button>
            <em>
              {pos.a === pos.b ? `${pos.a}번째` : `${pos.a}–${pos.b}번째`}
            </em>
            <button type="button" onClick={() => step(1)} disabled={pos.b >= cols.length} aria-label="다음 디자인">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
            </button>
          </span>
        )}
        <button type="button" onClick={clearAll}>
          모두 빼기
        </button>
      </div>
      <div ref={scRef} className="cb-scroll">
        <div className="cb-grid" style={{ ["--n" as string]: cols.length }}>
          {/* 머리 — 사진 · 방식 · 이름 · 빼기 */}
          <div className="cb-k cb-headk" aria-hidden="true" />
          {cols.map((x) => (
            <div key={x.id} className="cb-head">
              <Link href={`/doors/${x.m.slug}/${x.d.slug}`} className="cb-ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(x.d.image.src)} alt={`${x.d.space}에 단 ${x.m.name}, ${x.d.base.frame} 프레임에 ${x.d.base.glass}`} />
                <AiBadge className="cb-note" />
              </Link>
              <p className="cb-m">{x.m.name}</p>
              <h3>{x.d.name}</h3>
              <button type="button" className="cb-rm" onClick={() => remove(x.id)} aria-label={`${x.m.name} ${x.d.name} 빼기`}>
                빼기
              </button>
            </div>
          ))}
          {rows.map((r) => (
            <div key={r.k} className="cb-row" style={{ display: "contents" }}>
              <div className="cb-k">{r.k}</div>
              {cols.map((x) => (
                <div key={x.id} className="cb-v" data-k={r.k}>
                  {r.v(x)}
                </div>
              ))}
            </div>
          ))}
          <div className="cb-k" aria-hidden="true" />
          {cols.map((x) => (
            <div key={x.id} className="cb-v cb-act">
              <Link href={consult(x)} className="cb-cta" aria-label={`${x.d.name} 상담 신청`}>
                상담 신청
              </Link>
              <SubLink href={`/doors/${x.m.slug}/${x.d.slug}`}>{`${x.d.name} 자세히`}</SubLink>
            </div>
          ))}
        </div>
      </div>
      <p className="cb-foot">기본 구성 기준이에요. 가격은 제품, 설치비, 부가세를 넣은 범위이고, 최종 가격은 실측 뒤 견적서로 알려 드려요. 색과 유리, 손잡이는 상담에서 바꿀 수 있어요. 바닥과 공사 조건은 집 구조에 따라 달라서 실측 때 함께 확인해요.</p>
    </div>
  );
}
/** 「3짝 · 폭 2.4m 기준 약 250만원대부터 (벽 공사 별도)」 → 금액 / 「3짝, 폭 2.4m 기준 (벽 공사 별도)」 */
function PriceCell({ p }: { p?: string }) {
  const m = p?.match(/^(.*?) 기준 (약 [^(]+?)( \(.+\))?$/);
  if (!p || !m) return <span className="cb-dark">{p ?? "상담 때 알려 드려요"}</span>;
  return (
    <span className="cb-dark cb-price">
      <b>{m[2]}</b>
      <small>{m[1].replace(" / ", ", ")} 기준{m[3] ?? ""}</small>
    </span>
  );
}
