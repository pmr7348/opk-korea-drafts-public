const fs = require("fs");
const BASE = "http://localhost:4800";
const KO = /[가-힣]/;
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
const norm = (s) => s.replace(/\s+/g, " ").trim();
const en = JSON.parse(fs.readFileSync(__dirname + "/../../public/i18n/en.json", "utf8"));
(async () => {
  const home = await (await fetch(BASE + "/doors")).text();
  const extra = new Set();
  for (const m of home.matchAll(/href="(\/doors\/(?:spaces|styles)\/[a-z0-9-]+)"/g)) extra.add(m[1]);
  const pages = ["/doors/compare", "/doors/designs", "/experience", ...["living","between","dress","bath","entrance","kitchen"].map(s=>"/doors/spaces/"+s), ...["light-minimal","black-line","soft-privacy","warm-tone","art-point"].map(s=>"/doors/styles/"+s)];
  const miss = new Map();
  for (const p of pages) {
    const html = await (await fetch(BASE + encodeURI(p))).text();
    let body = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<!--[\s\S]*?-->/g, "<c>");
    const t = (body.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
    const parts = body.split(/<[^>]*>/).map((x) => norm(dec(x)));
    if (t) parts.push(norm(dec(t)));
    for (const m of body.matchAll(/\s(?:alt|aria-label|placeholder|title)="([^"]*)"/g)) parts.push(norm(dec(m[1])));
    for (const x of parts) if (x && KO.test(x) && en[x] === undefined && !miss.has(x)) miss.set(x, p);
  }
  console.log("pages", pages.length, "missing", miss.size);
  fs.writeFileSync(__dirname + "/missing.json", JSON.stringify([...miss.keys()], null, 1));
})();
