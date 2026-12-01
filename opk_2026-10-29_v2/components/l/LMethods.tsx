"use client";

import Link from "next/link";
import { useState } from "react";
import LMethodDraw from "./LMethodDraw";

/**
 * 문 방식 목록 — 줄마다 번호 · 영문 이름 · 한글 이름 · 「여는 방식」을 선으로 그린 작은 도면.
 * 줄에 올리면 그 도면이 실제로 열리고(밀림 · 접힘 · 회전), 오른쪽 칸에 그 방식의 큰 정면 도면(LMethodDraw)이 선으로 새로 그려진 뒤 문이 움직인다(10-29 PM: 점 사진 대신). 오른쪽 칸 높이 = 목록 전체 높이.
 * pending(본사 자료 대기) 줄은 링크 없이 흐리게, 도면은 점선 문짝, 사진 칸은 「Coming soon」.
 */
export type MRow = { slug: string; href: string; en: string; ko: string; how: string; img: string; pending?: boolean };

/** 여는 방식 도면 — 문틀(사각) 안에서 문짝(선)이 움직인다. 모양 · 움직임은 home-l.css .lm-d */
function Diagram({ slug }: { slug: string }) {
  const P = (x: number, cls = "") => <rect className={`lm-p ${cls}`} x={x} y="8" width="22" height="40" />;
  const body: Record<string, React.ReactNode> = {
    "perfect-sliding": <>{P(14, "a")}{P(36, "b")}{P(58, "c")}</>,
    "two-panel-sliding": <>{P(22, "a")}{P(50, "b")}</>,
    "bi-parting-sliding": <>{P(26, "l")}{P(50, "r")}</>,
    pocket: <><path className="lm-wall" d="M60 6 V50 M66 6 V50" />{P(30, "in")}</>,
    "hidden-hanger": <><path className="lm-rail" d="M8 5 H88" />{P(26, "hang")}<circle className="lm-dot" cx="30" cy="5" r="1.8" /><circle className="lm-dot" cx="44" cy="5" r="1.8" /></>,
    folding: <polyline className="lm-fold" points="14,8 26,48 38,8 50,48 62,8 74,48" />,
    pivot: <><path className="lm-pv" d="M48 8 V48" /><circle className="lm-dot g" cx="48" cy="28" r="2.2" /></>,
    swing: <><path className="lm-arc" d="M20 48 A28 28 0 0 1 48 20" /><path className="lm-sw" d="M20 48 V8" /><circle className="lm-dot g" cx="20" cy="48" r="2.2" /></>,
  };
  return (
    <svg className={`lm-d lm-d-${slug}`} viewBox="0 0 96 56" aria-hidden="true">
      <rect className="lm-frame" x="8" y="6" width="80" height="44" />
      {body[slug] ?? (
        <>
          <rect className="lm-p lm-q" x="36" y="8" width="22" height="40" />
          <circle className="lm-dot" cx="47" cy="28" r="1.8" />
        </>
      )}
      <path className="lm-floor" d="M2 52 H94" />
    </svg>
  );
}

export default function LMethods({ rows }: { rows: MRow[] }) {
  const [cur, setCur] = useState(0);
  const now = rows[cur];
  return (
    <div className="lm">
      <ol className="lm-list">
        {rows.map((r, i) => {
          const body = (
            <>
              <span className="lm-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="lm-en">{r.en}</span>
              <span className="lm-ko">{r.ko}</span>
              <span className="lm-how">{r.how}</span>
              <Diagram slug={r.slug} />
            </>
          );
          const cls = `lm-row${r.pending ? " pending" : ""}${cur === i ? " on" : ""}`;
          return (
            <li key={r.slug} data-rv style={{ ["--d" as string]: `${i * 0.05}s` }}>
              {r.pending ? (
                <div className={cls} onPointerEnter={() => setCur(i)}>
                  {body}
                </div>
              ) : (
                <Link href={r.href} className={cls} onPointerEnter={() => setCur(i)} onFocus={() => setCur(i)}>
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      <aside className="lm-view" aria-hidden="true">
        {/* 줄을 바꿀 때마다 새로 그려지고(key), 다 그려지면 문이 열렸다 닫혔다 */}
        <div className="lm-draw">
          <LMethodDraw key={now?.slug} slug={now?.slug ?? ""} n={cur + 1} />
        </div>
        <p className="l-cap">
          <i className="l-dot" /> {now?.en} — {String(cur + 1).padStart(2, "0")} / {String(rows.length).padStart(2, "0")}
        </p>
      </aside>
    </div>
  );
}
