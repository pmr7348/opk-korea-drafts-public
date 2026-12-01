import Link from "next/link";
import CopyText from "./CopyText";
import { contrast, grade, isHex, px, short, type Token } from "@/content/ds/tokens";

/** /ds 문서 공용 블록 — 페이지 머리 · 구간 제목 · 표 · 미리보기 · 쓰는 법 / 하지 말 것 · 토큰 표 · 카드 링크 */

export function PageHead({ k, title, desc, children }: { k: string; title: string; desc: string; children?: React.ReactNode }) {
  return (
    <header className="ds-head">
      <p className="ds-k">{k}</p>
      <h1>{title}</h1>
      <p className="ds-desc">{desc}</p>
      {children}
    </header>
  );
}

export function H2({ id, children, toc }: { id: string; children: React.ReactNode; toc?: string }) {
  return (
    <h2 id={id} data-toc={toc} className="ds-h2">
      <a href={`#${id}`} className="ds-anchor" aria-hidden="true" tabIndex={-1}>
        #
      </a>
      {children}
    </h2>
  );
}
export function H3({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="ds-h3">
      {children}
    </h3>
  );
}
export const P = ({ children }: { children: React.ReactNode }) => <p className="ds-p">{children}</p>;

export function Table({ head, rows, className = "" }: { head: React.ReactNode[]; rows: React.ReactNode[][]; className?: string }) {
  return (
    <div className={`ds-table-wrap ${className}`}>
      <table className="ds-table">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** 토큰 이름 — 누르면 var(--opk-…) 복사 */
export const Tk = ({ name }: { name: string }) => <CopyText text={`var(${name})`} label={short(name)} />;

/** 미리보기 판 — 실제 부품을 넣는다 */
export function Preview({ label, children, tone = "plain", className = "" }: { label?: string; children: React.ReactNode; tone?: "plain" | "grid" | "dark"; className?: string }) {
  return (
    <figure className={`ds-preview ${tone} ${className}`}>
      <div className="ds-preview-in">{children}</div>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );
}

/** 글 속 토큰 이름(color-fg-neutral-subtle, --opk-*), 파일 경로(docs/…/x.md)를 코드 모양으로 — 11-24 시각 QA: 블록마다 코드 모양이 달랐던 것 */
const CODE_RE = /(--[a-z][\w-]*\*?|\b[a-z]+(?:-[a-z0-9]+){2,}\b|\b[\w-]+(?:\/[\w.-]+)+\.(?:md|css|ts|tsx|json|mjs)\b)/g;
export function codeify(text: string): React.ReactNode {
  const parts = text.split(CODE_RE);
  return parts.length === 1 ? text : parts.map((p, i) => (i % 2 ? <code key={i}>{p}</code> : p));
}

export function DoDont({ items }: { items: { ok: boolean; title: string; text: string; demo?: React.ReactNode }[] }) {
  return (
    <ul className="ds-dodont">
      {items.map((it, i) => (
        <li key={i} className={it.ok ? "do" : "dont"}>
          {it.demo && <div className="ds-dd-demo">{it.demo}</div>}
          <p className="ds-dd-k">{it.ok ? "이렇게" : "이렇게 하지 않아요"}</p>
          <b>{it.title}</b>
          <p>{codeify(it.text)}</p>
        </li>
      ))}
    </ul>
  );
}

export function Callout({ title, children, tone = "info" }: { title?: string; children: React.ReactNode; tone?: "info" | "warn" | "note" }) {
  return (
    <aside className={`ds-callout ${tone}`}>
      {title && <b>{title}</b>}
      <div>{typeof children === "string" ? codeify(children) : children}</div>
    </aside>
  );
}

/** 색 토큰 표 — 칩 · 이름(복사) · 값 · 참조 · 흰 바탕 대비 · 설명 */
export function ColorTable({ tokens, showContrast = true }: { tokens: Token[]; showContrast?: boolean }) {
  return (
    <Table
      className="ds-color-table"
      head={["", "토큰", "값", "참조", ...(showContrast ? ["흰 바탕 대비"] : []), "설명"]}
      rows={tokens.map((t) => {
        const c = contrast(t.value);
        return [
          <span key="c" className="ds-chip" style={{ background: `var(${t.name})` }} />,
          <Tk key="n" name={t.name} />,
          <code key="v">{t.value}</code>,
          t.ref ? <code key="r" className="ds-ref">{short(t.ref)}</code> : <span key="r" className="ds-mute">원색</span>,
          ...(showContrast ? [isHex(t.value) ? <span key="k" className="ds-ratio">{c?.toFixed(2)}:1 <em>{grade(c)}</em></span> : <span key="k">—</span>] : []),
          <span key="d" className="ds-note">{t.note}</span>,
        ];
      })}
    />
  );
}

/** 일반 토큰 표 — 이름(복사) · 값(px) · 참조 · 설명 */
export function TokenTable({ tokens, visual }: { tokens: Token[]; visual?: (t: Token) => React.ReactNode }) {
  return (
    <Table
      head={[...(visual ? ["모양"] : []), "토큰", "값", "참조", "설명"]}
      rows={tokens.map((t) => [
        ...(visual ? [visual(t)] : []),
        <Tk key="n" name={t.name} />,
        <code key="v">{px(t.value)}</code>,
        t.ref ? <code key="r" className="ds-ref">{short(t.ref)}</code> : <span key="r" className="ds-mute">원값</span>,
        <span key="d" className="ds-note">{t.note}</span>,
      ])}
    />
  );
}

export function LinkCards({ items }: { items: { href?: string; k: string; title: string; desc: string; soon?: boolean }[] }) {
  return (
    <ul className="ds-cards">
      {items.map((it) => (
        <li key={it.title}>
          {it.href && !it.soon ? (
            <Link href={it.href}>
              <small>{it.k}</small>
              <b>{it.title}</b>
              <p>{it.desc}</p>
              <span className="ds-cards-a" aria-hidden="true">
                →
              </span>
            </Link>
          ) : (
            <div className="soon">
              <small>{it.k}</small>
              <b>
                {it.title} <em>준비 중</em>
              </b>
              <p>{it.desc}</p>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Code({ children, lang = "css" }: { children: string; lang?: string }) {
  return (
    <div className="ds-code">
      <div className="ds-code-bar">
        <span>{lang}</span>
        <CopyText text={children} label="복사" plain />
      </div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}
