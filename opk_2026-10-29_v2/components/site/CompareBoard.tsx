"use client";

import Link from "next/link";
import { designs, getMethod, glassView, methodCompare, options } from "@/content/site";
import { thumb } from "@/components/site/thumb";
import { SubLink } from "@/components/site/SubBtn";
import { COMPARE_MAX, useCompare } from "./compareStore";

/**
 * 디자인 비교 본문 (11/05 PM 레퍼런스 4번) — 비교함에 담은 디자인(최대 3)을 같은 줄에서 견줌.
 * 줄: 문 방식 · 어울리는 공간 · 기본 구성 · 안이 보이는 정도 · 바닥 · 열 때 필요한 자리 · 공사 · (열마다) 이 디자인으로 상담 · 자세히 보기.
 * 바닥 · 자리 · 공사는 방식 상세 「다른 방식과 비교」와 같은 methodCompare (일부 본사 확인 중).
 * PC: 왼쪽 줄 이름 + 열. 폰: 열이 옆으로 밀리는 칸, 줄 이름은 칸 안에 작게.
 */
const label = (key: "frame" | "glass" | "handle" | "pattern") => options.find((o) => o.key === key)?.label ?? key;

export default function CompareBoard() {
  const { list, remove, clear } = useCompare();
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
        <p className="cb-empty-s">디자인 카드 오른쪽 위의 「+ 비교」를 누르면 여기에 모여요. 최대 {COMPARE_MAX}개까지 나란히 볼 수 있어요.</p>
        <SubLink href="/doors">문 방식 전체</SubLink>
      </div>
    );

  const consult = (x: (typeof cols)[number]) =>
    `/showroom/consult?${new URLSearchParams({
      door: `${x.m.name} · ${x.d.name}`,
      opts: `${label("frame")}: ${x.d.base.frame} / ${label("glass")}: ${x.d.base.glass} / ${label("handle")}: ${x.d.base.handle} / ${label("pattern")}: ${x.d.base.pattern} (기본 구성)`,
    })}`;

  const rows: { k: string; v: (x: (typeof cols)[number]) => React.ReactNode }[] = [
    { k: "문 방식", v: (x) => <><b>{x.m.name}</b><span>{x.m.how}</span></> },
    { k: "어울리는 공간", v: (x) => <><b>{x.d.space}</b><span>{x.m.fits.join(" · ")}</span></> },
    { k: "기본 구성", v: (x) => <span className="cb-dark">{[x.d.base.frame, x.d.base.glass, x.d.base.handle, x.d.base.pattern].join(" · ")}</span> },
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
    { k: "바닥", v: (x) => <span className="cb-dark">{x.c?.floor ?? "확인 중"}</span> },
    { k: "열 때 필요한 자리", v: (x) => <span className="cb-dark">{x.c?.room ?? "확인 중"}</span> },
    { k: "공사", v: (x) => <span className="cb-dark">{x.c?.work ?? "확인 중"}</span> },
  ];

  return (
    <div className="cb">
      <div className="cb-top">
        <p>
          <b>{cols.length}</b> / {COMPARE_MAX}
          {cols.length === 1 && <span> · 하나 더 담으면 나란히 볼 수 있어요</span>}
        </p>
        <button type="button" onClick={clear}>
          모두 빼기
        </button>
      </div>
      <div className="cb-scroll">
        <div className="cb-grid" style={{ ["--n" as string]: cols.length }}>
          {/* 머리 — 사진 · 방식 · 이름 · 빼기 */}
          <div className="cb-k cb-headk" aria-hidden="true" />
          {cols.map((x) => (
            <div key={x.id} className="cb-head">
              <Link href={`/doors/${x.m.slug}/${x.d.slug}`} className="cb-ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(x.d.image.src)} alt={`${x.d.space}에 단 ${x.d.name}`} />
                <span className="cb-note">연출 이미지</span>
              </Link>
              <p className="cb-m">{x.m.name}</p>
              <h3>{x.d.name}</h3>
              <button type="button" className="cb-rm" onClick={() => remove(x.id)}>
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
              <Link href={consult(x)} className="cb-cta">
                이 디자인으로 상담
              </Link>
              <SubLink href={`/doors/${x.m.slug}/${x.d.slug}`}>자세히 보기</SubLink>
            </div>
          ))}
        </div>
      </div>
      <p className="cb-foot">기본 구성 기준이에요. 색 · 유리 · 손잡이는 상담에서 바꿀 수 있어요. 바닥 · 공사 조건은 집 구조에 따라 달라질 수 있고, 일부는 본사 확인 중이에요.</p>
    </div>
  );
}
