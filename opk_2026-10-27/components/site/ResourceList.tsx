"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { liveMethods, resources } from "@/content/site";
import { thumb } from "@/components/site/thumb";

/**
 * 자료실 목록 (11/05 PM 2차 · 시안 반영) — 위 분류 탭 · 아래 방식 칩으로 거르고, 자료는 썸네일 카드(형식 · 재생 시간 · 언어 · 용량).
 * 준비 중 자료는 「먼저 받기」→ 파트너 문의(자료 이름을 문의 내용에 담아 넘김)
 */
export default function ResourceList() {
  const cats = useMemo(() => ["전체", ...Array.from(new Set(resources.map((r) => r.cat)))], []);
  const methods = useMemo(() => liveMethods.filter((m) => resources.some((r) => r.method === m.slug)), []);
  const [cat, setCat] = useState("전체");
  const [method, setMethod] = useState<string>();
  const list = resources.filter((r) => (cat === "전체" || r.cat === cat) && (!method || r.method === method));
  const count = (c: string) => resources.filter((r) => c === "전체" || r.cat === c).length;

  return (
    <div className="rl">
      <div className="rl-tabs" role="tablist" aria-label="분류">
        {cats.map((c) => (
          <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>
            {c} <small>{count(c)}</small>
          </button>
        ))}
      </div>
      <div className="rl-bar">
        <div className="dl-chips rl-chips" role="group" aria-label="방식으로 거르기">
          <button type="button" className={!method ? "on" : ""} aria-pressed={!method} onClick={() => setMethod(undefined)}>
            모든 방식
          </button>
          {methods.map((m) => (
            <button key={m.slug} type="button" className={method === m.slug ? "on" : ""} aria-pressed={method === m.slug} onClick={() => setMethod(m.slug)}>
              {m.name}
            </button>
          ))}
        </div>
        <p className="rl-count">
          <b>{list.length}</b>건
        </p>
      </div>
      <ul className="rc">
        {list.map((r) => (
          <li key={r.title}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb(r.thumb)} alt="" loading="lazy" decoding="async" />
              <span className="kr-f">{r.format}</span>
              {r.dur && (
                <span className="kr-d">
                  <i aria-hidden="true">▶</i> {r.dur}
                </span>
              )}
            </figure>
            <div className="rc-t">
              <p className="rc-cat">
                {r.cat}
                {r.method && <> · {liveMethods.find((m) => m.slug === r.method)?.name}</>}
              </p>
              <b>{r.title}</b>
              <p className="rc-meta">{[r.format, r.lang, r.size].filter(Boolean).join(" · ")}</p>
              {r.ready ? (
                <a className="rc-go">내려받기 →</a>
              ) : (
                <Link className="rc-go" href={`/enterprise/contact?${new URLSearchParams({ memo: `「${r.title}」 자료를 먼저 받고 싶어요.` })}`}>
                  <em>준비 중</em> 먼저 받기 →
                </Link>
              )}
            </div>
          </li>
        ))}
        {list.length === 0 && <li className="rc-empty">이 조건의 자료를 준비하고 있어요. 파트너 문의에 적어 주시면 먼저 보내 드립니다.</li>}
      </ul>
    </div>
  );
}
