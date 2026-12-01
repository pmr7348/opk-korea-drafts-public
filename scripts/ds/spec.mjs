// /ds 부품 스펙 자동 추출 — 미리보기 장면(/ds-frame/*)을 브라우저로 열어 부분 · 상태별 실제 계산값을 읽고, 값과 같은 토큰을 찾아 붙임
// 실행: (개발 서버 3500 켠 채) node scripts/ds/spec.mjs [부품...]   → content/ds/spec/<부품>.json
// 기본 상태는 모든 값, 다른 상태는 기본과 달라진 값만 적는다(SEED 스펙 표 방식)
import { spawn } from "node:child_process";
import fs from "node:fs";

const BASE = process.env.DS_BASE || "http://localhost:3500";
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";

const P = {
  root: ["height", "paddingLeft", "paddingRight", "borderTopWidth", "borderTopColor", "borderRadius", "backgroundColor", "color", "fontSize", "fontWeight", "outlineStyle", "outlineColor", "outlineWidth", "outlineOffset"],
  text: ["paddingLeft", "paddingRight", "fontSize", "fontWeight", "color"],
  icon: ["width", "height", "borderLeftWidth", "borderLeftColor", "color"],
  fill: ["backgroundColor", "transform"],
};

// 부품별: 장면 · 묶음(변형) · 상태 · 부분(선택자) · 읽을 속성
const btnRow = (row, fig) => `.dsf-state-row:nth-child(${row}) figure:nth-of-type(${fig}) .btn2`;
const STATES4 = [["기본", 1], ["올림", 2], ["초점", 3], ["누름", 4]];
const COMPS = {
  button: {
    scene: "button-states",
    targets: [["line", 1], ["fill", 2], ["light", 3]].flatMap(([look, row]) =>
      STATES4.flatMap(([state, fig]) => [
        { group: `look=${look}`, state, part: "root", sel: btnRow(row, fig), props: P.root },
        { group: `look=${look}`, state, part: "label", sel: `${btnRow(row, fig)} .btn2-t`, props: P.text },
        { group: `look=${look}`, state, part: "arrow", sel: `${btnRow(row, fig)} .btn2-a`, props: P.icon },
        { group: `look=${look}`, state, part: "fill", sel: btnRow(row, fig), pseudo: "::before", props: P.fill },
      ]),
    ),
  },
  faq: {
    scene: "faq-states",
    targets: [
      ["기본", 1],
      ["올림", 2],
      ["초점", 3],
    ].flatMap(([state, i]) => [
      { group: "base", state, part: "list", sel: ".mg-faq > div", props: ["borderTopWidth", "borderTopColor"], once: true },
      { group: "base", state, part: "item", sel: `.mg-faq details:nth-of-type(${i})`, props: ["borderBottomWidth", "borderBottomColor"] },
      { group: "base", state, part: "question", sel: `.mg-faq details:nth-of-type(${i}) > summary`, props: ["minHeight", "paddingTop", "paddingBottom", "fontSize", "fontWeight", "lineHeight", "color", "outlineStyle", "outlineColor", "outlineWidth", "outlineOffset"] },
      { group: "base", state, part: "q-mark", sel: `.mg-faq details:nth-of-type(${i}) > summary`, pseudo: "::before", props: ["width", "fontSize", "fontWeight", "color"] },
      { group: "base", state, part: "icon", sel: `.mg-faq details:nth-of-type(${i}) .px-plus`, props: ["width", "height", "color"] },
    ]),
    extra: {
      scene: "faq-open",
      targets: [{ group: "open", state: "열림", part: "answer", sel: ".mg-faq details[open] > p", props: ["paddingLeft", "paddingRight", "paddingBottom", "fontSize", "lineHeight", "color"] }],
    },
  },
};


