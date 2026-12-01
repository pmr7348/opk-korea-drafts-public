"use client";

import { useEffect, useRef } from "react";

/**
 * Mars Branding의 선 그림 두 가지를 OPK 부품으로 — 캔버스 하나씩, 화면 밖이면 멈춘다.
 * MFall: 첫 화면 큰 글자 위로 롤러 · 바퀴 선 그림이 떨어져 쌓이고, 바닥에서는 굴러간다. 마우스로 밀면 튕겨 나간다.
 * MRollers: 검정 띠 안에서 선으로 그린 롤러(공 모양)들이 둥둥 뜬 채 돈다. 마우스 가까이 있는 것은 더 빨리 돈다.
 */
const GREEN = "#6eb92b";
const TAU = Math.PI * 2;

type Body = { x: number; y: number; vx: number; vy: number; r: number; a: number; va: number; kind: number };

/** 한 부품 그리기 — 모두 원 안에 들어가는 모양이라 충돌은 원으로 계산 */
function drawPart(c: CanvasRenderingContext2D, b: { x: number; y: number; r: number; a: number; kind: number }) {
  const { r } = b;
  c.save();
  c.translate(b.x, b.y);
  c.rotate(b.a);
  c.beginPath();
  if (b.kind === 0) {
    // 롤러: 바깥 원 · 축 원 · 바퀴살 둘
    c.arc(0, 0, r, 0, TAU);
    c.moveTo(r * 0.42, 0);
    c.arc(0, 0, r * 0.42, 0, TAU);
    c.moveTo(r * 0.09, 0);
    c.arc(0, 0, r * 0.09, 0, TAU);
    c.moveTo(-r * 0.42, 0);
    c.lineTo(-r, 0);
    c.moveTo(r * 0.42, 0);
    c.lineTo(r, 0);
  } else if (b.kind === 1) {
    // 공: 원 + 비스듬한 타원 둘
    c.arc(0, 0, r, 0, TAU);
    c.moveTo(r * 0.45, 0);
    c.ellipse(0, 0, r * 0.45, r, 0, 0, TAU);
    c.moveTo(r * 0.82, 0);
    c.ellipse(0, 0, r * 0.82, r, 0, 0, TAU);
  } else if (b.kind === 2) {
    // 꽃: 작은 원 넷
    for (const [dx, dy] of [[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]]) {
      c.moveTo(dx * r + r * 0.5, dy * r);
      c.arc(dx * r, dy * r, r * 0.5, 0, TAU);
    }
  } else if (b.kind === 3) {
    // 레일 단면: 원 안에 납작한 타원 셋
    c.arc(0, 0, r, 0, TAU);
    for (const y of [-0.52, 0, 0.52]) {
      const rx = Math.sqrt(1 - y * y) * r * 0.96;
      c.moveTo(rx, y * r);
      c.ellipse(0, y * r, rx, r * 0.2, 0, 0, TAU);
    }
  } else {
    // 과녁: 겹친 원 셋
    for (const k of [1, 0.66, 0.3]) {
      c.moveTo(r * k, 0);
      c.arc(0, 0, r * k, 0, TAU);
    }
  }
  c.stroke();
  c.restore();
}

function useCanvas(draw: (c: CanvasRenderingContext2D, w: number, h: number, dt: number, mouse: Mouse) => void, setup: (w: number, h: number) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  const setupRef = useRef(setup);
  drawRef.current = draw;
  setupRef.current = setup;
  useEffect(() => {
    const cv = ref.current!;
    const c = cv.getContext("2d")!;
    const host = cv.parentElement!;
    let w = 0, h = 0, raf = 0, last = 0, on = false;
    const mouse: Mouse = { x: -9999, y: -9999, vx: 0, vy: 0, t: 0 };
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = host.getBoundingClientRect();
      if (Math.abs(r.width - w) < 1 && Math.abs(r.height - h) < 1) return;
      w = r.width;
      h = r.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      setupRef.current(w, h);
    };
    const loop = (t: number) => {
      const dt = Math.min(1 / 30, last ? (t - last) / 1000 : 1 / 60);
      last = t;
      c.clearRect(0, 0, w, h);
      c.strokeStyle = GREEN;
      c.lineWidth = 1.3;
      drawRef.current(c, w, h, dt, mouse);
      raf = on ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !raf) {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    });
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top, now = performance.now();
      const dt = Math.max(8, now - mouse.t) / 1000;
      mouse.vx = (x - mouse.x) / dt;
      mouse.vy = (y - mouse.y) / dt;
      if (mouse.t === 0 || now - mouse.t > 200) mouse.vx = mouse.vy = 0;
      mouse.x = x;
      mouse.y = y;
      mouse.t = now;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
      mouse.t = 0;
    };
    const ro = new ResizeObserver(size);
    size();
    ro.observe(host);
    io.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      on = false;
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return ref;
}
type Mouse = { x: number; y: number; vx: number; vy: number; t: number };

