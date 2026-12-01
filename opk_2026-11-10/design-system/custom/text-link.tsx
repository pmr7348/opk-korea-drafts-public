import Link from "next/link";
import type { ReactNode } from "react";
import { cx, Arrow } from "./util";

/* ── TextLink: 제목 줄 오른쪽 · 글 안 · 네모 카드 안 행동 ── */
export function TextLink({ href, inverted, children }: { href: string; inverted?: boolean; children: ReactNode }) {
  return (
    <Link href={href} className={cx("ods-link", inverted && "ods-link--inverted")}>
      {children}
      <Arrow />
    </Link>
  );
}
