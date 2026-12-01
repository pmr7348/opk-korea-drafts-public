import Link from "next/link";

/**
 * 홈 공통 버튼 (10-28) — 연필 손그림 알약(10-27 시안) 대신 하나로 통일.
 * 1px 선의 둥근 알약 + 화살표. 올리면 바탕이 차오르며 글자색 반전, 화살표는 오른쪽으로 빠졌다 다시 들어온다.
 * look: "line"(기본, 흰 바탕 위) · "fill"(검정, 주요 행동) · "light"(사진 · 어두운 바탕 위 흰 선)
 */
type Props = { href: string; children: React.ReactNode; look?: "line" | "fill" | "light"; external?: boolean; className?: string };

export default function Btn({ href, children, look = "line", external, className }: Props) {
  const cls = `btn2 btn2-${look}${className ? ` ${className}` : ""}`;
  const inner = (
    <>
      <span className="btn2-t">{children}</span>
      <span className="btn2-a" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {external ? <path d="M5 11L11 5M6 5h5v5" /> : <path d="M2 8h11M9 4l4 4-4 4" />}
        </svg>
      </span>
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
