"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cardImage, doorFit, liveMethods, type DoorFit } from "@/content/site";
import DoorPlan from "@/components/site/DoorPlan";
// 11-18: 썸네일에 올리면 3D 로 문이 열리는 영상(gak DoorMotion) — 영상이 없는 방식만 2D 평면 그림
import CardMotion from "@/components/c/CardMotion"; // 11-25: 폰은 ▶ 를 눌러야 3D(디자인 카드와 같은 방식). 예전 DoorMotion 은 마우스 전용이라 폰에선 볼 수 없었음
import { MOTION } from "@/content/motion";
import Btn from "@/components/r/Btn";
import { Chip } from "seed-design/ui/chip";
import { thumb } from "@/components/site/thumb";

/**
 * 도어 목록 아래 「방식 이름이 낯설다면」 — 먼저 달 곳(현관 · 거실 · 방 사이 · 욕실/드레스룸)을 고르면
 * 그곳에 맞는 하위 질문 2~3개가 이어진다. 기준은 content/site.ts 의 doorFit (가).
 * 선택지마다 miss(안 맞으면 이유 → 거름) · boost(더 맞음 → 앞으로) 를 단다. 달 곳의 어울리는 공간(fits)도 순서에 반영.
 * 다 맞는 방식이 없으면 하나만 어긋난 방식을 「가까워요」로 보여 준다.
 * 결과 카드 = 목록과 같은 실사 사진(알아보기) + 오른쪽 아래 작은 평면도 배지(어떻게 열리는지, 올리면 천천히 열림).
 */
type Opt = { label: string; miss?: (f: DoorFit) => string | null; boost?: (f: DoorFit, fits: string[]) => boolean };
type Q = { id: string; q: string; hint?: string; a: Opt[]; when?: (sub: Record<string, number>) => boolean };
type Place = { label: string; fits: string[]; qs: Q[] };

const NEED_ROOM = "문 앞에 여닫을 자리가 필요해요";
const FLOOR: Q = {
  id: "floor",
  q: "바닥은 어땠으면 하나요?",
  hint: "로봇청소기를 쓰거나 아이나 어르신이 있으면 바닥 레일이 없는 쪽이 편해요.", // 11-19 02 #11: 걸러 내는 기준이 레일뿐이라 「문턱 없이」 → 「레일 없이」 (여닫이 문턱은 실측 때 · PH-044)
  a: [{ label: "바닥에 레일 없이", miss: (f) => (f.rail ? "바닥에 레일이 있어요" : null) }, { label: "상관없어요" }],
};

