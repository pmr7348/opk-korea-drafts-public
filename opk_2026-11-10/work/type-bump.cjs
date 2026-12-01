// 11-13: 작은 글자 단계를 한 칸씩 올림 — 16 → 18, 14 → 16, 12 → 14 (18 이상은 그대로). type-scale.cjs 다음에 돌림.
// font-size · font 줄임 표기 · --t-* 변수만. 바꾸기 전 파일은 work/type-backup2/
const fs = require("fs");
const path = require("path");
const FILES = [
  ...fs.readdirSync("app/(site)").filter((f) => f.endsWith(".css")).map((f) => path.join("app/(site)", f)),
  "app/globals.css",
  "components/r/top-slides.css",
  "components/home.css",
  "components/site/moving-system.css",
];
const UP = { 12: 14, 14: 16, 16: 18 };
fs.mkdirSync("work/type-backup2", { recursive: true });
let total = 0;
for (const f of FILES) {
  let s = fs.readFileSync(f, "utf8");
  let n = 0;
  const up = (v) => (UP[v] ? (n++, UP[v]) : v);
  s = s.replace(/font-size:\s*(12|14|16)px/g, (_, v) => `font-size: ${up(+v)}px`);
  s = s.replace(/(font:\s*(?:\d{3}\s+)?(?:italic\s+)?)(12|14|16)px(\s)/g, (_, a, v, b) => `${a}${up(+v)}px${b}`);
  s = s.replace(/(--t-(?:body|small|label):\s*)(12|14|16)px/g, (_, a, v) => `${a}${up(+v)}px`);
  if (n) {
    fs.copyFileSync(f, path.join("work/type-backup2", f.replace(/[\\/()]/g, "_")));
    fs.writeFileSync(f, s);
  }
  total += n;
  console.log(f, n);
}
console.log("total", total);
