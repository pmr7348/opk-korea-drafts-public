/**
 * 11-19 QA 3차: 컬러 토큰 — 거의 같은 색을 다솜 기준 색 하나로 모음 (글자 · 바탕 · 선 따로).
 * 기준 색에서 가까운(RGB 거리 ≤ 34) 색만 바꾸고, 먼 색(사진 위 글자 · 오류 빨강 · 특수 색)은 그대로 둔다.
 * 쓰는 곳: scripts/gk-doors/gkcss.cjs(gak 변환 때) · scripts/tokens/apply-colors.cjs(다솜 CSS 한 번 정리)
 */
const PALETTE = {
  // 글자: 검정 · 진회색 · 회색 · 중간 회색 · 옅은 회색 · 흐린 회색 · 흰색 · 초록 3 · 오류
  text: ["#151715", "#333333", "#555555", "#666666", "#999999", "#cccccc", "#ffffff", "#6eb92b", "#4a8a1a", "#a9dc7b", "#e5484d"],
  // 바탕: 흰색 · 베이지 · 진한 베이지(사진 자리) · 회색 2 · 선 회색 · 옅은 초록 · 검정 · 초록 2
  bg: ["#ffffff", "#f5f4f1", "#ecebe7", "#f5f5f5", "#efefef", "#e1e1e1", "#eef5e7", "#151715", "#6eb92b", "#4a8a1a"],
  // 선: 옅은 선 · 진한 선 · 회색 선 · 검정 · 흰색 · 초록 2
  border: ["#e1e1e1", "#cccccc", "#999999", "#151715", "#ffffff", "#6eb92b", "#4a8a1a"],
};
const LIMIT = 34;

const rgb = (h) => { h = h.slice(1); if (h.length === 3) h = h.split("").map((c) => c + c).join(""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const CANON = Object.fromEntries(Object.entries(PALETTE).map(([k, l]) => [k, l.map((h) => [h, rgb(h)])]));

function nearest(hex, kind) {
  const c = rgb(hex); let best = null, bd = 1e9;
  for (const [h, v] of CANON[kind]) { const d = dist(c, v); if (h === "#ffffff" && d > 0) continue; /* 거의 흰 색은 흰색으로 모으지 않음 — 흰 바탕 위 카드 · 선이 사라짐 */ if (d < bd) { bd = d; best = h; } }
  return bd <= LIMIT ? best : null;
}
function kindOf(prop) {
  if (prop === "color" || prop === "-webkit-text-fill-color" || prop === "caret-color") return "text";
  if (prop === "background" || prop === "background-color") return "bg";
  if (/^(border|outline|column-rule|text-decoration)/.test(prop) || prop === "box-shadow") return "border";
  return null;
}
const stats = new Map();
/** 선언 하나의 값에서 #hex 를 기준 색으로 바꿔 돌려줌 (CSS 변수 · 그 밖 속성은 그대로) */
function mapValue(prop, value) {
  const kind = kindOf(prop); if (!kind) return value;
  return value.replace(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g, (m) => {
    const low = m.toLowerCase(); const n = nearest(low, kind);
    if (!n) return m;
    const full = "#" + rgb(low).map((x) => x.toString(16).padStart(2, "0")).join("");
    if (n === full) return m;
    const k = `${kind} ${full}→${n}`; stats.set(k, (stats.get(k) || 0) + 1);
    return n;
  });
}
module.exports = { PALETTE, mapValue, stats };
