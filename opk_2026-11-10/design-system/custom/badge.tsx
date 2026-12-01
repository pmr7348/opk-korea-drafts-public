import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./util";

/* ── Badge: photo = 사진 위 유리(검정 35%), tag = 회색 정보 칩, brand = 연초록 ──
   11-26 사이트 사진 배지 · 정보 꼬리표를 이 부품으로 — 모양은 부품이, 자리(위치)와 보이고 숨김은 className 으로 넘긴 페이지 클래스가 맡음.
   사진 설명 자리(figure 안)면 as="figcaption", 바뀌는 문장(시간표 · 단계)이면 as="p" */
type BadgeProps = { variant?: "photo" | "tag" | "brand"; dot?: boolean; as?: "span" | "figcaption" | "p"; className?: string; children: ReactNode } & Omit<HTMLAttributes<HTMLElement>, "className" | "children">;
export function Badge({ variant = "photo", dot, as: Tag = "span", className, children, ...rest }: BadgeProps) {
  return (
    <Tag className={cx("ods-badge", `ods-badge--${variant}`, className)} {...rest}>
      {dot && <i className="ods-badge__dot" aria-hidden="true" />}
      {children}
    </Tag>
  );
}
/** AI 로 만든 사진에는 늘 이 배지 (문구 하나로 통일) */
// 11-26: 「AI 연출 이미지」 배지는 사이트에서 쓰지 않음(다솜님 결정) — 부품은 남겨 두고 아무것도 그리지 않음. 다시 쓰려면 아래 주석을 되살림
// export const AiBadge = ({ as, className }) => <Badge as={as} className={className}>AI 연출 이미지</Badge>;
export const AiBadge = (_: { as?: "span" | "figcaption"; className?: string }) => null;
