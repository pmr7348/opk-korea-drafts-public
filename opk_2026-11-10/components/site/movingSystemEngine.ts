// @ts-nocheck
/* 「OPK 무빙 시스템」 3D 스크롤 연출 엔진 — 원본 index.html의 스크립트를 페이지 안에서 돌도록 감쌌다. 생성: port-ms.js
 * 바뀐 점: 요소는 root 안에서 찾고, 창 이벤트 · 애니메이션 · WebGL은 dispose()에서 정리, 모델 경로는 base 기준. */
export function startMovingSystem(root: HTMLElement, base: string): () => void {
const THREE = (window as any).THREE;
const $id = (id) => root.querySelector("#" + id);
let dead = false, raf = 0;
const offs = [];
const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)); };
const S = 10;                       // 1 m in the models -> 10 scene units
const stage = $id('stage');
const track = $id('track');
const canvas = $id('gl');
const glowB = $id('glowB'), glowG = $id('glowG');
const statusEl = $id('status');
const spaceCv = $id('space'), spaceShade = $id('spaceShade'), spaceCtx = spaceCv.getContext('2d');
// closing shot: a Cycles-rendered frame sequence (hardware disappears into the ceiling track, the room and door come up)
const SEQ_N = 150, seq = []; let seqLoading = false, seqShown = -1;
function loadSeq(){ if(seqLoading) return; seqLoading = true;
  for(let i=1;i<=SEQ_N;i++){ const im = new Image(); im.decoding = 'async'; im.src = `space/s${String(i).padStart(3,'0')}.webp?v=3`; seq.push(im); } }
function drawSeq(i){
  let k = i; while(k > 0 && !(seq[k] && seq[k].complete && seq[k].naturalWidth)) k--;      // nearest frame already loaded
  const im = seq[k]; if(!im || !im.complete || !im.naturalWidth) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5), W = Math.round(stage.clientWidth*dpr), H = Math.round(stage.clientHeight*dpr);
  if(spaceCv.width !== W || spaceCv.height !== H){ spaceCv.width = W; spaceCv.height = H; seqShown = -1; }
  if(seqShown === k) return;
  const sc = Math.max(W/im.naturalWidth, H/im.naturalHeight), w = im.naturalWidth*sc, h = im.naturalHeight*sc;
  spaceCtx.drawImage(im, (W-w)/2, (H-h)/2, w, h); seqShown = k;
}

const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 2));
renderer.setClearColor(0x000000, 0);           // the stage paints the background, the canvas stays transparent
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.physicallyCorrectLights = true;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const BG_LIGHT = new THREE.Color('#f4f5f6'), BG_DARK = new THREE.Color('#060807'), BG_ROOM = new THREE.Color('#d8d4cd');
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 600);
const hemi = new THREE.HemisphereLight(0xffffff, 0xcfd3d8, 1.2); scene.add(hemi);
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4,8,6); scene.add(key, key.target);
key.castShadow = true; key.shadow.mapSize.set(2048,2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 4;
const greenL = new THREE.PointLight(0x6fd23f, 0, 40, 1.6); greenL.position.set(-4,-2,6); scene.add(greenL);
const rimL = new THREE.SpotLight(0xa8c4ff, 0, 80, 0.7, 0.8, 1.2); rimL.position.set(9,9,-5); rimL.target.position.set(3,0,0); scene.add(rimL, rimL.target);
const warm = new THREE.PointLight(0xffc98a, 0, 70, 2); warm.position.set(3.2,-9,-8); scene.add(warm);
const sideL = new THREE.DirectionalLight(0xe8f0ff, 0); scene.add(sideL, sideL.target);
const roomSun = new THREE.DirectionalLight(0xfff1e0, 0); roomSun.position.set(-30,40,80); roomSun.target.position.set(8,-12,-12); scene.add(roomSun.target); scene.add(roomSun);
roomSun.castShadow = true; roomSun.shadow.mapSize.set(2048,2048); roomSun.shadow.bias = -0.0005; roomSun.shadow.normalBias = 0.05; roomSun.shadow.radius = 6;
Object.assign(roomSun.shadow.camera,{left:-55,right:55,top:50,bottom:-50,near:1,far:240}); roomSun.shadow.camera.updateProjectionMatrix();

// ---------- groups ----------
const mover = new THREE.Group(); scene.add(mover);        // everything that slides with the door leaf
const assembly = new THREE.Group(); mover.add(assembly);  // carriage + rail (lowered onto the leaf)
const carriageG = new THREE.Group(); assembly.add(carriageG);
const railG = new THREE.Group(); assembly.add(railG);
let actBase=null; const actA=[], actB=[], ACT_SIGN=-1;   // the rail node is mirrored in x
const stopperG = new THREE.Group(); scene.add(stopperG); stopperG.visible=false;   // fixed in the track, the door slides under it
const wheelPivot = new THREE.Group(); scene.add(wheelPivot);   // hero wheel: position/heading
const wheelSpin = new THREE.Group(); wheelPivot.add(wheelSpin); // spin about the axle (local z)
const WHEEL_SLOT = new THREE.Vector3(0.031*S, 0, 0.020*S);      // camera-facing front-right slot

// ---------- materials that fade in ----------
function mat(c, o){return new THREE.MeshStandardMaterial(Object.assign({color:c, roughness:.6, metalness:0, transparent:true, opacity:0}, o||{}));}
const leafMats=[], roomMats=[];
function lm(m){m.envMapIntensity=0.25; leafMats.push(m); return m;}
function rm(m){m.envMapIntensity=0.3; roomMats.push(m); return m;}
function box(parent,w,h,d,x,y,z,m){const g=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m); g.position.set(x,y,z); g.castShadow=g.receiveShadow=true; parent.add(g); return g;}

// ---------- door leaf (hangs under the rail, slides with it) ----------
const leaf = new THREE.Group(); mover.add(leaf);
const LEAF_X=-0.05, LEAF_TOP=-0.622;   // channel floor under the clamp; the clamp's left half overhangs the door end   // leaf top profile sits on the clamp brackets (modelled in Blender)
leaf.position.set(LEAF_X,0,0);
const glassMats=[];
const jamb = new THREE.Group(); scene.add(jamb);
const jambMat = lm(mat('#34373b',{metalness:.1,roughness:.7}));   // neutral grey anodised post
box(jamb, 0.45, 22.2, 0.3, -0.83, -11.3, 0.55, jambMat);              // slim 50 x 2220 x 45 mm frame post; the closed door's left end tucks in behind it

