// world-atlas land-110m (TopoJSON) → 1° 격자 육지 비트맵 (base64) (예전 지도 부품용, 지금 사이트에선 안 씀)
const fs = require("fs"), path = require("path");
const sharp = require(path.resolve("node_modules/sharp"));
const topo = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const [sx, sy] = topo.transform.scale, [tx, ty] = topo.transform.translate;
const arcs = topo.arcs.map((a) => { let x = 0, y = 0; return a.map(([dx, dy]) => [(x += dx) * sx + tx, (y += dy) * sy + ty]); });
const ring = (ids) => ids.flatMap((i, k) => { const a = i < 0 ? arcs[~i].slice().reverse() : arcs[i]; return k ? a.slice(1) : a; });
const W = 1440, H = 720; // 0.25° 로 그린 뒤 1° 칸마다 샘플
let d = "";
for (const g of topo.objects.land.geometries) {
  const polys = g.type === "Polygon" ? [g.arcs] : g.arcs;
  for (const p of polys) for (const r of p) {
    // 날짜변경선(±180°)을 넘는 고리는 경도를 이어 붙인 뒤(unwrap) 왼쪽 · 오른쪽으로 한 벌씩 더 그린다 — 안 그러면 화면을 가로지르는 띠가 생김
    const pts = ring(r);
    for (let k = 1; k < pts.length; k++) { let dl = pts[k][0] - pts[k - 1][0]; while (dl > 180) { pts[k][0] -= 360; dl -= 360; } while (dl < -180) { pts[k][0] += 360; dl += 360; } }
    for (const off of [-360, 0, 360]) d += "M" + pts.map(([lo, la]) => `${((lo + off + 180) / 360 * W).toFixed(1)} ${((90 - la) / 180 * H).toFixed(1)}`).join("L") + "Z";
  }
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#000"/><path d="${d}" fill="#fff" fill-rule="nonzero"/></svg>`;
sharp(Buffer.from(svg)).raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
  const cols = 360, rows = 180, bits = new Uint8Array(Math.ceil(cols * rows / 8));
  let n = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const px = Math.floor((c + 0.5) * W / cols), py = Math.floor((r + 0.5) * H / rows);
    if (data[(py * info.width + px) * info.channels] > 127) { const i = r * cols + c; bits[i >> 3] |= 1 << (i & 7); n++; }
  }
  const b64 = Buffer.from(bits).toString("base64");
  fs.writeFileSync(process.argv[3], `/**\n * 세계 육지 1° 격자 (360 × 180, 행 = 북위 89.5° → 남위 89.5°, 열 = 서경 179.5° → 동경 179.5°) — 비트 1 = 육지.\n * 출처: world-atlas@2.0.2 land-110m (Natural Earth, 퍼블릭 도메인). 만든 스크립트: _assets/scripts/build_land.cjs\n */\nexport const LAND_COLS = 360;\nexport const LAND_ROWS = 180;\nexport const LAND_B64 = "${b64}";\n`);
  console.log("land cells", n, "b64", b64.length);
});
