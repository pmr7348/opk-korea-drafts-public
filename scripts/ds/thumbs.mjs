// /ds 컴포넌트 개요 카드 그림 — /ds-frame/thumb-<부품> 을 찍어 public/ds/thumbs/<부품>.webp (960×600)
// 실행: (개발 서버 3500 켠 채) node scripts/ds/thumbs.mjs [부품...]
import { spawn } from "node:child_process";
import fs from "node:fs";
import sharp from "sharp";

const BASE = process.env.DS_BASE || "http://localhost:3500";
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const ALL = ["button", "chip-tabs", "tabs", "header", "text-field", "select", "checkbox", "day-eve", "card", "door-card", "section-head", "stats", "accordion", "badge", "callout", "compare", "chip", "date-picker", "attachment", "side-panel", "footer", "dropdown", "step-form", "home-slides"];
const WIDE = new Set(["header", "footer", "side-panel", "step-form", "home-slides"]); // 넓게 그려 줄임(PC 헤더)
const MID = new Set(["section-head"]); // 960 폭(PC 배치)
const want = process.argv.slice(2).length ? process.argv.slice(2) : ALL;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9795;
const proc = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, "--window-size=1280,800", `--user-data-dir=${process.env.TEMP || "/tmp"}/cdp-thumb-${Date.now()}`, "about:blank"], { stdio: "ignore" });
let t; for (let i = 0; i < 40; i++) { try { t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (t.length) break; } catch {} await wait(300); }
const ws = new WebSocket(t.find((x) => x.type === "page").webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
fs.mkdirSync("public/ds/thumbs", { recursive: true });
for (const name of want) {
  const [w, h, k] = WIDE.has(name) ? [1280, 800, 1.5] : MID.has(name) ? [960, 600, 2] : [640, 400, 3];
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: k, mobile: false });
  await send("Page.navigate", { url: `${BASE}/ds-frame/thumb-${name}` });
  await wait(4500);
  await send("Runtime.evaluate", { expression: "document.querySelectorAll('nextjs-portal').forEach((e) => e.remove())" }); // 개발 표시 빼고
  const s = await send("Page.captureScreenshot", { format: "png" });
  await sharp(Buffer.from(s.data, "base64")).resize(960, 600, { fit: "cover" }).webp({ quality: 82 }).toFile(`public/ds/thumbs/${name}.webp`);
  console.log("thumb", name);
}
proc.kill();
process.exit(0);
