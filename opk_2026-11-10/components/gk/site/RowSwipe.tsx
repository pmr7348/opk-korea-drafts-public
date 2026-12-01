"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 11-16: 가로로 넘기는 카드 줄의 조작 막대 — 진행 막대 + 좌우 화살표 + PC 마우스 끌기.
 * 같은 부모 안의 target(가로 스크롤 목록)을 찾아 움직인다. 카드는 링크라, 끌다가 놓으면 클릭으로 넘어가지 않게 막는다.
 * 쓰는 곳: /doors 「8가지 여는 방식」(.sub-rm.is-swipe .rm-cards). 휴대폰은 손가락으로 넘기므로 막대만 숨김(CSS)
 */
export default function RowSwipe({ target, label, item = "카드" }: { target: string; label: string; item?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ p: 0, w: 1, atStart: true, atEnd: false });
  const el = () => ref.current?.parentElement?.querySelector<HTMLElement>(target) ?? null;

  useEffect(() => {
    const row = el();
    if (!row) return;
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      setState({ p: max > 0 ? row.scrollLeft / max : 0, w: row.scrollWidth ? row.clientWidth / row.scrollWidth : 1, atStart: row.scrollLeft < 4, atEnd: row.scrollLeft > max - 4 });
    };
    // 마우스 끌기 (터치는 브라우저 기본 가로 스크롤)
    let down = false, moved = false, x0 = 0, s0 = 0;
    const onDown = (e: PointerEvent) => { if (e.pointerType !== "mouse" || e.button !== 0) return; down = true; moved = false; x0 = e.clientX; s0 = row.scrollLeft; };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 6) { moved = true; row.classList.add("is-drag"); }
      if (moved) row.scrollLeft = s0 - dx;
    };
    const onUp = () => { if (!down) return; down = false; row.classList.remove("is-drag"); };
    const onClick = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    update();
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    row.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    row.addEventListener("click", onClick, true);
    row.addEventListener("dragstart", (e) => e.preventDefault());
    return () => {
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      row.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      row.removeEventListener("click", onClick, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  const step = (dir: number) => {
    const row = el();
    if (!row) return;
    const card = row.querySelector<HTMLElement>("li");
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    row.scrollBy({ left: dir * ((card?.offsetWidth ?? row.clientWidth / 4) + gap), behavior: "smooth" });
  };

  return (
    <div ref={ref} className="rsw" role="group" aria-label={label}>
      <div className="rsw-bar" aria-hidden="true">
        <i style={{ width: `${Math.max(state.w, 0.08) * 100}%`, left: `${state.p * (1 - state.w) * 100}%` }} />
      </div>
      <button type="button" onClick={() => step(-1)} disabled={state.atStart} aria-label={`이전 ${item}`}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
      </button>
      <button type="button" onClick={() => step(1)} disabled={state.atEnd} aria-label={`다음 ${item}`}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
      </button>
    </div>
  );
}
