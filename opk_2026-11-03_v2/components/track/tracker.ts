/**
 * 추적 카메라 엔진 — 작은 격자(예: 96×54)로 줄인 화면에서 「움직이는 곳」(영상: 앞 프레임과 차이) 또는
 * 「밝은 덩어리」(사진: 밝기 상위)를 찾아 이어진 칸끼리 묶고(spot), 앞 프레임의 spot 과 가까운 것끼리 같은 ID 로 이어 준다.
 * 좌표는 모두 0~1 (격자 → 화면 비율).
 */
export type Spot = { id: number; x: number; y: number; w: number; h: number; cx: number; cy: number; a: number; life: number; age: number };
export type Mode = "motion" | "bright";

export class Tracker {
  gw: number;
  gh: number;
  private prev: Float32Array | null = null;
  private heat: Float32Array;
  private lum: Float32Array;
  private mask: Uint8Array;
  private seen: Uint8Array;
  private stack: Int32Array;
  spots: Spot[] = [];
  private nextId = 1;

  constructor(gw = 96, gh = 54) {
    this.gw = gw;
    this.gh = gh;
    const n = gw * gh;
    this.heat = new Float32Array(n);
    this.lum = new Float32Array(n);
    this.mask = new Uint8Array(n);
    this.seen = new Uint8Array(n);
    this.stack = new Int32Array(n);
  }

