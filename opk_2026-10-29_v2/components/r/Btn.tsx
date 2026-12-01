import Link from "next/link";

/**
 * 공통 버튼 — v3(nice.co.kr 참고)부터 1px 선 네모 두 칸: 왼쪽 글자 칸 + 오른쪽 → 칸.
 * 올리면 바탕이 왼쪽부터 차오르며 반전되고, 화살표는 오른쪽으로 빠졌다 다시 들어온다. v2 [↗ | 글자]: _assets/legacy-pages/v3/Btn-v2.tsx.txt
 * look: "line"(기본, 흰 바탕 위) · "fill"(검정, 주요 행동) · "light"(사진 · 어두운 바탕 위 흰 선)
 */
type Props = { href: string; children: React.ReactNode; look?: "line" | "fill" | "light"; external?: boolean; className?: string };

export default function Btn({ href, children, look = "line", external, className }: Props) {
  const cls = `btn2 btn2-${look}${className ? ` ${className}` : ""}`;
  const inner = (
    <>
      <span className="btn2-t">{children}</span>
      <span className="btn2-a" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4">
          {external ? <path d="M4 12L12 4M5 4h7v7" /> : <path d="M2 8h12M9 3l5 5-5 5" />}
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