// ---------- dark studio: stepped floor slabs lit green from the edges (exploded shots) ----------
const studio = new THREE.Group(); scene.add(studio); studio.visible=false;
const studioMats=[];
function sm(m){m.envMapIntensity=0.6; studioMats.push(m); return m;}
const slabMat = sm(mat('#16191a',{metalness:.35,roughness:.32}));
const edgeMat = sm(mat('#0d0f0e',{roughness:.8, emissive:new THREE.Color('#3c8c1c'), emissiveIntensity:1.4}));
[[-7,-6.6,-4,16,1.2,9],[9,-6.0,-7,14,1.2,8],[2,-7.4,1.5,22,1.2,6]].forEach(([x,y,z,w,h,d])=>{
  box(studio,w,h,d,x,y,z,slabMat);
  box(studio,w,h*0.9,0.04,x,y-0.02,z+d/2+0.05,edgeMat);   // green light panel on the front face
});

// ---------- interior (fades in around the installed door) ----------
const room = new THREE.Group(); scene.add(room);
const FLOOR=-22.4, CEIL=5.5, WZ=-1.6;
const concrete = rm(mat('#a9a6a1',{roughness:.95}));
const concreteLight = rm(mat('#bebbb5',{roughness:.95}));
const wallShape = new THREE.Shape(); wallShape.moveTo(-60,FLOOR); wallShape.lineTo(70,FLOOR); wallShape.lineTo(70,CEIL); wallShape.lineTo(-60,CEIL); wallShape.lineTo(-60,FLOOR);
const hole = new THREE.Path(); hole.moveTo(-0.6,FLOOR); hole.lineTo(7.0,FLOOR); hole.lineTo(7.0,-0.6); hole.lineTo(-0.6,-0.6); hole.lineTo(-0.6,FLOOR); wallShape.holes.push(hole);
const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(wallShape,{depth:0.5,bevelEnabled:false}), concrete); wall.position.z=WZ-0.5; wall.receiveShadow=true; room.add(wall);
box(room, 130, CEIL-0.7, 2.9, 5, (CEIL+0.7)/2, WZ+1.45, concreteLight);          // soffit that hides the hardware
box(room, 130, 1.4, 0.25, 5, 0.0, WZ+2.9, concreteLight);                         // fascia in front of the rail
const floorMat = rm(mat('#cfcac2',{roughness:.85}));
const floor = new THREE.Mesh(new THREE.PlaneGeometry(200,80), floorMat); floor.rotation.x=-Math.PI/2; floor.position.set(5,FLOOR,20); floor.receiveShadow=true; room.add(floor);
const rug = new THREE.Mesh(new THREE.PlaneGeometry(42,16), rm(mat('#ebe8e2',{roughness:1}))); rug.rotation.x=-Math.PI/2; rug.position.set(4,FLOOR+0.02,11); rug.receiveShadow=true; room.add(rug);
// warm room behind the opening
const backMat = rm(mat('#ffe2b8',{roughness:1, emissive:new THREE.Color('#ffbf73'), emissiveIntensity:0}));
const back = new THREE.Mesh(new THREE.PlaneGeometry(22,30), backMat); back.position.set(3.2,-8,-12); room.add(back);
box(room, 22, 0.2, 12, 3.2, FLOOR, -7, rm(mat('#b59a7c',{roughness:.7})));
box(room, 5, 9, 3, 6.5, FLOOR+4.5, -10, rm(mat('#6b5644',{roughness:.6})));
// wood slat panel on the wall
const wood = rm(mat('#8a5c3b',{roughness:.55}));
for(let i=0;i<9;i++) box(room, 1.35, 11, 0.4, -30+i*1.75, -9.5, WZ+0.1, wood);
// round wood column
const col = new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,CEIL-FLOOR,40), rm(mat('#7a4f32',{roughness:.5}))); col.position.set(-10.5,(CEIL+FLOOR)/2,WZ+1.6); col.castShadow=col.receiveShadow=true; room.add(col);
// sofa, side table and lounge chair come from furniture.gltf (modelled in Blender)

// ---------- the room around the door (real time, same layout as the Blender study; carriage origin = 0, 1 m = 10)
const SFL=-22.74, SCE=-0.372;                    // floor, and ceiling just above the door's top channel (hardware hides above it)
const space=new THREE.Group(); scene.add(space); space.visible=false;
const ceilRig=new THREE.Group(); space.add(ceilRig);   // lowers into place over the hardware
function smat(c,o){ return new THREE.MeshStandardMaterial(Object.assign({color:new THREE.Color(c).convertSRGBToLinear(),roughness:.88,metalness:0,envMapIntensity:.6},o||{})); }
function sbox(par,x0,x1,y0,y1,z0,z1,m){ const g=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0),m); g.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2); g.castShadow=g.receiveShadow=true; par.add(g); return g; }
const GLASS_DARK=new THREE.Color('#05070a'), GLASS_ROOM=new THREE.Color('#6f7a80').convertSRGBToLinear();
const sPlaster=smat('#eeeeec',{emissive:0xffffff,emissiveIntensity:0}), sGrey=smat('#6f7275',{roughness:.75}), sCeil=smat('#f4f4f2',{roughness:.95,emissive:0xffffff,emissiveIntensity:0}), sBlack=smat('#0d0d0e',{roughness:.5}),
      sBronze=smat('#6a5848',{metalness:1,roughness:.3,envMapIntensity:1}), sTrack=smat('#4a3d32',{metalness:1,roughness:.38,envMapIntensity:1}),
      sWalnut=smat('#6b4a33',{roughness:.55}), sBack=smat('#e8e6e2'), sLed=new THREE.MeshBasicMaterial({color:0xffffff}),
      sLightbox=new THREE.MeshBasicMaterial({color:0xf3f6fa}), sSwitch=smat('#141414',{roughness:.3});