/* ───────── 떨어져 쌓이는 부품 ───────── */
export function MFall({ count = 20 }: { count?: number }) {
  const bodies = useRef<Body[]>([]);
  const ref = useCanvas(
    (c, w, h, dt, m) => {
      const B = bodies.current;
      const waiting = document.documentElement.classList.contains("pl-lock");
      if (!waiting) {
        const g = 2200, sub = 3, s = dt / sub;
        for (let k = 0; k < sub; k++) {
          for (const b of B) {
            b.vy += g * s;
            b.x += b.vx * s;
            b.y += b.vy * s;
            b.a += b.va * s;
            // 마우스로 밀기
            const dx = b.x - m.x, dy = b.y - m.y, d = Math.hypot(dx, dy), reach = b.r + 40;
            if (d < reach && d > 0.01) {
              const sp = Math.min(2600, Math.hypot(m.vx, m.vy));
              const f = (1 - d / reach) * (500 + sp * 0.9);
              b.vx += (dx / d) * f * s * 10;
              b.vy += (dy / d) * f * s * 10;
            }
            // 벽 · 바닥 (위는 열려 있어 튀어 올라가도 다시 떨어진다)
            if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.4; }
            if (b.x > w - b.r) { b.x = w - b.r; b.vx = -Math.abs(b.vx) * 0.4; }
            if (b.y > h - b.r) {
              b.y = h - b.r;
              b.vy = -Math.abs(b.vy) * 0.25;
              b.vx *= 0.985;
              b.va = b.vx / b.r; // 바닥에서는 구른다
            }
          }
          for (let i = 0; i < B.length; i++)
            for (let j = i + 1; j < B.length; j++) {
              const a = B[i], b = B[j];
              const dx = b.x - a.x, dy = b.y - a.y, min = a.r + b.r, d2 = dx * dx + dy * dy;
              if (d2 >= min * min || d2 === 0) continue;
              const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, over = min - d;
              const ma = a.r * a.r, mb = b.r * b.r, sum = ma + mb;
              a.x -= nx * over * (mb / sum);
              a.y -= ny * over * (mb / sum);
              b.x += nx * over * (ma / sum);
              b.y += ny * over * (ma / sum);
              const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
              if (rv < 0) {
                const imp = (-(1 + 0.2) * rv) / (1 / ma + 1 / mb);
                a.vx -= (imp / ma) * nx;
                a.vy -= (imp / ma) * ny;
                b.vx += (imp / mb) * nx;
                b.vy += (imp / mb) * ny;
                // 맞닿은 면을 따라 서로 굴림
                const tv = (b.vx - a.vx) * -ny + (b.vy - a.vy) * nx;
                a.va += (tv / a.r) * 0.02;
                b.va -= (tv / b.r) * 0.02;
              }
            }
          for (const b of B) b.va *= 0.995;
        }
      }
      for (const b of B) drawPart(c, b);
    },
    (w, h) => {
      const narrow = w < 700;
      const unit = narrow ? w / 7.5 : Math.min(w, 1600) / 17;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const n = narrow ? Math.round(count * 0.5) : count;
      // 처음 한 번만 만들고, 크기가 바뀌면 화면 안으로만 다시 넣는다
      if (bodies.current.length) {
        for (const b of bodies.current) b.x = Math.min(Math.max(b.x, b.r), w - b.r);
        return;
      }
      const B: Body[] = Array.from({ length: n }, (_, i) => {
        const r = unit * (0.6 + ((i * 37) % 10) / 11);
        return { x: r + ((i * 0.618) % 1) * (w - 2 * r), y: -r - i * unit * 0.9, vx: (((i * 53) % 7) - 3) * 30, vy: 0, r, a: i, va: 0, kind: i % 5 };
      });
      bodies.current = B;
      if (reduce) B.forEach((b, i) => { b.y = h - b.r - (i % 2) * b.r * 1.2; b.vy = 0; });
    },
  );
  return <canvas ref={ref} className="m-fall" aria-hidden="true" />;
}