  /** data = gw×gh RGBA. t = 초(밝기 문턱을 천천히 흔들어 사진에서도 살아 있게) */
  step(data: Uint8ClampedArray, mode: Mode, t: number, maxN = 5, minA = 14): Spot[] {
    const { gw, gh, lum, heat, mask } = this;
    const n = gw * gh;
    for (let i = 0; i < n; i++) {
      const k = i * 4;
      lum[i] = (data[k] * 0.299 + data[k + 1] * 0.587 + data[k + 2] * 0.114) / 255;
    }
    let on = 0;
    if (mode === "motion" && this.prev) {
      const p = this.prev;
      for (let i = 0; i < n; i++) {
        const d = Math.abs(lum[i] - p[i]);
        heat[i] = Math.max(heat[i] * 0.86, d);
      }
      for (let i = 0; i < n; i++) {
        const m = heat[i] > 0.07 ? 1 : 0;
        mask[i] = m;
        on += m;
      }
    }
    // 움직임이 거의 없으면(첫 프레임 · 멈춘 장면 · 사진) 밝은 덩어리로
    if (mode === "bright" || on < n * 0.004) {
      const hist = new Uint32Array(64);
      for (let i = 0; i < n; i++) hist[Math.min(63, (lum[i] * 64) | 0)]++;
      const q = 0.9 + 0.015 * Math.sin(t * 0.35);
      let acc = 0;
      let th = 1;
      for (let b = 0; b < 64; b++) {
        acc += hist[b];
        if (acc >= n * q) {
          th = b / 64;
          break;
        }
      }
      for (let i = 0; i < n; i++) mask[i] = lum[i] > th ? 1 : 0;
    }
    if (!this.prev) this.prev = new Float32Array(n);
    this.prev.set(lum);

    // 한 칸 부풀리기 — 가까운 조각을 하나로
    const dil = this.seen;
    dil.fill(0);
    for (let y = 0; y < gh; y++)
      for (let x = 0; x < gw; x++) {
        const i = y * gw + x;
        if (!mask[i]) continue;
        dil[i] = 1;
        if (x > 0) dil[i - 1] = 1;
        if (x < gw - 1) dil[i + 1] = 1;
        if (y > 0) dil[i - gw] = 1;
        if (y < gh - 1) dil[i + gw] = 1;
      }
    mask.set(dil);
    const seen = this.seen;
    seen.fill(0);

    // 이어진 칸 묶기
    const found: { x0: number; y0: number; x1: number; y1: number; a: number; sx: number; sy: number }[] = [];
    const st = this.stack;
    for (let s = 0; s < n; s++) {
      if (!mask[s] || seen[s]) continue;
      let sp = 0;
      st[sp++] = s;
      seen[s] = 1;
      let x0 = gw, y0 = gh, x1 = 0, y1 = 0, a = 0, sx = 0, sy = 0;
      while (sp) {
        const i = st[--sp];
        const x = i % gw;
        const y = (i / gw) | 0;
        a++;
        sx += x;
        sy += y;
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
        if (x > 0 && mask[i - 1] && !seen[i - 1]) (seen[i - 1] = 1), (st[sp++] = i - 1);
        if (x < gw - 1 && mask[i + 1] && !seen[i + 1]) (seen[i + 1] = 1), (st[sp++] = i + 1);
        if (y > 0 && mask[i - gw] && !seen[i - gw]) (seen[i - gw] = 1), (st[sp++] = i - gw);
        if (y < gh - 1 && mask[i + gw] && !seen[i + gw]) (seen[i + gw] = 1), (st[sp++] = i + gw);
      }
      const w = x1 - x0 + 1;
      const h = y1 - y0 + 1;
      if (a < minA || w > gw * 0.7 || h > gh * 0.85) continue;
      found.push({ x0, y0, x1, y1, a, sx, sy });
    }
    found.sort((p, q) => q.a - p.a);
    const det = found.slice(0, maxN).map((f) => ({
      x: f.x0 / gw,
      y: f.y0 / gh,
      w: (f.x1 - f.x0 + 1) / gw,
      h: (f.y1 - f.y0 + 1) / gh,
      cx: f.sx / f.a / gw + 0.5 / gw,
      cy: f.sy / f.a / gh + 0.5 / gh,
      a: f.a / n,
    }));

    // 앞 프레임과 잇기 — 가까운 것끼리 같은 ID, 부드럽게 따라감
    const used = new Set<number>();
    const next: Spot[] = [];
    for (const d of det) {
      let best: Spot | null = null;
      let bd = 0.12;
      for (const b of this.spots) {
        if (used.has(b.id)) continue;
        const dd = Math.hypot(b.cx - d.cx, b.cy - d.cy);
        if (dd < bd) {
          bd = dd;
          best = b;
        }
      }
      if (best) {
        used.add(best.id);
        const k = 0.12;
        next.push({
          id: best.id,
          x: best.x + (d.x - best.x) * k,
          y: best.y + (d.y - best.y) * k,
          w: best.w + (d.w - best.w) * k,
          h: best.h + (d.h - best.h) * k,
          cx: best.cx + (d.cx - best.cx) * k,
          cy: best.cy + (d.cy - best.cy) * k,
          a: d.a,
          life: Math.min(1, best.life + 0.08),
          age: best.age + 1,
        });
      } else next.push({ id: this.nextId++ % 100, ...d, life: 0.05, age: 0 });
    }
    // 놓친 spot 은 몇 프레임 동안 서서히 사라짐
    for (const b of this.spots) if (!used.has(b.id) && b.life > 0.05 && next.length < maxN + 2) next.push({ ...b, life: b.life - 0.06 });
    this.spots = next;
    return next;
  }
}

export type DrawOpts = {
  /** 반전(difference) 칠할 비율 0~1 */
  invert?: number;
  lines?: boolean;
  labels?: boolean;
  /** 가장 큰 spot 을 초록 LOCK 으로 */
  lock?: boolean;
  accent?: string;
  scale?: number;
};

const pad = (v: number) => String(v).padStart(2, "0");

