"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * 11-19: 사이트 공통 드롭다운 — 브라우저 기본 <select> 목록(파란 줄 · 회색 테두리)이 디자인과 따로 놀아서 바꿈.
 * 생김: 밑줄 칸 + 오른쪽 꺾쇠, 누르면 아래로 흰 목록(옅은 선) · 고른 것은 진하게 + 초록 체크.
 * 키보드: ↑ ↓ 로 이동, Enter 로 고름, Esc 로 닫음. 바깥을 누르면 닫힘.
 * name 을 주면 숨은 input 으로 값을 같이 보냄(폼 제출용).
 */
export type DropdownOption = { value: string; label: string };

export default function Dropdown({
  options,
  value,
  onChange,
  name,
  id,
  label,
  placeholder,
  className = "",
}: {
  options: DropdownOption[];
  value: string;
  onChange: (v: string) => void;
  name?: string;
  id?: string;
  /** 화면 읽기용 이름 (보이는 label 이 따로 있으면 그 label 의 htmlFor 에 id 를 맞춤) */
  label?: string;
  placeholder?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const auto = useId();
  const btnId = id ?? `dd-${auto}`;
  const listId = `${btnId}-list`;
  const cur = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const out = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", out);
    return () => document.removeEventListener("mousedown", out);
  }, [open]);

  useEffect(() => {
    if (!open || hi < 0) return;
    listRef.current?.children[hi]?.scrollIntoView({ block: "nearest" });
  }, [open, hi]);

  const pick = (v: string) => {
    onChange(v);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const start = hi >= 0 ? hi : Math.max(0, options.findIndex((o) => o.value === value));
      if (!open) {
        setOpen(true);
        setHi(start);
        return;
      }
      const d = e.key === "ArrowDown" ? 1 : -1;
      setHi((start + d + options.length) % options.length);
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && open && hi >= 0) {
      e.preventDefault();
      pick(options[hi].value);
    }
  };

  return (
    <div ref={box} className={`opk-dd${open ? " open" : ""}${cur && cur.value !== "" ? " has-value" : ""} ${className}`}>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        type="button"
        id={btnId}
        className="opk-dd-btn"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && hi >= 0 ? `${listId}-${hi}` : undefined}
        aria-label={label}
        onClick={() => {
          setOpen((o) => !o);
          setHi(Math.max(0, options.findIndex((o) => o.value === value)));
        }}
        onKeyDown={onKey}
      >
        <span className="opk-dd-v">{cur?.label ?? placeholder ?? ""}</span>
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul ref={listRef} id={listId} className="opk-dd-list" role="listbox" aria-labelledby={btnId} data-lenis-prevent>
          {options.map((o, i) => (
            <li key={o.value + o.label} id={`${listId}-${i}`} role="option" aria-selected={o.value === value}>
              <button
                type="button"
                role="presentation"
                className={`${o.value === value ? "on" : ""}${i === hi ? " hi" : ""}`}
                onMouseEnter={() => setHi(i)}
                onClick={() => pick(o.value)}
                tabIndex={-1}
              >
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