// ── 묶음 1: SEED 부품 (상태는 ForceOn 이 data 속성으로 고정) ──
const OUT = ["outlineStyle", "outlineColor", "outlineWidth", "outlineOffset"];
const nth = (scene, base, states, parts) =>
  states.flatMap(([state, i]) => parts.map((p) => ({ group: "base", state, part: p.part, sel: base(i) + (p.sel ? " " + p.sel : ""), pseudo: p.pseudo, props: p.props })));
Object.assign(COMPS, {
  "chip-tabs": {
    scene: "chip-states",
    targets: nth("chip-states", (i) => `.dsf-chip-states .seed-chip-tabs__trigger:nth-child(${i})`, [["기본", 1], ["올림", 2], ["누름", 3], ["초점", 4], ["고름", 5], ["사용 안 함", 6]], [
      { part: "chip", props: ["minHeight", "paddingLeft", "paddingRight", "borderRadius", "backgroundColor", "boxShadow", "color", "fontSize", "fontWeight", "opacity", ...OUT] },
    ]),
  },
  tabs: {
    scene: "tabs-states",
    targets: nth("tabs-states", (i) => `.dsf-tab-states .seed-tabs__trigger:nth-child(${i})`, [["고름", 1], ["기본", 2], ["누름", 3], ["초점", 4]], [
      { part: "tab", props: ["paddingLeft", "paddingRight", "fontSize", "fontWeight", "color", "boxShadow", ...OUT] },
    ]),
  },
  "text-field": {
    scene: "tf-states",
    targets: nth("tf-states", (i) => `.dsf-tf-states > :nth-child(${i})`, [["기본", 1], ["초점", 2], ["입력됨", 3], ["오류", 4], ["사용 안 함", 5]], [
      { part: "label", sel: ".seed-field-label__root", props: ["fontSize", "fontWeight", "color"] },
      { part: "field", sel: ".seed-text-input__root", props: ["minHeight", "paddingLeft", "paddingRight", "borderRadius", "backgroundColor", "boxShadow"] },
      { part: "value", sel: ".seed-text-input__value", props: ["fontSize", "color"] },
      { part: "placeholder", sel: ".seed-text-input__value", pseudo: "::placeholder", props: ["color"] },
      { part: "error", sel: ".seed-field__errorMessage", props: ["fontSize", "color"] },
    ]),
  },
  checkbox: {
    scene: "cb-states",
    targets: nth("cb-states", (i) => `.dsf-cb-states > :nth-child(${i})`, [["기본", 1], ["올림", 2], ["초점", 3], ["고름", 4], ["고름 + 올림", 5], ["오류", 6], ["사용 안 함", 7]], [
      { part: "row", sel: "", props: ["minHeight"] },
      { part: "box", sel: ".seed-checkmark__root", props: ["width", "height", "borderRadius", "backgroundColor", "boxShadow", ...OUT] },
      { part: "check", sel: ".seed-checkmark__icon", props: ["color"] },
      { part: "label", sel: ".seed-checkbox__label", props: ["fontSize", "color"] },
    ]),
  },
  select: {
    scene: "select-states",
    targets: nth("select-states", (i) => `.dsf-sel-states > :nth-child(${i})`, [["기본", 1], ["올림", 2], ["초점", 3], ["고름", 4], ["사용 안 함", 5]], [
      { part: "trigger", sel: ".seed-select-trigger__root", props: ["minHeight", "paddingLeft", "paddingRight", "borderRadius", "backgroundColor", "boxShadow", ...OUT] },
      { part: "text", sel: ".seed-select-trigger__root > span:first-child", props: ["fontSize", "color"] },
      { part: "arrow", sel: ".seed-select-trigger__suffixIcon", props: ["color"] },
    ]),
  },
});


