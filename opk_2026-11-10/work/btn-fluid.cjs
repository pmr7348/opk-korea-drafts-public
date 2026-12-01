// 11-13: 큰 화면에서 글자는 커졌는데 버튼 높이 · 안쪽 여백은 그대로라 글자가 버튼에 꽉 차 보이던 것 →
// 버튼류 규칙(선택자에 cta · btn · -go · ctg · pill · chip · badge · ctray 등)의 height · min-height · padding · gap px 값을
// 글자와 같은 비율로(1440 까지 그대로, 넓으면 최대 1.3배). 휴대폰용 @media max-width 안은 그대로. 바꾸기 전 파일 work/type-backup4/
const fs = require("fs");
const path = require("path");
const FILES = [
  ...fs.readdirSync("app/(site)").filter((f) => f.endsWith(".css")).map((f) => path.join("app/(site)", f)),
  "app/globals.css",
  "components/r/top-slides.css",
];
const BTN = /(cta|btn|-go\b|\.ctg|pill|chip|\.ctray|\.fab-main|\.fab-menu|\.dl-chips|\.cf-chips|\.bd-cat|-more\b|\.mtabs a|\.ch-nav a|\.czp-fixed|link-btn)/;
const fl = (n) => (n <= 2 ? `${n}px` : `clamp(${n}px, ${+(n / 14.4).toFixed(3)}vw, ${Math.round(n * 1.3)}px)`);
const conv = (val) => val.replace(/(?<![\w.(-])(\d+(?:\.\d+)?)px(?![\w,)]*\))/g, (m, v) => fl(+v));
fs.mkdirSync("work/type-backup4", { recursive: true });
let total = 0;
for (const f of FILES) {
  const src = fs.readFileSync(f, "utf8");
  let n = 0;
  // 단순 파서: 규칙 단위로 훑으며 max-width @media 안인지 기억
  let out = "", i = 0, stack = [];
  const re = /([^{}]*)\{|\}/g;
  let m, last = 0;
  while ((m = re.exec(src))) {
    if (m[0] === "}") { stack.pop(); continue; }
    const sel = m[1].trim();
    const open = m.index + m[0].length;
    if (sel.startsWith("@")) { stack.push(sel); continue; }
    // 규칙 본문
    const close = src.indexOf("}", open);
    const body = src.slice(open, close);
    const mobile = stack.some((s) => /max-width/.test(s));
    if (!mobile && (BTN.test(sel) || /border-radius:\s*999px/.test(body) || /-acts\b/.test(sel))) {
      const nb = body.replace(/((?:^|;)\s*(?:height|min-height|padding(?:-left|-right|-top|-bottom)?|gap)\s*:\s*)([^;!]+)/g, (all, k, v) => {
        if (/clamp|calc|var|%|auto|vw|vh|em/.test(v) && !/\dpx/.test(v)) return all;
        if (/clamp|calc|var/.test(v)) return all;
        const r = conv(v);
        if (r !== v) n++;
        return k + r;
      });
      out += src.slice(last, open) + nb;
      last = close;
    }
    stack.push(null);
    re.lastIndex = close; // 다음은 } 를 만나 pop
  }
  out += src.slice(last);
  if (n) {
    fs.copyFileSync(f, path.join("work/type-backup4", f.replace(/[\\/()]/g, "_")));
    fs.writeFileSync(f, out);
  }
  total += n;
  console.log(f, n);
}
console.log("total", total);
