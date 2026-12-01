"use client";

import Link from "next/link";
import { useState } from "react";
import { doorFit, liveMethods, type DoorFit } from "@/content/site";
import DoorPlan from "@/components/site/DoorPlan";
import { SubLink } from "@/components/site/SubBtn";

/**
 * 「우리 집에 맞을까요?」 — 방식 · 디자인 상세에서 달기 전에 볼 세 곳(옆 벽 · 문 앞 · 바닥).
 * 기준은 doorFit (가, /doors 맞춤 찾기와 같은 값). 부품 이름 없이 집 상황으로만 말한다.
 * 「확인 필요」 줄은 「어렵다면?」을 열면 그 조건이 없는 방식을 어울리는 공간이 겹치는 순으로 2개 보여 준다.
 */
type Key = "side" | "swing" | "rail";
type Row = { key: Key; label: string; need: (f: DoorFit, slug: string) => [string, string]; ok: [string, string] };

const ROWS: Row[] = [
  {
    key: "side",
    label: "옆 벽",
    need: (f) =>
      f.hide
        ? ["벽 속 자리가 필요해요", "문짝이 벽 속으로 들어갑니다. 벽 안에 문이 들어갈 자리를 만드는 공사가 함께 필요해요."]
        : ["옆 벽에 자리가 필요해요", "열면 문짝이 옆 벽 앞으로 밀려갑니다. 그 자리에 스위치 · 가구가 없어야 해요."],
    ok: ["옆 벽은 그대로 둬도 돼요", "문이 제자리에서 열려, 옆 벽에 가구 · 스위치가 있어도 괜찮아요."],
  },
  {
    key: "swing",
    label: "문 앞",
    need: (_, slug) =>
      slug === "folding"
        ? ["문 앞을 조금 비워 둬야 해요", "문짝이 접히며 앞으로 나옵니다. 접힌 문이 설 만큼 자리가 필요해요."]
        : ["문 앞을 비워 둬야 해요", "문이 돌며 열려, 문 폭만큼 앞 공간이 비어 있어야 해요."],
    ok: ["문 앞이 좁아도 괜찮아요", "문이 벽을 따라 움직여, 신발장 · 가구가 문 앞에 있어도 돼요."],
  },
  {
    key: "rail",
    label: "바닥",
    need: () => ["바닥에 낮은 레일이 있어요", "문이 바닥 레일을 따라 움직입니다. 문턱 없는 바닥을 원하면 다른 방식도 함께 보세요."],
    ok: ["바닥은 문턱 없이 평평해요", "바닥에 레일이 없어, 로봇청소기도 그대로 지나갑니다."],
  },
];

/**
 * 평면도 위 01 · 02 · 03 표시 (viewBox 200×72, 벽 y26~34 · 아래쪽이 방 안) — 옆 벽 자리 · 문 앞 공간 · 바닥(문이 지나는 줄).
 * 오른쪽 줄에 올리면(폰은 누르면) 그 자리가 초록으로 칠해진다.
 */
type Spot = { side: [number, number, number][]; front: [number, number, number, number]; floor: [number, number] };
const SPOT: Record<string, Spot> = {
  "perfect-sliding": { side: [[118, 82, 159]], front: [40, 46, 120, 24], floor: [40, 160] },
  "two-panel-sliding": { side: [[98, 102, 149]], front: [40, 46, 120, 24], floor: [40, 160] },
  "bi-parting-sliding": { side: [[0, 50, 25], [150, 50, 175]], front: [50, 46, 100, 24], floor: [50, 150] },
  pocket: { side: [[110, 90, 154]], front: [30, 46, 80, 24], floor: [30, 198] },
  "hidden-hanger": { side: [[110, 90, 155]], front: [28, 46, 84, 24], floor: [28, 110] },
  folding: { side: [[160, 40, 180]], front: [96, 34, 64, 36], floor: [40, 160] },
  pivot: { side: [[128, 72, 164]], front: [72, 34, 56, 34], floor: [72, 128] },
  swing: { side: [[121, 79, 160]], front: [79, 34, 42, 38], floor: [79, 121] },
};

