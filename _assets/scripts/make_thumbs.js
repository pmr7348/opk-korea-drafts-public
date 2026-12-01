// 카드용 작은 사진 — public/media 의 jpg · png · webp 를 가로 1000px webp 로 public/media/thumb/ 에 같은 경로로 저장.
// 카드(약 460px 폭, 레티나 2배)에는 원본(2496px) 대신 이걸 쓴다 → lib/thumb.ts 의 thumb()
// 실행: node _assets/scripts/make_thumbs.js  (사진을 바꾸거나 추가하면 다시 실행)
const sharp = require("sharp"), fs = require("fs"), path = require("path");
const root = "public/media", outRoot = "public/media/thumb";
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (path.join(d, e.name) === path.normalize(outRoot) ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]));
(async () => {
  let n = 0, size = 0;
  for (const f of walk(root).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
    const out = path.join(outRoot, path.relative(root, f)).replace(/\.\w+$/, ".webp");
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await sharp(f, { failOn: "none" }).rotate().resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 76, effort: 5 }).toFile(out);
    size += fs.statSync(out).size; n++;
  }
  console.log(`thumbs ${n}, ${(size / 1e6).toFixed(1)}MB`);
})();
