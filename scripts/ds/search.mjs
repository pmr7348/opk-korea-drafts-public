// OPK 디자인 시스템 문서(/ds) 검색 목록 — 페이지(제목 · 설명 · 구간 제목) + 토큰 → content/ds/search.json
// 실행: node scripts/ds/search.mjs   (문서 페이지나 토큰을 고치면 다시 실행. tokens.mjs 다음에)
import fs from "node:fs";
import path from "node:path";

const ROOT = "app/(ds)/ds";
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name === "page.tsx" ? [path.join(d, e.name)] : []));
const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/\{[^}]*\}/g, "").replace(/\s+/g, " ").trim();

const pages = walk(ROOT).map((f) => {
  const src = fs.readFileSync(f, "utf8");
  const rel = path.relative(ROOT, path.dirname(f)).replace(/\\/g, "/");
  const href = "/ds" + (rel ? "/" + rel : "");
  const title = (src.match(/<PageHead[^>]*\btitle="([^"]+)"/) || src.match(/^\s*title="([^"]+)"/m) || src.match(/metadata = \{ title: "([^"]+)"/) || [])[1] || "";
  const desc = (src.match(/<PageHead[^>]*\bdesc="([^"]+)"/) || src.match(/^\s*desc="([^"]+)"/m) || [])[1] || "";
  const heads = [...src.matchAll(/<H2 id="([^"]+)"[^>]*>([\s\S]*?)<\/H2>/g)].map((m) => ({ id: m[1], text: strip(m[2]) })).filter((h) => h.text);
  const parts = [...src.matchAll(/\{ n: \d+, name: "([^"]+)"/g)].map((m) => m[1]);
  return { href, title, desc, heads, keys: parts };
});

const tokens = JSON.parse(fs.readFileSync("content/ds/tokens.json", "utf8")).tokens;
const tokenPage = (n) =>
  n.startsWith("--opk-color") ? "/ds/foundations/color" : /^--opk-(font|text)/.test(n) ? "/ds/foundations/typography" : /^--opk-(dimension|space|size)/.test(n) ? "/ds/foundations/spacing" : n.startsWith("--opk-radius") ? "/ds/foundations/shape" : "/ds/foundations/tokens";

const out = {
  generated: new Date().toISOString().slice(0, 10),
  pages: pages.filter((p) => p.title),
  tokens: tokens.map((t) => ({ name: t.name.replace(/^--opk-/, ""), value: t.value, note: (t.note || "").replace(/\s*·\s*/g, " / "), href: tokenPage(t.name) })),
};
fs.writeFileSync("content/ds/search.json", JSON.stringify(out, null, 1));
console.log("pages", out.pages.length, "heads", out.pages.reduce((a, p) => a + p.heads.length, 0), "tokens", out.tokens.length);
