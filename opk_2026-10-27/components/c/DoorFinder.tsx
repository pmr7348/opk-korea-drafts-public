"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cardImage, doorFit, liveMethods, wideImage, type DoorFit } from "@/content/site";
import DoorSketch from "@/components/site/DoorSketch";
import DoorThumb from "./DoorThumb";

/**
 * /doors 「방식 이름이 낯설다면」 — 상황별 문 방식 추천 (11/06 PM, 10-29 v2 Finder 구조를 이 사이트 결로).
 * 먼저 달 곳(현관 · 거실 · 방 사이 · 욕실/드레스룸)을 고르면 그곳에 맞는 하위 질문 2~3개가 이어진다. 기준은 content/site.ts 의 doorFit (가).
 * 선택지마다 miss(안 맞으면 이유 → 거름) · boost(더 맞음 → 앞으로). 달 곳의 어울리는 공간(fits)도 순서에 반영.
 * 다 맞는 방식이 없으면 하나만 어긋난 방식을 「가까워요」로 보여 준다.
 * 화면: 흰 바탕 · 연필 선으로 나눈 질문 줄 · 연필 알약 칩(.dl-chips 재사용) · 결과는 공통 실사 + 손그림 꼬리표(DoorThumb, 올리면 문이 열림).
 */
type Opt = { label: string; miss?: (f: DoorFit) => string | null; boost?: (f: DoorFit, fits: string[]) => boolean };
type Q = { id: string; q: string; hint?: string; a: Opt[]; when?: (sub: Record<string, number>) => boolean };
type Place = { label: string; fits: string[]; qs: Q[] };

const NEED_ROOM = "문 앞에 여닫을 자리가 필요해요";
const FLOOR: Q = {
  id: "floor",
  q: "바닥은 어땠으면 하나요?",
  hint: "로봇청소기를 쓰거나 아이 · 어르신이 있다면",
  a: [{ label: "문턱 없이 평평하게", miss: (f) => (f.rail ? "바닥에 낮은 레일이 있어요" : null) }, { label: "상관없어요" }],
};

const PLACES: Place[] = [
  {
    label: "현관",
    fits: ["현관"],
    qs: [
      { id: "width", q: "현관 폭은 어느 정도인가요?", a: [{ label: "문 하나 정도", miss: (f) => (f.wide ? "넓은 입구에 맞는 방식이에요" : null) }, { label: "넓은 편", boost: (f) => f.wide }] },
      { id: "shoe", q: "신발장이 문 바로 앞에 있나요?", a: [{ label: "네, 바로 앞이에요", miss: (f) => (f.swing ? NEED_ROOM : null) }, { label: "아니요" }] },
      { id: "want", q: "가장 중요한 건요?", a: [{ label: "유모차 · 짐 드나들기", boost: (f) => f.wide && !f.swing }, { label: "들어설 때 첫인상", boost: (f) => f.show }] },
    ],
  },
  {
    label: "거실",
    fits: ["거실"],
    qs: [
      { id: "use", q: "평소 문을 어떻게 둘 건가요?", a: [{ label: "거의 열어 두고 하나처럼", boost: (f) => f.wide }, { label: "자주 닫아 냉난방 나누기", boost: (f) => !f.swing }] },
      { id: "width", q: "거실 입구는요?", a: [{ label: "벽 한 면 정도로 넓어요", miss: (f) => (f.wide ? null : "넓은 입구를 다 열지는 못해요") }, { label: "보통 문 폭이에요", miss: (f) => (f.wide ? "넓은 입구에 맞는 방식이에요" : null) }] },
      FLOOR,
    ],
  },
  {
    label: "방 사이",
    fits: ["방 사이"],
    qs: [
      { id: "hide", q: "열어 둘 때 문이 보여도 되나요?", a: [{ label: "안 보였으면 해요", miss: (f) => (f.hide ? null : "열어 두면 문이 보여요") }, { label: "상관없어요" }] },
      { id: "side", q: "문 옆 벽에 문이 밀려갈 자리가 있나요?", a: [{ label: "있어요" }, { label: "가구 · 스위치가 있어요", miss: (f) => (f.side ? "문 옆 벽에 밀려갈 자리가 필요해요" : null) }] },
      FLOOR,
    ],
  },
  {
    label: "욕실 · 드레스룸",
    fits: ["욕실", "드레스룸"],
    qs: [
      { id: "room", q: "어느 쪽인가요?", a: [{ label: "욕실 · 파우더룸", boost: (_, fits) => fits.includes("욕실") }, { label: "드레스룸", boost: (_, fits) => fits.includes("드레스룸") }] },
      { id: "hall", q: "문 앞 복도가 좁은가요?", a: [{ label: "좁아요", miss: (f) => (f.swing ? NEED_ROOM : null) }, { label: "여유 있어요" }] },
      {
        id: "open",
        q: "열면 수납장 전체가 보였으면 하나요?",
        when: (sub) => sub.room === 1,
        a: [{ label: "네, 활짝", miss: (f) => (f.wide ? null : "수납장 전체를 열지는 못해요") }, { label: "드나들 만큼", miss: (f) => (f.wide ? "넓은 입구에 맞는 방식이에요" : null) }],
      },
    ],
  },
];