// the installed door: wall, ceiling with the recessed track (hides the hardware), floor. Nothing behind the opening, so
// pushing into it ends on black. Every surface fades up out of the dark while the camera draws back (no pop-in).
const roomFade=[sPlaster,sGrey,sCeil,sTrack,sSwitch,sLed];
const SXL=-0.45, SXR=16.2, SZF=0.4, SZB=-1.0;
const tcv=document.createElement('canvas'); tcv.width=1024; tcv.height=512; const tg=tcv.getContext('2d');
tg.fillStyle='#a19e99'; tg.fillRect(0,0,1024,512);
for(let r=0;r<2;r++) for(let c=-1;c<3;c++){ const x=c*512+(r%2?256:0), y=r*256; tg.fillStyle=((r+c)&1)?'#c2bfba':'#bab7b1'; tg.fillRect(x+2,y+2,508,252); }
const ftex=new THREE.CanvasTexture(tcv); ftex.wrapS=ftex.wrapT=THREE.RepeatWrapping; ftex.encoding=THREE.sRGBEncoding; ftex.anisotropy=8; ftex.repeat.set(66/24,50/12);
const sFloor=new THREE.MeshStandardMaterial({map:ftex,roughness:.38,metalness:0,envMapIntensity:.7}); roomFade.push(sFloor);
{ const fl=new THREE.Mesh(new THREE.PlaneGeometry(66,50),sFloor); fl.rotation.x=-Math.PI/2; fl.position.set(11,SFL,25.4); fl.receiveShadow=true; space.add(fl); }
sbox(space,-22,SXL,SFL,SCE+0.6,SZB,SZF,sPlaster); sbox(space,SXR,44,SFL,SCE+0.6,SZB,SZF,sPlaster);
sbox(space,SXL,-0.25,SFL,SCE,SZB,SZF,sTrack); sbox(space,16.0,SXR,SFL,SCE,SZB,SZF,sTrack);
sbox(space,-22.05,-21.55,SFL,SCE+0.6,SZF,50,sGrey);
sbox(space,22.45,23.25,SFL+11,SFL+11.8,SZF,SZF+0.06,sSwitch);
sbox(space,-22,44,SCE,SCE+0.6,0.38,50,sCeil);
sbox(space,-0.6,16.6,SCE-0.03,SCE+0.02,0.24,0.38,sTrack); sbox(space,-0.6,16.6,SCE-0.03,SCE+0.02,-0.98,-0.84,sTrack); sbox(space,-0.6,16.6,SCE-0.03,SCE+0.6,-0.335,-0.265,sTrack);
sbox(space,-0.6,16.6,SCE+0.55,SCE+0.6,-0.98,0.38,sTrack);
sbox(space,-21,43,SCE-0.02,SCE,3.9,4.0,sLed);
{ const cv=document.createElement('canvas'); cv.width=512; cv.height=512; const x=cv.getContext('2d'); x.fillStyle='#050605'; x.fillRect(0,0,512,512);
  const g=x.createRadialGradient(256,640,40,256,640,460); g.addColorStop(0,'rgba(122,182,72,0.55)'); g.addColorStop(1,'rgba(122,182,72,0)'); x.fillStyle=g; x.fillRect(0,0,512,512);
  const tx=new THREE.CanvasTexture(cv); tx.encoding=THREE.sRGBEncoding; const bm=new THREE.MeshBasicMaterial({map:tx}); roomFade.push(bm);
  const bd=new THREE.Mesh(new THREE.PlaneGeometry(22,26),bm); bd.position.set(8,(SFL+SCE)/2,-7); space.add(bd); }
roomFade.forEach(m=>{ m.transparent=true; m.opacity=0; });
const backL=new THREE.PointLight(0xfff2e2,0,90,1.6); backL.position.set(9,1,-24); space.add(backL);

// ---------- rail length ----------
// the damper rail is drawn 10% shorter than the 3D source (830 -> ~747 mm overall)
const RAIL_X0=0.066, RAIL_CUT=0.083;
const RAIL_K=(0.695-RAIL_X0-RAIL_CUT)/(0.695-RAIL_X0);
const STRETCH=/^(Rail_Channel|Rail_FrontLip|Rail_Rivets)/;
function shortenRail(root){
  const top=root.getObjectByName('Rail') || root;            // the model also carries an empty helper node next to Rail
  top.children.forEach(o=>{
    if(o.isMesh){
      const g=o.geometry; g.computeBoundingBox();
      if(STRETCH.test(o.name)){ const a=g.attributes.position; for(let i=0;i<a.count;i++){const x=a.getX(i); if(x>RAIL_X0) a.setX(i,RAIL_X0+(x-RAIL_X0)*RAIL_K);} a.needsUpdate=true; g.computeBoundingBox(); g.computeBoundingSphere(); }
      else { const cx=(g.boundingBox.min.x+g.boundingBox.max.x)/2; if(cx>RAIL_X0+0.02) g.translate((cx-RAIL_X0)*(RAIL_K-1),0,0); }
    } else {
      const cx=o.position.x; if(cx>RAIL_X0+0.02) o.position.x+= (cx-RAIL_X0)*(RAIL_K-1);
    }
  });
}

// ---------- exploded view: every part gets a pivot at its own centre and a flight offset ----------
const parts=[];
let seed=7; const rnd=(a,b)=>{seed=(seed*16807)%2147483647; return a+(b-a)*(seed/2147483647);};
function addParts(nodes, k=1, mode='free'){
  nodes.forEach(o=>{
    if(o.isMesh){
      const g=o.geometry; g.computeBoundingBox(); const c=new THREE.Vector3(); g.boundingBox.getCenter(c);
      g.translate(-c.x,-c.y,-c.z); o.position.add(c.clone().multiply(o.scale).applyQuaternion(o.quaternion));
      g.computeBoundingBox();
    }
    const size=new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3()).length();
    const calm=Math.min(1, 0.08/Math.max(size,0.01));            // long parts barely rotate
    o.userData.base={p:o.position.clone(), r:o.rotation.clone()};
    const prof={carriage:[0.010,0,0.025,0.5], rail:[0.006,0.045,0.07,0.5], hanger:[0.03,0.05,0.11,1.2], free:[0.07,0.04,0.2,1.3]}[mode];
    o.userData.off=new THREE.Vector3(rnd(-prof[0],prof[0]), rnd(prof[1],prof[2]), rnd(-prof[0],prof[0])).multiplyScalar(k);
    o.userData.rot=new THREE.Vector3(rnd(-prof[3],prof[3])*calm, rnd(-prof[3],prof[3])*calm, rnd(-prof[3],prof[3])*calm);
    parts.push(o);
  });
}
function explode(e){
  parts.forEach(o=>{const b=o.userData.base, f=o.userData.off, r=o.userData.rot;
    o.position.set(b.p.x+f.x*e, b.p.y+f.y*e, b.p.z+f.z*e);
    o.rotation.set(b.r.x+r.x*e, b.r.y+r.y*e, b.r.z+r.z*e);});
}

