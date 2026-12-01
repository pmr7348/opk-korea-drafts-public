"use client";

import { useState, type ReactNode } from "react";

/** 문서 블록 — 페이지 머리 / 제목(고리 복사) / 예시(미리보기 | 코드) / 표 / 이렇게 / 이렇게 말고 / 색 견본 */

export function PageHead({ en, title, desc, src, seed }: { en: string; title: string; desc: ReactNode; src?: "SEED" | "OPK"; seed?: string }) {
  return (
    <header className="dsx-ph">
      <p className="dsx-ph-en">{en}</p>
      <h1>{title}</h1>
      <p className="dsx-ph-d">{desc}</p>
      {src && (
        <p className="dsx-ph-meta">
          <em className={`dsx-src dsx-src-${src.toLowerCase()}`}>{src === "SEED" ? "SEED 부품" : "OPK 커스텀"}</em>
          {seed && <span>{seed}</span>}
        </p>
      )}
    </header>
  );
}

export function H2({ id, children, toc }: { id: string; children: ReactNode; toc?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <h2 id={id} data-toc={toc} className="dsx-h2">
      {children}
      <button
        type="button"
        className="dsx-anchor"
        aria-label="이 제목 주소 복사"
        onClick={() => {
          const u = `${location.origin}${location.pathname}#${id}`;
          navigator.clipboard?.writeText(u).then(() => { setOk(true); setTimeout(() => setOk(false), 1200); }).catch(() => {});
          history.replaceState(null, "", `#${id}`);
        }}
      >
        {ok ? "복사됨" : "#"}
      </button>
    </h2>
  );
}

export const H3 = ({ children }: { children: ReactNode }) => <h3 className="dsx-h3">{children}</h3>;
export const P = ({ children }: { children: ReactNode }) => <p className="dsx-p">{children}</p>;

export function Copy({ text, label = "복사" }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="dsx-copy"
      onClick={() => navigator.clipboard?.writeText(text).then(() => { setOk(true); setTimeout(() => setOk(false), 1200); }).catch(() => {})}
    >
      {ok ? "복사됨" : label}
    </button>
  );
}

export function Code({ code, lang = "tsx" }: { code: string; lang?: string }) {
  return (
    <div className="dsx-code">
      <div className="dsx-code-bar">
        <span>{lang}</span>
        <Copy text={code} />
      </div>
      <pre>
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}

/** 예시 — 미리보기 | 코드 탭 (SEED 문서처럼 예시마다) */
export function Example({ children, code, bg = "plain", pad = true, center = true }: { children: ReactNode; code: string; bg?: "plain" | "gray" | "photo" | "dark"; pad?: boolean; center?: boolean }) {
  const [tab, setTab] = useState<"p" | "c">("p");
  return (
    <div className="dsx-ex">
      <div className="dsx-ex-tabs" role="tablist" aria-label="예시 보기">
        <button type="button" role="tab" aria-selected={tab === "p"} className={tab === "p" ? "on" : undefined} onClick={() => setTab("p")}>
          미리보기
        </button>
        <button type="button" role="tab" aria-selected={tab === "c"} className={tab === "c" ? "on" : undefined} onClick={() => setTab("c")}>
          코드
        </button>
        <Copy text={code.trim()} label="코드 복사" />
      </div>
      {tab === "p" ? (
        <div className={`dsx-ex-view bg-${bg}${pad ? "" : " nopad"}${center ? " center" : ""}`}>{children}</div>
      ) : (
        <pre className="dsx-ex-code">
          <code>{code.trim()}</code>
        </pre>
      )}
    </div>
  );
}

export function Table({ head, rows, mono = [] }: { head: string[]; rows: ReactNode[][]; mono?: number[] }) {
  return (
    <div className="dsx-tw">
      <table className="dsx-t">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} data-k={head[j]} className={mono.includes(j) ? "mono" : undefined}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Props({ rows }: { rows: [string, string, string, string][] }) {
  return <Table head={["속성", "타입", "기본값", "설명"]} rows={rows.map(([a, b, c, d]) => [<code key="a">{a}</code>, <code key="b">{b}</code>, c ? <code key="c">{c}</code> : "-", d])} />;
}

export function DoDont({ items }: { items: { do?: boolean; demo?: ReactNode; t: ReactNode }[] }) {
  return (
    <div className="dsx-dd">
      {items.map((it, i) => (
        <figure key={i} className={it.do === false ? "no" : "yes"}>
          {it.demo && <div className="dsx-dd-view">{it.demo}</div>}
          <figcaption>
            <b>{it.do === false ? "이렇게 말고" : "이렇게"}</b>
            {it.t}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Swatch({ name, value, note, dark }: { name: string; value: string; note?: string; dark?: boolean }) {
  return (
    <div className="dsx-sw">
      <span className={`dsx-sw-chip${dark ? " dark" : ""}`} style={{ background: dark ? `linear-gradient(var(${name}), var(${name})), var(--opk-color-bg-neutral-inverted)` : `var(${name})` }} />
      <span className="dsx-sw-t">
        <code>{name}</code>
        <small>
          {value}
          {note && ` / ${note}`}
        </small>
      </span>
      <Copy text={`var(${name})`} label="복사" />
    </div>
  );
}

export function Cards({ items }: { items: { href: string; k: string; t: string; d: string }[] }) {
  return (
    <div className="dsx-cards">
      {items.map((c) => (
        <a key={c.href} href={c.href} className="dsx-card">
          <small>{c.k}</small>
          <b>{c.t}</b>
          <span>{c.d}</span>
          <i aria-hidden="true">→</i>
        </a>
      ))}
    </div>
  );
}

export const Note = ({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "warn" }) => <div className={`dsx-note ${tone}`}>{children}</div>;