/** spot 을 캔버스에 그림 — 가는 흰 상자 · 모서리 · ID · 좌표 · 가운데 십자, 서로 잇는 선, 일부 칸은 색 반전 */
export function drawSpots(ctx: CanvasRenderingContext2D, spots: Spot[], W: number, H: number, o: DrawOpts = {}) {
  const s = o.scale ?? 1;
  const accent = o.accent ?? "#6eb92b"; // 로고 포인트 초록
  const list = spots.filter((b) => b.life > 0.05);
  if (!list.length) return;
  let lockId = -1;
  if (o.lock) {
    let ba = 0;
    for (const b of list) if (b.a > ba && b.age > 3) (ba = b.a), (lockId = b.id);
  }
  ctx.save();
  // 잇는 선 — x 순서로 이웃끼리
  if (o.lines !== false && list.length > 1) {
    const by = [...list].sort((p, q) => p.cx - q.cx);
    ctx.strokeStyle = "rgba(255,255,255,.22)";
    ctx.setLineDash([2 * s, 4 * s]);
    ctx.lineWidth = 1 * s;
    ctx.beginPath();
    by.forEach((b, i) => {
      const x = b.cx * W;
      const y = b.cy * H;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // 반전 칸
  const inv = o.invert ?? 0.1;
  if (inv > 0) {
    ctx.globalCompositeOperation = "difference";
    for (const b of list) {
      if ((b.id * 7) % 10 >= inv * 10) continue;
      ctx.globalAlpha = Math.min(1, b.life) * 0.85;
      ctx.fillStyle = "#fff";
      ctx.fillRect(b.x * W, b.y * H, b.w * W, b.h * H);
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
  }
  ctx.font = `${10 * s}px "JetBrains Mono", ui-monospace, Menlo, monospace`;
  ctx.textBaseline = "top";
  for (const b of list) {
    const x = Math.round(b.x * W) + 0.5;
    const y = Math.round(b.y * H) + 0.5;
    const w = Math.round(b.w * W);
    const h = Math.round(b.h * H);
    const isLock = b.id === lockId;
    const col = isLock ? accent : "#fff";
    ctx.globalAlpha = Math.min(1, b.life) * (isLock ? 1 : 0.55);
    ctx.strokeStyle = col;
    ctx.lineWidth = 1 * s;
    ctx.strokeRect(x, y, w, h);
    // 모서리 굵게
    const c = Math.min(7 * s, w / 3, h / 3);
    ctx.lineWidth = 1.5 * s;
    ctx.beginPath();
    ctx.moveTo(x, y + c); ctx.lineTo(x, y); ctx.lineTo(x + c, y);
    ctx.moveTo(x + w - c, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + c);
    ctx.moveTo(x + w, y + h - c); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w - c, y + h);
    ctx.moveTo(x + c, y + h); ctx.lineTo(x, y + h); ctx.lineTo(x, y + h - c);
    ctx.stroke();
    // 가운데 십자
    const px = b.cx * W;
    const py = b.cy * H;
    ctx.lineWidth = 1 * s;
    ctx.beginPath();
    ctx.moveTo(px - 4 * s, py); ctx.lineTo(px + 4 * s, py);
    ctx.moveTo(px, py - 4 * s); ctx.lineTo(px, py + 4 * s);
    ctx.stroke();
    if (o.labels !== false && isLock) {
      const tag = isLock ? `LOCK ${pad(b.id)}` : `ID ${pad(b.id)}`;
      const tw = ctx.measureText(tag).width + 8 * s;
      const ly = y - 14 * s < 0 ? y + h + 2 * s : y - 14 * s;
      ctx.fillStyle = col;
      ctx.fillRect(x - 0.5, ly, tw, 13 * s);
      ctx.fillStyle = "#000";
      ctx.fillText(tag, x + 4 * s, ly + 1.5 * s);
      if (w > 46 * s) {
        ctx.fillStyle = col;
        ctx.fillText(`${b.cx.toFixed(3)} ${b.cy.toFixed(3)}`, x + tw + 4 * s, ly + 1.5 * s);
      }
    }
  }
  ctx.restore();
}

/** 원본(가로 sw × 세로 sh)을 W×H 상자에 object-fit: cover 로 그릴 때의 자리 */
export function coverRect(sw: number, sh: number, W: number, H: number, zoom = 1, ox = 0, oy = 0) {
  const k = Math.max(W / sw, H / sh) * zoom;
  const w = sw * k;
  const h = sh * k;
  return { x: (W - w) / 2 + ox * W, y: (H - h) / 2 + oy * H, w, h };
}