// ---------- load models ----------
let h2Ref=null, cbRef=null;
const loader = new THREE.GLTFLoader();
function load(url){return new Promise((res,rej)=>loader.load(url,g=>res(g.scene),undefined,rej));}
const TIRE_GREEN = new THREE.Color('#5c9a30').convertSRGBToLinear();   // reads as the logo green (#7ab648) after lighting
function tune(root){root.traverse(o=>{if(o.isMesh){o.castShadow=true; o.receiveShadow=true; const m=o.material; if(m){m.envMapIntensity=1.1;
  if(m.name==='Rubber_Black'){m.color.copy(TIRE_GREEN); m.roughness=0.4;}
  if(m.name==='Stainless_Satin'){m.envMapIntensity=0.55;}   /* keep the long rail from blowing out to flat white */
}}}); root.scale.setScalar(S); return root;}
let ready=false; const heroMats=[], hangers=[], guides=[], revealMats=[];
Promise.all(['wheel','carriage','rail','hanger','leaf','furniture','stopper','guide','carriage_b'].map(n=>load(`${base}${n}.gltf.json?v=38`))).then(([w,c,r,hg,lf,fu,st,gd,cb])=>{
  stopperG.add(tune(st)); st.scale.y=S*1.6;   // chunkier body, like the reference close-up
  st.traverse(o=>{ if(o.isMesh && o.material.name==='Anodized_Graphite'){ o.material=o.material.clone(); o.material.color.set('#3a3d42'); o.material.envMapIntensity=1.4; } });
  shortenRail(r);
  // the green activators (and their tabs/hooks) park at the left end of their slots; the "A" set gets pushed by the stopper
  r.traverse(n=>{ if(/^Act_/.test(n.name)){ n.userData.bx=n.position.x; (/_A/.test(n.name)?actA:actB).push(n); } });
  wheelSpin.add(tune(w)); carriageG.add(tune(c)); railG.add(tune(r));
  w.traverse(o=>{if(o.isMesh){o.material=o.material.clone(); o.material.transparent=true; o.material.opacity=0; heroMats.push(o.material);}});
  // carriage: body parts + its wheels;  rail: every part of the rail node
  const cNodes=[]; c.children.forEach(n=>{ if(/^Wheel/.test(n.name)) cNodes.push(n); else n.children.forEach(k=>cNodes.push(k)); });
  const rTop=r.getObjectByName('Rail') || r;
  const RAIL_FIXED=/^(Rail_Channel|Rail_FrontLip|Rail_Rivets|Bracket_|Label|Rail_Connector)/;
  /* the carriage stays intact and floats as one unit (reference) */ addParts(rTop.children.filter(n=>!RAIL_FIXED.test(n.name)), 1, 'rail');
  // door clamp brackets: one under the carriage, one under the far trolley
  const h1=tune(hg), h2=h1.clone(); h2Ref=h2; h1.position.set(0,-0.09,0); h2.position.set(6.3,-0.09,0); assembly.add(h1,h2); hangers.push(h1,h2);
  addParts([h1,h2], S, 'hanger');
  h1.userData.off.set(-2.1, 0.25, 0.3);  h1.userData.rot.set(0.25, 0.45, 0.20);  // upper left of the carriage
  h2.userData.off.set(-3.85, 0.4, 0.25);  h2.userData.rot.set(-0.2, -0.4, -0.25);   // upper right of the carriage
  // the far end of the rail now carries the plate carriage from the video (replaces the old end trolley)
  r.traverse(n=>{ if(/^(EndTrolley|Wheel_R|Tire_R|Bearing_R|Bearing_Shield_R|Axle_Pin_R)/.test(n.name)) n.visible=false; });
  tune(cb); cb.position.set(6.45,0,0); railG.add(cb); cbRef=cb;
  addParts([cb], S, 'hanger'); cb.userData.off.set(0.2, 1.6, 0.3);  cb.userData.rot.set(0.35, -0.3, 0.12);   // floats upper right
  // floor guide roller: only part of the exploded set, it drops away when the rest assembles
  tune(gd); gd.position.set(2.5,-4.2,0); assembly.add(gd); guides.push(gd);
  addParts([gd], S, 'hanger'); gd.userData.off.set(-1.0, 4.5, 0.4); gd.userData.rot.set(0.5, 0.6, 0.2);
  // materials that fade up out of the dark around the descending carriage
  const seenM=new Set(); [railG, ...hangers, gd].forEach(g=>g.traverse(o=>{ if(o.isMesh && !seenM.has(o.material)){ seenM.add(o.material); revealMats.push(o.material);} }));
  // door leaf
  tune(lf); lf.position.y=LEAF_TOP; leaf.add(lf);
  lf.traverse(o=>{ if(o.isMesh){ o.material=o.material.clone(); o.material.envMapIntensity=0.35;
    if(/^Frame_/.test(o.material.name)){ o.material.color.set('#6a5848').convertSRGBToLinear(); o.material.metalness=1; o.material.roughness=0.3; o.material.envMapIntensity=0.9; }   // bronze anodised, same as the rendered door
    if(/Glass/.test(o.material.name)){ o.material.color.set('#2f383e').convertSRGBToLinear(); o.material.roughness=0.14; o.material.metalness=0; o.material.envMapIntensity=2.4; glassMats.push(o.material); }
    leafMats.push(o.material);} });
  { // soft diagonal reflections on the glass so it reads as glass, not a flat panel
    const cv=document.createElement('canvas'); cv.width=256; cv.height=512; const x=cv.getContext('2d');
    x.fillStyle='#000'; x.fillRect(0,0,256,512);
    const band=(c,w,a)=>{ x.save(); x.translate(128,256); x.rotate(-0.42); const g=x.createLinearGradient(c-w,0,c+w,0); g.addColorStop(0,'rgba(255,255,255,0)'); g.addColorStop(0.5,`rgba(255,255,255,${a})`); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(c-w,-600,2*w,1200); x.restore(); };
    band(-70,70,0.16); band(10,18,0.22); band(60,40,0.10);
    const vg=x.createLinearGradient(0,0,0,512); vg.addColorStop(0,'rgba(255,255,255,0.10)'); vg.addColorStop(0.5,'rgba(255,255,255,0)'); vg.addColorStop(1,'rgba(255,255,255,0.05)'); x.fillStyle=vg; x.fillRect(0,0,256,512);
    const tx=new THREE.CanvasTexture(cv); tx.encoding=THREE.sRGBEncoding;
    const sheen=new THREE.MeshBasicMaterial({map:tx, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false, opacity:0.75});
    lf.traverse(o=>{ if(o.isMesh && /Glass/.test(o.material.name)){ o.geometry.computeBoundingBox(); const bb=o.geometry.boundingBox;
      const pl=new THREE.Mesh(new THREE.PlaneGeometry(bb.max.x-bb.min.x, bb.max.y-bb.min.y), sheen); pl.position.set((bb.min.x+bb.max.x)/2,(bb.min.y+bb.max.y)/2,bb.max.z+0.0015); pl.name='GlassSheen'; o.add(pl); } });
  }
  // furniture (positions in the model's metres, root is scaled x10)
  tune(fu); fu.children.slice().forEach(n=>{
    if(n.name==='Sofa'){ n.position.set(0.245,SFL/S,-3.18); }
    if(n.name==='SideTable'){ n.position.set(1.545,SFL/S,-3.23); }
    if(n.name==='Chair'){ n.position.set(1.645,SFL/S,-1.93); n.rotation.y=2.44; }
  });
  fu.traverse(o=>{ if(o.isMesh){ o.castShadow=o.receiveShadow=true; o.material=o.material.clone(); o.material.envMapIntensity=0.5;} });
  // the fixed panel: the same door, parked on the back track
  lf.traverse(o=>{ if(/^Leaf_Handle/.test(o.name)) o.visible=false; });   // ring pulls instead of the bar handle
  const fixedG=new THREE.Group(); fixedG.position.set(7.8,0,-0.6); space.add(fixedG); const lfFixed=lf.clone(); fixedG.add(lfFixed);
  lfFixed.traverse(o=>{ if(o.isMesh){ o.material=o.material.clone(); o.material.transparent=true; o.material.opacity=0; roomFade.push(o.material);} });   // fades in with the room
  const ringGeo=new THREE.TorusGeometry(0.45,0.075,20,64);
  const sBronzeFixed=sBronze.clone(); roomFade.push(sBronzeFixed);
  [[leaf,7.1,sBronze],[fixedG,1.1,sBronzeFixed]].forEach(([g,x,m])=>[-0.11,0.11].forEach(dz=>{ const r=new THREE.Mesh(ringGeo,m); r.position.set(x,SFL+10.5,dz); r.castShadow=true; g.add(r); }));
  ready=true; statusEl.hidden=true;
}).catch(e=>{statusEl.textContent='3D 모델을 불러오지 못했어요. 새로고침해 주세요.'; console.error(e);});

