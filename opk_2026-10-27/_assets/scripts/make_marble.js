// 화이트 대리석 큰 타일 텍스처 (이음 없이 반복) — public/models/opk/tex/marble-white.jpg
// 실행: node _assets/scripts/make_marble.js  (프로젝트 루트에서, sharp 사용)
const sharp = require("sharp");
const N = 2048; // 한 장 = 타일 2×2 (600×600mm 4장이 아니라 1200×1200mm 2×2 → 2.4m)
const P = 8; // 노이즈 격자 주기 (반복되게)
const rnd = (i, j, s) => {
  const x = Math.sin(((i % P + P) % P) * 127.1 + ((j % P + P) % P) * 311.7 + s * 74.7) * 43758.5453;
  return x - Math.floor(x);
};
const fade = (t) => t * t * (3 - 2 * t);
const noise = (x, y, per, s) => {
  const i = Math.floor(x), j = Math.floor(y), fx = fade(x - i), fy = fade(y - j);
  const g = (a, b) => rnd(((a % per) + per) % per * 31 + 7, ((b % per) + per) % per * 17 + 3, s);
  const a = g(i, j), b = g(i + 1, j), c = g(i, j + 1), d = g(i + 1, j + 1);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
};
const fbm = (u, v, s) => {
  let f = 0, amp = 0.5, per = 4;
  for (let o = 0; o < 6; o++) {
    f += amp * noise(u * per, v * per, per, s + o);
    amp *= 0.5; per *= 2;
  }
  return f;
};
const buf = Buffer.alloc(N * N * 3);
for (let y = 0; y < N; y++)
  for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N;
    // 타일마다 결 방향 · 위상을 조금 다르게 (한 장에 2×2 타일)
    const tx = Math.floor(u * 2), ty = Math.floor(v * 2), ts = tx * 2 + ty;
    const t1 = fbm(u, v, 1 + ts * 3), t2 = fbm(u + 0.37, v + 0.11, 9 + ts * 3);
    // 굵은 결 + 가는 결 (sin 값이 0 근처일 때 선)
    const vein1 = Math.abs(Math.sin((u * 2 + v * 3) * Math.PI * 2 + t1 * 9 + ts));
    const vein2 = Math.abs(Math.sin((u * 5 - v * 2) * Math.PI * 2 + t2 * 14 + ts * 2));
    const k1 = Math.pow(1 - vein1, 30) * 0.26 + Math.pow(1 - vein1, 6) * 0.05, k2 = Math.pow(1 - vein2, 60) * 0.1;
    const cloud = (fbm(u * 0.5 + 3, v * 0.5, 21) - 0.5) * 0.1;
    let r = 244, g = 243, b = 240; // 밝은 화이트 (아주 살짝 따뜻하게)
    const dark = Math.min(0.75, k1 + k2) - cloud;
    r -= dark * 120; g -= dark * 118; b -= dark * 112;
    // 줄눈 — 아주 가는 연회색
    const gu = (u * 2) % 1, gv = (v * 2) % 1, gw = 1.2 / N * 2;
    if (gu < gw || gu > 1 - gw || gv < gw || gv > 1 - gw) { r = 214; g = 213; b = 210; }
    const p = (y * N + x) * 3;
    buf[p] = Math.max(0, Math.min(255, r));
    buf[p + 1] = Math.max(0, Math.min(255, g));
    buf[p + 2] = Math.max(0, Math.min(255, b));
  }
sharp(buf, { raw: { width: N, height: N, channels: 3 } })
  .jpeg({ quality: 88 })
  .toFile("public/models/opk/tex/marble-white.jpg")
  .then((i) => console.log("ok", i.size));
