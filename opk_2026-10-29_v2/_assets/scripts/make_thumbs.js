// 카드용 작은 사진 — public/media 의 jpg · png · webp 를 짧은 쪽 1200px webp 로 public/media/thumb/ 에 같은 경로로 저장.
// 카드 · 사진 칸은 가로 사진을 세로(4:5 · 3:4)로 잘라 쓰므로 짧은 쪽 기준 — 가로 1000px 기준이면 잘린 폭이 450px 남짓이라 흐려 보였다(2026-10-28).
// 실행: node _assets/scripts/make_thumbs.js  (사진을 바꾸거나 추가하면 다시 실행)
const sharp = require("sharp"), fs = require("fs"), path = require("path");
const root = "public/media", outRoot = "public/media/thumb";
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (path.join(d, e.name) === path.normalize(outRoot) ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]));
(async () => {
  let n = 0, size = 0;
  for (const f of walk(root).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
    const out = path.join(outRoot, path.relative(root, f)).replace(/\.\w+$/, ".webp");
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await sharp(f, { failOn: "none" }).rotate().resize({ width: 1200, height: 1200, fit: "outside", withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(out);
    size += fs.statSync(out).size; n++;
  }
  console.log(`thumbs ${n}, ${(size / 1e6).toFixed(1)}MB`);
})();
