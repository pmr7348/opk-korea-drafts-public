import data from "./tokens.json";

/** /ds 문서용 토큰 — scripts/ds/tokens.mjs 가 app/opk-tokens.css 에서 만든 tokens.json 을 읽음 */
export type Token = { name: string; raw: string; note: string; group: string; value: string; ref: string | null };
// 화면 문구 규칙(가운뎃점 금지) — 토큰 파일 주석의 「 · 」는 문서에서 「 / 」로 보여 줌
export const TOKENS = (data.tokens as Token[]).map((t) => ({ ...t, note: t.note.replace(/\d{2}-\d{2}\s*시각 QA V\d+:\s*/g, "").replace(/\s*·\s*/g, " / ") }));
export const TOKENS_SOURCE = data.source;
export const TOKENS_DATE = data.generated;

export const tokensBy = (prefix: string) => TOKENS.filter((t) => t.name.startsWith(prefix));
export const token = (name: string) => TOKENS.find((t) => t.name === name);
export const short = (name: string) => name.replace(/^--opk-/, "");

/** rem → px (16 기준) */
export const px = (v: string) => {
  const m = v.match(/^([\d.]+)rem$/);
  return m ? `${Math.round(parseFloat(m[1]) * 16 * 10) / 10}px` : v;
};

// WCAG 대비 — #rgb / #rrggbb
const lin = (c: number) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const lum = (hex: string) => {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((x) => x + x).join("");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};
export const isHex = (v: string) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v);
export const contrast = (a: string, b = "#ffffff") => {
  if (!isHex(a) || !isHex(b)) return null;
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100;
};
/** 글자 기준 등급 — AA 4.5 / 큰 글자 · UI 3 */
export const grade = (r: number | null) => (r == null ? "" : r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "큰 글자 / UI" : "장식만");
