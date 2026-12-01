/**
 * 언어팩 생성기 (10-29 PM) — 한국어 원본은 그대로 두고, 영어 · 중국어(간체) 페이지를 「번역된 복사본」으로 만든다.
 *  1) app/(site) 에서 시작해 import 를 따라가며 쓰이는 .ts/.tsx 만 모음(예전 안 쓰는 부품은 제외)
 *  2) 언어마다 복사: app/(site)/X → app/<lang>/X (주소 /en/X · /zh/X), 나머지 부품 → i18n/gen/<lang>/…
 *  3) 복사하면서 한글이 든 글자(문자열 · 템플릿 · JSX 글)를 i18n/dict.json(한국어 → { en, zh })으로 바꿈
 *     next/link → i18n/LangLink(주소 앞에 /en · /zh), usePathname → i18n/nav(앞 /en · /zh 를 뗀 주소), lib/lang.ts 의 "ko" → 언어
 *  4) 사전에 없는 글은 한국어 그대로 두고 i18n/missing.json 에 모음
 * 쓰는 법: node scripts/i18n-gen.cjs  (package.json build · dev 앞에서 자동으로 돎). 생성물(app/en · app/zh · i18n/gen)은 손대지 말 것.
 */
const fs = require("fs");
const path = require("path");
const ts = require("typescript");

const ROOT = path.resolve(__dirname, "..");
const LANGS = ["en", "zh"];
const SITE = path.join(ROOT, "app", "(site)");
const HANGUL = /[가-힣ㄱ-ㅎㅏ-ㅣ]/;
const SEEDS = [path.join(ROOT, "i18n", "LangLink.tsx"), path.join(ROOT, "lib", "lang.ts")];

const rel = (p) => path.relative(ROOT, p).split(path.sep).join("/");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

function resolveSpec(from, spec) {
  let base;
  if (spec.startsWith("@/")) base = path.join(ROOT, spec.slice(2));
  else if (spec.startsWith("./") || spec.startsWith("../")) base = path.resolve(path.dirname(from), spec);
  else return null;
  for (const c of [base, base + ".ts", base + ".tsx", path.join(base, "index.ts"), path.join(base, "index.tsx")]) if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  return base; // css 등
}
const isCode = (p) => /\.(ts|tsx)$/.test(p);

