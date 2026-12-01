import { Children, Fragment, isValidElement } from "react";

/**
 * 줄마다 올라오는 제목 — 줄을 각각 가려 두고(overflow), 화면에 들어오면(GReveal .in) 아래에서 한 줄씩 밀려 올라온다.
 * lines(문자열 배열) 또는 children(<br />로 줄을 나눈 내용) 둘 다 받는다. 모양은 g.css .g-tt.
 */
type Tag = "h1" | "h2" | "h3" | "p";

/** children을 <br /> 기준으로 줄 묶음으로 나눈다 (Fragment 안까지) */
function toLines(node: React.ReactNode): React.ReactNode[][] {
  const out: React.ReactNode[][] = [[]];
  const walk = (n: React.ReactNode) =>
    Children.toArray(n).forEach((c) => {
      if (isValidElement(c) && c.type === "br") out.push([]);
      else if (isValidElement<{ children?: React.ReactNode }>(c) && c.type === Fragment) walk(c.props.children);
      else out[out.length - 1].push(c);
    });
  walk(node);
  return out.filter((l) => l.length);
}

export default function GTitle({ lines, children, as: T = "h2", className = "" }: { lines?: string[]; children?: React.ReactNode; as?: Tag; className?: string }) {
  const rows = lines ? lines.map((l) => [l]) : toLines(children);
  return (
    <T className={`g-tt ${className}`} data-rv>
      {rows.map((r, i) => (
        <span key={i} className="ln" style={{ ["--i" as string]: i }}>
          <span>{r}</span>
        </span>
      ))}
    </T>
  );
}
