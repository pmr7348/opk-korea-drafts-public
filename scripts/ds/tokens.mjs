// OPK 디자인 시스템 문서(/ds)용 토큰 목록 — app/opk-tokens.css 의 첫 :root 블록(--opk-*)을 읽어 content/ds/tokens.json 으로
// 실행: node scripts/ds/tokens.mjs   (토큰을 고치면 다시 실행 — 문서 표가 이 파일을 읽음)
import fs from "node:fs";
const css = fs.readFileSync("app/opk-tokens.css", "utf8");
const start = css.indexOf(":root {"), end = css.indexOf("\n}", start);
const block = css.slice(start, end);
const out = []; let group = "";
for (const line of block.split("\n")) {
  const g = line.match(/^\s*\/\*\s*──?\s*(.+?)\s*──?\s*\*\/\s*$/) || line.match(/^\s*\/\*\s*(.+?)\s*\*\/\s*$/);
  const m = line.match(/^\s*(--opk-[\w-]+)\s*:\s*([^;]+);\s*(?:\/\*\s*(.*?)\s*\*\/)?/);
  if (m) out.push({ name: m[1], raw: m[2].trim(), note: (m[3] || "").replace(/\s*\*\/.*$/, ""), group });
  else if (g) group = g[1];
}
// var() 풀어 최종 값 · 참조 사슬
const map = Object.fromEntries(out.map((t) => [t.name, t.raw]));
const resolve = (v, seen = []) => { const r = v.match(/^var\((--opk-[\w-]+)\)$/); return r && map[r[1]] && !seen.includes(r[1]) ? resolve(map[r[1]], [...seen, r[1]]) : v; };
for (const t of out) { t.value = resolve(t.raw); const r = t.raw.match(/^var\((--opk-[\w-]+)\)$/); t.ref = r ? r[1] : null; }
fs.writeFileSync("content/ds/tokens.json", JSON.stringify({ source: "app/opk-tokens.css", generated: new Date().toISOString().slice(0, 10), tokens: out }, null, 1));
console.log("tokens", out.length);
