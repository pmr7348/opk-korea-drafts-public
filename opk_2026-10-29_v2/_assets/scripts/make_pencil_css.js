// 연필 선 CSS 만들기 — 문 스케치(DoorSketch)와 같은 흔들리는 획을 SVG 데이터로 만들어 CSS 변수로 쓴다.
// 실행: node _assets/scripts/make_pencil_css.js > app/(site)/pencil.css
function pencilLine(x1, y1, x2, y2, seed = 0, amp = 1) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const steps = Math.max(3, Math.ceil(length / 24));
  const nx = -(y2 - y1) / length, ny = (x2 - x1) / length;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const w = (Math.sin(i * 2.7 + seed) * 0.75 + Math.cos(i * 1.4 + seed) * 0.35) * amp;
    return `${i === 0 ? "M" : "L"}${(x1 + (x2 - x1) * t + nx * w).toFixed(1)} ${(y1 + (y2 - y1) * t + ny * w).toFixed(1)}`;
  }).join(" ");
}
const svg = (vb, body) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${vb}' preserveAspectRatio='none'><g fill='none' stroke='%23C' stroke-linecap='round' stroke-linejoin='round' vector-effect='non-scaling-stroke'>${body}</g></svg>`).replace(/%2523C/g, "%23" + "COLOR")}")`;
const p = (d, w, o) => `<path d='${d}' stroke-width='${w}' opacity='${o}' vector-effect='non-scaling-stroke'/>`;
const color = (s, c) => s.replace(/COLOR/g, c);
// 가로선: 길게 한 번 + 옅게 한 번 더
const H = (c, strong) => color(svg("0 0 1000 8", p(pencilLine(0, 4, 1000, 4, 3), strong ? 1.7 : 1.3, strong ? 0.95 : 0.8) + p(pencilLine(4, 5, 996, 3.5, 11), 0.8, 0.25)), c);
const V = (c) => color(svg("0 0 8 1000", p(pencilLine(4, 0, 4, 1000, 5), 1.2, 0.6) + p(pencilLine(3.5, 6, 5, 994, 13), 0.8, 0.25)), c);
// 버튼: 손으로 그린 둥근 테두리 두 겹
const cap = (x, y, w, h, s) => {
  const r = h / 2;
  return `M${x + r} ${y} ` + pencilLine(x + r, y, x + w - r, y, s).replace(/^M[^L]*/, "") +
    ` A${r} ${r} 0 0 1 ${x + w - r} ${y + h} ` + pencilLine(x + w - r, y + h, x + r, y + h, s + 2).replace(/^M[^L]*/, "") + ` A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
};
const PILL = (c) => color(svg("0 0 200 50", p(cap(2, 2, 196, 46, 1), 1.3, 0.9) + p(cap(3.5, 3, 194, 45, 7), 0.8, 0.3)), c);
// 채운 알약: 흔들리는 테두리 그대로 안을 칠하고, 살짝 어긋난 연필 획을 한 번 더
const PILL_FILL = (c) => color(`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 50' preserveAspectRatio='none'><path d='${cap(2.5, 2.5, 195, 45, 1)}' fill='%23C' stroke='%23C' stroke-width='1.4' stroke-linejoin='round' vector-effect='non-scaling-stroke'/><path d='${cap(1.2, 1.6, 197.4, 46.6, 7)}' fill='none' stroke='%23C' stroke-width='.9' opacity='.45' vector-effect='non-scaling-stroke'/></svg>`).replace(/%2523C/g, "%23COLOR")}")`, c);
const ink = "151715", wht = "FFFFFF";
console.log(`/* 자동 생성: _assets/scripts/make_pencil_css.js — 연필 선 (문 스케치 컨셉) */
:root {
  --pencil-h: ${H(ink, false)};
  --pencil-h-strong: ${H(ink, true)};
  --pencil-v: ${V(ink)};
  --pencil-pill: ${PILL(ink)};
  --pencil-pill-white: ${PILL(wht)};
  --pencil-pill-fill: ${PILL_FILL(ink)};
  --pencil-pill-fill-hover: ${PILL_FILL("3A3C3A")};
  --pencil-pill-fill-white: ${PILL_FILL(wht)};
}`);

// ── 알약 버튼을 세 조각으로: 왼쪽 · 오른쪽 둥근 끝(비율 유지) + 가운데(늘어남) — 짧은 버튼에서 끝이 찌그러지지 않게
const raw = (vb, body, aspect) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${vb}' preserveAspectRatio='${aspect}'>${body}</svg>`)}")`;
const arcL = (o) => `M25 ${2 + o} A${23 - o} ${23 - o} 0 0 0 25 ${48 - o}`;
const arcR = (o) => `M0 ${2 + o} A${23 - o} ${23 - o} 0 0 1 0 ${48 - o}`;
const st = (c, w, op) => `fill='none' stroke='#${c}' stroke-width='${w}' opacity='${op}' stroke-linecap='round'`;
const mid = (c, filled) => {
  const top = pencilLine(0, 2.4, 200, 2.4, 1), bot = pencilLine(200, 47.6, 0, 47.6, 3);
  const top2 = pencilLine(0, 1.4, 200, 1.6, 7), bot2 = pencilLine(0, 48.4, 200, 48.2, 9);
  return (filled ? `<path d='${top} L${bot.slice(1)} Z' fill='#${c}'/>` : "") +
    `<path d='${top}' ${st(c, 1.3, 0.9)} vector-effect='non-scaling-stroke'/><path d='${pencilLine(200, 47.6, 0, 47.6, 3)}' ${st(c, 1.3, 0.9)} vector-effect='non-scaling-stroke'/>` +
    `<path d='${top2}' ${st(c, 0.8, 0.3)} vector-effect='non-scaling-stroke'/><path d='${bot2}' ${st(c, 0.8, 0.3)} vector-effect='non-scaling-stroke'/>`;
};
const capPiece = (side, c, filled) => {
  const a = side === "l" ? arcL : arcR;
  const fillPath = side === "l" ? `M25.5 2.4 A22.6 22.6 0 0 0 25.5 47.6 Z` : `M-.5 2.4 A22.6 22.6 0 0 1 -.5 47.6 Z`;
  return (filled ? `<path d='${fillPath}' fill='#${c}'/>` : "") + `<path d='${a(0.4)}' ${st(c, 1.3, 0.9)}/><path d='${a(-0.8)}' ${st(c, 0.8, 0.3)}/>`;
};
const out = [];
for (const [name, c, filled] of [["o", "151715", false], ["ow", "FFFFFF", false], ["f", "151715", true], ["fh", "3A3C3A", true], ["fw", "FFFFFF", true]]) {
  out.push(`  --pp-${name}-l: ${raw("0 0 25 50", capPiece("l", c, filled), "xMaxYMid meet")};`);
  out.push(`  --pp-${name}-r: ${raw("0 0 25 50", capPiece("r", c, filled), "xMinYMid meet")};`);
  out.push(`  --pp-${name}-m: ${raw("0 0 200 50", mid(c, filled), "none")};`);
}
console.log(`:root {\n${out.join("\n")}\n}`);
