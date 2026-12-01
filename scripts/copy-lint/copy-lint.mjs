#!/usr/bin/env node
/**
 * OPK UX 라이팅 검사 — 화면에 보이는 한국어 문구만 뽑아 docs/ux-writing/guide.md 규칙으로 검사.
 * TypeScript 파서로 문자열 · JSX 글자만 읽으므로 주석 · 클래스 이름 · 경로는 검사하지 않음.
 *
 *   node scripts/copy-lint/copy-lint.mjs                     전체 요약 (규칙별 · 영역별 · 파일별)
 *   node scripts/copy-lint/copy-lint.mjs --detail            걸린 문구 전부
 *   node scripts/copy-lint/copy-lint.mjs --area b2c|b2b      영역만 (shared 데이터 파일은 함께 나옴)
 *   node scripts/copy-lint/copy-lint.mjs --rule AI-01,AI-06  규칙만
 *   node scripts/copy-lint/copy-lint.mjs --file <경로 일부>   파일만 (여러 개는 쉼표)
 *   node scripts/copy-lint/copy-lint.mjs --json out.json     결과를 JSON 으로 저장 (검수 에이전트 · 기준선 비교용)
 *   node scripts/copy-lint/copy-lint.mjs --strict            error 가 있으면 종료 코드 1 (CI)
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { RULES, areaOf } from "./rules.mjs";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "../..");

// ── 인자 ──
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const has = (k) => args.includes(k);
const AREA = opt("--area"); const RULE = opt("--rule")?.split(","); const FILE = opt("--file")?.split(","); const JSON_OUT = opt("--json");

// ── 대상 파일: 화면 문구가 있는 곳 ──
const SCAN = ["app/(site)", "app/(ds)", "components", "content"]; // 11-24: 디자인 시스템 문서(/ds) 포함
// 건너뜀: 그림 데이터(FeelIcon) · HTML 애니메이션 문자열(movingSystemMarkup) · 어디서도 쓰지 않는 옛 홈(FullPageHome)
const SKIP = /node_modules|\.next|_assets|legacy|\.test\.|\.d\.ts$|components\/(gk\/)?site\/(FeelIcon\.tsx|movingSystemMarkup\.ts)$|components\/FullPageHome\.tsx$/;
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(tsx?|mts)$/.test(e.name) && !SKIP.test(p.replace(/\\/g, "/"))) out.push(p);
  }
  return out;
}
let files = SCAN.flatMap((d) => walk(path.join(ROOT, d))).map((p) => path.relative(ROOT, p).replace(/\\/g, "/"));
if (FILE) files = files.filter((f) => FILE.some((x) => f.includes(x)));

// ── 문구 뽑기 ──
const HANGUL = /[가-힣]/;
const NON_COPY_ATTR = /^(className|href|src|id|key|style|d|viewBox|fill|stroke|data-[\w-]+|rel|target|type|name|method|slug|value)$/;
function extract(file) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8");
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const out = [];
  const lines = src.split(/\r?\n/);
  const push = (node, text) => {
    const t = text.replace(/\s+/g, " ").trim();
    if (!t || !HANGUL.test(t)) return;
    const { line, character } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
    if (/copy-lint-ignore/.test((lines[line] || "") + (lines[line - 1] || ""))) return; // 같은 줄 · 바로 윗줄에 copy-lint-ignore 가 있으면 건너뜀 (개발용 문구)
    out.push({ file, line: line + 1, col: character + 1, text: t });
  };
  const visit = (n) => {
    if (ts.isJsxAttribute(n) && NON_COPY_ATTR.test(n.name.getText(sf))) return; // 클래스 · 경로 속성은 건너뜀
    if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) return;
    if (ts.isCallExpression(n) && /^(console\.\w+|require|import)$/.test(n.expression.getText(sf))) return;
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) push(n, n.text);
    else if (ts.isTemplateExpression(n)) push(n, n.head.text + n.templateSpans.map((s) => "{…}" + s.literal.text).join(""));
    else if (ts.isJsxText(n)) push(n, n.text);
    if (!ts.isTemplateExpression(n)) ts.forEachChild(n, visit);
  };
  visit(sf);
  return out;
}

// ── 검사 ──
const hits = [];
let copyCount = 0;
for (const file of files) {
  const area = areaOf(file);
  if (AREA && area !== AREA && area !== "shared") continue;
  for (const c of extract(file)) {
    copyCount++;
    for (const r of RULES) {
      if (RULE && !RULE.includes(r.id)) continue;
      if (r.area !== "all" && r.area !== area) continue;
      const m = r.test(c.text);
      if (m) hits.push({ ...c, area, rule: r.id, level: r.level, name: r.name, match: m === true ? "" : String(m), hint: r.hint });
    }
  }
}

// ── 보고 ──
const LV = { error: "오류", warn: "경고", info: "참고" };
const count = (arr, key) => arr.reduce((m, h) => ((m[key(h)] = (m[key(h)] || 0) + 1), m), {});
const byRule = count(hits, (h) => h.rule);
const byLevel = count(hits, (h) => h.level);
const byArea = count(hits, (h) => h.area);
const byFile = count(hits, (h) => h.file);
const pad = (s, n) => String(s).padEnd(n);

console.log(`\nOPK UX 라이팅 검사 — 파일 ${files.length}개 · 문구 ${copyCount}개 · 걸린 곳 ${hits.length}개`);
console.log(`  오류 ${byLevel.error || 0} · 경고 ${byLevel.warn || 0} · 참고 ${byLevel.info || 0}   |   B2C ${byArea.b2c || 0} · B2B ${byArea.b2b || 0} · 공통 데이터 ${byArea.shared || 0}\n`);
console.log("규칙별");
for (const r of RULES) if (byRule[r.id]) console.log(`  ${pad(r.id, 6)} ${pad(LV[r.level], 3)} ${pad(r.name, 16)} ${String(byRule[r.id]).padStart(5)}   → ${r.hint}`);
console.log("\n파일별 (많은 순 15개)");
for (const [f, n] of Object.entries(byFile).sort((a, b) => b[1] - a[1]).slice(0, 15)) console.log(`  ${String(n).padStart(5)}  ${f}`);
if (has("--detail")) {
  console.log("\n자세히");
  for (const h of hits.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line)) console.log(`  ${h.file}:${h.line}  [${h.rule} ${LV[h.level]}] ${h.match ? "«" + h.match + "» " : ""}${h.text.slice(0, 90)}`);
} else console.log("\n  걸린 문구 전부 보기: --detail   (특정 파일: --file <이름> --detail)");
if (JSON_OUT) { fs.writeFileSync(JSON_OUT, JSON.stringify({ date: new Date().toISOString(), files: files.length, copy: copyCount, byRule, byLevel, byArea, hits }, null, 1)); console.log(`\n  JSON: ${JSON_OUT}`); }
if (has("--strict") && byLevel.error) process.exit(1);
