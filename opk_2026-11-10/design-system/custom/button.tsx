import Link from "next/link";
import type { ReactNode } from "react";
import { cx, Arrow } from "./util";

/* ── Button: 자리로 정함 — 실제 행동 = fill, 목록 아래 혼자 = line, 사진 위 = glass ── */
export type ButtonProps = {
  variant?: "fill" | "line" | "glass";
  size?: "large" | "medium";
  arrow?: boolean;
  block?: boolean;
  href?: string;
  disabled?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  children: ReactNode;
};
export function Button({ variant = "fill", size = "large", arrow, block, href, disabled, type = "button", onClick, className, children }: ButtonProps) {
  const cls = cx("ods-btn", `ods-btn--${variant}`, size === "medium" && "ods-btn--medium", arrow && "ods-btn--arrow", block && "ods-btn--block", className);
  const inner = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );
  if (href && !disabled)
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  return (
    <button type={type} className={cls} disabled={disabled} onClick={onClick}>
      {inner}
    </button>
  );
}