// ── 묶음 2: 카드 · 3D 열림 카드 · 아침 / 저녁 · 구간 머리 · 숫자 카드 ──
const li = (cls, i) => `.${cls} .sg-cards li:nth-child(${i})`;
Object.assign(COMPS, {
  card: {
    scene: "card-states",
    targets: nth("card-states", (i) => li("dsf-card-states", i), [["기본", 1], ["올림", 2]], [
      { part: "cell", sel: "", props: ["paddingLeft", "paddingRight"] },
      { part: "photo", sel: "figure", props: ["aspectRatio", "backgroundColor"] },
      { part: "img", sel: "figure > img", props: ["transform"] },
      { part: "note", sel: ".sg-note", props: ["backgroundColor", "color", "fontSize"] },
      { part: "label", sel: ".sg-card-k", props: ["marginTop", "fontSize", "color"] },
      { part: "arrow", sel: ".sg-card-k svg", props: ["color", "transform"] },
      { part: "title", sel: "h3", props: ["marginTop", "fontSize", "fontWeight", "color"] },
      { part: "desc", sel: ".sg-card-s", props: ["marginTop", "fontSize", "lineHeight", "color"] },
    ]),
  },
  "door-card": {
    scene: "doorcard-states",
    targets: nth("doorcard-states", (i) => li("dsf-door-states", i), [["기본", 1], ["재생", 2]], [
      { part: "video", sel: ".cm-video", props: ["opacity", "backgroundColor"] },
      { part: "ai-note", sel: "figcaption.sg-note", props: ["opacity"] },
      { part: "3d-note", sel: ".cm-note", props: ["opacity", "backgroundColor", "color"] },
    ]),
  },
  "day-eve": {
    scene: "dayeve-states",
    targets: nth("dayeve-states", (i) => `.dsf-de-states .sg-cards li:nth-child(${i})`, [["아침", 1], ["저녁", 2]], [
      { part: "day", sel: "figure > img:first-child", props: ["opacity"] },
      { part: "eve", sel: "figure > img.de-eve", props: ["opacity"] },
    ]),
  },
  "section-head": {
    scene: "head-anatomy",
    targets: [
      { group: "base", state: "기본", part: "head", sel: ".sg-sec-head", props: ["marginBottom"] },
      { group: "base", state: "기본", part: "title", sel: ".sg-sec-head h2", props: ["fontSize", "fontWeight", "lineHeight", "color"] },
      { group: "base", state: "기본", part: "note", sel: ".sg-sec-note", props: ["fontSize", "lineHeight", "color"] },
    ],
  },
  stats: {
    scene: "stats-anatomy",
    targets: [
      { group: "base", state: "기본", part: "list", sel: ".sg-stats ul", props: ["borderTopWidth", "borderTopColor"] },
      { group: "base", state: "기본", part: "cell", sel: ".sg-stats li", props: ["paddingTop", "paddingLeft"] },
      { group: "base", state: "기본", part: "label", sel: ".sg-stat-l", props: ["fontSize", "color"] },
      { group: "base", state: "기본", part: "value", sel: ".sg-stat-v", props: ["marginTop", "fontSize", "fontWeight", "color"] },
      { group: "base", state: "기본", part: "unit", sel: ".sg-stat-v small", props: ["fontSize", "fontWeight"] },
      { group: "base", state: "기본", part: "sub", sel: ".sg-stat-s", props: ["marginTop", "fontSize", "lineHeight", "color"] },
    ],
  },
});


