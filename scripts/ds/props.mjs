// /ds 부품 props 표 — 부품 코드의 타입 정의에서 이름 · 타입 · 필수 여부 · 기본값을 뽑아 content/ds/props.json
// 실행: node scripts/ds/props.mjs   (부품 props 를 고치면 다시 실행). 설명(한국어)은 문서 페이지에서 붙인다
import fs from "node:fs";

// 부품: 파일 · 함수 이름 · (타입 별칭 이름)
const LIST = {
  Btn: { file: "components/r/Btn.tsx", fn: "Btn", type: "Props" },
  SubBox: { file: "components/site/sub.tsx", fn: "SubBox" },
  MethodFaq: { file: "components/c/MethodGuide.tsx", fn: "MethodFaq" },
};

// { a: T; b?: U } 를 최상위 ; / , 기준으로 나눔(괄호 · 꺾쇠 안은 건너뜀)
function splitTop(body) {
  const out = []; let depth = 0, cur = "";
  for (const ch of body) {
    if ("{[(<".includes(ch)) depth++;
    if ("}])>".includes(ch)) depth--;
    if ((ch === ";" || ch === ",") && depth === 0) { if (cur.trim()) out.push(cur.trim()); cur = ""; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function block(src, start) {
  // start 는 '{' 위치 — 짝 맞는 '}' 까지
  let d = 0;
  for (let i = start; i < src.length; i++) { if (src[i] === "{") d++; if (src[i] === "}") { d--; if (d === 0) return src.slice(start + 1, i); } }
  return "";
}

const out = {};
for (const [name, c] of Object.entries(LIST)) {
  const src = fs.readFileSync(c.file, "utf8");
  let body = "";
  if (c.type) {
    const i = src.indexOf(`type ${c.type} =`);
    body = block(src, src.indexOf("{", i));
  }
  const fi = src.search(new RegExp(`function ${c.fn}\\s*\\(`));
  const sig = src.slice(fi, src.indexOf(")", src.indexOf("}:", fi)) + 1);
  const destr = block(sig, sig.indexOf("{"));
  if (!body) {
    const ti = sig.indexOf("}:") + 2;
    body = block(sig, sig.indexOf("{", ti));
  }
  const defaults = Object.fromEntries(splitTop(destr).map((p) => p.split("=").map((x) => x.trim())).filter((p) => p.length === 2));
  out[name] = {
    file: c.file,
    props: splitTop(body).map((p) => {
      const m = p.match(/^(\w+)(\?)?\s*:\s*([\s\S]+)$/);
      if (!m) return null;
      return { name: m[1], type: m[3].replace(/\s+/g, " ").trim(), required: !m[2], default: defaults[m[1]] ?? null };
    }).filter(Boolean),
  };
}
fs.writeFileSync("content/ds/props.json", JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out)) console.log(k, v.props.map((p) => `${p.name}${p.required ? "" : "?"}: ${p.type}${p.default ? ` = ${p.default}` : ""}`).join(" | "));
