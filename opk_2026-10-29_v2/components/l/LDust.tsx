"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * 제목이 「먼지에서 모여」 나타나는 효과 — 홈 제목(.hl-h · .lx-h)이 화면에 들어오면 한 번만:
 * 글자를 캔버스에 그려 2px 간격으로 점을 뽑고 → 점들이 흩어진 자리에서 날아와 글자 모양으로 모인 뒤 → 진짜 글자로 바뀌고 캔버스는 지운다.
 * 제목 하나에 점 수천 개 · 약 1.8초라 가볍다. 동작 줄이기 설정이면 쓰지 않는다. 페이지를 옮길 때마다 다시 건다.
 */
/** 홈 제목 + 서브페이지 제목(큰 영문 이름 · 한글 제목 · 구간 제목 · 끝 띠 제목) */
const SEL = ".hl-h, .lx-h, .sub .se-word, .sub .se-h1, .sub .sg-sec-head > h2, .sub .sg-split-l > h2, .sub .sg-band h2";
const DUR = 1800;

/** 점 모으기를 한 번 실행 — 멈추는 함수를 돌려준다(화면 밖으로 나가면 지우고 다음에 다시) */
function run(el: HTMLElement): () => void {
  const none = () => {};
  const box = el.getBoundingClientRect();
  if (!box.width || !box.height) return none;
  const cs = getComputedStyle(el);
  const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const pad = 220; // 흩어진 점이 캔버스 경계에서 잘려 사각형이 보이지 않게 넉넉히
  const W = Math.ceil(box.width) + pad * 2;
  const H = Math.ceil(box.height) + pad * 2;

  // 1) 글자를 같은 자리에 그려 점 위치 뽑기 — 텍스트 줄마다(Range) 위치를 그대로 따라간다
  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const oc = off.getContext("2d", { willReadFrequently: true })!;
  oc.font = font;
  // 제목의 좁은 자간(-0.045em 등)을 캔버스에도 — 안 주면 점 글자가 실제보다 넓게 찍힌다
  (oc as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
  oc.textBaseline = "alphabetic";
  oc.fillStyle = "#000";
  const asc = oc.measureText("Hg").actualBoundingBoxAscent;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const text = n.textContent ?? "";
    if (!text.trim()) continue;
    const rg = document.createRange();
    rg.selectNodeContents(n);
    const rects = Array.from(rg.getClientRects());
    if (rects.length === 1) {
      const r = rects[0];
      const lh = r.height;
      oc.fillText(text.trim(), r.left - box.left + pad, r.top - box.top + pad + (lh + asc) / 2 - 1);
    } else {
      // 한 텍스트가 여러 줄로 감긴 경우 — 단어마다 위치를 재서 그린다
      let i = 0;
      for (const w of text.split(/(\s+)/)) {
        if (w.trim()) {
          const wr = document.createRange();
          wr.setStart(n, i);
          wr.setEnd(n, i + w.length);
          const r = wr.getBoundingClientRect();
          oc.fillText(w, r.left - box.left + pad, r.top - box.top + pad + (r.height + asc) / 2 - 1);
        }
        i += w.length;
      }
    }
  }
  const data = oc.getImageData(0, 0, W, H).data;
  // 아주 큰 글자(서브페이지 영문 이름)는 점 간격을 넓혀 점 수를 줄인다
  const step = W * H > 260000 ? 3 : 2;
  const pts: number[] = [];
  for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 128) pts.push(x, y);
  const n = pts.length / 2;
  if (!n) return none;

  // 2) 흩어진 출발점 · 점마다 다른 늦음
  const sx = new Float32Array(n);
  const sy = new Float32Array(n);
  const dl = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    // 글자 둘레에 구름처럼(가까울수록 많고 멀수록 드묾) — 고르게 뿌리면 캔버스 모양(사각형)이 드러났다
    const g = () => Math.random() + Math.random() + Math.random() - 1.5;
    sx[i] = pts[i * 2] + g() * Math.max(140, box.width * 0.22);
    sy[i] = pts[i * 2 + 1] + g() * 70 - 18;
    dl[i] = Math.random() * 0.35 + (pts[i * 2] / W) * 0.25;
  }

  // 3) 제목 위에 캔버스를 겹쳐 모으는 장면을 그린다
  const cv = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * dpr;
  cv.height = H * dpr;
  Object.assign(cv.style, { position: "absolute", left: `${-pad}px`, top: `${-pad}px`, width: `${W}px`, height: `${H}px`, pointerEvents: "none", zIndex: "2" });
  const ctx = cv.getContext("2d")!;
  ctx.scale(dpr, dpr);
  // 점 색 — 제목 글자색은 숨김(투명) → 보임으로 서서히 바뀌는 중이라 읽으면 투명이 나온다. 사이트 잉크색을 쓴다
  // 어두운 사진 판(서브 끝 띠 .sg-band) 위 제목은 흰 점 — 검은 점이면 안 보여서 마지막에 글자만 늦게 나타나 보였다
  const color = el.closest(".sg-band, [data-tone=dark]") ? "#f2f2f0" : getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#151515";
  if (cs.position === "static") el.style.position = "relative";
  el.appendChild(cv);
  el.classList.add("dust-on");

  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  // 서브페이지는 빠르게(1.1초) — 함께 떠오르는 요소(LReveal)와 박자를 맞춘다. 홈은 1.8초
  const dur = el.closest(".sub") ? 1100 : DUR;
  const t0 = performance.now();
  let revealed = false;
  // 점 진하기는 4단계로만 바꾼다 — 점마다 globalAlpha 를 바꾸면 그리기가 무거워져 끝에서 끊겼다
  const bins: number[][] = [[], [], [], []];
  let alive = true;
  const tick = (now: number) => {
    if (!alive) return;
    const t = (now - t0) / dur;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = color;
    let moving = false;
    for (const b of bins) b.length = 0;
    for (let i = 0; i < n; i++) {
      const k = ease(Math.min(1, Math.max(0, (t - dl[i]) / 0.55)));
      if (k < 1) moving = true;
      const x = sx[i] + (pts[i * 2] - sx[i]) * k;
      const y = sy[i] + (pts[i * 2 + 1] - sy[i]) * k;
      bins[Math.min(3, Math.floor(k * 4))].push(x, y, 1.4 + (1 - k) * 0.8);
    }
    bins.forEach((b, j) => {
      ctx.globalAlpha = [0.1, 0.38, 0.7, 1][j]; // 멀리 있는(덜 모인) 점은 흐리게 시작
      for (let i = 0; i < b.length; i += 3) ctx.fillRect(b[i], b[i + 1], b[i + 2], b[i + 2]);
    });
    ctx.globalAlpha = 1;
    // 대부분 모였을 때부터 진짜 글자를 천천히 겹쳐 띄우고 점은 같이 사라진다(한 번에 바뀌지 않게)
    if (!revealed && t > 0.72) {
      revealed = true;
      el.classList.remove("dust-on");
      cv.style.transition = "opacity .7s ease";
      cv.style.opacity = "0";
      setTimeout(() => cv.remove(), 750);
    }
    if (moving && t < 1.2) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return () => {
    alive = false;
    cv.remove();
    el.classList.remove("dust-on");
  };
}

