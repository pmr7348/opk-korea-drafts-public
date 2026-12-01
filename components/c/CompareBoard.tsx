"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CardMotion from "@/components/c/CardMotion";
import { methodGuide } from "@/content/methodGuide";
import { designs, getMethod, glassView, methodCompare, options } from "@/content/site";
import { thumb } from "@/components/site/thumb";
import Btn from "@/components/r/Btn";
import { COMPARE_MAX, useCompare } from "@/components/c/compareStore";

/**
 * 디자인 비교 본문 (11/05 PM 레퍼런스 4번) — 비교함에 담은 디자인(최대 3)을 같은 줄에서 견줌.
 * 줄: 문 방식 · 어울리는 공간 · 기본 구성 · 안이 보이는 정도 · 바닥 · 열 때 필요한 자리 · 공사 · (열마다) 이 디자인으로 상담 · 자세히 보기.
 * 바닥 · 자리 · 공사는 방식 상세 「다른 방식과 비교」와 같은 methodCompare (일부 본사 확인 중).
 * PC: 왼쪽 줄 이름 + 열. 폰(11-25): 한 화면에 두 칸(셋째는 살짝 보이고 한 칸씩 맞춰 넘김), 줄 이름은 줄 위에 한 번(옆으로 넘겨도 제자리),
 * 아래로 내리면 위에 「어느 칸이 어느 디자인인지」 띠가 따라옴(옆으로 넘기면 같이 움직임). 「다른 점만 보기」 = 값이 모두 같은 줄 숨김
 */
const label = (key: "frame" | "glass" | "handle" | "pattern") => options.find((o) => o.key === key)?.label ?? key;

