const fs=require('fs'), sharp=require('sharp');
const dir='C:/Users/<user>/.codex/generated_images/01a17ba7-0336-7d72-b548-b320eb542366';
const map={'sliding-wide':'exec-29e704a3-24df-45b0-94f3-5ae18bd88e7d.png','design-studio':'exec-4ff063f5-53bd-4718-beb6-664c1414e247.png','precision-detail':'exec-8d9cb619-81a0-4629-b295-42e6a4b90867.png','pivot-wide':'exec-65424890-f74c-4de2-8e24-7bce7b9795fc.png','gallery-wide':'exec-e17a3852-a077-4448-9dc9-b81fc61ee3c1.png','biparting-wide':'exec-19be7923-809d-4d99-91a1-cf557e6601ee.png'};
(async()=>{fs.mkdirSync('public/media/generated',{recursive:true});for(const [n,p] of Object.entries(map))await sharp(dir+'/'+p).webp({quality:90}).toFile('public/media/generated/'+n+'.webp');})();