function Marks({ slug, hot }: { slug: string; hot?: Key }) {
  const s = SPOT[slug];
  if (!s) return null;
  const mark = (n: string, x: number, y: number, k: Key) => (
    <g className={`fcm${hot === k ? " on" : ""}`} key={k + x}>
      <circle cx={x} cy={y} r={7.4} />
      <text x={x} y={y + 2.7} textAnchor="middle">
        {n}
      </text>
    </g>
  );
  return (
    <g className="fc-marks">
      {s.side.map(([x, w]) => (
        <rect key={x} className={`fch${hot === "side" ? " on" : ""}`} x={x} y={22} width={w} height={16} rx={2} />
      ))}
      <rect className={`fch dash${hot === "swing" ? " on" : ""}`} x={s.front[0]} y={s.front[1]} width={s.front[2]} height={s.front[3]} rx={3} />
      <path className={`fch line${hot === "rail" ? " on" : ""}`} d={`M${s.floor[0]} 41.5H${s.floor[1]}`} />
      {s.side.map(([, , mx]) => mark("01", mx, 12, "side"))}
      {mark("02", 12, 60, "swing")}
      {mark("03", 12, 42, "rail")}
    </g>
  );
}

export default function FitCheck({ slug, title = "우리 집에 맞을까요?" }: { slug: string; title?: string }) {
  const [alt, setAlt] = useState<Key>();
  const [hot, setHot] = useState<Key>(); // 평면도에서 칠할 자리
  const f = doorFit[slug];
  const me = liveMethods.find((m) => m.slug === slug);
  if (!f || !me) return null;

  // 그 조건이 없는 다른 방식 — 어울리는 공간이 많이 겹치는 순
  const others = (k: Key) =>
    liveMethods
      .filter((m) => m.slug !== slug && doorFit[m.slug] && !doorFit[m.slug][k])
      .map((m, i) => ({ m, i, s: m.fits.filter((x) => me.fits.includes(x)).length }))
      .sort((a, b) => b.s - a.s || a.i - b.i)
      .slice(0, 2)
      .map((x) => x.m);

  return (
    <section className="sm-sec fc">
      <div className="sm-sec-head" data-rv>
        <h2 className="mo-h2">{title}</h2>
        <p className="sm-sec-note">달기 전에 세 곳만 확인해 보세요. 정확한 건 실측 때 함께 봅니다.</p>
        <SubLink href="/doors#finder">상황별로 찾기</SubLink>
      </div>
      <div className="fc-in">
        <figure className="fc-plan" data-rv>
          <DoorPlan method={slug} extra={<Marks slug={slug} hot={hot} />} />
          <figcaption>위에서 본 {me.name.replace(/\s*도어$/, "")}
            <small className="fc-hint hov">오른쪽 항목에 올리면 위치가 표시돼요</small>
            <small className="fc-hint tap">항목을 누르면 위치가 표시돼요</small>
          </figcaption>
        </figure>
        <ol className="fc-rows">
          {ROWS.map((r, i) => {
            const need = f[r.key];
            const [h, p] = need ? r.need(f, slug) : r.ok;
            const open = alt === r.key;
            const list = need ? others(r.key) : [];
            return (
              <li
                key={r.key}
                className={need ? "need" : "ok"}
                data-hot={hot === r.key || undefined} // class 는 등장 효과(in)가 붙어 있어 건드리지 않음
                data-rv
                style={{ ["--d" as string]: `${i * 0.08}s` }}
                onMouseEnter={() => setHot(r.key)}
                onMouseLeave={() => setHot(undefined)}
                onFocus={() => setHot(r.key)}
                onClick={() => setHot(r.key)}
              >
                <p className="fc-k">
                  <em>{String(i + 1).padStart(2, "0")}</em>
                  {r.label}
                  <span className="fc-pill">{need ? "확인 필요" : "걱정 없어요"}</span>
                </p>
                <h3>{h}</h3>
                <p className="fc-d">{p}</p>
                {list.length > 0 && (
                  <>
                    <button type="button" className="fc-tog" aria-expanded={open} onClick={() => setAlt(open ? undefined : r.key)}>
                      우리 집은 어렵다면
                      <i aria-hidden="true" />
                    </button>
                    {open && (
                      <ul className="fc-alt">
                        {list.map((m) => (
                          <li key={m.slug}>
                            <Link href={`/doors/${m.slug}`}>
                              <b>{m.name}</b>
                              <span>{m.how}</span>
                              <i aria-hidden="true">→</i>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
