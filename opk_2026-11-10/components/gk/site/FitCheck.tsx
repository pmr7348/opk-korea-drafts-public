"use client";

import Link from "next/link";
import { useState } from "react";
import { doorFit, liveMethods, type DoorFit } from "@/content/gk/site";
import DoorPlan from "@/components/gk/site/DoorPlan";
import MotionInView from "@/components/gk/site/MotionInView";
import { FIT_IMG, fitMotion } from "@/content/gk/motion";
import { SubLink } from "@/components/gk/site/SubBtn";
import { SubSecHead } from "@/components/gk/site/sub";
import { Badge } from "@/design-system/custom"; // 11-26: 사진 위 꼬리표 = 디자인 시스템 부품 하나

/**
 * 「우리 집에 맞을까요?」 — 방식 · 디자인 상세에서 달기 전에 볼 세 곳(옆 벽 · 문 앞 · 바닥).
 * 기준은 doorFit (가, /doors 맞춤 찾기와 같은 값). 부품 이름 없이 집 상황으로만 말한다.
 * 「확인 필요」 줄은 「어렵다면?」을 열면 그 조건이 없는 방식을 어울리는 공간이 겹치는 순으로 2개 보여 준다.
 */
type Key = "side" | "swing" | "rail";
type Row = { key: Key; label: string; alt: string; need: (f: DoorFit, slug: string) => [string, string]; ok: (slug: string) => [string, string] };

const ROWS: Row[] = [
  {
    key: "side",
    label: "옆 벽",
    alt: "옆 벽 자리가 없다면", // 03 #17: 토글을 칸마다 다르게
    need: (f, slug) =>
      f.hide
        ? ["벽 속 자리가 필요해요", "문짝이 벽 속으로 들어가요. 벽 안에 문이 들어갈 자리를 만드는 공사가 함께 필요해요."]
        : slug === "bi-parting-sliding" // 03 #40: 양개는 양쪽 벽을 다 씀
          ? ["양옆 벽에 자리가 필요해요", "열면 문짝이 양쪽 벽 앞으로 가요. 양쪽 모두 문짝 폭만큼 스위치나 가구가 없어야 해요."]
          : ["옆 벽에 자리가 필요해요", "열면 문짝이 옆 벽 앞으로 가요. 그 자리에 스위치나 가구가 없어야 해요."],
    ok: () => ["옆 벽은 그대로 둬도 돼요", "문이 제자리에서 열려요. 옆 벽에 가구나 스위치가 있어도 괜찮아요."],
  },
  {
    key: "swing",
    label: "문 앞",
    alt: "문 앞이 좁다면",
    need: (_, slug) =>
      slug === "folding"
        ? ["문 앞을 조금 비워 둬야 해요", "접힌 문짝이 문 앞쪽으로 나와요. 접힌 문이 설 자리를 비워 둬야 해요."]
        : slug === "pivot"
          ? ["문 앞뒤를 비워 둬야 해요", "문이 가운데 축으로 돌아요. 문 앞뒤로 문 폭의 약 2/3만큼 비워 둬야 해요."] // (가) PH-042
          : ["문 앞을 비워 둬야 해요", "문이 열리는 쪽에 문 폭만큼 비워 둬야 해요."],
    ok: () => ["문 앞이 좁아도 괜찮아요", "문이 벽을 따라 옆으로 움직여요. 문 앞에 신발장이나 가구가 있어도 돼요."],
  },
  {
    key: "rail",
    label: "바닥",
    alt: "레일 없는 바닥을 원하면",
    need: () => ["바닥에 낮은 레일이 있어요", "문턱 없는 바닥을 원하면 아래에서 레일이 없는 방식을 보세요."], // 03 #16: 제목 반복 뺌 (레일 높이는 (가) 값 확정 뒤)
    // 11-19 UX 검수: 레일이 없어도 방식마다 바닥이 다름 (피벗 = 축 홈 · 여닫이 = 문턱 여부 (가) PH-044)
    ok: (slug) =>
      slug === "pivot"
        ? ["바닥 레일은 없어요", "문 축을 고정하는 작은 홈만 생겨요."] // (가) PH-043
        : slug === "swing"
          ? ["바닥 레일은 없어요", "문틀 아래 문턱이 있는지는 실측 때 함께 정해요."]
          : ["바닥에 레일이 없어요", "로봇청소기가 그대로 지나가요."],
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

const photoKey = (k: Key, need: boolean, f: DoorFit, slug: string): keyof typeof FIT_IMG =>
  k === "side" ? (need ? (f.hide ? "side-hide" : "side-need") : "side-ok") : k === "swing" ? (need ? (slug === "folding" ? "front-fold" : "front-need") : "front-ok") : need ? "rail-need" : "rail-ok";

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
    <section className="px-sec fc">
      <SubSecHead title={title} note="달기 전에 세 곳만 확인해 보세요. 정확한 건 실측 때 함께 봐요." link={{ href: "/doors#finder", label: "맞는 문 찾기" }} />
      <div className="fc-in">
        {fitMotion(slug) ? (
          // 11-16: 2D 평면 → 위에서 본 3D 동작 (초록 = 확인할 자리)
          <figure className="fc-plan fc-3d" data-rv>
            <MotionInView className="fc-video" trigger="hover" {...fitMotion(slug)!} label={`위에서 본 ${me.name} 여닫는 모습`} />
            <figcaption>
              위에서 본 {me.name.replace(/\s*도어$/, "")}
              <small className="fc-legend">
                <i aria-hidden="true" />
                초록으로 칠한 곳이 01~03 자리예요
              </small>
            </figcaption>
          </figure>
        ) : (
          <figure className="fc-plan" data-rv>
            <DoorPlan method={slug} extra={<Marks slug={slug} hot={hot} />} />
            <figcaption>위에서 본 {me.name.replace(/\s*도어$/, "")}
              <small className="fc-hint hov">오른쪽 항목에 올리면 위치가 표시돼요</small>
              <small className="fc-hint tap">항목을 누르면 위치가 표시돼요</small>
            </figcaption>
          </figure>
        )}
        <ol className="fc-rows">
          {ROWS.map((r, i) => {
            const need = f[r.key];
            const [h, p] = need ? r.need(f, slug) : r.ok(slug);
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
                {(() => {
                  // 11-16: 줄마다 그 상황을 보여 주는 실사
                  const ph = FIT_IMG[photoKey(r.key, need, f, slug)];
                  return (
                    <figure className="fc-ph">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={ph.src} alt={ph.cap} loading="lazy" />
                      <Badge as="figcaption">{ph.cap}</Badge>
                    </figure>
                  );
                })()}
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
                      {r.alt}
                      <i aria-hidden="true" />
                    </button>
                    {/* 11-19: 늘 그려 두고 높이만 0 → 내용 높이로 부드럽게 (옆 그림도 같이 부드럽게 늘어남) */}
                    <div className={`fc-alt-w${open ? " open" : ""}`} aria-hidden={!open} inert={!open}>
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
                    </div>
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
