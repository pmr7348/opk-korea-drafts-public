"use client";

import { useEffect, useRef } from "react";

/**
 * 커서 표시 (seunghyuk.com 결) — 마우스를 조금 늦게 따라오는 작은 네모 + 십자, 옆에 좌표 숫자.
 * 링크 위에서는 네모가 커진다. 흰 글자 + difference 라 어느 바탕에서도 보인다. 터치 기기에선 쓰지 않는다. 원래 커서는 그대로 둔다.
 */
export default function LCursor() {
  const box = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let raf = 0;
    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      if (box.current) box.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (num.current) num.current.textContent = `${String(Math.round(tx)).padStart(4, "0")} — ${String(Math.round(ty)).padStart(4, "0")}`;
      box.current?.classList.toggle("on-link", !!(e.target as Element)?.closest?.("a, button, summary, label"));
      box.current?.classList.add("live");
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => box.current?.classList.remove("live");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <div ref={box} className="lc" aria-hidden="true">
      <i />
      <span ref={num} className="lc-n" />
    </div>
  );
}