/* ───────── 푸터 검정 「상담 신청」 — 굵은 흰 화살표가 떨어져 글자 위 · 바닥에 쌓인다 (Mars 「Travailler avec nous」) ─────────
 * 구간이 보이면 한 무더기, 마우스를 움직이면 마우스 자리에서 하나씩 더 (최대 MAX개, 넘으면 오래된 것부터 뺀다). 큰 글자(가운데 링크)는 상자 장애물 */
type Arrow = Body & { born: number };
export function MArrows({ max = 36 }: { max?: number }) {
  const B = useRef<Arrow[]>([]);
  const box = useRef<{ x0: number; y0: number; x1: number; y1: number } | null>(null);
  const t = useRef({ now: 0, lastSpawn: 0, seeded: false, unit: 40 });
  const spawn = (x: number, y: number) => {
    const u = t.current.unit;
    const r = u * (0.75 + Math.random() * 0.5);
    B.current.push({ x, y, vx: (Math.random() - 0.5) * 300, vy: 0, r, a: Math.floor(Math.random() * 8) * (Math.PI / 4), va: (Math.random() - 0.5) * 6, kind: 0, born: t.current.now });
    if (B.current.length > max) B.current.shift();
  };
  const ref = useCanvas(
    (c, w, h, dt, m) => {
      const T = t.current;
      T.now += dt;
      if (!T.seeded) {
        T.seeded = true;
        for (let i = 0; i < 14; i++) spawn(((i * 0.618) % 1) * w, -T.unit * (1 + i * 1.2));
      }
      if (m.x > -9000 && Math.hypot(m.vx, m.vy) > 200 && T.now - T.lastSpawn > 0.12) {
        T.lastSpawn = T.now;
        spawn(m.x, m.y - T.unit);
      }
      const g = 2400, sub = 3, s = dt / sub, ob = box.current;
      for (let k = 0; k < sub; k++) {
        for (const b of B.current) {
          b.vy += g * s;
          b.x += b.vx * s;
          b.y += b.vy * s;
          b.a += b.va * s;
          if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.4; }
          if (b.x > w - b.r) { b.x = w - b.r; b.vx = -Math.abs(b.vx) * 0.4; }
          if (b.y > h - b.r * 0.6) { b.y = h - b.r * 0.6; b.vy = -Math.abs(b.vy) * 0.2; b.vx *= 0.96; b.va *= 0.9; }
          // 글자 상자: 원과 상자의 가장 가까운 점으로 밀어낸다
          if (ob) {
            const cx = Math.max(ob.x0, Math.min(b.x, ob.x1)), cy = Math.max(ob.y0, Math.min(b.y, ob.y1));
            const dx = b.x - cx, dy = b.y - cy, d = Math.hypot(dx, dy);
            if (d < b.r * 0.7 && d > 0.01) {
              const nx = dx / d, ny = dy / d, over = b.r * 0.7 - d;
              b.x += nx * over;
              b.y += ny * over;
              const vn = b.vx * nx + b.vy * ny;
              if (vn < 0) { b.vx -= 1.25 * vn * nx; b.vy -= 1.25 * vn * ny; }
              b.vx *= 0.97;
              b.va += b.vx * 0.0006;
            }
          }
        }
        const L = B.current;
        for (let i = 0; i < L.length; i++)
          for (let j = i + 1; j < L.length; j++) {
            const a = L[i], b = L[j];
            const dx = b.x - a.x, dy = b.y - a.y, min = (a.r + b.r) * 0.62, d2 = dx * dx + dy * dy;
            if (d2 >= min * min || d2 === 0) continue;
            const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, over = (min - d) / 2;
            a.x -= nx * over; a.y -= ny * over; b.x += nx * over; b.y += ny * over;
            const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (rv < 0) {
              const imp = -0.6 * rv;
              a.vx -= imp * nx; a.vy -= imp * ny; b.vx += imp * nx; b.vy += imp * ny;
              a.va -= imp * 0.004; b.va += imp * 0.004;
            }
          }
      }
      // 굵은 흰 화살표 (↗ 모양을 a만큼 돌려서)
      c.save();
      c.strokeStyle = "#fff";
      c.lineCap = "butt";
      c.lineJoin = "miter";
      for (const b of B.current) {
        const r = b.r * 0.62;
        c.save();
        c.translate(b.x, b.y);
        c.rotate(b.a);
        c.lineWidth = b.r * 0.22;
        c.beginPath();
        c.moveTo(-r, r);
        c.lineTo(r, -r);
        c.moveTo(-r * 0.15, -r);
        c.lineTo(r, -r);
        c.lineTo(r, r * 0.15);
        c.stroke();
        c.restore();
      }
      c.restore();
    },
    (w) => {
      t.current.unit = Math.max(30, Math.min(84, w / 18));
    },
  );
  // 글자 상자 위치는 캔버스 부모 기준으로 그때그때 잰다
  useEffect(() => {
    const cv = ref.current;
    const host = cv?.parentElement;
    const a = host?.querySelector("a");
    if (!host || !a) return;
    const measure = () => {
      const hr = host.getBoundingClientRect(), r = a.getBoundingClientRect();
      box.current = { x0: r.left - hr.left, y0: r.top - hr.top + r.height * 0.12, x1: r.right - hr.left, y1: r.bottom - hr.top };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    return () => ro.disconnect();
  }, [ref]);
  return <canvas ref={ref} className="m-arrows" aria-hidden="true" />;
}

