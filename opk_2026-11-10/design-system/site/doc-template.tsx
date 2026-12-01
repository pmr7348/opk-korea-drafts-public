import type { ReactNode } from "react";
import { H2, P, PageHead, Table } from "./blocks";

/*
 * 부품 상세 페이지 틀 (11-26) — 모든 부품이 같은 순서 · 같은 이름으로 나오게 틀이 강제함.
 * 순서: 머리(반영 상태) → 미리보기 → ① 언제 쓰나 → ② 구조 → ③ 종류 → ④ 크기 → ⑤ 상태 → ⑥ 가이드라인
 *       → ⑦ 사이트에서 쓰는 곳 → ⑧ 디자인 토큰 → ⑨ 접근성 → ⑩ 코드 → ⑪ 관련 부품
 * 칸을 비우지 않음 — 해당 없으면 { none: "이유" }. 이유도 없으면 「작성 필요」로 드러남.
 * 참고: seed-design.io/components/* (미리보기 · 구조 · 속성 · 가이드 · 명세), montage.wanted.co.kr button/design (언제 · 종류 · 크기 · 상태 · 명세)
 */

export type Slot = ReactNode | { none: string };
const isNone = (s: Slot): s is { none: string } => typeof s === "object" && s !== null && "none" in (s as object) && !("$$typeof" in (s as object));

export type DocStatus =
  | { site: number; where: string } // 사이트에서 이 부품을 쓰는 곳 수
  | { site: 0; plan: string }; // 아직 문서만 — 언제 바꾸는지

export type WhenRow = [situation: ReactNode, instead: ReactNode];

export const SECTIONS = [
  ["when", "언제 쓰나"],
  ["anatomy", "구조"],
  ["variants", "종류"],
  ["sizes", "크기"],
  ["states", "상태"],
  ["guidelines", "가이드라인"],
  ["usage", "사이트에서 쓰는 곳"],
  ["tokens", "디자인 토큰"],
  ["a11y", "접근성"],
  ["code", "코드"],
  ["related", "관련 부품"],
] as const;

export function ComponentDoc(p: {
  en: string;
  title: string;
  desc: ReactNode;
  src: "SEED" | "OPK";
  seed?: string;
  status: DocStatus;
  preview: ReactNode;
  when: { use: ReactNode[]; not: WhenRow[] };
  anatomy: Slot;
  variants: Slot;
  sizes: Slot;
  states: Slot;
  guidelines: Slot;
  usage: Slot;
  tokens: Slot;
  a11y: string[];
  code: Slot;
  related: { href: string; t: string; d: string }[];
}) {
  const body: Record<string, Slot> = {
    when: (
      <>
        <div className="dsx-when">
          <div>
            <b>이럴 때 써요</b>
            <ul>
              {p.when.use.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <b>이럴 땐 다른 부품</b>
            <ul>
              {p.when.not.map(([s, alt], i) => (
                <li key={i}>
                  {s} <span className="dsx-when-alt">→ {alt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </>
    ),
    anatomy: p.anatomy,
    variants: p.variants,
    sizes: p.sizes,
    states: p.states,
    guidelines: p.guidelines,
    usage: p.usage,
    tokens: p.tokens,
    a11y: (
      <ul className="dsx-ul">
        {p.a11y.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    ),
    code: p.code,
    related: (
      <div className="dsx-rel">
        {p.related.map((r) => (
          <a key={r.href} href={r.href}>
            <b>{r.t}</b>
            <span>{r.d}</span>
          </a>
        ))}
      </div>
    ),
  };
  return (
    <>
      <PageHead en={p.en} title={p.title} desc={p.desc} src={p.src} seed={p.seed} />
      <p className={`dsx-status ${p.status.site ? "on" : "off"}`}>
        {"where" in p.status ? (
          <>
            <b>사이트 반영</b> {p.status.site}곳 — {p.status.where}
          </>
        ) : (
          <>
            <b>문서만</b> 사이트는 아직 이 부품을 쓰지 않아요 — {p.status.plan}
          </>
        )}
      </p>
      <div className="dsx-preview">{p.preview}</div>
      {SECTIONS.map(([id, t]) => {
        const s = body[id] as Slot;
        return (
          <section key={id} className="dsx-sec" data-sec={id}>
            <H2 id={id}>{t}</H2>
            {s === undefined || s === null || s === false ? (
              <p className="dsx-none todo">작성 필요</p>
            ) : isNone(s) ? (
              <p className="dsx-none">
                <b>없음</b> {s.none}
              </p>
            ) : (
              s
            )}
          </section>
        );
      })}
    </>
  );
}

/** 사이트에서 쓰는 곳 표 — 페이지 | 파일 | 클래스(자리) */
export function Usage({ intro, rows, note, shot }: { intro?: ReactNode; rows: [string, string, string][]; note?: ReactNode; shot?: { src: string; cap: string } }) {
  return (
    <>
      {intro && <P>{intro}</P>}
      {shot && (
        <figure className="dsx-shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} alt={`지금 사이트 화면 — ${shot.cap}`} loading="lazy" />
          <figcaption>
            <b>지금 사이트</b> {shot.cap}
          </figcaption>
        </figure>
      )}
      <Table head={["페이지", "파일", "지금 그리는 방법"]} rows={rows.map(([a, b, c]) => [a, <code key="f">{b}</code>, c])} />
      {note}
    </>
  );
}
