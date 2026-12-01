// 사이트 사진 압축 — 같은 파일 이름 · 형식 그대로 다시 저장 (코드 수정 없음). 원본은 _assets/original-images 에 보관.
// 해상도는 그대로, 가로 2560px 넘는 사진만 2560으로(3D 파노라마는 4096 유지). 더 작아질 때만 바꾼다.
// 실행: node _assets/scripts/compress_images.js
const sharp = require("sharp"), fs = require("fs"), path = require("path");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = [...walk("public/media"), ...walk("public/models/opk/tex"), "public/models/opk/forest.webp", "public/models/opk/street.webp", "public/models/opk/city.webp"].filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
(async () => {
  let before = 0, after = 0, changed = 0;
  for (const f of files) {
    const buf = fs.readFileSync(f);
    const pano = f.includes("models/opk/") && !f.includes("/tex/");
    const max = pano ? 4096 : 2560;
    const img = sharp(buf, { failOn: "none" }).rotate();
    const m = await img.metadata();
    let p = img.resize({ width: Math.min(m.width, max), withoutEnlargement: true });
    const ext = path.extname(f).toLowerCase();
    if (ext === ".png") p = p.png({ compressionLevel: 9, palette: !m.hasAlpha || true, quality: 90, effort: 10 });
    else if (ext === ".webp") p = p.webp({ quality: 80, effort: 6, smartSubsample: true });
    else p = p.jpeg({ quality: 82, mozjpeg: true, progressive: true, chromaSubsampling: "4:2:0" });
    const out = await p.toBuffer();
    before += buf.length;
    if (out.length < buf.length * 0.95) {
      const bak = path.join("_assets/original-images", path.relative("public", f));
      fs.mkdirSync(path.dirname(bak), { recursive: true });
      if (!fs.existsSync(bak)) fs.writeFileSync(bak, buf);
      fs.writeFileSync(f, out);
      after += out.length; changed++;
    } else after += buf.length;
  }
  console.log(`files ${files.length}, changed ${changed}, ${(before / 1e6).toFixed(1)}MB -> ${(after / 1e6).toFixed(1)}MB`);
})();