export default function CompareBoard() {
  const { list, remove, clear } = useCompare();
  const [diff, setDiff] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [stripOn, setStripOn] = useState(false);
  // 폰: 이름 띠 = 머리(사진)가 화면 위로 지나가면 나타남, 표를 옆으로 넘기면 같은 만큼 움직임
  useEffect(() => {
    const sc = scroller.current;
    const st = strip.current;
    const hd = sc?.querySelector(".cb-head");
    if (!sc || !st || !hd) return;
    const sync = () => { st.scrollLeft = sc.scrollLeft; };
    sc.addEventListener("scroll", sync, { passive: true });
    const io = new IntersectionObserver(([e]) => setStripOn(!e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: "-120px 0px 0px 0px" });
    io.observe(hd);
    return () => { sc.removeEventListener("scroll", sync); io.disconnect(); };
  });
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
        <p>아직 담은 디자인이 없어요.</p>
        <p className="cb-empty-s">디자인 사진 오른쪽 위 + 버튼을 누르면 비교함에 담겨요. 2개나 {COMPARE_MAX}개를 담으면 여기서 나란히 볼 수 있어요.</p>
        <Btn href="/doors/all">디자인 보러 가기</Btn>
      </div>
    );

  const consult = (x: (typeof cols)[number]) =>
    `/showroom/consult?${new URLSearchParams({
      door: `${x.m.name} / ${x.d.name}`,
      opts: `${label("frame")}: ${x.d.base.frame} / ${label("glass")}: ${x.d.base.glass} / ${label("handle")}: ${x.d.base.handle} / ${label("pattern")}: ${x.d.base.pattern} (기본 구성)`,
    })}`;

  // t = 「다른 점만 보기」에서 값이 같은지 견줄 글
  const rows: { k: string; v: (x: (typeof cols)[number]) => React.ReactNode; t?: (x: (typeof cols)[number]) => string }[] = [
    { k: "여는 방법", v: (x) => <span className="cb-dark">{x.m.how}</span>, t: (x) => x.m.how }, // 14 #12: 방식 이름은 바로 위 머리에 있음
    // 02 검수 21: 비교할 때 가장 먼저 보는 값 (가) PH-016
    { k: "가격 (설치비 포함)", /* 11-19 C (가) PH-040 · PH-016 — 14 #8: 금액을 앞에 굵게, 기준 크기는 아래 작게 */ v: (x) => <PriceCell p={methodGuide[x.m.slug]?.price} />, t: (x) => methodGuide[x.m.slug]?.price ?? "" },
    // 14 #11: 「실측 뒤」를 살리고 기간 숫자를 앞에
    { k: "제작과 설치", v: (x) => <span className="cb-dark">{methodGuide[x.m.slug] ? `실측 뒤 제작 ${methodGuide[x.m.slug].install.make.replace(/^실측 후\s*/, "")}, 설치 ${methodGuide[x.m.slug].install.day.replace(/^(.+ 공사)(?:까지| 포함)\s*(.+)$/, "$2 ($1 포함)")}` : "실측 때 확인"}</span> },
    { k: "어울리는 공간", v: (x) => <span className="cb-dark">{x.m.fits.join(", ")}</span>, t: (x) => x.m.fits.join(",") },
    { k: "기본 구성", v: (x) => <span className="cb-dark">{`${x.d.base.frame} 프레임, ${x.d.base.handle}, ${x.d.base.pattern}`}</span>, t: (x) => `${x.d.base.frame}${x.d.base.handle}${x.d.base.pattern}` },
    {
      k: "안이 보이는 정도",
      t: (x) => x.d.base.glass,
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
    { k: "바닥", v: (x) => <span className="cb-dark">{x.c?.floor ?? "실측 때 확인"}</span>, t: (x) => x.c?.floor ?? "" },
    { k: "열 때 필요한 자리", v: (x) => <span className="cb-dark">{x.c?.room ?? "실측 때 확인"}</span>, t: (x) => x.c?.room ?? "" },
    { k: "공사", v: (x) => <span className="cb-dark">{x.c?.work ?? "실측 때 확인"}</span>, t: (x) => x.c?.work ?? "" },
  ];
  // 제작과 설치 줄도 견줄 글
  rows[2].t = (x) => (methodGuide[x.m.slug] ? `${methodGuide[x.m.slug].install.make}${methodGuide[x.m.slug].install.day}` : "");
  const same = (r: (typeof rows)[number]) => cols.length > 1 && !!r.t && new Set(cols.map((x) => r.t!(x))).size === 1;
  const nSame = rows.filter(same).length;
  const shown = diff ? rows.filter((r) => !same(r)) : rows;

  return (
    <div className="cb">
      <div className="cb-top">
        <p>
          <b>{cols.length}</b> / {COMPARE_MAX}
          {cols.length === 1 && <span> / 하나 더 담으면 나란히 비교할 수 있어요</span>}
          {cols.length === 2 && <span> / 하나 더 담을 수 있어요</span>}
        </p>
        <div className="cb-top-r">
          {cols.length > 1 && (
            <label className="cb-diff">
              <input type="checkbox" checked={diff} onChange={(e) => setDiff(e.target.checked)} />
              <span>다른 점만 보기{nSame > 0 && <em> (같은 줄 {nSame}개 숨김)</em>}</span>
            </label>
          )}
          <button type="button" onClick={clear}>
            모두 빼기
          </button>
        </div>
      </div>
      {/* 폰: 따라오는 이름 띠 */}
      <div ref={strip} className={`cb-strip n${cols.length}${stripOn ? " on" : ""}`} aria-hidden="true" style={{ ["--n" as string]: cols.length }}>
        <div className="cb-strip-in">
          {cols.map((x) => (
            <p key={x.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb(x.d.image.src)} alt="" />
              <span>
                <small>{x.m.name}</small>
                {x.d.name}
              </span>
            </p>
          ))}
        </div>
      </div>
      <div ref={scroller} className="cb-scroll">
        <div className={`cb-grid n${cols.length}`} style={{ ["--n" as string]: cols.length }}>
          {/* 머리 — 사진 · 방식 · 이름 · 빼기 */}
          <div className="cb-k cb-headk" aria-hidden="true" />
          {cols.map((x) => (
            <div key={x.id} className="cb-head">
              <Link href={`/doors/${x.m.slug}/${x.d.slug}`} className="cb-ph cm-host">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(x.d.image.src)} alt={`${x.d.space}에 단 ${x.m.name}, ${x.d.base.frame} 프레임에 ${x.d.base.glass}`} />
                <span className="cb-note">AI 연출 이미지</span>
                <CardMotion method={x.m.slug} methodName={x.m.name} />
              </Link>
              <p className="cb-m">{x.m.name}</p>
              <h3>{x.d.name}</h3>
              <button type="button" className="cb-rm" onClick={() => remove(x.id)} aria-label={`${x.m.name} ${x.d.name} 빼기`}>
                빼기
              </button>
            </div>
          ))}
          {shown.map((r) => (
            <div key={r.k} className="cb-row" style={{ display: "contents" }}>
              <div className="cb-k">
                <span>{r.k}</span>
              </div>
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
              <Btn href={`/doors/${x.m.slug}/${x.d.slug}`}>{`${x.d.name} 자세히`}</Btn>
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