// ── 묶음 3: 배지 · 안내 상자 · 비교함 · 헤더 ──
const BOX = ["minHeight", "height", "paddingLeft", "paddingRight", "borderRadius", "backgroundColor", "color", "fontSize", "fontWeight"];
Object.assign(COMPS, {
  badge: {
    scene: "badge",
    targets: [
      ...[["tone=neutral weak", 1], ["tone=brand weak", 2], ["tone=neutral solid", 3]].map(([g, i]) => ({ group: g, state: "기본", part: "badge", sel: `.dsf-row:nth-of-type(1) .seed-badge__root:nth-child(${i})`, props: BOX })),
      { group: "sg-note", state: "기본", part: "note", sel: ".sg-note", props: ["paddingLeft", "paddingRight", "backgroundColor", "color", "fontSize", "fontWeight"] },
    ],
  },
  callout: {
    scene: "callout",
    targets: [["tone=critical", 1], ["tone=neutral", 2]].map(([g, i]) => ({ group: g, state: "기본", part: "box", sel: `.seed-callout__root:nth-of-type(${i})`, props: ["paddingTop", "paddingLeft", "borderRadius", "backgroundColor", "color", "fontSize", "lineHeight"] })),
  },
  compare: {
    scene: "compare-states",
    targets: [
      ...[["기본", 1], ["올림", 2], ["담음", 3]].map(([st, i]) => ({ group: "toggle", state: st, part: "ctg", sel: `.dsf-ctg-states .ctg:nth-child(${i})`, props: ["height", "paddingLeft", "borderRadius", "backgroundColor", "color", "fontSize", "borderTopColor"] })),
      ...[["1개", 1], ["2개", 2]].flatMap(([st, i]) => [
        { group: "tray", state: st, part: "tray", sel: `.dsf-trays > .ctray:nth-child(${i})`, props: ["backgroundColor", "paddingLeft", "borderRadius"] },
        { group: "tray", state: st, part: "count", sel: `.dsf-trays > .ctray:nth-child(${i}) .ctray-n`, props: ["fontSize", "color"] },
        { group: "tray", state: st, part: "go", sel: `.dsf-trays > .ctray:nth-child(${i}) .ctray-go`, props: ["height", "backgroundColor", "color", "fontSize", "fontWeight"] },
      ]),
    ],
  },
  header: {
    scene: "header",
    targets: [
      { group: "base", state: "기본", part: "bar", sel: ".gh", props: ["height", "backgroundColor", "borderBottomWidth", "borderBottomColor"] },
      { group: "base", state: "기본", part: "util", sel: ".gh-util", props: ["fontSize", "color"] },
      { group: "base", state: "기본", part: "menu", sel: ".gh-g", props: ["fontSize", "fontWeight", "color"] },
      { group: "base", state: "기본", part: "cta", sel: ".gh-cta", props: ["backgroundColor", "color", "fontSize", "fontWeight"] },
      { group: "base", state: "기본", part: "sub", sel: ".gh-sub a", props: ["fontSize", "color"] },
    ],
  },
  // ── 4묶음(11-24): 선택 칩, 날짜 고르기, 파일 첨부, 옆 패널, 푸터, 드롭다운 ──
  chip: {
    scene: "selchip-states",
    targets: nth("selchip-states", (i) => `.dsf-chip-st .seed-chip__root:nth-child(${i})`, [["기본", 1], ["올림", 2], ["누름", 3], ["초점", 4], ["고름", 5], ["사용 안 함", 6]], [
      { part: "chip", props: ["minHeight", "paddingLeft", "paddingRight", "borderRadius", "backgroundColor", "boxShadow", "opacity", ...OUT] },
      { part: "label", sel: ".seed-chip__label", props: ["fontSize", "fontWeight", "color"] },
    ]),
  },
  "date-picker": {
    scene: "date-anatomy",
    targets: [
      { group: "base", state: "기본", part: "root", sel: ".seed-date-picker__root", props: ["paddingTop", "paddingLeft", "borderRadius", "boxShadow", "backgroundColor"] },
      { group: "base", state: "기본", part: "head", sel: ".seed-date-picker__headerLabel", props: ["fontSize", "fontWeight", "color"] },
      { group: "base", state: "기본", part: "week", sel: ".seed-date-picker__weekday", props: ["fontSize", "color"] },
      { group: "base", state: "기본", part: "date", sel: ".seed-date-picker__dateCell:not([data-unavailable]):not([data-today]):not([data-selected]) .seed-date-picker__dateButton", props: ["height", "fontSize", "color"] },
      { group: "base", state: "지난 날", part: "date", sel: ".seed-date-picker__dateButton[data-unavailable]", props: ["height", "fontSize", "color", "textDecorationLine"] },
      { group: "base", state: "오늘", part: "date", sel: ".seed-date-picker__dateButton[data-today]", props: ["height", "fontSize", "color"] },
      { group: "base", state: "고름", part: "date", sel: ".seed-date-picker__dateCell[data-selected] .seed-date-picker__dateButton", props: ["height", "fontSize", "color"] },
    ],
  },
  attachment: {
    scene: "attach-anatomy",
    targets: [
      { group: "base", state: "기본", part: "label", sel: ".seed-field-label__root", props: ["fontSize", "fontWeight", "color"] },
      { group: "base", state: "기본", part: "trigger", sel: "[class*='attachment-input-trigger__root']", props: ["width", "height", "borderRadius", "boxShadow", "backgroundColor", "color"] },
      { group: "base", state: "기본", part: "desc", sel: ".seed-field__description", props: ["fontSize", "color"] },
    ],
  },
  "side-panel": {
    scene: "panel-anatomy",
    targets: [
      { group: "base", state: "기본", part: "panel", sel: ".opk-czp", props: ["width", "borderRadius", "backgroundColor"] },
      { group: "base", state: "기본", part: "title", sel: ".opk-czp :is(.seed-side-panel__title, .seed-bottom-sheet__title)", props: ["fontSize", "fontWeight", "color"] },
      { group: "base", state: "기본", part: "close", sel: ".opk-czp :is(.seed-side-panel__closeButton, .seed-bottom-sheet__closeButton)", props: ["width", "height", "borderRadius", "boxShadow", "backgroundColor"] },
      { group: "base", state: "기본", part: "sum", sel: ".opk-czp .cz-sum", props: ["paddingTop", "paddingLeft", "backgroundColor"] },
      { group: "base", state: "기본", part: "backdrop", sel: ":is(.seed-side-panel__backdrop, .seed-bottom-sheet__backdrop)", props: ["backgroundColor"] },
    ],
  },
  footer: {
    scene: "footer-anatomy",
    targets: [
      { group: "base", state: "기본", part: "foot", sel: ".gf", props: ["paddingTop", "paddingBottom", "backgroundColor", "color"] },
      { group: "base", state: "기본", part: "logo", sel: ".gf-brand img", props: ["height"] },
      { group: "base", state: "기본", part: "fam", sel: ".gf-fam", props: ["width", "paddingBottom", "borderBottomWidth", "borderBottomColor", "fontSize", "fontWeight"] },
      { group: "base", state: "기본", part: "group", sel: ".gf-g", props: ["fontSize", "fontWeight", "color"] },
      { group: "base", state: "기본", part: "link", sel: ".gf-row li a", props: ["fontSize", "color"] },
      { group: "base", state: "기본", part: "info", sel: ".gf-info", props: ["fontSize", "color"] },
      { group: "base", state: "기본", part: "legal", sel: ".gf-legal a:first-child", props: ["fontSize", "fontWeight", "color"] },
    ],
  },
  dropdown: {
    scene: "dd-open",
    targets: [
      { group: "base", state: "펼침", part: "btn", sel: ".opk-dd-btn", props: ["height", "paddingLeft", "borderRadius", "backgroundColor", "boxShadow", "color", "fontSize", "fontWeight"] },
      { group: "base", state: "펼침", part: "list", sel: ".opk-dd-list", props: ["paddingTop", "borderTopWidth", "borderTopColor", "borderRadius", "backgroundColor"] },
      { group: "base", state: "펼침", part: "item", sel: ".opk-dd-list li:first-child button", props: ["height", "paddingLeft", "fontSize", "fontWeight", "color"] },
      { group: "base", state: "펼침", part: "on", sel: ".opk-dd-list button.on", props: ["fontWeight", "color", "backgroundColor"] },
    ],
  },
});