// ---------- timeline helpers ----------
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const seg=(p,a,b)=>clamp((p-a)/(b-a));
const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;          // easeInOutCubic
const out=t=>1-Math.pow(1-t,3);
const inn=t=>t*t*t;
const lerp=(a,b,t)=>a+(b-a)*t;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const vl=(a,b,t)=>a.clone().lerp(b,t);
function bounce(t){ if(t<.75) return inn(t/.75); const u=(t-.75)/.25; return 1-0.06*Math.sin(Math.PI*u); }
const mixC=(a,b,t)=>a.clone().lerp(b,t);

// camera keyframes [progress, position, target]
const CAM=[
  [0.000, V(0,0,4.2),       V(0,0,0)],
  [0.150, V(0,0,4.2),       V(0,0,0)],
  [0.255, V(1.4,1.7,4.6),   V(-0.07,0,0)],
  [0.315, V(1.4,1.7,4.6),   V(-0.07,0,0)],
  [0.405, V(-8.6,-6.8,8.4), V(1.4,-3.5,0)],     // low orbit around the exploded set above the green-lit slabs
  [0.432, V(-3.6,-5.8,12.0), V(1.2,-3.3,0)],
  [0.455, V(3.8,-1.2,14.2), V(1.15,-3.0,0)],    // front-low composition: rail along the bottom, parts hanging above
  [0.480, V(3.6,-1.1,13.8), V(1.15,-2.95,0)],
  [0.535, V(8.8,3.2,17.5),  V(3.2,-0.1,0)],     // assembled: three-quarter view of the whole rail system
  [0.560, V(9.2,2.4,17.6),  V(3.2,-0.3,0)],
  [0.590, V(-1.5,-1.6,2.5), V(0.9,-0.3,-0.6)],   // push in on the rail's left end from front-low (reference): carriage, clamp, profile
  [0.660, V(-1.4,-1.5,2.7), V(0.8,-0.35,-0.6)],   // hold while the door slides in from the right and threads onto the clamps
  [0.700, V(3.6,-0.2,18),   V(3.6,-1.0,0)],     // flat side view: door pushed open
  [0.760, V(3.4,-0.2,17),   V(3.4,-1.0,0)],     // follows the door as it is pushed shut
  [0.830, V(1.6,0.0,12.5),  V(1.6,-0.6,0)],     // the damper catches: close on the stopper
  [0.840, V(1.6,0.0,12.5),  V(1.6,-0.6,0)],
  [0.868, V(4.6,-3.2,24.0), V(4.6,-4.6,0)],     // draw back (never in): the hardware settles onto the door as one unit
  [0.900, V(7.9,-10.4,44.0),V(7.9,-10.8,0)],    // the whole door, square-on, in the dark
  [0.906, V(7.9,-10.4,44.0),V(7.9,-10.8,0)],    // the door is thrown open
  [0.924, V(10.0,-5.2,14.5),V(12.2,-4.6,0)],  // the camera follows it to the far jamb
  [1.000, V(10.0,-5.2,14.5),V(12.2,-4.6,0)],  // close on the last stretch: the damper catches it before the wall
];
function camAt(p){
  for(let i=0;i<CAM.length-1;i++){const a=CAM[i],b=CAM[i+1]; if(p<=b[0]){const t=io(seg(p,a[0],b[0])); return [vl(a[1],b[1],t), vl(a[2],b[2],t)];}}
  const l=CAM[CAM.length-1]; return [l[1].clone(), l[2].clone()];
}
// copy windows [in, holdEnd] and typing windows
const SCENES=[[0.049,0.154],[0.2025,0.315],[0.37,0.465],[0.50,0.575],[0.592,0.665],[0.705,0.835],[0.922,0.964],[0.978,1.06]];
const TYPE  =[[0.0675,0.1275],[0.2175,0.2775],[0.38,0.42],[0.508,0.535],[0.60,0.625],[0.71,0.74],[0.926,0.944],[0.982,0.996]];
const sceneEls=[...root.querySelectorAll('.scene')];
const typers=sceneEls.map(el=>{
  const h=el.querySelector('h2'); const chars=[];
  [...h.childNodes].forEach(n=>{
    if(n.nodeType===3){ const f=document.createDocumentFragment();
      [...n.textContent].forEach(c=>{const sp=document.createElement('span');sp.className='ch';sp.textContent=c;f.appendChild(sp);chars.push(sp);});
      h.replaceChild(f,n);}
  });
  const caret=document.createElement('span'); caret.className='caret'; caret.setAttribute('aria-hidden','true'); h.insertBefore(caret,chars[0]);
  h.setAttribute('aria-label',chars.map(c=>c.textContent).join(''));
  return {chars, caret, n:-1, after:[...el.querySelectorAll('.eyebrow,p,.cta')]};
});
function type(i,frac){
  const t=typers[i]; const n=Math.round(frac*t.chars.length);
  if(n!==t.n){ t.chars.forEach((c,k)=>c.classList.toggle('on',k<n));
    const ref=t.chars[n]; if(ref) ref.parentNode.insertBefore(t.caret,ref); else t.chars[t.chars.length-1].after(t.caret); t.n=n; }
  t.caret.hidden = frac>=1;
}
const ticks=[...root.querySelectorAll('#ticks span')];
const logo=$id('logo'), pk=$id('pk'), oRing=$id('oRing'), heroSub=$id('heroSub'), hint=$id('hint'), oslot=$id('oslot');