export default function LDust() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(SEL));
    const state = new Map<HTMLElement, string>();
    const stops = new Map<HTMLElement, () => void>();
    els.forEach((el) => el.classList.add("dust-wait"));
    const onEnter: IntersectionObserverCallback = (es) =>
        es.forEach((e) => {
          const el = e.target as HTMLElement;
          // 화면 밖으로 나가면 다시 숨겨 두고 → 들어올 때마다 다시 모인다(풀페이지에선 면을 옮길 때마다)
          if (!e.isIntersecting) {
            stops.get(el)?.();
            stops.delete(el);
            state.set(el, "");
            el.classList.add("dust-wait");
            return;
          }
          if (state.get(el)) return;
          state.set(el, "wait");
          // 로딩 화면이 걷히고, 풀페이지 면이 다 돌아간 뒤에(도는 중엔 글자 자리를 잴 수 없다)
          // 큐브가 38% 쯤 돌았을 때부터 모이기 시작(다 멈춘 뒤 시작하면 한 박자 쉬는 느낌이라)
          const flips = () => el.closest(".fp-s")?.getAnimations() ?? [];
          const early = () =>
            flips().every((an) => {
              const d = Number(an.effect?.getTiming().duration) || 0;
              return !d || Number(an.currentTime ?? 0) >= d * 0.38;
            });
          const go = () => {
            if (state.get(el) !== "wait") return; // 기다리는 사이 화면을 벗어났으면 그만
            if (document.documentElement.classList.contains("pl-lock") || !early()) return void setTimeout(go, 30);
            // 큰 메뉴 사이 옆 큐브(LCube) 중이면 반쯤 돈 뒤에 시작
            if (document.documentElement.classList.contains("cube-x") && !el.dataset.cubeWait) return void ((el.dataset.cubeWait = "1"), setTimeout(go, 420));
            delete el.dataset.cubeWait;
            state.set(el, "run");
            el.classList.remove("dust-wait");
            // 도는 중엔 글자 자리가 기울어 보이므로, 재는 순간에만 면을 제자리(끝)로 돌려 놓고 바로 되돌린다(그사이 화면은 안 그려짐)
            const an = flips();
            const saved = an.map((x) => x.currentTime);
            an.forEach((x) => (x.currentTime = (Number(x.effect?.getTiming().duration) || 0) - 0.01));
            stops.set(el, run(el));
            an.forEach((x, i) => (x.currentTime = saved[i]));
          };
          document.fonts.ready.then(go);
        });
    // 서브페이지는 화면 아래 20% 위로 올라올 때(LReveal 과 같은 기준), 홈(풀페이지 면 · 첫 화면 아래쪽 제목)은 보이기만 하면
    // — 홈 첫 화면 제목은 화면 맨 아래에 있어서 -20% 기준이면 영영 시작되지 않았다(10-29)
    const io = new IntersectionObserver(onEnter, { threshold: 0, rootMargin: "0px 0px -20% 0px" });
    const ioHome = new IntersectionObserver(onEnter, { threshold: 0.2 });
    els.forEach((el) => (el.closest(".sub") ? io : ioHome).observe(el));
    return () => {
      io.disconnect();
      ioHome.disconnect();
      stops.forEach((s) => s());
    };
  }, [path]);
  return null;
}
