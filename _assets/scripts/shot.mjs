// 화면 캡처 (Claude in Chrome은 localhost에 못 붙어서) — 이 PC 크롬을 헤드리스 + CDP로 띄워 찍는다
// node _assets/scripts/shot.mjs <url> <저장 경로 앞부분> <폭> <높이> "<스크롤 Y 또는 js:식>|..." [처음 대기 ms]
// 예: node _assets/scripts/shot.mjs http://localhost:3500/ out/h 1568 880 "0|900|js:document.querySelector('.ms-menu').click()" 7000
import { spawn } from "node:child_process";
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [url, out, W = "1568", H = "880", ys = "0", wait = "6000"] = process.argv.slice(2);
const port = 9300 + Math.floor(Math.random() * 500);
const prof = mkdtempSync(join(tmpdir(), "cdp-"));
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", [
  "--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "--hide-scrollbars", `--window-size=${W},${H}`, "about:blank",
]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ver;
for (let i = 0; i < 50; i++) { try { ver = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); if (ver.length) break; } catch {} await sleep(200); }
const ws = new WebSocket(ver.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: +W, height: +H, deviceScaleFactor: 1, mobile: +W < 600 });
await send("Page.navigate", { url });
await sleep(+wait);
const list = ys.split("|");
for (let k = 0; k < list.length; k++) {
  const y = list[k];
  const r = await send("Runtime.evaluate", { expression: y.startsWith("js:") ? y.slice(3) : `window.scrollTo(0, ${y}); document.documentElement.scrollHeight`, returnByValue: true, awaitPromise: true });
  await sleep(1200);
  const s = await send("Page.captureScreenshot", { format: "jpeg", quality: 70 });
  writeFileSync(`${out}-${k}.jpg`, Buffer.from(s.result.data, "base64"));
  console.log(k, y, r.result?.result?.value);
}
ws.close(); chrome.kill();
process.exit(0);