export default function DoorFinder() {
  const [place, setPlace] = useState<number>();
  const [sub, setSub] = useState<Record<string, number>>({});
  const p = place === undefined ? undefined : PLACES[place];
  const qs = useMemo(() => (p ? p.qs.filter((q) => !q.when || q.when(sub)) : []), [p, sub]);
  const answered = qs.filter((q) => sub[q.id] !== undefined).length;

  const result = useMemo(() => {
    if (!p) return null;
    const chosen = qs.filter((q) => sub[q.id] !== undefined).map((q) => q.a[sub[q.id]]);
    const scored = liveMethods
      .filter((m) => doorFit[m.slug])
      .map((m, i) => {
        const f = doorFit[m.slug];
        const miss = chosen.map((o) => o.miss?.(f) ?? null).filter((x): x is string => !!x);
        const score = chosen.filter((o) => o.boost?.(f, m.fits)).length * 2 + (m.fits.some((s) => p.fits.includes(s)) ? 1 : 0);
        return { m, miss, score, i };
      })
      .sort((a, b) => b.score - a.score || a.i - b.i);
    const fit = scored.filter((s) => s.miss.length === 0);
    if (fit.length) return { near: false, list: fit.slice(0, 3), more: Math.max(0, fit.length - 3) };
    return { near: true, list: scored.filter((s) => s.miss.length === 1).slice(0, 2), more: 0 };
  }, [p, qs, sub]);

  const top = result?.list[0]?.m;
  const reset = () => {
    setPlace(undefined);
    setSub({});
  };

  const chips = (label: string, opts: string[], on: number | undefined, pick: (v: number) => void) => (
    <div className="dl-chips dfd-opts" role="group" aria-label={label}>
      {opts.map((o, v) => (
        <button key={o} type="button" className={on === v ? "on" : undefined} aria-pressed={on === v} onClick={() => pick(v)}>
          {o}
        </button>
      ))}
    </div>
  );

  return (
    <section className="dfd" id="finder">
      <div className="dfd-head">
        <p className="dfd-en">Finder</p>
        <h2>방식 이름이 낯설다면</h2>
        <p className="dfd-d">우리 집 상황만 고르면, 맞는 방식을 찾아 드립니다.</p>
      </div>

      <div className="dfd-body">
        <ol className="dfd-qs">
          <li>
            <p className="dfd-q">
              <em>01</em>
              어디에 달 문인가요?
            </p>
            {chips(
              "어디에 달 문인가요?",
              PLACES.map((x) => x.label),
              place,
              (v) => {
                setPlace(v);
                if (v !== place) setSub({}); // 달 곳이 바뀌면 하위 답은 처음부터
              },
            )}
          </li>
          {qs.map((q, i) => (
            <li key={`${place}-${q.id}`} className="dfd-sub" style={{ ["--i" as string]: i }}>
              <p className="dfd-q">
                <em>{String(i + 2).padStart(2, "0")}</em>
                {q.q}
              </p>
              {q.hint && <p className="dfd-hint">{q.hint}</p>}
              {chips(q.q, q.a.map((o) => o.label), sub[q.id], (v) => setSub((s) => ({ ...s, [q.id]: v })))}
            </li>
          ))}
        </ol>

        <div className="dfd-r" aria-live="polite">
          {!result ? (
            <div className="dfd-empty">
              <span className="dfd-empty-sk" aria-hidden="true">
                <DoorSketch method="perfect-sliding" />
              </span>
              <p>어디에 달 문인지부터 골라 주세요. 그곳에 맞는 질문이 이어집니다.</p>
            </div>
          ) : (
            <>
              <p className="dfd-count">
                {result.list.length === 0 ? (
                  "꼭 맞는 방식이 없어요"
                ) : (
                  <>
                    {result.near ? "가까운 방식" : "맞는 방식"} <b>{result.list.length + result.more}</b>개{answered < qs.length && <span> · 질문에 더 답하면 좁혀져요</span>}
                  </>
                )}
              </p>
              {result.list.length === 0 && <p className="dfd-none">고른 조건에 꼭 맞는 방식이 없어요. 쇼룸에서 우리 집에 맞는 문을 함께 찾아 드릴게요.</p>}
              <ul className="dfd-list">
                {result.list.map(({ m, miss }, i) => (
                  <li key={m.slug} style={{ ["--i" as string]: i }}>
                    <Link href={`/doors/${m.slug}`} className="dfd-card">
                      <DoorThumb slug={m.slug} img={wideImage[m.slug] ?? cardImage[m.slug] ?? ""} className="dfd-ph" />
                      <div className="dfd-txt">
                        <span className={`dfd-tag${result.near ? " near" : ""}`}>{result.near ? "가까워요" : i === 0 ? "가장 잘 맞아요" : "잘 맞아요"}</span>
                        <h3>{m.name}</h3>
                        <p className="dfd-alias">{m.alias}</p>
                        <p className="dfd-pick">{doorFit[m.slug].pick}</p>
                        {miss[0] && <p className="dfd-miss">다만, {miss[0]}</p>}
                        <span className="dfd-go">
                          방식 보기 <span aria-hidden="true">→</span>
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="dfd-foot">
                <p>집 구조에 따라 달라질 수 있어, 실측 때 함께 확인합니다.</p>
                <div className="dfd-acts">
                  <Link href={top ? `/showroom/consult?${new URLSearchParams({ door: top.name })}` : "/showroom/consult"} className="sbx-btn">
                    {top ? "이 방식으로 상담" : "상담 신청"} <span aria-hidden="true">→</span>
                  </Link>
                  <button type="button" className="sbx-more" onClick={reset}>
                    다시 고르기
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
