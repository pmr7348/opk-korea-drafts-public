// Crawl the local site, collect Korean text fragments and attributes from SSR HTML.
const fs = require("fs");
const BASE = "http://localhost:4800";
const out = process.argv[2];
const KO = /[가-힣]/;
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&nbsp;/g, " ").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
const norm = (s) => s.replace(/\s+/g, " ").trim();
const seen = new Set(["/"]);
const queue = ["/"];
const strings = new Map(); // text -> first page
const pages = [];
(async () => {
  while (queue.length) {
    const p = queue.shift();
    let html;
    try { const r = await fetch(BASE + p); if (!r.ok || !(r.headers.get("content-type") || "").includes("html")) continue; html = await r.text(); } catch { continue; }
    pages.push(p);
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) { const h = m[1].replace(/\/$/, "") || "/"; if (!seen.has(h) && !/^\/(_next|media|fonts|api)/.test(h) && !/\.\w+$/.test(h)) { seen.add(h); queue.push(h); } }
    let body = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<!--[\s\S]*?-->/g, "<c>");
    const head = (body.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
    if (head && KO.test(head)) strings.set(norm(dec(head)), strings.get(norm(dec(head))) || p);
    for (const part of body.split(/<[^>]*>/)) { const t = norm(dec(part)); if (t && KO.test(t) && !strings.has(t)) strings.set(t, p); }
    for (const m of body.matchAll(/\s(?:alt|aria-label|placeholder|title|content)="([^"]*)"/g)) { const t = norm(dec(m[1])); if (t && KO.test(t) && !strings.has(t)) strings.set(t, p); }
  }
  fs.writeFileSync(out, JSON.stringify({ pages, strings: [...strings.keys()] }, null, 1));
  console.log("pages", pages.length, "strings", strings.size, "chars", [...strings.keys()].join("").length);
})();
