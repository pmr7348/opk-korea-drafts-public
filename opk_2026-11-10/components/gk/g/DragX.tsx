"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * 11-11: 가로로 넘기는 줄 — 마우스로 끌어서(드래그) · 터치 · 트랙패드는 기본 가로 스크롤.
 * 끌고 놓으면 관성으로 조금 더 미끄러짐. 끄는 중에는 안의 링크 클릭을 막음. 아래 진행 막대(--dx 0~1).
 */
export default function DragX({ children, className, hint }: { children: ReactNode; className?: string; hint?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const cur = useRef<HTMLSpanElement>(null);
  // 11-11: 옆으로 한 칸씩 — 둥근 화살표 버튼
  const step = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("li");
    const w = card ? card.offsetWidth + 28 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let down = false;
    let moved = 0;
    let x0 = 0;
    let s0 = 0;
    let v = 0;
    let lastX = 0;
    let raf = 0;
    const prog = () => {
      const max = el.scrollWidth - el.clientWidth;
      el.parentElement?.style.setProperty("--dx", String(max > 0 ? el.scrollLeft / max : 0));
      // 맨 앞이면 왼쪽 화살표, 맨 끝이면 오른쪽 화살표 숨김 (눌러도 갈 곳이 없어서)
      el.parentElement?.classList.toggle("at-start", el.scrollLeft < 4);
      el.parentElement?.classList.toggle("at-end", el.scrollLeft > max - 4);
    };
    // 마우스를 따라다니는 둥근 「Drag」 표시
    const onHover = (e: PointerEvent) => {
      const c = cur.current;
      if (!c || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      c.style.transform = `translate3d(${e.clientX - r.left}px,${e.clientY - r.top}px,0) translate(-50%,-50%)`;
      c.classList.add("on");
    };
    const onLeave = () => cur.current?.classList.remove("on");
    el.addEventListener("pointermove", onHover);
    el.addEventListener("pointerleave", onLeave);
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = 0;
      x0 = lastX = e.clientX;
      s0 = el.scrollLeft;
      cancelAnimationFrame(raf);
      el.classList.add("dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      moved = Math.max(moved, Math.abs(dx));
      v = e.clientX - lastX;
      lastX = e.clientX;
      el.scrollLeft = s0 - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.classList.remove("dragging");
      const glide = () => {
        v *= 0.92;
        el.scrollLeft -= v;
        if (Math.abs(v) > 0.4) raf = requestAnimationFrame(glide);
      };
      raf = requestAnimationFrame(glide);
    };
    const onClick = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    el.addEventListener("scroll", prog, { passive: true });
    prog();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("scroll", prog);
      el.removeEventListener("pointermove", onHover);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <div className={`dragx${className ? " " + className : ""}`}>
      <div ref={ref} className="dragx-in">
        {children}
      </div>
      <span ref={cur} className="dragx-cur" aria-hidden="true">
        Drag
      </span>
      <button type="button" className="dragx-arrow prev" onClick={() => step(-1)} aria-label="이전">
        <svg viewBox="0 0 40 16" aria-hidden="true"><path d="M39 8H1M8 1 1 8l7 7" /></svg>
      </button>
      <button type="button" className="dragx-arrow next" onClick={() => step(1)} aria-label="다음">
        <svg viewBox="0 0 40 16" aria-hidden="true"><path d="M1 8h38M32 1l7 7-7 7" /></svg>
      </button>
      <div className="dragx-bar" aria-hidden="true">
        <i />
        {hint && <span>{hint}</span>}
      </div>
    </div>
  );
}