function specs(src) {
  const out = [];
  const sf = ts.createSourceFile("x.tsx", src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const visit = (n) => {
    if ((ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) && n.moduleSpecifier && ts.isStringLiteral(n.moduleSpecifier)) out.push(n.moduleSpecifier);
    if (ts.isCallExpression(n) && n.expression.kind === ts.SyntaxKind.ImportKeyword && n.arguments[0] && ts.isStringLiteral(n.arguments[0])) out.push(n.arguments[0]);
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return { sf, specs: out };
}

// 1) 쓰이는 파일 모으기
const reach = new Set();
const queue = [...walk(SITE).filter(isCode), ...SEEDS];
while (queue.length) {
  const f = queue.pop();
  if (reach.has(f) || !fs.existsSync(f)) continue;
  reach.add(f);
  for (const s of specs(fs.readFileSync(f, "utf8")).specs) {
    const r = resolveSpec(f, s.text);
    if (r && isCode(r) && fs.existsSync(r)) queue.push(r);
  }
}

const outPath = (f, lang) => (f.startsWith(SITE + path.sep) ? path.join(ROOT, "app", lang, path.relative(SITE, f)) : path.join(ROOT, "i18n", "gen", lang, path.relative(ROOT, f)));

// JSX 글 정리 (React 와 같은 규칙: 줄바꿈 낀 앞뒤 공백은 지움)
function jsxClean(raw) {
  const lines = raw.split(/\r\n|\n|\r/);
  let last = 0;
  lines.forEach((l, i) => { if (/[^ \t]/.test(l)) last = i; });
  let str = "";
  lines.forEach((line, i) => {
    const first = i === 0, isLast = i === lines.length - 1, isLastNonEmpty = i === last;
    let t = line.replace(/\t/g, " ");
    if (!first) t = t.replace(/^[ ]+/, "");
    if (!isLast) t = t.replace(/[ ]+$/, "");
    if (t) { if (!isLastNonEmpty) t += " "; str += t; }
  });
  return str;
}

const DICT_FILE = path.join(ROOT, "i18n", "dict.json");
const dict = fs.existsSync(DICT_FILE) ? JSON.parse(fs.readFileSync(DICT_FILE, "utf8")) : {};
const missing = new Map(); // key → 처음 나온 파일
const tr = (key, lang, file) => {
  const hit = dict[key] && dict[key][lang];
  if (hit != null) return hit;
  if (!missing.has(key)) missing.set(key, rel(file));
  return key;
};

function transform(f, lang) {
  const src = fs.readFileSync(f, "utf8");
  const { sf, specs: sp } = specs(src);
  const reps = []; // [start, end, text]
  const out = outPath(f, lang);
  const toSpec = (target) => {
    let r = path.relative(path.dirname(out), target).split(path.sep).join("/").replace(/\.(tsx?|ts)$/, "");
    return r.startsWith(".") ? r : "./" + r;
  };
  // import 경로
  for (const s of sp) {
    let n = null;
    if (s.text === "next/link" && f !== SEEDS[0]) n = toSpec(outPath(path.join(ROOT, "i18n", "LangLink.tsx"), lang));
    else if (s.text === "next/navigation" && /^\s*["']use client["']/.test(src)) n = "@/i18n/nav"; // 브라우저 부품만 (서버 페이지의 notFound 등은 그대로)
    else {
      const r = resolveSpec(f, s.text);
      if (r && reach.has(r)) n = toSpec(outPath(r, lang));
      else if (r && (s.text.startsWith("./") || s.text.startsWith("../"))) n = "@/" + rel(r);
    }
    if (n) reps.push([s.getStart(sf) + 1, s.getEnd() - 1, n]);
  }
  // 글
  const visit = (n) => {
    if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) return;
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      if (HANGUL.test(n.text)) {
        const t = tr(n.text, lang, f);
        const js = JSON.stringify(t);
        reps.push([n.getStart(sf), n.getEnd(), n.parent && ts.isJsxAttribute(n.parent) ? `{${js}}` : js]);
      }
      return;
    }
    // 따옴표 없는 한글 키 { 거실: [...] } → { "living room": [...] } (번역된 값과 짝이 맞게)
    if (ts.isIdentifier(n) && HANGUL.test(n.text) && n.parent && (ts.isPropertyAssignment(n.parent) || ts.isPropertySignature(n.parent)) && n.parent.name === n) {
      reps.push([n.getStart(sf), n.getEnd(), JSON.stringify(tr(n.text, lang, f))]);
      return;
    }
    if (ts.isTemplateExpression(n)) {
      const parts = [n.head.text, ...n.templateSpans.map((s) => s.literal.text)];
      if (parts.some((p) => HANGUL.test(p))) {
        const key = parts.map((p, i) => (i ? `{${i - 1}}` : "") + p).join("");
        const t = tr(key, lang, f);
        const esc = (s) => s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
        const code = "`" + esc(t).replace(/\{(\d+)\}/g, (_, i) => "${" + n.templateSpans[+i].expression.getText(sf) + "}") + "`";
        reps.push([n.getStart(sf), n.getEnd(), code]);
        n.templateSpans.forEach((s) => visit(s.expression));
        return;
      }
    }
    if (ts.isJsxText(n) && HANGUL.test(n.text)) {
      const raw = n.getFullText(sf);
      const key = jsxClean(raw);
      if (key) {
        const t = tr(key.trim(), lang, f);
        const lead = key.match(/^\s*/)[0], trail = key.match(/\s*$/)[0];
        reps.push([n.getFullStart(), n.getEnd(), `{${JSON.stringify(lead + t + trail)}}`]);
      }
      return;
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  reps.sort((a, b) => b[0] - a[0]);
  let s = src;
  for (const [a, b, t] of reps) s = s.slice(0, a) + t + s.slice(b);
  if (f === path.join(ROOT, "lib", "lang.ts")) s = s.replace(/export const LANG(: Lang)? = "ko"/, `export const LANG$1 = "${lang}"`);
  return "// ⚠ 생성된 파일 — scripts/i18n-gen.cjs 가 만듦. 고치려면 원본(한국어) 또는 i18n/dict.json 을 고칠 것\n" + s;
}

// 2) 쓰기 — 바뀐 파일만 덮어쓰고, 원본이 없어진 복사본만 지움(통째로 지우면 켜진 next dev 가 페이지를 놓침)
let wrote = 0;
for (const lang of LANGS) {
  const keep = new Set();
  for (const f of reach) {
    const o = outPath(f, lang);
    keep.add(o);
    const s = transform(f, lang);
    if (fs.existsSync(o) && fs.readFileSync(o, "utf8") === s) continue;
    fs.mkdirSync(path.dirname(o), { recursive: true });
    fs.writeFileSync(o, s);
    wrote++;
  }
  for (const d of [path.join(ROOT, "app", lang), path.join(ROOT, "i18n", "gen", lang)])
    if (fs.existsSync(d)) for (const f of walk(d)) if (!keep.has(f)) fs.rmSync(f);
}

const miss = [...missing].map(([k, file]) => ({ k, file }));
fs.writeFileSync(path.join(ROOT, "i18n", "missing.json"), JSON.stringify(miss, null, 1));
console.log(`i18n: 바꾼 파일 ${wrote}개 · 파일 ${reach.size}개 × ${LANGS.length}언어, 사전 ${Object.keys(dict).length}개, 빠진 글 ${miss.length}개(i18n/missing.json)`);
