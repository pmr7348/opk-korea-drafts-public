"use client";

import { useEffect } from "react";

/**
 * 스크롤 연동 연출 — 요소가 화면에 들어오는 만큼 진행률 --p(0→1)를 써 주고, 모양은 CSS(.fx-*)가 정한다.
 * 스크롤을 멈추면 연출도 그 자리에 멈추고, 거꾸로 올리면 되감긴다. 페이지는 그대로 두고 아래 선택자로 대상을 고른다.
 *  - 제목: 단어가 아래에서 하나씩 올라옴      - 큰 숫자: 0에서 세어 올라감
 *  - 사진: 가려진 틀이 열리며 확대가 풀림     - 카드 · 단계 · 부품: 차례로 떠오름
 *  - 회사 전경: 천천히 흐르는 패럴랙스        - 연혁: 세로선이 따라 그려짐
 *  - 브랜드 3D 위의 카드: 아래에서 떠오르며 제자리로
 */
const TARGETS: [string, string][] = [
  [".sh2 h2, .split h2, .closing h2, .bw-cap h2", "fx-words"],
  [".bw-panel", "fx-panel"],
  [".split .media, .mcard .media, .ss-frame", "fx-img"],
  [".steps li, .parts li, .mcard, .bigfacts > div, .tl li, .facts > div", "fx-rise"],
  [".mhero, .wd-cta", "fx-par"],
  [".tl", "fx-line"],
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector("main");
    if (!main) return;

    type Item = { el: HTMLElement; kind: string; cur: number; count?: { node: HTMLElement; n: number; from: number; rest: string } };
    const items: Item[] = [];

    for (const [sel, kind] of TARGETS) {
      main.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        if (el.closest(".ms, .x3d")) return; // 3D 장면은 자체 연출
        if (kind === "fx-words") splitWords(el);
        // 같은 줄 형제끼리 차례로 (카드 4장이면 0,1,2,3)
        if (kind === "fx-rise") el.style.setProperty("--i", String([...el.parentElement!.children].indexOf(el) % 4));
        el.classList.add("fx", kind);
        items.push({ el, kind, cur: -1 });
      });
    }
    // 큰 숫자는 세어 올라간다 (1996처럼 큰 수는 끝자리 몇십만)
    main.querySelectorAll<HTMLElement>(".bigfacts b").forEach((b) => {
      const t = b.firstChild;
      if (!t || t.nodeType !== 3) return;
      const m = /^(\d+)(.*)$/.exec(t.textContent || "");
      if (!m) return;
      const n = Number(m[1]);
      const span = document.createElement("span");
      b.replaceChild(span, t);
      span.textContent = t.textContent;
      const box = b.closest<HTMLElement>(".bigfacts > div")!;
      items.push({ el: box, kind: "count", cur: -1, count: { node: span, n, from: n >= 1000 ? n - 40 : 0, rest: m[2] } });
    });

    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      let moving = false;
      for (const it of items) {
        const r = it.el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        // 들어오는 진행률: 요소 위쪽이 화면 아래 끝(0) → 화면 62% 지점(1). 패럴랙스는 화면을 지나는 전체 구간(-1 → 1)
        // 연혁 선은 목록을 따라 내려가며 그려진다 (화면 75% 지점을 지난 만큼)
        const target =
          it.kind === "fx-par"
            ? (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)
            : it.kind === "fx-line"
              ? clamp((vh * 0.75 - r.top) / r.height)
              : clamp((vh - r.top) / (vh * 0.38 + Math.min(r.height, vh) * 0.25));
        const next = it.cur < -0.5 ? target : it.cur + (target - it.cur) * 0.16; // 살짝 늦게 따라와 부드럽게
        if (Math.abs(target - next) > 0.001) moving = true;
        if (Math.abs(next - it.cur) < 0.0005) continue;
        it.cur = next;
        if (it.count) {
          const { node, n, from, rest } = it.count;
          node.textContent = (next > 0.99 ? n : Math.round(from + (n - from) * next)) + rest;
        } else it.el.style.setProperty("--p", next.toFixed(4));
      }
      if (moving) raf = requestAnimationFrame(tick);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return null;
}

/** 제목 글자를 단어 단위로 감싼다: <span class="w"><span style="--i:n">단어</span></span> */
function splitWords(el: HTMLElement) {
  if (el.dataset.fxSplit) return;
  el.dataset.fxSplit = "1";
  let i = 0;
  const walk = (node: Node) => {
    [...node.childNodes].forEach((c) => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        (c.textContent || "").split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) return f.appendChild(document.createTextNode(w));
          const outer = document.createElement("span");
          outer.className = "w";
          const inner = document.createElement("span");
          inner.style.setProperty("--i", String(i++));
          inner.textContent = w;
          outer.appendChild(inner);
          f.appendChild(outer);
        });
        node.replaceChild(f, c);
      } else if (c.nodeType === 1 && (c as Element).tagName !== "BR") walk(c);
    });
  };
  walk(el);
  el.style.setProperty("--n", String(i));
}