/* ───────── 검정 띠 — 레일 위를 굴러가는 문 바퀴(롤러) ───────── */
/** 바퀴 하나: 바깥 타이어 · 림 · 베어링 구슬 · 바퀴살 · 축. a = 굴러간 각도 */
function drawWheel(c: CanvasRenderingContext2D, x: number, y: number, r: number, a: number, spokes: number) {
  c.save();
  c.translate(x, y);
  c.beginPath();
  c.arc(0, 0, r, 0, TAU); // 타이어
  c.moveTo(r * 0.82, 0);
  c.arc(0, 0, r * 0.82, 0, TAU); // 림
  c.moveTo(r * 0.26, 0);
  c.arc(0, 0, r * 0.26, 0, TAU); // 허브
  c.moveTo(r * 0.08, 0);
  c.arc(0, 0, r * 0.08, 0, TAU); // 축
  c.stroke();
  c.rotate(a);
  c.beginPath();
  for (let k = 0; k < spokes; k++) {
    const t = (k / spokes) * TAU;
    c.moveTo(Math.cos(t) * r * 0.26, Math.sin(t) * r * 0.26);
    c.lineTo(Math.cos(t) * r * 0.82, Math.sin(t) * r * 0.82);
  }
  // 베어링 구슬 — 허브와 림 사이가 아니라 타이어 · 림 사이 홈에
  for (let k = 0; k < 10; k++) {
    const t = (k / 10) * TAU + Math.PI / 10;
    const bx = Math.cos(t) * r * 0.91, by = Math.sin(t) * r * 0.91;
    c.moveTo(bx + r * 0.05, by);
    c.arc(bx, by, r * 0.05, 0, TAU);
  }
  c.stroke();
  c.restore();
}

export function MRollers() {
  const st = useRef({ r: 40, gap: 120, rail: 0, x: 0, speed: 60, spokes: [] as number[] });
  const ref = useCanvas(
    (c, w, h, dt, m) => {
      const s = st.current;
      // 마우스가 띠 안에 있으면 빨리 굴러간다
      const target = m.x > -9000 ? 260 : 60;
      s.speed += (target - s.speed) * Math.min(1, dt * 3);
      s.x = (s.x + s.speed * dt) % s.gap;
      const y = s.rail - s.r;
      const a = (s.x + s.gap * 1000) / s.r; // 굴러간 거리 / 반지름 = 돈 각도
      const n = Math.ceil(w / s.gap) + 2;
      for (let i = -1; i < n - 1; i++) drawWheel(c, i * s.gap + s.x, y, s.r, a, s.spokes[(i + 64) % s.spokes.length]);
      // 레일
      c.beginPath();
      c.moveTo(0, s.rail + 0.5);
      c.lineTo(w, s.rail + 0.5);
      c.moveTo(0, s.rail + s.r * 0.16);
      c.lineTo(w, s.rail + s.r * 0.16);
      c.stroke();
    },
    (w, h) => {
      const r = Math.min(h * 0.32, Math.max(34, w / 22));
      st.current.r = r;
      st.current.gap = r * 2.7;
      st.current.rail = h * 0.5 + r;
      st.current.spokes = Array.from({ length: 64 }, (_, i) => [5, 6, 8][i % 3]);
    },
  );
  return <canvas ref={ref} className="m-rollers" aria-hidden="true" />;
}
