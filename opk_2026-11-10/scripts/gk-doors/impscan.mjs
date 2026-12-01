// 다솜 !important 규칙이 .gk 안 요소에 걸리는 곳 → 같은 요소 · 같은 속성을 정한 gk 규칙 목록: node impscan.mjs <out.json> <path...>
import { spawn } from "node:child_process"; import fs from "node:fs";
const [OUT, ...PATHS] = process.argv.slice(2);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const found = new Map(); // key: selector||prop
const orph = new Map(); // gk 규칙이 없는 (다솜 선택자, 속성)
for (const W of [1440, 390]) {
  const dbg = 9771 + (W < 600 ? 1 : 0);
  const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${dbg}`, `--window-size=${W},900`, "--user-data-dir=" + process.env.TEMP + "/cdp-imp" + dbg, "about:blank"], { stdio: "ignore" });
  let t; for (let i = 0; i < 40; i++) { try { t = await (await fetch(`http://127.0.0.1:${dbg}/json`)).json(); if (t.length) break; } catch {} await wait(300); }
  const ws = new WebSocket(t.find((x) => x.type === "page").webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); } };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await send("Emulation.setDeviceMetricsOverride", { width: W, height: 900, deviceScaleFactor: 1, mobile: W < 600 });
  for (const p of PATHS) {
    await send("Page.navigate", { url: "http://127.0.0.1:4800" + p }); await wait(8000);
    const r = await send("Runtime.evaluate", { returnByValue: true, expression: `(() => {
      const gk = document.querySelector('.gk'); if (!gk) return [];
      const flat = (rules, out) => { for (const r of rules) { if (r.cssRules && !(r instanceof CSSStyleRule)) { if (r.media && !matchMedia(r.media.mediaText).matches) continue; if (r.conditionText && r instanceof CSSSupportsRule) {} flat(r.cssRules, out); } else if (r instanceof CSSStyleRule) out.push(r); } return out; };
      const all = []; for (const s of document.styleSheets) { try { flat(s.cssRules, all); } catch (e) {} }
      const isGk = (r) => r.selectorText.includes(':not(#g1)');
      // 1) 다솜 !important (gk 아닌 규칙) 이 .gk 안 요소에 걸리는 (요소, 속성)
      const hits = new Map(); // element -> Set(prop)
      const src = new Map(); // element||prop -> 다솜 선택자
      for (const r of all) { if (isGk(r)) continue; const st = r.style; const props = []; for (let i = 0; i < st.length; i++) props.push([st[i], st.getPropertyPriority(st[i]) === 'important']); if (!props.length) continue;
        let els; try { els = gk.querySelectorAll(r.selectorText); } catch (e) { continue; }
        for (const el of els) { if (!hits.has(el)) hits.set(el, new Set()); props.forEach(([p, imp]) => { if (imp) hits.get(el).add(p); src.set(el, (src.get(el) || []).concat([[r.selectorText, p, imp]])); }); } }
      // gak 이 이미 !important 로 정한 (요소, 속성)은 올리지 않음 — 그 gak 규칙이 이미 다솜을 이김(아이디 5개)
      const gkImpRules = all.filter((r) => isGk(r));
      const gkImp = (el, p) => gkImpRules.some((r) => { if (r.style.getPropertyPriority(p) !== 'important') return false; try { return el.matches(r.selectorText); } catch (e) { return false; } });
      for (const [el, ps] of hits) for (const p of [...ps]) if (gkImp(el, p)) ps.delete(p);
      // 2) 그 요소 · 속성을 정한 gk 규칙 (그 요소에 맞는 것만)
      const out = [];
      for (const r of all) { if (!isGk(r)) continue; const st = r.style; const props = []; for (let i = 0; i < st.length; i++) if (st.getPropertyPriority(st[i]) !== 'important') props.push(st[i]); if (!props.length) continue;
        for (const [el, ps] of hits) { let ok = false; try { ok = el.matches(r.selectorText); } catch (e) {} if (!ok) continue; for (const p of props) if (ps.has(p)) out.push([r.selectorText, p]); } }
      // 2-1) 닫힘: 올린 (gk 규칙, 속성) 이 걸리는 다른 요소에서도 같은 속성을 정한 gk 규칙을 함께 올림 — gak 끼리의 순서 유지
      const gkRules = all.filter(isGk);
      const setsProp = (r, p) => { const st = r.style; for (let i = 0; i < st.length; i++) if (st[i] === p && st.getPropertyPriority(p) !== 'important') return true; return false; };
      const keyOf = (r, p) => r.selectorText + '||' + p;
      const done = new Set(out.map(([s, p]) => s + '||' + p));
      const queue = gkRules.flatMap((r) => { const ps = []; const st = r.style; for (let i = 0; i < st.length; i++) if (done.has(keyOf(r, st[i]))) ps.push([r, st[i]]); return ps; });
      let guard = 0;
      while (queue.length && guard++ < 20000) {
        const [r, p] = queue.shift();
        let els; try { els = gk.querySelectorAll(r.selectorText); } catch (e) { continue; }
        for (const el of els) { if (gkImp(el, p)) continue; for (const r2 of gkRules) { if (!setsProp(r2, p)) continue; const k = keyOf(r2, p); if (done.has(k)) continue; let ok = false; try { ok = el.matches(r2.selectorText); } catch (e) {} if (!ok) continue; done.add(k); out.push([r2.selectorText, p]); queue.push([r2, p]); } }
      }
      const covered = new Set(); for (const r of all) { if (!isGk(r)) continue; for (const [el, ps] of hits) { let ok = false; try { ok = el.matches(r.selectorText); } catch (e) {} if (!ok) continue; const st = r.style; for (let i = 0; i < st.length; i++) if (ps.has(st[i])) covered.add(el); } }
      const orphan = []; for (const [el, list] of src) { for (const [sel, p, imp] of list) { if (p.startsWith("--") || el.style.getPropertyValue(p) !== "") continue; let has = false; for (const r of all) { if (!isGk(r)) continue; let ok=false; try { ok = el.matches(r.selectorText); } catch(e){} if (ok && r.style.getPropertyValue(p) !== "") { has = true; break; } } if (!has) orphan.push([sel, p, imp]); } }
      return { out, orphan };
    })()` });
    const v = r.result.value || { out: [], orphan: [] }; for (const [sel, prop] of v.out) found.set(sel + "||" + prop, [sel, prop]); for (const [sel, prop, imp] of v.orphan) orph.set(sel + "||" + prop, [sel, prop, imp]);
    console.log(W, p, "pairs so far", found.size);
  }
  chrome.kill();
}
fs.writeFileSync(OUT, JSON.stringify([...found.values()], null, 1));
fs.writeFileSync(OUT.replace(/.json$/, "-orph.json"), JSON.stringify([...orph.values()], null, 1));
