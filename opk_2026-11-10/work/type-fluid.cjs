// 11-13: 큰 모니터(2560 등)에서 작은 글자만 그대로라 상대적으로 너무 작아 보이던 것 —
// 고정 px 글자(14 · 16 · 18 · 22)를 1440 화면까지는 그대로, 그보다 넓으면 화면 폭 따라 커지게(최대 1.3배 ≈ 한 단계 위).
// 14 → 최대 18 · 16 → 21 · 18 → 23 · 22 → 29. 좁은 화면(휴대폰)은 그대로. 바꾸기 전 파일은 work/type-backup3/
const fs = require("fs");
const path = require("path");
const FILES = [
  ...fs.readdirSync("app/(site)").filter((f) => f.endsWith(".css")).map((f) => path.join("app/(site)", f)),
  "app/globals.css",
  "components/r/top-slides.css",
  "components/home.css",
  "components/site/moving-system.css",
];
const fluid = (n) => `clamp(${n}px, ${+(n / 14.4).toFixed(3)}vw, ${Math.round(n * 1.3)}px)`;
fs.mkdirSync("work/type-backup3", { recursive: true });
let total = 0;
for (const f of FILES) {
  let s = fs.readFileSync(f, "utf8");
  let n = 0;
  // @media (max-width: …) 안의 값은 휴대폰용이라 그대로 두기 위해, 그 블록 밖에서만 바꿈
  const out = [];
  let depth = 0, mobile = -1;
  for (const line of s.split(/(?<=\n)/)) {
    let l = line;
    if (mobile < 0 && /@media[^{]*max-width/.test(l)) mobile = depth;
    if (mobile < 0) {
      l = l.replace(/font-size:\s*(14|16|18|22)px/g, (_, v) => (n++, `font-size: ${fluid(+v)}`));
      l = l.replace(/(--t-(?:body|small|label):\s*)(14|16|18)px/g, (_, a, v) => (n++, `${a}${fluid(+v)}`));
    }
    for (const ch of l) {
      if (ch === "{") depth++;
      else if (ch === "}") { depth--; if (mobile >= 0 && depth <= mobile) mobile = -1; }
    }
    out.push(l);
  }
  if (n) {
    fs.copyFileSync(f, path.join("work/type-backup3", f.replace(/[\\/()]/g, "_")));
    fs.writeFileSync(f, out.join(""));
  }
  total += n;
  console.log(f, n);
}
console.log("total", total);
