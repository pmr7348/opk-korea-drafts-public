import type { CSSProperties, ReactNode } from "react";

/* ── FaqItem: 자주 묻는 질문 한 줄 — 모든 페이지 같은 틀 (11-26: 사이트 5곳을 이 부품으로) ──
   위 옅은 선 · 줄마다 옅은 선 · 초록 Q 16/600 · 질문 18/500 · 오른쪽 + 16 (열면 ×) · 답 16 #555 줄높이 1.7, 위아래 24.
   details/summary 라 JS 없이 키보드로 열림. 등장 효과(data-rv · --d)는 그대로 넘겨받음.
   구간 머리 · 4 : 7 배치는 각 페이지가 그대로 맡고, 이 부품은 목록만 */
export function FaqItem({ q, children, open, rv, delay, className }: { q: ReactNode; children: ReactNode; open?: boolean; rv?: boolean; delay?: number; className?: string }) {
  return (
    <details className={`ods-faq${className ? ` ${className}` : ""}`} open={open} data-rv={rv ? "" : undefined} style={delay !== undefined ? ({ ["--d"]: `${delay}s` } as CSSProperties) : undefined}>
      <summary>
        <em aria-hidden="true">Q</em>
        <span>{q}</span>
        <i className="ods-faq__plus" aria-hidden="true" />
      </summary>
      <div className="ods-faq__a">{children}</div>
    </details>
  );
}
export function FaqList({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`ods-faq-list${className ? ` ${className}` : ""}`}>{children}</div>;
}
