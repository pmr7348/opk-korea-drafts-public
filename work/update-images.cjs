const fs=require('fs'),path=require('path');
const replace={'/media/factory-1.jpg':'/media/generated/design-studio.webp','/media/factory-2.jpg':'/media/generated/precision-detail.webp','/media/factory-3.jpg':'/media/generated/precision-detail.webp','/media/factory-4.jpg':'/media/generated/design-studio.webp','/media/showroom.jpg':'/media/generated/gallery-wide.webp','/media/de/hardware-poster.jpg':'/media/generated/design-studio.webp','/media/de/perfect-europe-hw.jpg':'/media/generated/precision-detail.webp','/media/card-hardware.jpg':'/media/generated/precision-detail.webp'};
function walk(dir){for(const ent of fs.readdirSync(dir,{withFileTypes:true})){let p=path.join(dir,ent.name);if(ent.isDirectory())walk(p);else if(/\.(tsx?|css)$/.test(p)){let s=fs.readFileSync(p,'utf8'),o=s;for(const [a,b] of Object.entries(replace))s=s.split(a).join(b);if(s!==o)fs.writeFileSync(p,s);}}}
for(const p of ['app','components','content'])walk(p);
let p='app/(site)/page.tsx',s=fs.readFileSync(p,'utf8');s=s.replace('slides={["/media/home/space.jpg", "/media/doors/perfect-sliding-2.jpg", "/media/doors/hidden-hanger-2.jpg", "/media/doors/pivot-1.jpg"]}','slides={["/media/generated/sliding-wide.webp", "/media/generated/biparting-wide.webp", "/media/generated/gallery-wide.webp", "/media/generated/pivot-wide.webp"]}');fs.writeFileSync(p,s);
p='content/site.ts';s=fs.readFileSync(p,'utf8');s=s.replace('photo: "/media/sys-3-doors.jpg"','photo: "/media/generated/sliding-wide.webp"').replace('photo: "/media/hero-poster.jpg"','photo: "/media/generated/gallery-wide.webp"');
const marker='export const getMethod =';s=s.replace(marker,`/** Wide compositions for page banners; square cards keep their original imagery. */
export const bannerImage: Record<string, string> = {
  "perfect-sliding": "/media/generated/sliding-wide.webp",
  "two-panel-sliding": "/media/doors/stage-two-panel-sliding.jpg",
  "bi-parting-sliding": "/media/generated/biparting-wide.webp",
  pocket: "/media/doors/stage-pocket.jpg",
  "hidden-hanger": "/media/doors/stage-hidden-hanger.jpg",
  folding: "/media/generated/folding-wide.webp",
  pivot: "/media/generated/pivot-wide.webp",
  swing: "/media/generated/swing-wide.webp",
};
${marker}`);fs.writeFileSync(p,s);
p='app/(site)/doors/[method]/page.tsx';s=fs.readFileSync(p,'utf8').replace('import { cardImage,','import { bannerImage, cardImage,').replace('src={cardImage[m.slug] ?? ds[0].image.src}','src={bannerImage[m.slug] ?? ds[0].image.src}');fs.writeFileSync(p,s);
p='app/(site)/brand/care/page.tsx';s=fs.readFileSync(p,'utf8').split('/media/sys-pocket-hidden.jpg').join('/media/doors/pocket-1.jpg');fs.writeFileSync(p,s);
p='app/(site)/brand/company/page.tsx';s=fs.readFileSync(p,'utf8').replace('alt="OPK 본사 연구 · 설계실"','alt="도어 시스템 설계와 소재 연출"');fs.writeFileSync(p,s);
