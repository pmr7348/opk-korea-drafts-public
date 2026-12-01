"use client";

import type { ReactNode } from "react";
import { Icon } from "./nav-parts";

/* ── 페이지네이션 (Pagination) — 테두리 · 채움 없는 숫자, 지금 쪽 검정 + 밑줄 2px, 꺾쇠 화살표 ── */
export function Pagination({ page, pages, onChange, info }: { page: number; pages: number; onChange?: (p: number) => void; info?: ReactNode }) {
  const nums = Array.from({ length: pages }, (_, i) => i + 1);
  return (
    <nav className="ods-pager" aria-label="쪽 넘기기">
      <div className="ods-pager__in">
        <button type="button" className="ods-pager__arrow" aria-label="이전 쪽" disabled={page <= 1} onClick={() => onChange?.(page - 1)}>
          <Icon name="prev" />
        </button>
        {nums.map((n) => (
          <button key={n} type="button" className="ods-pager__n" aria-current={n === page ? "page" : undefined} aria-label={`${n}쪽`} onClick={() => onChange?.(n)}>
            {n}
          </button>
        ))}
        <button type="button" className="ods-pager__arrow" aria-label="다음 쪽" disabled={page >= pages} onClick={() => onChange?.(page + 1)}>
          <Icon name="next" />
        </button>
      </div>
      {info && <p className="ods-pager__info">{info}</p>}
    </nav>
  );
}