// ---------- scroll ----------
let target=0, cur=0;
// 브랜드 페이지에서는 벽 로고의 o가 바퀴가 된 장면(BrandWorld)에서 이어받으므로, 「o 자리에 바퀴가 앉은」 순간(q=0.04)부터 시작한다
const P0=0.03;
function readScroll(){
  const r=track.getBoundingClientRect(); const total=track.offsetHeight-window.innerHeight;
  target=P0+(1-P0)*clamp(-r.top/total);
}
on(window,'scroll',readScroll,{passive:true});
$id('skip').addEventListener('click',()=>{
  const y=(track.getBoundingClientRect().top+window.scrollY)+track.offsetHeight-window.innerHeight; window.scrollTo({top:y,behavior:'smooth'});
});
['replay','replay2'].forEach(id=>$id(id).addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:(track.getBoundingClientRect().top+window.scrollY),behavior:'smooth'});}));
const veil=$id('veil'), gapCard=$id('gapCard'), _pv=new THREE.Vector3();
const cardCopy=$id('cardCopy'), cardCta=$id('cardCta'), cardL=cardCopy.querySelector('.l'), cardR=cardCopy.querySelector('.r'), WHITE=new THREE.Color('#ffffff');

function resize(){
  const w=stage.clientWidth,h=stage.clientHeight; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix(); readScroll();
}
on(window,'resize',resize); resize();

const tmp=new THREE.Vector3();
function screenWorld(x,y,sizePx){   // stage px -> point on the z=0 plane + wheel scale for a given on-screen diameter
  const s=stage.getBoundingClientRect();
  const cx=x/s.width*2-1, cy=-(y/s.height*2-1);
  tmp.set(cx,cy,0.5).unproject(camera); const dir=tmp.sub(camera.position).normalize();
  const d=-camera.position.z/dir.z;
  const visH=2*Math.abs(camera.position.z)*Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
  const pos=camera.position.clone().add(dir.multiplyScalar(d));
  return {pos, scale:(sizePx/s.height)*visH/0.4};
}
function slotWorld(){
  const r=oslot.getBoundingClientRect(), s=stage.getBoundingClientRect();
  return screenWorld(r.left+r.width/2-s.left, r.top+r.height/2-s.top, r.height);
}
const heroHead=$id('heroHead');
function landWorld(){   // just left of the first headline line, like the toss jar
  const first=typers[0].chars[0].getBoundingClientRect(), s=stage.getBoundingClientRect();
  const lh=first.height, size=lh*1.25;
  let x=first.left-s.left-size*0.62, y=first.top-s.top+lh*0.5;
  if(x<size*0.55){ const hb=heroHead.getBoundingClientRect(); x=s.width/2; y=hb.top-s.top-size*0.7; }
  return screenWorld(x,y,size);
}
function fade(list,v){ list.forEach(m=>{m.opacity=v; m.visible=v>0.002; m.transparent=v<0.999; m.depthWrite=v>0.5;}); }

