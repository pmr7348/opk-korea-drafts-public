import Link from "next/link";

/**
 * 서브페이지 버튼 — 11-06 서브 개편 이식(시안 13의 SubCta · SubLink 인터페이스)을 이 시안 결로.
 * 모양은 홈 공통 버튼(components/r/Btn · .btn2, r-base.css): 1px 선 알약 + 화살표, 올리면 바탕이 차오르며 반전.
 *  SubCta  = 주요 행동(상담 · 신청 · 보내기) → 검은 채움 알약. href 없으면 form 보내기 button.
 *  SubLink = 이동 → 선 알약. external 이면 새 창 + ↗.
 * 서버 · 클라이언트 컴포넌트 양쪽에서 쓴다(훅 없음).
 */
export function BtnInner({ children, external }: { children: React.ReactNode; external?: boolean }) {
  return (
    <>
      <span className="btn2-t">{children}</span>
      <span className="btn2-a" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {external ? <path d="M5 11L11 5M6 5h5v5" /> : <path d="M2 8h11M9 4l4 4-4 4" />}
        </svg>
      </span>
    </>
  );
}

export function SubCta({ href, children, className = "" }: { href?: string; children: React.ReactNode; className?: string }) {
  const cls = `btn2 btn2-fill${className ? ` ${className}` : ""}`;
  return href ? (
    <Link href={href} className={cls}>
      <BtnInner>{children}</BtnInner>
    </Link>
  ) : (
    <button type="submit" className={cls}>
      <BtnInner>{children}</BtnInner>
    </button>
  );
}

export function SubLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className="btn2 btn2-line">
      <BtnInner external>{children}</BtnInner>
    </a>
  ) : (
    <Link href={href} className="btn2 btn2-line">
      <BtnInner>{children}</BtnInner>
    </Link>
  );
}
