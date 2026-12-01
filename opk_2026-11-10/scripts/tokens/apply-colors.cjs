// 11-19 QA 3차: 다솜 CSS 파일의 색을 기준 색으로 정리 (한 번 실행): node scripts/tokens/apply-colors.cjs [--dry]
// 제외: doors/gk-doors.css(생성 파일 — gkcss.cjs 가 같은 규칙으로 만듦) · master-*.css(OPK 마스터는 예외)
const postcss = require("postcss");
const fs = require("fs"), path = require("path");
const { mapValue, stats } = require("./colormap.cjs");
const DRY = process.argv.includes("--dry");
const ROOT = path.join(__dirname, "../..");
const files = ["app/globals.css", ...fs.readdirSync(path.join(ROOT, "app/(site)")).filter((f) => f.endsWith(".css") && !/^master-/.test(f)).map((f) => "app/(site)/" + f)];
let changed = 0;
for (const f of files) {
  const p = path.join(ROOT, f); const src = fs.readFileSync(p, "utf8");
  const root = postcss.parse(src, { from: p }); let n = 0;
  root.walkDecls((d) => { const v = mapValue(d.prop, d.value); if (v !== d.value) { d.value = v; n++; } });
  if (n) { changed += n; console.log(f.padEnd(40), n); if (!DRY) fs.writeFileSync(p, root.toString()); }
}
console.log("declarations changed", changed);
for (const [k, v] of [...stats].sort((a, b) => b[1] - a[1]).slice(0, 60)) console.log("  ", k.padEnd(34), v);