const clock=new THREE.Clock();
const bg=new THREE.Color();
function frame(){
  const dt=Math.min(clock.getDelta(),0.05);
  cur+= (target-cur)*Math.min(1, dt*7);          // inertial scrub
  const p=cur;
  const q=p/0.75;                                // the opening act (logo -> carriage -> rail) keeps its original pacing
  const aspectK = camera.aspect<1 ? Math.min(2.2, 0.95/camera.aspect) : 1;

  const lens=lerp(28,42,io(seg(p,0.56,0.59))*(1-io(seg(p,0.662,0.70)))) + 12*io(seg(p,0.86,0.9));
  if(Math.abs(camera.fov-lens)>0.01){ camera.fov=lens; camera.updateProjectionMatrix(); }
  const [cp,ct]=camAt(p);
  camera.position.copy(ct.clone().add(cp.clone().sub(ct).multiplyScalar(aspectK)));
  camera.lookAt(ct);
  const sideOn = stage.clientWidth>=900 && camera.aspect>=1.2;                 // copy sits in a left column on wide screens
  const sideT = io(seg(p,0.33,0.37));
  const vf = 0.11*io(seg(q,0.20,0.27))*(sideOn?1-sideT:1);
  const hf = sideOn ? 0.2*sideT*Math.max(1-io(seg(p,0.86,0.89)), io(seg(p,0.908,0.926))) : 0;
  if(vf>0.0005||hf>0.0005) camera.setViewOffset(stage.clientWidth,stage.clientHeight,-hf*stage.clientWidth,-vf*stage.clientHeight,stage.clientWidth,stage.clientHeight); else camera.clearViewOffset();
  camera.updateMatrixWorld();
  { const span=Math.max(1.2, cp.distanceTo(ct)*aspectK*0.55);
    key.target.position.copy(ct); key.position.copy(ct).add(V(4,8,6).normalize().multiplyScalar(span*3));
    Object.assign(key.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:0.1,far:span*8}); key.shadow.camera.updateProjectionMatrix(); }

  // --- A1: the flat logo "o" becomes the 3D wheel in place
  const mo=io(seg(q,0.006,0.04));
  heroMats.forEach(m=>{m.opacity=mo; m.transparent=mo<0.999; m.depthWrite=mo>0.5;});
  oRing.style.opacity=String(1-mo);
  // --- A2: it pops out of the logo and tumbles down beside the headline
  const slot=slotWorld(), land=landWorld();
  const LAND_ROT=V(0.32, Math.PI+0.62, -0.42);
  const ft=seg(q,0.045,0.115);
  const fx=io(ft), drop=inn(seg(ft,0.3,1));
  const lift=0.5*(slot.scale*0.4), hop=ft<0.3 ? lift*out(ft/0.3) : lift*(1-drop);
  let wPos=V(lerp(slot.pos.x,land.pos.x,fx), lerp(slot.pos.y,land.pos.y,drop)+hop, 0);
  if(ft>0.9){ wPos.y += 0.02*land.scale*Math.sin((ft-0.9)/0.1*Math.PI); }
  let wScale=lerp(slot.scale,land.scale,io(ft));
  const tumble=Math.sin(ft*Math.PI);
  let rx=lerp(0,LAND_ROT.x,io(ft))+tumble*0.9, ry=lerp(Math.PI,LAND_ROT.y,io(ft))+tumble*1.6, rz=lerp(0,LAND_ROT.z,io(ft))-tumble*0.5;
  let spin=-ft*Math.PI*2.2 - Math.max(0,q-0.115)*6;
  // --- C: from beside the text into the carriage
  const c1=io(seg(q,0.20,0.29)), c2=seg(q,0.29,0.36);
  const above=WHEEL_SLOT.clone().add(V(0,1.3,0));
  if(q>0.20){ wPos=vl(land.pos,above,c1); wScale=lerp(land.scale,1,c1); rx=lerp(LAND_ROT.x,0,c1); ry=lerp(LAND_ROT.y,Math.PI,c1); rz=lerp(LAND_ROT.z,0,c1); }
  if(q>0.29){ wPos=vl(above,WHEEL_SLOT,bounce(c2)); wScale=1; rx=0; ry=Math.PI; rz=0; }

  // carriage rises in from below, rail slides in and locks on
  const cr=out(seg(q,0.19,0.30));
  carriageG.position.set(0,lerp(-3.2,0,cr),0); carriageG.visible=q>0.185;
  // the parts already sit in their layout below; they fade up out of the dark while the carriage descends into its place
  const DROP=3.0, dsc=io(seg(p,0.32,0.42)), rv=io(seg(p,0.33,0.43));
  const rvH=rv*(1-io(seg(p,0.852,0.872)));
  revealMats.forEach(m=>{ m.opacity=rvH; m.transparent=rvH<0.999; m.depthWrite=rvH>0.5; });
  railG.visible=p>0.30 && rv>0.001;

  // --- E: exploded view in the dark, then everything snaps back together
  const ex = p<0.47 ? (p>0.30?1:0) : 1-io(seg(p,0.47,0.515));
  explode(ex);
  hangers.forEach(h=>{ h.visible = p>0.30 && rv>0.001; });
  guides.forEach(g=>{ g.visible=false; });   /* hanging door: no floor guide in the set */
  // rail: rises in under the carriage (centred on it, a little behind), then slides into its real place on assembly
  railG.position.set(-3.0*ex, -1.75*ex, -0.4*ex);
  railG.rotation.set(0, 0, 0.07*ex);
  // the carriage floats up toward the camera as one unit, tilted like the reference
  carriageG.position.y += DROP*(1-dsc)*ex;                      // starts where the carriage shot left it, descends into the layout
  carriageG.rotation.set(0.05*ex*dsc, -0.08*ex*dsc, 0.07*ex*dsc);
  // assembled: the rail floats on a rising diagonal, the far carriage + clamp hang loose below it, then click back in
  studio.visible=false; fade(studioMats, io(seg(p,0.34,0.38))*(1-io(seg(p,0.48,0.52))));
  // --- F: assembly lifts, the door leaf rises underneath, assembly lowers onto it
  // the door comes in from the lower left behind the frame post, rises to channel height, then slides right so its top
  // channel threads onto the clamps that hang from the rail (the hardware itself stays put)
  // the door comes in from the right at channel height; its top profile slides along onto the clamps (no vertical drop)
  const leafIn=io(seg(p,0.585,0.605));
  leaf.position.set(LEAF_X + 9*(1-out(seg(p,0.588,0.648))), 0, 0); leaf.visible=p>0.585;
  jamb.visible=false;   // the copy column owns the left side, so no frame post here
  fade(leafMats, leafIn);

  const raise=0;                                                 // hardware waits at channel height
  assembly.position.y=raise - DROP*ex;                          // the whole layout sits DROP below while exploded
  // --- G: door slides open
  // corner shot: glides in from the right toward the post; side view: the damper draws the last stretch shut
  const push=seg(p,0.70,0.76), damp=out(seg(p,0.76,0.83));
  // soft close: the door stays put; the stopper in the track travels in from the left, catches the activator and the
  // damper takes up the last stretch. rel = how far the stopper still is from its final seat
  const rel = p<0.70 ? 4.2 : p<0.76 ? lerp(4.2,1.4,push) : 1.4*(1-damp);
  // opened hard: the leaf speeds up over most of its travel, then the open-side damper catches it short of the jamb
  // and it creeps the last 120 mm to a stop
  const su=seg(p,0.906,0.958);
  const slide = su<0.35 ? 6.0*Math.pow(su/0.35,1.6) : 6.0+1.8*(1-Math.pow(1-(su-0.35)/0.65,3));
  mover.position.x=slide;
  // the stopper drops in from the upper left and stays put in the track
  // stopper sits fixed in the track just clear of the carriage wheels; its right hook meets activator A when the door is
  // CATCH from fully shut, then holds it in place while the rail keeps sliding: the activator travels along its slot
  const CATCH=1.4, ACT_REST=-0.153, STOP_Y=0.35;
  const STOP_X=2.63;   // fixed in the track; activator A (pushed to 2.93) ends under its right half. The rendered closing shot uses the same value
  const held=Math.max(0, CATCH-rel);
  actA.forEach(n=>{ n.position.x=n.userData.bx + ACT_SIGN*(ACT_REST - held/S); });
  if(actBase===null && actA.length && ready && p>0.55 && held===0){   // A's world x at rest with the door shut, measured once
    mover.updateMatrixWorld(true); const b=new THREE.Box3().setFromObject(actA[0]); actBase=(b.min.x+b.max.x)/2 - slide; }
    const sIn=out(seg(p,0.655,0.685));   // drops straight onto the rail once the carriage has rolled past                               // the stopper drops into the track while the door is open
  stopperG.visible=p>0.655 && p<0.9;
  stopperG.position.set(STOP_X - rel, lerp(3.2,STOP_Y,sIn), 0);
  stopperG.rotation.set(0,0,0);

  // hero wheel rides with the assembly once it has landed
  wheelPivot.position.copy(wPos); wheelPivot.scale.setScalar(wScale); wheelPivot.rotation.set(rx,ry,rz,'YXZ');
  if(q>0.36){   // seated: follow the carriage exactly (and drift a touch on its own when exploded)
    mover.updateMatrixWorld(true);
    const M=carriageG.matrixWorld.clone()
      .multiply(new THREE.Matrix4().makeTranslation(WHEEL_SLOT.x, WHEEL_SLOT.y, WHEEL_SLOT.z))
      .multiply(new THREE.Matrix4().makeRotationY(Math.PI));
    M.decompose(wheelPivot.position, wheelPivot.quaternion, wheelPivot.scale);
  }
  wheelSpin.rotation.z = spin;

  // --- light & background: studio -> dark green-lit void -> warm room
  const dk=io(seg(p,0.315,0.35)), rmT=0;
  const instT=io(seg(p,0.845,0.895));               // the installed door emerges as we draw back
  space.visible=p>0.84 && instT>0.001; ceilRig.visible=false;
  // the room is there in the dark first (black, so it never reads as a grey sheet), then its light comes up
  const roomOp=io(seg(p,0.845,0.862)), roomCol=io(seg(p,0.858,0.905));
  roomFade.forEach(m=>{ const u=m.userData; if(!u.c0){ u.c0=m.color.clone(); u.e0=m.envMapIntensity!==undefined?m.envMapIntensity:1; }
    m.color.copy(u.c0).multiplyScalar(roomCol); if(m.envMapIntensity!==undefined) m.envMapIntensity=u.e0*roomCol;
    m.opacity=roomOp; m.transparent=roomOp<0.999; m.depthWrite=roomOp>0.5; });
  bg.copy(BG_LIGHT).lerp(BG_DARK,dk);
  stage.style.background='#'+bg.getHexString();
  const blueT=io(seg(p,0.33,0.37))*(1-io(seg(p,0.50,0.56))), greenT=io(seg(p,0.495,0.54))*(1-io(seg(p,0.85,0.89)));   // the green studio glow leaves as the installed door appears
  glowB.style.opacity=String(blueT); glowG.style.opacity=String(0.9*greenT);
  stage.classList.toggle('dark', dk>0.5);
  hemi.intensity=lerp(1.2,0.1,dk); key.intensity=lerp(lerp(2.2,0.4,dk),1.4,blueT);
  hemi.color.set(0xffffff); hemi.groundColor.set(0xcfd3d8);
  greenL.intensity=lerp(60,420,greenT)*dk*(1-0.97*leafIn); rimL.intensity=lerp(120,420,blueT)*dk;
  const litT=io(seg(p,0.86,0.92))*(1-io(seg(p,0.966,0.984)));   // soft room light, never a white flash
  roomSun.intensity=1.5*litT; backL.intensity=0; hemi.intensity=Math.max(hemi.intensity,0.55*litT);
  sCeil.emissiveIntensity=0.42*litT; greenL.intensity*=1-instT;   // ceiling reads as a lit white soffit; the green studio light leaves with the dark
  const doorLit=io(seg(p,0.862,0.9))*(1-io(seg(p,0.945,0.962)));   // a soft front light so the whole door reads once we pull back
  sideL.intensity=Math.max(lerp(0.9,2.8,io(seg(p,0.575,0.60))*(1-io(seg(p,0.662,0.70))))*io(seg(p,0.575,0.60)), 2.4*doorLit);
  sideL.position.copy(ct).add(p>0.86 ? V(-14,10,40) : V(-5,-1.5,4)); sideL.target.position.copy(ct);
  glassMats.forEach(m=>{ m.opacity=Math.min(m.opacity,0.62); m.transparent=true; });
  room.visible=false; warm.intensity=0; spaceCv.style.opacity='0'; spaceShade.style.opacity='0';
  canvas.style.clipPath='none'; cardCopy.style.opacity='0'; cardCta.style.opacity='0'; cardCta.style.pointerEvents='none';
  // the camera walks through the doorway; once the dark beyond it fills the frame, the page's closing black takes over
  const enter=io(seg(p,0.966,0.986));
  gapCard.style.opacity=String(enter); gapCard.style.left='0px'; gapCard.style.top='0px'; gapCard.style.width='100%'; gapCard.style.height='100%'; gapCard.style.borderRadius='0px';
  veil.style.opacity='0';
  renderer.toneMappingExposure=lerp(1.0,1.05,dk);

  // --- overlay copy
  const lg=io(seg(q,0.04,0.075));
  pk.style.opacity=String(1-lg);
  pk.style.transform=`translateY(${-lg*6}%)`;
  logo.style.visibility = q<0.08?'visible':'hidden';
  heroSub.style.opacity=String(1-seg(q,0.015,0.04)); hint.style.opacity=String(1-seg(q,0,0.02));
  TYPE.forEach(([t0,t1],i)=>{ type(i,seg(p,t0,t1)); const af=seg(p,t1-0.005,t1+0.02); typers[i].after.forEach(e=>{e.style.opacity=String(af);}); });
  let active=0;
  sceneEls.forEach((el,i)=>{
    const [a0,a1]=SCENES[i]; const fin=seg(p,a0,a0+0.03), fout=1-seg(p,a1-0.025,a1);
    const v=Math.min(fin,fout); el.style.opacity=String(v); el.style.transform=`translateY(${(1-fin)*24 - (1-fout)*18}px)`;
    el.style.visibility=v>0.01?'visible':'hidden'; if(p>=a0) active=i;
  });
  ticks.forEach((t,i)=>t.classList.toggle('on',i===active));

  renderer.render(scene,camera);
  if(!dead) raf=requestAnimationFrame(frame);
}
readScroll(); cur=target; if(!dead) raf=requestAnimationFrame(frame);

return () => {
  dead = true;
  cancelAnimationFrame(raf);
  offs.forEach((f) => f());
  renderer.dispose();
  renderer.forceContextLoss();
};
}
