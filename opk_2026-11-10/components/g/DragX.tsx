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
    // 마우스를 따라다니는 둥근 「Drag」 표시 — 11-16: 바로 붙지 않고 살짝 늦게 미끄러지듯 따라옴(lerp)
    let tx = 0, ty = 0, cx = 0, cy = 0, follow = 0, placed = false;
    const tick = () => {
      const c = cur.current;
      if (!c) return;
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      c.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`;
      follow = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const onHover = (e: PointerEvent) => {
      const c = cur.current;
      if (!c || e.pointerType !== "mouse") return;
      // 11-16: 「Drag」 원이 놓인 상자 기준으로 (화살표를 제목 옆으로 옮기며 바깥 상자가 기준이 될 수 있어서)
      const r = ((c.offsetParent as HTMLElement | null) ?? el).getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!placed) { cx = tx; cy = ty; placed = true; } // 처음 들어올 땐 그 자리에서 시작
      if (!follow) follow = requestAnimationFrame(tick);
      c.classList.add("on");
    };
    const onLeave = () => {
      cur.current?.classList.remove("on");
      placed = false;
    };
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
      cancelAnimationFrame(follow);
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
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg>
      </button>
      <button type="button" className="dragx-arrow next" onClick={() => step(1)} aria-label="다음">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
      </button>
      <div className="dragx-bar" aria-hidden="true">
        <i />
        {hint && <span>{hint}</span>}
      </div>
    </div>
  );
}
