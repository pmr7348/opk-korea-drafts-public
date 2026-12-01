"use client";

import { useEffect } from "react";

/** 미리보기(iframe) 안 — 내용 높이를 부모 문서에 알림. 부모(DsFrame)가 iframe 높이를 맞춘다 */
export default function FrameSize() {
  useEffect(() => {
    // 11-24: 문서 높이(scrollHeight)는 iframe 높이 아래로 줄지 않아 짧은 장면 아래에 빈 곳이 남던 것 —
    // 장면 안 요소들의 실제 아래 끝(떠 있는 fixed 는 빼고)을 재서 알림
    const measure = () => {
      const root = document.querySelector<HTMLElement>(".dsf");
      if (!root) return document.documentElement.scrollHeight;
      let b = root.getBoundingClientRect().bottom;
      // 잘라 보이는 틀(overflow hidden / clip) 안쪽은 재지 않음 — 단계형 폼처럼 일부만 보여 주는 장면
      const walk = (el: Element) => {
        for (const c of el.children) {
          const cs = getComputedStyle(c);
          if (cs.position === "fixed" || cs.display === "none") continue;
          const r = c.getBoundingClientRect();
          if (r.height && r.bottom > b) b = r.bottom;
          if (!/hidden|clip/.test(cs.overflowY)) walk(c);
        }
      };
      walk(root);
      return b + window.scrollY;
    };
    const send = () => window.parent?.postMessage({ dsFrame: location.pathname, h: Math.ceil(measure()) }, location.origin);
    const onMsg = (e: MessageEvent) => {
      if (e.origin === location.origin && typeof e.data?.dsScale === "number") document.documentElement.style.setProperty("--ds-unscale", String(1 / e.data.dsScale));
    };
    window.addEventListener("message", onMsg);
    const ro = new ResizeObserver(send);
    ro.observe(document.body);
    send();
    const t = window.setInterval(send, 800); // 사진 · 영상이 늦게 들어올 때
    window.setTimeout(() => window.clearInterval(t), 8000);
    return () => {
      ro.disconnect();
      window.removeEventListener("message", onMsg);
      window.clearInterval(t);
    };
  }, []);
  return null;
}