const PLACES: Place[] = [
  {
    label: "현관",
    fits: ["현관"],
    qs: [
      { id: "width", q: "현관 폭은 어느 정도인가요?", a: [{ label: "문 하나 정도", miss: (f) => (f.wide ? "넓은 입구에 맞는 방식이에요" : null) }, { label: "넓은 편", boost: (f) => f.wide }] },
      { id: "shoe", q: "신발장이 문 바로 앞에 있나요?", a: [{ label: "네, 바로 앞이에요", miss: (f) => (f.swing ? NEED_ROOM : null) }, { label: "아니요" }] },
      { id: "want", q: "가장 중요한 건요?", a: [{ label: "유모차 / 짐 드나들기", boost: (f) => f.wide && !f.swing }, { label: "큰 문 한 장으로", boost: (f) => f.show }] },
    ],
  },
  {
    label: "거실",
    fits: ["거실"],
    qs: [
      { id: "use", q: "평소 문을 어떻게 둘 건가요?", a: [{ label: "거의 열어 두고 한 공간처럼", boost: (f) => f.wide }, { label: "자주 닫아 냉난방 나누기", boost: (f) => !f.swing }] },
      { id: "width", q: "거실 입구는요?", a: [{ label: "벽 한 면 정도로 넓어요", miss: (f) => (f.wide ? null : "넓은 입구를 다 열지는 못해요") }, { label: "보통 문 폭이에요", miss: (f) => (f.wide ? "넓은 입구에 맞는 방식이에요" : null) }] },
      FLOOR,
    ],
  },
  {
    label: "방 사이",
    fits: ["방 사이"],
    qs: [
      { id: "hide", q: "열어 둘 때 문이 보여도 되나요?", a: [{ label: "안 보였으면 해요", miss: (f) => (f.hide ? null : "열어 두면 문이 보여요") }, { label: "상관없어요" }] },
      { id: "side", q: "문 옆 벽에 문이 밀려갈 자리가 있나요?", a: [{ label: "있어요" }, { label: "가구나 스위치가 있어요", miss: (f) => (f.side ? "문 옆 벽에 밀려갈 자리가 필요해요" : null) }] },
      FLOOR,
    ],
  },
  {
    label: "욕실 / 드레스룸",
    fits: ["욕실", "드레스룸"],
    qs: [
      { id: "room", q: "어느 쪽인가요?", a: [{ label: "욕실 / 파우더룸", boost: (_, fits) => fits.includes("욕실") }, { label: "드레스룸", boost: (_, fits) => fits.includes("드레스룸") }] },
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
  const qs = p ? p.qs.filter((q) => !q.when || q.when(sub)) : [];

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

  // v3 11-23: 답 고르기 = SEED 라디오 칩(화살표 키 · 하나만 고름), 모양은 OPK(직각 · 고르면 잉크)
  const seg = (label: string, opts: string[], on: number | undefined, pick: (v: number) => void) => (
    <Chip.RadioRoot className="opk-chips df-seg" aria-label={label} value={on === undefined ? "" : String(on)} onValueChange={(v) => v !== "" && pick(Number(v))}>
      {opts.map((o, v) => (
        <Chip.RadioItem key={o} value={String(v)} variant="outlineWeak" size="large">
          <Chip.Label>{o}</Chip.Label>
        </Chip.RadioItem>
      ))}
    </Chip.RadioRoot>
  );

  return (
    <section className="g4 df" id="finder">
      <div className="df-l">
        {/* 영문 작은 라벨 — 이 시안 머리(.subh-en)와 같은 결. 13번의 괄호 라벨은 쓰지 않음 */}
        <p className="df-k" aria-hidden="true">Finder</p>
        <h2>우리 집에 맞는 문 찾기</h2>
        <p className="df-d">방식 이름을 몰라도 돼요. 우리 집 상황만 고르면 맞는 방식을 알려 드려요.</p>
        <ol className="df-qs">
          <li>
            <p className="df-q">
              <em>01</em>
              어디에 달 문인가요?
            </p>
            {seg("어디에 달 문인가요?", PLACES.map((x) => x.label), place, (v) => {
              setPlace(v);
              if (v !== place) setSub({}); // 달 곳이 바뀌면 하위 답은 처음부터
            })}
          </li>
          {qs.map((q, i) => (
            <li key={`${place}-${q.id}`} className="df-sub">
              <p className="df-q">
                <em>{String(i + 2).padStart(2, "0")}</em>
                {q.q}
              </p>
              {q.hint && <p className="df-hint">{q.hint}</p>}
              {seg(q.q, q.a.map((o) => o.label), sub[q.id], (v) => setSub((s) => ({ ...s, [q.id]: v })))}
            </li>
          ))}
        </ol>
      </div>

      <div className="df-r" aria-live="polite">
        {!result ? (
          <p className="df-empty">달 곳을 고르면 여기에 잘 맞는 방식이 3개까지 나와요.</p>
        ) : (
          <>
            {result.list.length === 0 && <p className="df-empty">고른 조건에 꼭 맞는 방식이 없어요. 상담을 신청하면 우리 집 사진과 치수로 맞는 문을 함께 찾아 드려요.</p>}
            <ul className="df-list">
              {result.list.map(({ m, miss }) => (
                <li key={m.slug}>
                  <Link href={`/doors/${m.slug}`} className="df-card">
                    <figure className="df-ph">
                      {cardImage[m.slug] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={thumb(cardImage[m.slug])} alt="" decoding="async" /> /* 많아야 3장 · 답할 때 나타남 → 바로 불러옴 */
                      )}
                      {MOTION[m.slug] ? <CardMotion method={m.slug} methodName={m.name} /> : <DoorPlan method={m.slug} />}
                    </figure>
                    <div className="df-txt">
                      <span className={`df-tag${result.near ? " near" : ""}`}>{result.near ? "한 가지만 달라요" : "잘 맞아요"}</span>
                      <h3>{m.name}</h3>
                      <p className="df-alias">{m.alias}</p>
                      <p className="df-pick">{doorFit[m.slug].pick}</p>
                      {miss[0] && <p className="df-miss">{miss[0]}</p>}
                      <span className="df-go">
                        방식 보기 <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            {result.more > 0 && <p className="df-more">맞는 방식이 더 있어요. 질문에 더 답하면 좁혀져요.</p>}
            <div className="df-foot">
              <p>집 구조에 따라 달라질 수 있어요. 실측 때 함께 확인해요.</p>
              <div className="df-acts">
                <Btn href={top ? `/showroom/consult?${new URLSearchParams({ door: top.name })}` : "/showroom/consult"}>상담 신청</Btn>
                <button type="button" className="df-reset" onClick={reset}>
                  다시 고르기
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
