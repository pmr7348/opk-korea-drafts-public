/** 늘 같은 배치를 내는 난수 (서버 · 브라우저 결과가 같도록) — mulberry32 */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const ease = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
/** a~b 사이에서 0 → 1 */
export const band = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));

/** 화면에 보일 때만 requestAnimationFrame 을 돌린다. 돌아가는 동안 frame(now) 호출 */
export function loopWhenVisible(el: Element, frame: (now: number) => void) {
  let raf = 0;
  let on = false;
  const tick = (now: number) => {
    // 풀페이지 큐브가 도는 동안은 그리기를 쉰다(LFull, html.fp-moving) — 끊김 방지
    if (!document.documentElement.classList.contains("fp-moving")) frame(now);
    if (on) raf = requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) {
      on = true;
      raf = requestAnimationFrame(tick);
    } else if (!e.isIntersecting) {
      on = false;
      cancelAnimationFrame(raf);
    }
  });
  io.observe(el);
  return () => {
    on = false;
    cancelAnimationFrame(raf);
    io.disconnect();
  };
}

/** 캔버스를 무대 크기 · 화면 배율에 맞춘다 */
export function fitCanvas(c: HTMLCanvasElement) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  // 레이아웃 크기(transform 영향 없음) — 풀페이지 큐브가 도는 중에 재도 찌그러지지 않게
  const r = { width: c.clientWidth, height: c.clientHeight };
  c.width = Math.round(r.width * dpr);
  c.height = Math.round(r.height * dpr);
  const ctx = c.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, W: r.width, H: r.height };
}