// ── 토큰 역매핑 ──
const tokens = JSON.parse(fs.readFileSync("content/ds/tokens.json", "utf8")).tokens;
const hex = (v) => {
  const m = v.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/);
  if (!m) return null;
  if (m[4] !== undefined && +m[4] === 0) return "transparent";
  const h = "#" + [m[1], m[2], m[3]].map((x) => (+x).toString(16).padStart(2, "0")).join("");
  return m[4] !== undefined && +m[4] < 1 ? `${h} ${Math.round(+m[4] * 100)}%` : h;
};
const norm = (h) => { let s = h.toLowerCase().replace("#", ""); if (s.length === 3) s = s.split("").map((x) => x + x).join(""); return "#" + s; };
const pxOf = (v) => { const m = String(v).match(/^([\d.]+)(rem|px)$/); return m ? (m[2] === "rem" ? +m[1] * 16 : +m[1]) : null; };
const shadowColor = (v) => (String(v).match(/rgba?\([^)]*\)/) || [])[0];
function tokenFor(prop, value) {
  if (prop === "boxShadow") { const c = shadowColor(value); return c && /inset/.test(value) ? tokenFor("borderTopColor", c) : null; }
  if (/fontWeight/.test(prop)) { const w = tokens.find((t) => t.name.startsWith("--opk-font-weight") && t.value === String(value)); return w ? w.name.replace(/^--opk-/, "") : null; }
  const c = hex(value);
  if (c && c !== "transparent" && !c.includes("%")) {
    const pref = /^color$/.test(prop) ? ["--opk-color-fg"] : /background/i.test(prop) ? ["--opk-color-bg"] : /border|outline/i.test(prop) ? ["--opk-color-stroke"] : [];
    const hits = tokens.filter((t) => /^#/.test(t.value) && norm(t.value) === c && t.name.startsWith("--opk-color"));
    const best = hits.find((t) => pref.some((p) => t.name.startsWith(p))) || hits.find((t) => t.name.includes("palette"));
    return best ? best.name.replace(/^--opk-/, "") : null;
  }
  const px = pxOf(value);
  if (px == null) return null;
  if (/fontWeight/.test(prop)) return null;
  const fam = /fontSize/.test(prop) ? ["--opk-font-size"] : /^(height|width|minHeight)$/.test(prop) ? ["--opk-size", "--opk-dimension"] : ["--opk-dimension"];
  const hit = tokens.find((t) => fam.some((f) => t.name.startsWith(f)) && pxOf(t.value) === px);
  return hit ? hit.name.replace(/^--opk-/, "") : null;
}
const show = (prop, v) => {
  if (prop === "boxShadow") {
    if (v === "none") return "없음";
    const c = shadowColor(v); const w = (String(v).match(/0px 0px 0px ([\d.]+px)/) || [])[1];
    if (/inset/.test(v) && c && w) return `안쪽 선 ${w} ${hex(c) || c}`;
    const off = String(v).replace(c || "", "").match(/(-?[\d.]+)px (-?[\d.]+)px/); // 0 -2px → 아래 2px 줄
    if (/inset/.test(v) && c && off) return `안쪽 ${+off[2] < 0 ? "아래" : +off[2] > 0 ? "위" : +off[1] < 0 ? "오른쪽" : "왼쪽"} ${Math.abs(+off[2] || +off[1])}px 줄 ${hex(c) || c}`;
    return c ? v.replace(c, hex(c) || c) : v;
  }
  if (prop === "transform" && /^matrix\(([\d.]+), 0, 0, ([\d.]+), (-?[\d.]+), (-?[\d.]+)\)$/.test(v) && !/^matrix\(0,/.test(v)) {
    const [, a, , x, y] = v.match(/^matrix\(([\d.]+), 0, 0, ([\d.]+), (-?[\d.]+), (-?[\d.]+)\)$/);
    const out = [];
    if (+a !== 1) out.push(`${a}배`);
    if (+x) out.push(`${+x > 0 ? "오른쪽" : "왼쪽"} ${Math.abs(+x)}px`);
    if (+y) out.push(`${+y > 0 ? "아래" : "위"} ${Math.abs(+y)}px`);
    if (out.length) return out.join(", ");
  }
  if (prop === "transform") return v === "none" ? "없음 (none)" : /^matrix\(0, 0, 0, 1/.test(v) ? "숨김 scaleX(0)" : /^matrix\(1, 0, 0, 1, 0, -?[\d.]+\)/.test(v) ? `밀어 올림 ${v}` : v;
  const c = hex(v);
  if (c) return c;
  if (/^-?[\d.]+px$/.test(v)) return `${Math.round(parseFloat(v) * 10) / 10}px`; // 15.168px → 15.2px
  if (/fontWeight/.test(prop)) return v;
  return v;
};

// ── 브라우저 ──
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function open() {
  const port = 9790;
  const proc = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, "--window-size=1280,900", `--user-data-dir=${process.env.TEMP || "/tmp"}/cdp-spec-${Date.now()}`, "about:blank"], { stdio: "ignore" });
  let t; for (let i = 0; i < 40; i++) { try { t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (t.length) break; } catch {} await wait(300); }
  const ws = new WebSocket(t.find((x) => x.type === "page").webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); } };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (e) => (await send("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result?.value;
  return { proc, send, ev };
}
async function read(b, scene, targets) {
  await b.send("Page.navigate", { url: `${BASE}/ds-frame/${scene}` });
  await wait(4500);
  return b.ev(`(${JSON.stringify(targets)}).map((t) => { const el = document.querySelector(t.sel); if (!el) return { ...t, missing: true }; const cs = getComputedStyle(el, t.pseudo || null); return { ...t, vals: Object.fromEntries(t.props.map((p) => [p, cs[p]])) }; })`);
}

const want = process.argv.slice(2);
const b = await open();
fs.mkdirSync("content/ds/spec", { recursive: true });
for (const [name, cfg] of Object.entries(COMPS)) {
  if (want.length && !want.includes(name)) continue;
  let got = await read(b, cfg.scene, cfg.targets);
  if (cfg.extra) got = got.concat(await read(b, cfg.extra.scene, cfg.extra.targets));
  const miss = got.filter((g) => g.missing).map((g) => g.sel);
  const base = {};
  const rows = [];
  for (const g of got.filter((g) => !g.missing)) {
    const key = `${g.group}|${g.part}`;
    if (g.state === "기본" || g.group === "open") base[key] = g.vals;
    for (const [p, v] of Object.entries(g.vals)) {
      if (g.state !== "기본" && g.group !== "open") {
        if (g.once) continue;
        if (base[key] && base[key][p] === v && !/^outline/.test(p)) continue; // 기본과 같으면 생략(초점 테두리는 늘 적음)
      }
      if (/^outline/.test(p) && (g.vals.outlineStyle === "none" || g.vals.outlineWidth === "0px" || /rgba\(0, 0, 0, 0\)|transparent/.test(g.vals.outlineColor))) continue; // 초점 테두리가 없거나 투명(SEED 기본)일 때는 의미 없음 // 초점 테두리가 없을 때 값은 의미 없음
      rows.push({ group: g.group, state: g.state, part: g.part, prop: p, value: show(p, v), token: tokenFor(p, v) });
    }
  }
  fs.writeFileSync(`content/ds/spec/${name}.json`, JSON.stringify({ component: name, scene: cfg.scene, generated: new Date().toISOString().slice(0, 10), rows }, null, 1));
  console.log(name, "rows", rows.length, miss.length ? `missing ${miss.join(", ")}` : "");
}
b.proc.kill();
process.exit(0);
