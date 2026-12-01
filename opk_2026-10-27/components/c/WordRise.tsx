"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";

/**
 * 큰 문장 타이틀이 화면에 들어오면 — 낱말마다 아래에서 살짝 올라오며 차례로 나타난다 (천만문화재단 · makervil 의 큰 문장처럼).
 * 글자는 그대로 두고 낱말을 <span>으로만 나눈다. <b> 같은 안쪽 태그도 그대로 살린다.
 */
function split(node: ReactNode, n: { i: number }): ReactNode {
  return Children.map(node, (c) => {
    if (typeof c === "string" || typeof c === "number") {
      return String(c)
        .split(/(\s+)/)
        .map((w, k) =>
          /^\s+$/.test(w) || !w ? (
            w
          ) : (
            <span key={k} className="wr" style={{ "--wi": n.i++ } as React.CSSProperties}>
              <span>{w}</span>
            </span>
          ),
        );
    }
    if (isValidElement(c)) {
      const el = c as ReactElement<{ children?: ReactNode }>;
      return cloneElement(el, undefined, split(el.props.children, n));
    }
    return c;
  });
}

export default function WordRise<T extends "h2" | "p">({ as, className, children }: { as?: T; className?: string; children: ReactNode }) {
  const Tag = (as ?? "h2") as "h2";
  const ref = useRef<HTMLHeadingElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setInView(true);
        io.disconnect();
      },
      { threshold: 0.3, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`${className ?? ""} wr-wrap${inView ? " wr-in" : ""}`}>
      {split(children, { i: 0 })}
    </Tag>
  );
}
