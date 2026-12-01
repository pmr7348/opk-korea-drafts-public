"use client";

import { useCompare } from "@/components/site/compareStore";

/** 디자인 카드 오른쪽 위 「+ 비교」 — 누르면 비교함에 담기 · 빼기 (카드 링크와 겹치지 않게 카드 밖 형제로 둔다) */
export default function CompareToggle({ id, name, inline = false }: { id: string; name: string; inline?: boolean }) {
  const { has, toggle } = useCompare();
  const on = has(id);
  return (
    <button
      type="button"
      className={`ctg${inline ? " inline" : ""}${on ? " on" : ""}`}
      aria-pressed={on}
      aria-label={on ? `${name} 비교함에서 빼기` : `${name} 비교함에 담기`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
    >
      {on ? (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 3.5v9M3.5 8h9" />
        </svg>
      )}
      {/* 11-10: 「비교」 → 할 일이 보이는 문구 · 11-16: 카드 위에선 평소 숨기고 카드에 올리면 펼침(.ctg-t) */}
      <span className="ctg-t">{on ? "담았어요" : "비교함에 담기"}</span>
    </button>
  );
}
