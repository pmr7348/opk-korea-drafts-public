import type { ReactNode } from "react";
import { H3, Table } from "./blocks";

/** 부품 / 파운데이션 상세 페이지 전용 블록 — 구조(번호) / 토큰 명세 / 위계 / 비교 / 치수 */

/** 구조 그림 속 한 부분 — 빨간 점선 + 번호 (Montage 의 빨강 = 치수 / 구조 표시) */
export function Part({ n, pos = "top", children, as: T = "span", className = "" }: { n: number; pos?: "top" | "left" | "right" | "bottom"; children: ReactNode; as?: "span" | "div"; className?: string }) {
  return (
    <T className={`dsx-part ${className}`} data-n={n} data-pos={pos}>
      {children}
    </T>
  );
}

/** 구조 — 왼쪽 그림, 오른쪽 번호 목록 */
export function Anatomy({ figure, parts, bg = "gray" }: { figure: ReactNode; parts: [string, string][]; bg?: "gray" | "photo" | "dark" | "plain" }) {
  return (
    <div className="dsx-anat">
      <div className={`dsx-anat-fig bg-${bg}`}>{figure}</div>
      <ol className="dsx-anat-list">
        {parts.map(([t, d], i) => (
          <li key={t}>
            <i>{i + 1}</i>
            <span>
              <b>{t}</b>
              {d}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** 토큰 명세 — SEED Specification 표 결(상태 | 부분 | 속성 | 토큰 | 값) */
export type SpecRow = [state: string, slot: string, prop: string, token: string, value: string];
export function Spec({ title, rows, note }: { title?: string; rows: SpecRow[]; note?: ReactNode }) {
  return (
    <>
      {title && <H3>{title}</H3>}
      {note && <p className="dsx-p">{note}</p>}
      <Table
        head={["상태", "부분", "속성", "토큰", "값"]}
        mono={[3]}
        rows={rows.map(([s, sl, p, t, v]) => [s, sl, p, t.startsWith("--") ? <code key="t">{t}</code> : t, <Val key="v" v={v} />])}
      />
    </>
  );
}
const Val = ({ v }: { v: string }) => {
  const hex = v.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]+\)/i)?.[0];
  return (
    <span className="dsx-val">
      {hex && <i style={{ background: hex }} />}
      {v}
    </span>
  );
};

/** 위계 — 강조 단계 | 종류 | 화면에 몇 개 | 쓰는 곳 */
export function Hierarchy({ rows }: { rows: [string, ReactNode, string, string][] }) {
  return <Table head={["강조", "종류", "화면에 몇 개", "쓰는 곳"]} rows={rows} />;
}

/** 다른 부품과 비교 */
export function Compare({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return <Table head={["", ...head]} rows={rows} />;
}

/** 치수 표 (크기별) */
export function Sizes({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return <Table head={head} rows={rows} />;
}

/** 상태 줄 — 같은 부품을 상태별로 나란히 */
export function States({ items, cols }: { items: { t: string; node: ReactNode }[]; cols?: 2 | 3 }) {
  return (
    <div className={`dsx-states${cols ? ` dsx-states--c${cols}` : ""}`}>
      {items.map((s) => (
        <figure key={s.t}>
          <div>{s.node}</div>
          <figcaption>{s.t}</figcaption>
        </figure>
      ))}
    </div>
  );
}
