import Link from "next/link";

/**
 * 서브페이지 이동 링크 — 이 사이트의 연필 테두리 알약(.sbx-more). 10-29 v2 에서 가져온 상세 부품(FitCheck · CompareMethods · ConsultPrep)이 쓴다.
 * external 이면 새 창 + ↗.
 */
/** 주요 행동(보내기 · 신청) — 연필로 칠한 검은 알약. href 없으면 form 보내기 button */
export function SubCta({ href, children, className = "" }: { href?: string; children: React.ReactNode; className?: string }) {
  const cls = `sbx-btn${className ? ` ${className}` : ""}`;
  const inner = (
    <>
      {children} <span aria-hidden="true">→</span>
    </>
  );
  return href ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <button type="submit" className={cls}>
      {inner}
    </button>
  );
}

export function SubLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  const arrow = <span aria-hidden="true">{external ? "↗" : "→"}</span>;
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className="sbx-more">
      {children} {arrow}
    </a>
  ) : (
    <Link href={href} className="sbx-more">
      {children} {arrow}
    </Link>
  );
}
