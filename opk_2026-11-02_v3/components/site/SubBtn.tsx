import Link from "next/link";

/**
 * 서브페이지 버튼은 한 모양뿐 (10-29 PM 통일 — doors 끝 CTA 오른쪽 「쇼룸 안내 →」 밑줄 글자 링크 .sm-link).
 *  SubCta  = 주요 행동(상담 · 방문 · 보내기)도 같은 모양. href 없으면 form 보내기 button.
 *  SubLink = 이동. external 이면 새 창 + ↗.
 * 괄호 버튼(.mft-cta)은 푸터에만. 서버 · 클라이언트 컴포넌트 양쪽에서 쓴다(훅 없음).
 */
export function SubCta({ href, children, className = "" }: { href?: string; children: React.ReactNode; className?: string }) {
  const cls = `sm-link${className ? ` ${className}` : ""}`;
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
    <a href={href} target="_blank" rel="noreferrer" className="sm-link">
      {children} {arrow}
    </a>
  ) : (
    <Link href={href} className="sm-link">
      {children} {arrow}
    </Link>
  );
}
