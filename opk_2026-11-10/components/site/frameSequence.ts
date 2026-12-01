/**
 * Blender로 렌더한 프레임(webp)을 스크롤 위치에 맞춰 캔버스에 그린다 (Apple 제품 페이지 방식).
 * 처음엔 듬성듬성(10장 간격) 받고 점점 촘촘하게 채워서, 다 받기 전에도 가장 가까운 프레임으로 바로 보여 준다.
 * 화면 비율이 달라도 가운데를 기준으로 꽉 채운다(cover).
 * 스크롤이 멈추면 가까운 4K 정지 이미지(stills) 자리로 살짝 자리를 잡고 4K로 바꿔 보여 준다 — 움직일 땐 가볍게, 멈추면 선명하게.
 */
export type Still = { frame: number; url: string };

export function createFrameSequence(canvas: HTMLCanvasElement, count: number, url: (i: number) => string, stills: Still[] = []) {
  const ctx = canvas.getContext("2d")!;
  const frames: (HTMLImageElement | null)[] = new Array(count).fill(null);
  const ready = new Array(count).fill(false);
  let dead = false;

  // 받는 순서: 0, 10, 20 … → 5, 15 … → 나머지 짝수 → 홀수. 동시에 6장씩. 다 받으면 4K 정지 이미지
  const order: number[] = [];
  const seen = new Set<number>();
  for (const stepN of [10, 5, 2, 1]) {
    for (let i = 0; i < count; i += stepN) if (!seen.has(i)) (seen.add(i), order.push(i));
  }
  if (!seen.has(count - 1)) order.splice(1, 0, count - 1);
  const stillImg = new Map<number, HTMLImageElement>();
  const stillReady = new Set<number>();
  let next = 0;
  let stillNext = 0;
  const pumpStill = () => {
    if (dead || stillNext >= stills.length) return;
    const s = stills[stillNext++];
    const im = new Image();
    im.decoding = "async";
    im.onload = () => (stillReady.add(s.frame), pumpStill());
    im.onerror = () => pumpStill();
    im.src = s.url;
    stillImg.set(s.frame, im);
  };
  let inflight = 0;
  const pump = () => {
    if (dead) return;
    if (next >= order.length) {
      if (inflight === 0) pumpStill();
      return;
    }
    const i = order[next++];
    const im = new Image();
    im.decoding = "async";
    inflight++;
    const done = (ok: boolean) => {
      inflight--;
      if (ok) ready[i] = true;
      pump();
    };
    im.onload = () => done(true);
    im.onerror = () => done(false);
    im.src = url(i);
    frames[i] = im;
  };
  for (let n = 0; n < 6; n++) pump();

  const nearest = (i: number) => {
    for (let d = 0; d < count; d++) {
      if (i - d >= 0 && ready[i - d]) return i - d;
      if (i + d < count && ready[i + d]) return i + d;
    }
    return -1;
  };

  const cover = (im: HTMLImageElement, W: number, H: number, px: number, py: number) => {
    const zoom = 1.02; // 마우스로 밀어 볼 여유 (크면 흐려진다)
    const sc = Math.max(W / im.naturalWidth, H / im.naturalHeight) * zoom;
    const w = im.naturalWidth * sc, h = im.naturalHeight * sc;
    ctx.drawImage(im, (W - w) / 2 - px * (w - W) * 0.5, (H - h) / 2 - py * (h - H) * 0.5, w, h);
  };

  let lastWant = -1;
  let lastChange = 0;
  let showIdx = -1; // 실제로 보여 주는 프레임(소수) — 멈추면 정지 이미지 자리로 천천히 다가간다
  let stillA = 0;
  let fadeStill: Still | undefined; // 사라지는 동안에도 그리던 정지 이미지
  let lastT = 0;
  let drawnKey = "";

  /** t: 0→1 진행률, px/py: 살짝 밀어 보이는 정도(-1~1, 마우스 따라 시선이 움직이는 느낌) */
  const draw = (t: number, px = 0, py = 0) => {
    const now = performance.now();
    const dt = Math.min(0.1, (now - (lastT || now)) / 1000);
    lastT = now;
    const want = Math.round(Math.min(1, Math.max(0, t)) * (count - 1));
    if (want !== lastWant) (lastWant = want), (lastChange = now);
    const idle = now - lastChange > 300;
    // 멈췄고 8프레임 안에 정지 이미지가 있으면 그 자리로
    let target = want;
    let still: Still | undefined;
    if (idle) {
      still = stills.reduce<Still | undefined>((b, s) => (Math.abs(s.frame - want) <= 8 && (!b || Math.abs(s.frame - want) < Math.abs(b.frame - want)) ? s : b), undefined);
      if (still) target = still.frame;
    }
    if (showIdx < 0 || !idle) showIdx = target;
    else showIdx += (target - showIdx) * (1 - Math.exp(-dt * 6));
    const k = nearest(Math.round(showIdx));
    if (k < 0) return false;
    const settled = !!still && Math.abs(showIdx - still.frame) < 0.5 && stillReady.has(still.frame);
    stillA = settled ? Math.min(1, stillA + dt * 2.5) : Math.max(0, stillA - dt * 8);
    if (settled) fadeStill = still;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.round(canvas.clientWidth * dpr), H = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
      drawnKey = "";
    }
    const key = `${k},${px.toFixed(3)},${py.toFixed(3)},${stillA.toFixed(3)}`;
    if (key === drawnKey) return true;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.globalAlpha = 1;
    cover(frames[k]!, W, H, px, py);
    const sIm = fadeStill ? stillImg.get(fadeStill.frame) : undefined;
    if (stillA > 0 && sIm) {
      ctx.globalAlpha = stillA;
      cover(sIm, W, H, px, py);
      ctx.globalAlpha = 1;
    }
    drawnKey = key;
    return true;
  };

  return {
    draw,
    dispose: () => {
      dead = true;
      frames.forEach((im) => im && (im.src = ""));
      stillImg.forEach((im) => (im.src = ""));
    },
  };
}
