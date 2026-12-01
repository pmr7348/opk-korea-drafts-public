// 11-13: 글자 크기 단계 맞추기 — CSS 파일 안 font-size 를 9단계(12 · 14 · 16 · 18 · 22 · 28 · 36 · 48 · 64)로.
// 1440×900 화면 기준으로 값을 계산해 가장 가까운 단계로 바꾼다.
//  - 고정 px · rem: 단계 값으로
//  - clamp(최소, n vw|vh, 최대): 18 이하면 고정 px 로(작은 글자는 화면 따라 바뀔 필요 없음), 그 위는 1440 에서 단계 값이 되게 vw 만 바꿈
//  - 64px 넘는 큰 표지 글자 · em · calc · 단독 vw 는 그대로, 11px 미만(SVG 배지 글자 등)도 그대로
// node work/type-scale.cjs [--dry]
const fs = require("fs");
const path = require("path");
const DRY = process.argv.includes("--dry");
const FILES = [
  ...fs.readdirSync("app/(site)").filter((f) => f.endsWith(".css")).map((f) => path.join("app/(site)", f)),
  "app/globals.css",
  "components/r/top-slides.css",
  "components/home.css",
  "components/site/moving-system.css",
];
const VW = 14.4, VH = 9;
const step = (v) => (v < 13 ? 12 : v < 15 ? 14 : v < 17 ? 16 : v < 20 ? 18 : v < 25 ? 22 : v < 32 ? 28 : v < 42 ? 36 : v < 56 ? 48 : 64);
const px = (t) => {
  t = t.trim();
  let m;
  if ((m = t.match(/^([\d.]+)px$/))) return +m[1];
  if ((m = t.match(/^([\d.]+)rem$/))) return +m[1] * 16;
  return null;
};
const unit = (t) => {
  t = t.trim();
  let m;
  if ((m = t.match(/^([\d.]+)vw$/))) return { v: +m[1] * VW, u: "vw", n: +m[1] };
  if ((m = t.match(/^([\d.]+)vh$/))) return { v: +m[1] * VH, u: "vh", n: +m[1] };
  if ((m = t.match(/^([\d.]+)svh$/))) return { v: +m[1] * VH, u: "svh", n: +m[1] };
  const p = px(t);
  return p == null ? null : { v: p, u: "px", n: p };
};
const fix = (val) => {
  const imp = /!important/.test(val) ? " !important" : "";
  const core = val.replace(/!important/, "").trim();
  const p = px(core);
  if (p != null) {
    if (p < 11 || p > 64.5) return null;
    const s = step(p);
    return s === p ? null : `${s}px${imp}`;
  }
  const m = core.match(/^clamp\(\s*([^,]+),\s*([^,]+),\s*([^)]+)\)$/);
  if (!m) return null;
  const lo = px(m[1]), mid = unit(m[2]), hi = px(m[3]);
  if (lo == null || hi == null || !mid) return null;
  const v = Math.min(hi, Math.max(lo, mid.v));
  if (v > 64.5 || v < 11) return null;
  const s = step(v);
  if (s <= 18) return `${s}px${imp}`;
  if (mid.u === "px") return null;
  const per = mid.u === "vw" ? VW : VH;
  const n = +(s / per).toFixed(3);
  const nlo = Math.min(lo, s), nhi = Math.max(hi, s);
  const out = `clamp(${nlo}px, ${n}${mid.u}, ${nhi}px)${imp}`;
  return Math.abs(v - s) < 0.05 && nlo === lo && nhi === hi ? null : out;
};
let total = 0;
for (const f of FILES) {
  let s = fs.readFileSync(f, "utf8");
  let n = 0;
  s = s.replace(/font-size:\s*([^;}]+?)(\s*[;}])/g, (all, val, end) => {
    const r = fix(val);
    if (!r) return all;
    n++;
    return `font-size: ${r}${end}`;
  });
  // font: 600 14px var(--font) 같은 줄임 표기
  s = s.replace(/(font:\s*(?:\d{3}\s+)?(?:italic\s+)?)([\d.]+)px(\s)/g, (all, a, v, b) => {
    const p = +v;
    if (p < 11 || p > 64.5) return all;
    const st = step(p);
    if (st === p) return all;
    n++;
    return `${a}${st}px${b}`;
  });
  total += n;
  console.log(f, n);
  if (!DRY && n) {
    fs.copyFileSync(f, path.join("work", "type-backup", f.replace(/[\\/()]/g, "_")));
    fs.writeFileSync(f, s);
  }
}
console.log("total", total, DRY ? "(dry)" : "");
