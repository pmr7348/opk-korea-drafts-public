"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 11-11: 희망 날짜 — 브라우저 기본 달력은 작고 크기를 못 바꿔서 직접 만든 큰 달력.
 * 오늘 이전은 고를 수 없음 · 일요일 빨강 · 토요일 파랑 · 고른 날 초록. 값은 숨은 input(name) 으로 폼에 그대로 (YYYY-MM-DD)
 */
const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const DOW = ["일", "월", "화", "수", "목", "금", "토"];

export default function DatePick({ id, name, onChange }: { id: string; name: string; onChange?: (v: string, label: string) => void }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState<string>("");
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", off);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", off);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  const y = view.getFullYear();
  const m = view.getMonth();
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const cells: (Date | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => new Date(y, m, i + 1))];
  const label = val ? (() => { const [yy, mm, dd] = val.split("-").map(Number); const d = new Date(yy, mm - 1, dd); return `${yy}년 ${mm}월 ${dd}일 (${DOW[d.getDay()]})`; })() : "";
  useEffect(() => { onChange?.(val, label); }, [val]); // eslint-disable-line react-hooks/exhaustive-deps
  const canPrev = new Date(y, m, 1) > new Date(today.getFullYear(), today.getMonth(), 1);

  return (
    <div className="dpk" ref={box}>
      <input type="hidden" name={name} value={val} />
      <button type="button" id={id} className={`dpk-btn${val ? " has" : ""}`} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span>{label || "날짜를 골라 주세요"}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="1.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
      </button>
      {open && (
        <div className="dpk-pop" role="dialog" aria-label="날짜 고르기">
          <div className="dpk-head">
            <button type="button" onClick={() => canPrev && setView(new Date(y, m - 1, 1))} disabled={!canPrev} aria-label="이전 달">‹</button>
            <b>
              {y}년 {m + 1}월
            </b>
            <button type="button" onClick={() => setView(new Date(y, m + 1, 1))} aria-label="다음 달">›</button>
          </div>
          <div className="dpk-grid">
            {DOW.map((d, i) => (
              <span key={d} className={`dpk-dow${i === 0 ? " sun" : i === 6 ? " sat" : ""}`}>{d}</span>
            ))}
            {cells.map((d, i) =>
              d ? (
                <button
                  type="button"
                  key={i}
                  disabled={d < today}
                  aria-label={`${d.getMonth() + 1}월 ${d.getDate()}일 ${DOW[d.getDay()]}요일`} /* 05 #15: 숫자만 읽히던 날짜 */
                  aria-pressed={iso(d) === val}
                  aria-current={iso(d) === iso(today) ? "date" : undefined}
                  className={`dpk-d${iso(d) === val ? " on" : ""}${iso(d) === iso(today) ? " today" : ""}${d.getDay() === 0 ? " sun" : d.getDay() === 6 ? " sat" : ""}`}
                  onClick={() => {
                    setVal(iso(d));
                    setOpen(false);
                  }}
                >
                  {d.getDate()}
                </button>
              ) : (
                <i key={i} />
              ),
            )}
          </div>
          <div className="dpk-foot">
            <button type="button" onClick={() => { setVal(""); setOpen(false); }}>날짜 지우기</button>
            <button type="button" onClick={() => { setVal(iso(today)); setView(new Date(today.getFullYear(), today.getMonth(), 1)); setOpen(false); }}>오늘</button>
          </div>
        </div>
      )}
    </div>
  );
}
