"use client";

import { useEffect } from "react";

/**
 * 미리보기(iframe) 안 — 상태 고정: 선택자로 찾은 요소에 클래스(.ds-hover …)나 SEED data 속성(data-hover, data-active, data-focus …)을 붙임.
 * SEED 부품은 :hover 와 [data-hover] 를 함께 쓰므로 속성을 붙이면 SEED 자기 규칙대로 그려진다. 렌더 뒤 · 잠시 뒤 두 번 붙임
 */
export type Force = { sel: string; cls?: string; attr?: string[] };

export default function ForceOn({ items }: { items: Force[] }) {
  useEffect(() => {
    const apply = () =>
      items.forEach((f) =>
        document.querySelectorAll(f.sel).forEach((el) => {
          if (f.cls) el.classList.add(...f.cls.split(" "));
          f.attr?.forEach((a) => el.setAttribute(a, ""));
        }),
      );
    apply();
    const t = window.setTimeout(apply, 400);
    return () => window.clearTimeout(t);
  }, [items]);
  return null;
}
