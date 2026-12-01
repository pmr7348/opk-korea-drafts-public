import Link from "next/link";
import { liveMethods, methodCompare } from "@/content/site";
import DoorPlan from "@/components/site/DoorPlan";
import { SubLink } from "@/components/site/SubBtn";

/**
 * 방식 상세 「다른 방식과 비교」 (11/05 PM 레퍼런스) — 「우리 집에 맞을까요?」 바로 아래.
 * 8개 방식을 한 표에서 열리는 모습 · 열 때 필요한 자리 · 바닥 · 공사 · 어울리는 공간으로 비교. 지금 방식 줄은 초록 선 + 굵게,
 * 다른 줄은 누르면 그 방식으로. 줄마다 작은 평면도(올리면 천천히 열림). 폰(≤760px)은 표 대신 방식별 카드(지금 방식이 맨 위).
 * 값은 content/site.ts methodCompare — 바닥 · 자리 판정은 doorFit 과 같음.
 */
export default function CompareMethods({ slug }: { slug: string }) {
  const rows = liveMethods.filter((m) => methodCompare[m.slug]);
  const ordered = [...rows.filter((m) => m.slug === slug), ...rows.filter((m) => m.slug !== slug)]; // 폰 카드: 지금 방식 먼저
  const cells = (s: string) => {
    const c = methodCompare[s];
    const m = rows.find((x) => x.slug === s)!;
    return [
      { k: "열리는 모습", v: c.look },
      { k: "열 때 필요한 자리", v: c.room },
      { k: "바닥", v: c.floor },
      { k: "공사", v: c.work },
      { k: "어울리는 공간", v: m.fits.join(" · ") },
    ];
  };

  return (
    <section className="sm-sec mcmp">
      <div className="sm-sec-head" data-rv>
        <h2 className="mo-h2">다른 방식과 비교해 보세요</h2>
        <p className="sm-sec-note">지금 보는 방식은 초록 선으로 표시했어요. 줄을 누르면 그 방식으로 이동합니다.</p>
        <SubLink href="/doors#finder">상황별로 찾기</SubLink>
      </div>

      {/* PC · 노트북 · 태블릿 — 표 */}
      <div className="mcmp-table" role="table" aria-label="문 방식 비교" data-rv>
        <div className="mcmp-row mcmp-head" role="row">
          <span role="columnheader">방식</span>
          {cells(slug).map((c) => (
            <span key={c.k} role="columnheader">
              {c.k}
            </span>
          ))}
        </div>
        {rows.map((m) => {
          const cur = m.slug === slug;
          const inner = (
            <>
              <span role="rowheader" className="mcmp-name">
                <DoorPlan method={m.slug} />
                <b>{m.name}</b>
                {cur && <em>지금 보는 방식</em>}
              </span>
              {cells(m.slug).map((c) => (
                <span key={c.k} role="cell">
                  {c.v}
                </span>
              ))}
            </>
          );
          return cur ? (
            <div key={m.slug} className="mcmp-row cur" role="row" aria-current="true">
              {inner}
            </div>
          ) : (
            <Link key={m.slug} href={`/doors/${m.slug}`} className="mcmp-row" role="row">
              {inner}
            </Link>
          );
        })}
      </div>

      {/* 폰 — 방식별 카드 */}
      <ul className="mcmp-cards">
        {ordered.map((m) => {
          const cur = m.slug === slug;
          const body = (
            <>
              <div className="mcmp-card-h">
                <DoorPlan method={m.slug} />
                <b>{m.name}</b>
                {cur ? <em>지금 보는 방식</em> : <i aria-hidden="true">→</i>}
              </div>
              <dl>
                {cells(m.slug)
                  .slice(0, 4)
                  .map((c) => (
                    <div key={c.k}>
                      <dt>{c.k}</dt>
                      <dd>{c.v}</dd>
                    </div>
                  ))}
              </dl>
            </>
          );
          return (
            <li key={m.slug} className={cur ? "cur" : undefined}>
              {cur ? <div>{body}</div> : <Link href={`/doors/${m.slug}`}>{body}</Link>}
            </li>
          );
        })}
      </ul>
      <p className="mcmp-note">바닥 · 공사 조건은 집 구조에 따라 달라질 수 있어, 실측 때 함께 확인합니다. 일부 값은 본사 확인 중이에요.</p>
    </section>
  );
}
